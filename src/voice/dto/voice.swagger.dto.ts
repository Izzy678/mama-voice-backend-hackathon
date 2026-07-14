import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LanguageEnum } from '../../user/enum/user.enum';
import { AiRiskLevel } from '../../ai/enum/ai.enum';

export class VoiceTextQueryRequestDto {
  @ApiProperty({
    example: 'Kini awon oúnjẹ tí mo gbọ́dọ̀ jẹ ní igba ọmọbírin?',
    minLength: 3,
    maxLength: 1000,
  })
  textQuery: string;

  @ApiPropertyOptional({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Existing conversation to continue; omit to start a new chat',
  })
  conversationId?: string;
}

export class VoiceTextQueryResponseDto {
  @ApiProperty({
    example:
      'Amaka, ní ọsẹ̀ mẹ́fà, ó ṣe pàtàkì láti máa jẹ oúnjẹ tó dára bíi ẹ̀wa àti ẹ̀fọ̀...',
    description: 'Full conversational response in the user language for TTS playback',
  })
  spokenResponse: string;

  @ApiProperty({
    example:
      'Amaka, at six weeks pregnant, it is important to eat good foods like beans and vegetables...',
    description: 'The same response in English for on-screen reading',
  })
  spokenResponseEnglish: string;


  @ApiProperty({ enum: AiRiskLevel, example: AiRiskLevel.LOW })
  riskLevel: AiRiskLevel;

  @ApiProperty({ example: false })
  isDangerSign: boolean;

  @ApiProperty({ enum: LanguageEnum, example: LanguageEnum.Yoruba })
  language: LanguageEnum;

  @ApiProperty({ enum: LanguageEnum, example: LanguageEnum.Yoruba })
  profileLanguage: LanguageEnum;

  @ApiProperty({
    enum: LanguageEnum,
    example: LanguageEnum.Igbo,
    nullable: true,
    description: 'Language detected from the query text, null if unknown',
  })
  detectedLanguage: LanguageEnum | null;

  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Conversation thread this exchange was saved to',
  })
  conversationId: string;

  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440001',
    description:
      'Assistant message id — poll GET /conversations/messages/:id/audio until audio is ready',
  })
  assistantMessageId: string;

  @ApiProperty({
    nullable: true,
    example: null,
    description:
      'Usually null on the first response. Poll the message audio endpoint for the hosted URL.',
  })
  audioUrl: string | null;

  @ApiProperty({ nullable: true, example: null })
  audioContentType: string | null;
}

export class VoiceQueryResponseDto extends VoiceTextQueryResponseDto {
  @ApiProperty({
    example: 'Kini awon oúnjẹ tí mo gbọ́dọ̀ jẹ ní igba ọmọbírin?',
  })
  transcript: string;

  @ApiProperty({ example: 0.91, minimum: 0, maximum: 1 })
  sttConfidence: number;
}
