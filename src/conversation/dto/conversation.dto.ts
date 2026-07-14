import { AiRiskLevel } from '../../ai/enum/ai.enum';
import { LanguageEnum } from '../../user/enum/user.enum';
import type { PaginationMeta } from '../../utils/pagination/pagination.dto';
import {
  ConversationInputType,
  ConversationMessageRole,
} from '../enum/conversation.enum';

export interface ConversationHistoryTurn {
  role: ConversationMessageRole;
  content: string;
}

export interface UpdateConversationBody {
  title: string;
}

export interface ConversationSummary {
  id: string;
  title: string;
  lastMessageAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ConversationMessageItem {
  id: string;
  role: ConversationMessageRole;
  content: string;
  spokenResponse: string | null;
  language: LanguageEnum | null;
  riskLevel: AiRiskLevel | null;
  inputType: ConversationInputType | null;
  audioUrl: string | null;
  audioContentType: string | null;
  sttConfidence: number | null;
  createdAt: string;
}

export interface ConversationDetail extends ConversationSummary {
  messages: ConversationMessageItem[];
  pagination: PaginationMeta;
}

export interface ConversationListResult {
  conversations: ConversationSummary[];
  pagination: PaginationMeta;
}

export interface AppendUserMessageInput {
  content: string;
  inputType: ConversationInputType;
  language: LanguageEnum | null;
  sttConfidence?: number | null;
}

export interface AppendAssistantMessageInput {
  content: string;
  spokenResponse: string;
  language: LanguageEnum;
  riskLevel: AiRiskLevel;
  audioUrl: string | null;
  audioContentType: string | null;
}

export type MessageAudioStatus = 'pending' | 'ready' | 'failed';

export interface MessageAudioResult {
  messageId: string;
  status: MessageAudioStatus;
  audioUrl: string | null;
  audioContentType: string | null;
}
