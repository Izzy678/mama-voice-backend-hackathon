import { Global, Module } from '@nestjs/common';
import { DashboardModule } from '../dashboard/dashboard.module';
import { AiController } from './controller/ai.controller';
import { AiService } from './service/ai.service';
import { AiContextService } from './service/ai-context.service';
import { PromptBuilderService } from './service/prompt-builder.service';
import { ModelFactory } from './providers/model.factory';

@Global()
@Module({
  imports: [DashboardModule],
  controllers: [AiController],
  providers: [
    AiService,
    AiContextService,
    PromptBuilderService,
    ModelFactory,
  ],
  exports: [AiService],
})
export class AiModule {}
