import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { AiRiskLevel } from '../../ai/enum/ai.enum';
import { LanguageEnum } from '../../user/enum/user.enum';
import {
  ConversationInputType,
  ConversationMessageRole,
} from '../enum/conversation.enum';
import { ConversationEntity } from './conversation.entity';

@Entity('conversation_messages')
@Index('idx_conversation_messages_conversation_id', ['conversationId'])
export class ConversationMessageEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  conversationId: string;

  @ManyToOne(() => ConversationEntity, (conversation) => conversation.messages, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'conversationId' })
  conversation: ConversationEntity;

  @Column({ type: 'varchar', length: 20 })
  role: ConversationMessageRole;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'text', nullable: true })
  spokenResponse: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  language: LanguageEnum | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  riskLevel: AiRiskLevel | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  inputType: ConversationInputType | null;

  @Column({ type: 'varchar', length: 512, nullable: true })
  audioUrl: string | null;

  @Column({ type: 'varchar', length: 64, nullable: true })
  audioContentType: string | null;

  @Column({ type: 'decimal', precision: 4, scale: 3, nullable: true })
  sttConfidence: number | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;
}
