import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AiModule } from '../ai/ai.module';
import { ConversationController } from './controller/conversation.controller';
import { ConversationMessageEntity } from './entity/conversation-message.entity';
import { ConversationEntity } from './entity/conversation.entity';
import { ConversationService } from './service/conversation.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([ConversationEntity, ConversationMessageEntity]),
  ],
  controllers: [ConversationController],
  providers: [ConversationService],
  exports: [ConversationService],
})
export class ConversationModule {}
