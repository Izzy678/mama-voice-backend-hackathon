import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { FoodService } from '../src/foods/service/food.service';

async function main() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn', 'log'],
  });

  try {
    const foodService = app.get(FoodService);
    const count = await foodService.reseedFromSeedData();
    console.log(`Foods reseeded successfully: ${count} items`);
  } finally {
    await app.close();
  }
}

main().catch((error) => {
  console.error('Food seed failed:', error);
  process.exit(1);
});
