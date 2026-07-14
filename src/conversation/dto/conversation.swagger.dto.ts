import { ApiProperty } from '@nestjs/swagger';
import { AiRiskLevel } from '../../ai/enum/ai.enum';
import { LanguageEnum } from '../../user/enum/user.enum';
import {
  ConversationInputType,
  ConversationMessageRole,
} from '../enum/conversation.enum';

export class PaginationMetaDto {
  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 24 })
  total: number;

  @ApiProperty({ example: 3 })
  totalPages: number;

  @ApiProperty({ example: true })
  hasMore: boolean;
}

export class PaginationQueryDto {
  @ApiProperty({
    required: false,
    example: 1,
    minimum: 1,
    description: 'Page number (1-based)',
  })
  page?: number;

  @ApiProperty({
    required: false,
    example: 10,
    minimum: 1,
    maximum: 50,
    description: 'Items per page (default 10, max 50)',
  })
  limit?: number;
}
export class ConversationSummaryDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  id: string;

  @ApiProperty({ example: 'Foods during pregnancy' })
  title: string;

  @ApiProperty({ nullable: true, example: '2026-07-03T12:00:00.000Z' })
  lastMessageAt: string | null;

  @ApiProperty({ example: '2026-07-03T11:00:00.000Z' })
  createdAt: string;

  @ApiProperty({ example: '2026-07-03T12:00:00.000Z' })
  updatedAt: string;
}

export class ConversationMessageDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440001' })
  id: string;

  @ApiProperty({ enum: ConversationMessageRole, example: ConversationMessageRole.User })
  role: ConversationMessageRole;

  @ApiProperty({ example: 'What foods can I eat during labour?' })
  content: string;

  @ApiProperty({
    nullable: true,
    example: 'Jẹ àkàmù àti èso bíi ọ̀gẹ̀dẹ̀ láti ní agbára.',
  })
  spokenResponse: string | null;

  @ApiProperty({ enum: LanguageEnum, nullable: true, example: LanguageEnum.Yoruba })
  language: LanguageEnum | null;

  @ApiProperty({ enum: AiRiskLevel, nullable: true, example: AiRiskLevel.LOW })
  riskLevel: AiRiskLevel | null;

  @ApiProperty({ enum: ConversationInputType, nullable: true, example: ConversationInputType.Text })
  inputType: ConversationInputType | null;

  @ApiProperty({ nullable: true })
  audioUrl: string | null;

  @ApiProperty({ nullable: true, example: 'audio/mpeg' })
  audioContentType: string | null;

  @ApiProperty({ nullable: true, example: 0.92 })
  sttConfidence: number | null;

  @ApiProperty({ example: '2026-07-03T12:00:00.000Z' })
  createdAt: string;
}

export class ConversationDetailDto extends ConversationSummaryDto {
  @ApiProperty({ type: [ConversationMessageDto] })
  messages: ConversationMessageDto[];

  @ApiProperty({ type: PaginationMetaDto })
  pagination: PaginationMetaDto;
}

export class ConversationListResponseDto {
  @ApiProperty({ type: [ConversationSummaryDto] })
  conversations: ConversationSummaryDto[];

  @ApiProperty({ type: PaginationMetaDto })
  pagination: PaginationMetaDto;
}

export class MessageAudioResponseDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440001' })
  messageId: string;

  @ApiProperty({
    enum: ['pending', 'ready', 'failed'],
    example: 'pending',
    description: 'pending = TTS still running; ready = audioUrl available',
  })
  status: 'pending' | 'ready' | 'failed';

  @ApiProperty({
    nullable: true,
    example:
      'https://res.cloudinary.com/example/raw/upload/v123/help-mum/tts/user-id/file.mp3',
  })
  audioUrl: string | null;

  @ApiProperty({ nullable: true, example: 'audio/mpeg' })
  audioContentType: string | null;
}
