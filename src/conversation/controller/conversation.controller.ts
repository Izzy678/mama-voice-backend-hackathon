import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { Token } from '../../auth/dto/auth.dto';
import { TokenDataDecorator } from '../../utils/decotator/token.decorator';
import { AuthGuard } from '../../utils/guard/auth.guard';
import { JoiObjectValidationPipe } from '../../utils/pipes/validation.pipe';
import type { PaginationQuery } from '../../utils/pagination/pagination.dto';
import { paginationQueryValidator } from '../../utils/pagination/pagination.validation';
import {
  ConversationDetailDto,
  ConversationListResponseDto,
  ConversationSummaryDto,
  MessageAudioResponseDto,
} from '../dto/conversation.swagger.dto';
import { ConversationService } from '../service/conversation.service';

@ApiTags('Conversations')
@ApiBearerAuth('access-token')
@Controller('conversations')
export class ConversationController {
  constructor(private readonly conversationService: ConversationService) {}

  @Post()
  @UseGuards(AuthGuard)
  @ApiOperation({
    summary: 'Start a new conversation',
    description: 'Title is auto-generated from the first message sent in the chat.',
  })
  @ApiOkResponse({ type: ConversationSummaryDto })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token' })
  createConversation(@TokenDataDecorator() token: Token) {
    return this.conversationService.createConversation(token.userId);
  }

  @Get()
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'List the user conversations (paginated)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiOkResponse({ type: ConversationListResponseDto })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token' })
  listConversations(
    @Query(new JoiObjectValidationPipe(paginationQueryValidator))
    query: PaginationQuery,
    @TokenDataDecorator() token: Token,
  ) {
    return this.conversationService.listConversations(token.userId, query);
  }

  @Get('messages/:messageId/audio')
  @UseGuards(AuthGuard)
  @ApiOperation({
    summary: 'Poll assistant message audio status',
    description:
      'Call after a voice/text query while audioUrl was null. Poll until status is ready.',
  })
  @ApiParam({ name: 'messageId', description: 'Assistant message UUID from the query response' })
  @ApiOkResponse({ type: MessageAudioResponseDto })
  @ApiNotFoundResponse({ description: 'Message or conversation not found' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token' })
  getMessageAudio(
    @Param('messageId') messageId: string,
    @TokenDataDecorator() token: Token,
  ) {
    return this.conversationService.getMessageAudio(token.userId, messageId);
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Get a conversation with paginated message history' })
  @ApiParam({ name: 'id', description: 'Conversation UUID' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiOkResponse({ type: ConversationDetailDto })
  @ApiNotFoundResponse({ description: 'Conversation not found' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token' })
  getConversation(
    @Param('id') conversationId: string,
    @Query(new JoiObjectValidationPipe(paginationQueryValidator))
    query: PaginationQuery,
    @TokenDataDecorator() token: Token,
  ) {
    return this.conversationService.getConversation(
      token.userId,
      conversationId,
      query,
    );
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Delete a conversation and its messages' })
  @ApiParam({ name: 'id', description: 'Conversation UUID' })
  @ApiOkResponse({
    schema: {
      type: 'object',
      properties: { success: { type: 'boolean', example: true } },
    },
  })
  @ApiNotFoundResponse({ description: 'Conversation not found' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token' })
  async deleteConversation(
    @Param('id') conversationId: string,
    @TokenDataDecorator() token: Token,
  ) {
    await this.conversationService.deleteConversation(token.userId, conversationId);
    return { success: true };
  }
}
