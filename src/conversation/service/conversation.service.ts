import {
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AiService } from '../../ai/service/ai.service';
import {
  CONVERSATION_TITLE_MAX_LENGTH,
  DEFAULT_CONVERSATION_TITLE,
  MAX_HISTORY_MESSAGES,
} from '../constants/conversation.constants';
import type {
  AppendAssistantMessageInput,
  AppendUserMessageInput,
  ConversationDetail,
  ConversationHistoryTurn,
  ConversationListResult,
  ConversationMessageItem,
  ConversationSummary,
  MessageAudioResult,
} from '../dto/conversation.dto';
import type { PaginationQuery } from '../../utils/pagination/pagination.dto';
import { ConversationMessageEntity } from '../entity/conversation-message.entity';
import { ConversationEntity } from '../entity/conversation.entity';
import {
  ConversationMessageRole,
} from '../enum/conversation.enum';
import {
  buildPaginationMeta,
  resolvePagination,
} from '../../utils/pagination/pagination.util';
@Injectable()
export class ConversationService {
  private readonly logger = new Logger(ConversationService.name);

  constructor(
    @InjectRepository(ConversationEntity)
    private readonly conversationRepository: Repository<ConversationEntity>,
    @InjectRepository(ConversationMessageEntity)
    private readonly messageRepository: Repository<ConversationMessageEntity>,
    private readonly aiService: AiService,
  ) {}

  async createConversation(userId: string): Promise<ConversationSummary> {
    const conversation = this.conversationRepository.create({
      userId,
      title: DEFAULT_CONVERSATION_TITLE,
      lastMessageAt: null,
    });

    const saved = await this.conversationRepository.save(conversation);
    return this.toSummary(saved);
  }

  async listConversations(
    userId: string,
    query: PaginationQuery = {},
  ): Promise<ConversationListResult> {
    const { page, limit, skip } = resolvePagination(query);

    const [conversations, total] = await this.conversationRepository.findAndCount({
      where: { userId },
      order: { lastMessageAt: 'DESC', createdAt: 'DESC' },
      skip,
      take: limit,
    });

    return {
      conversations: conversations.map((conversation) => this.toSummary(conversation)),
      pagination: buildPaginationMeta(page, limit, total),
    };
  }

  async getConversation(
    userId: string,
    conversationId: string,
    query: PaginationQuery = {},
  ): Promise<ConversationDetail> {
    const conversation = await this.findOwnedConversation(userId, conversationId);
    const { page, limit, skip } = resolvePagination(query);

    const [messages, total] = await this.messageRepository.findAndCount({
      where: { conversationId: conversation.id },
      order: { createdAt: 'ASC' },
      skip,
      take: limit,
    });

    return {
      ...this.toSummary(conversation),
      messages: messages.map((message) => this.toMessageItem(message)),
      pagination: buildPaginationMeta(page, limit, total),
    };
  }


  async deleteConversation(userId: string, conversationId: string): Promise<void> {
    const conversation = await this.findOwnedConversation(userId, conversationId);
    await this.conversationRepository.remove(conversation);
  }

  async resolveConversation(
    userId: string,
    conversationId?: string,
  ): Promise<ConversationEntity> {
    if (conversationId) {
      return this.findOwnedConversation(userId, conversationId);
    }

    return this.conversationRepository.save(
      this.conversationRepository.create({
        userId,
        title: DEFAULT_CONVERSATION_TITLE,
        lastMessageAt: null,
      }),
    );
  }

  async getHistoryForAi(conversationId: string): Promise<ConversationHistoryTurn[]> {
    const messages = await this.messageRepository.find({
      where: { conversationId },
      order: { createdAt: 'DESC' },
      take: MAX_HISTORY_MESSAGES,
    });

    return messages
      .reverse()
      .map((message) => ({
        role: message.role,
        content: message.content,
      }));
  }

  async appendExchange(
    conversationId: string,
    userMessage: AppendUserMessageInput,
    assistantMessage: AppendAssistantMessageInput,
  ): Promise<{ userMessageId: string; assistantMessageId: string }> {
    const conversation = await this.conversationRepository.findOne({
      where: { id: conversationId },
    });

    if (!conversation) {
      throw new NotFoundException('Conversation not found');
    }

    const userEntity = this.messageRepository.create({
      conversationId,
      role: ConversationMessageRole.User,
      content: userMessage.content,
      spokenResponse: null,
      language: userMessage.language,
      riskLevel: null,
      inputType: userMessage.inputType,
      audioUrl: null,
      audioContentType: null,
      sttConfidence: userMessage.sttConfidence ?? null,
    });

    const assistantEntity = this.messageRepository.create({
      conversationId,
      role: ConversationMessageRole.Assistant,
      content: assistantMessage.content,
      spokenResponse: assistantMessage.spokenResponse,
      language: assistantMessage.language,
      riskLevel: assistantMessage.riskLevel,
      inputType: null,
      audioUrl: assistantMessage.audioUrl,
      audioContentType: assistantMessage.audioContentType,
      sttConfidence: null,
    });

    const [savedUser, savedAssistant] = await this.messageRepository.save([
      userEntity,
      assistantEntity,
    ]);

    conversation.lastMessageAt = savedAssistant.createdAt;
    await this.conversationRepository.save(conversation);

    if (conversation.title === DEFAULT_CONVERSATION_TITLE) {
      void this.resolveTitleInBackground(conversation.id, userMessage.content);
    }

    return {
      userMessageId: savedUser.id,
      assistantMessageId: savedAssistant.id,
    };
  }

  async updateMessageAudio(
    messageId: string,
    audioUrl: string | null,
    audioContentType: string | null,
  ): Promise<void> {
    await this.messageRepository.update(messageId, {
      audioUrl,
      audioContentType,
    });
  }

  async getMessageAudio(
    userId: string,
    messageId: string,
  ): Promise<MessageAudioResult> {
    const message = await this.messageRepository.findOne({
      where: { id: messageId },
    });

    if (!message || message.role !== ConversationMessageRole.Assistant) {
      throw new NotFoundException('Message not found');
    }

    await this.findOwnedConversation(userId, message.conversationId);

    if (message.audioUrl) {
      return {
        messageId: message.id,
        status: 'ready',
        audioUrl: message.audioUrl,
        audioContentType: message.audioContentType,
      };
    }

    if (message.audioContentType === 'failed') {
      return {
        messageId: message.id,
        status: 'failed',
        audioUrl: null,
        audioContentType: null,
      };
    }

    return {
      messageId: message.id,
      status: 'pending',
      audioUrl: null,
      audioContentType: null,
    };
  }

  private resolveTitleInBackground(
    conversationId: string,
    firstMessageContent: string,
  ): void {
    void this.resolveTitleForFirstMessage(firstMessageContent)
      .then(async (title) => {
        if (title === DEFAULT_CONVERSATION_TITLE) {
          return;
        }

        await this.conversationRepository.update(
          { id: conversationId, title: DEFAULT_CONVERSATION_TITLE },
          { title },
        );
      })
      .catch((error) => {
        this.logger.warn(
          `Async conversation title failed for ${conversationId}: ${
            error instanceof Error ? error.message : String(error)
          }`,
        );
      });
  }

  private async findOwnedConversation(
    userId: string,
    conversationId: string,
  ): Promise<ConversationEntity> {
    const conversation = await this.conversationRepository.findOne({
      where: { id: conversationId, userId },
    });

    if (!conversation) {
      throw new NotFoundException('Conversation not found');
    }

    return conversation;
  }

  private async resolveTitleForFirstMessage(content: string): Promise<string> {
    const normalized = content.replace(/\s+/g, ' ').trim();
    if (normalized && normalized.length <= CONVERSATION_TITLE_MAX_LENGTH) {
      return normalized;
    }
    const generated = await this.aiService.generateConversationTitle(content);
    if (generated) {
      const normalized = this.normalizeGeneratedTitle(generated);
      if (normalized !== DEFAULT_CONVERSATION_TITLE) {
        return normalized;
      }
    }

    return this.buildTitleFromMessage(content);
  }

  private normalizeGeneratedTitle(title: string): string {
    const normalized = title
      .replace(/^["'`]+|["'`]+$/g, '')
      .replace(/[.?!]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!normalized) {
      return DEFAULT_CONVERSATION_TITLE;
    }

    if (normalized.length <= CONVERSATION_TITLE_MAX_LENGTH) {
      return normalized;
    }

    return `${normalized.slice(0, CONVERSATION_TITLE_MAX_LENGTH - 1).trim()}…`;
  }

  private buildTitleFromMessage(content: string): string {
    const normalized = content.replace(/\s+/g, ' ').trim();
    if (!normalized) {
      return DEFAULT_CONVERSATION_TITLE;
    }

    if (normalized.length <= CONVERSATION_TITLE_MAX_LENGTH) {
      return normalized;
    }

    return `${normalized.slice(0, CONVERSATION_TITLE_MAX_LENGTH - 1).trim()}…`;
  }

  private toSummary(conversation: ConversationEntity): ConversationSummary {
    return {
      id: conversation.id,
      title: conversation.title,
      lastMessageAt: conversation.lastMessageAt?.toISOString() ?? null,
      createdAt: conversation.createdAt.toISOString(),
      updatedAt: conversation.updatedAt.toISOString(),
    };
  }

  private toMessageItem(message: ConversationMessageEntity): ConversationMessageItem {
    return {
      id: message.id,
      role: message.role,
      content: message.content,
      spokenResponse: message.spokenResponse,
      language: message.language,
      riskLevel: message.riskLevel,
      inputType: message.inputType,
      audioUrl: message.audioUrl,
      audioContentType: message.audioContentType,
      sttConfidence:
        message.sttConfidence != null ? Number(message.sttConfidence) : null,
      createdAt: message.createdAt.toISOString(),
    };
  }
}
