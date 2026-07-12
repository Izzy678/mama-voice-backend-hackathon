import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FOOD_SEED_DATA, FoodItem } from '../data/food.seed';
import { FoodEntity } from '../entity/food.entity';
import { FoodStageEnum } from '../enum/food.enum';
import { LanguageEnum } from '../../user/enum/user.enum';
import {
  translateFoodCategory,
  translateFoodTerms,
} from '../constants/food-term-translations';

const DEFAULT_FOOD_IMAGE_URL =
  'https://res.cloudinary.com/djnl9luvi/image/upload/v1781598746/default-image_zuz3ag.webp';

const FOOD_PUBLIC_SELECT = {
  id: true,
  name: true,
  category: true,
  benefits: true,
  mamaVoiceTip: true,
  dangerWarning: true,
  preparationTips: true,
  affordabilityRating: true,
  availabilityRating: true,
  imageUrls: true,
  nutritionalValues: true,
  suitableFor: true,
  trimesterRecommendation: true,
  keyNutrients: true,
  servingSuggestion: true,
  pairsWellWith: true,
  avoidWith: true,
  isHighIron: true,
  isHighFolate: true,
  isHighCalcium: true,
  isHighProtein: true,
  isHighVitaminC: true,
} as const;

@Injectable()
export class FoodService implements OnModuleInit {
  constructor(
    @InjectRepository(FoodEntity)
    private readonly foodRepository: Repository<FoodEntity>,
  ) {}

  async onModuleInit() {
    const count = await this.foodRepository.count();

    if (count !== FOOD_SEED_DATA.length) {
      await this.foodRepository.clear();
      const foods = FOOD_SEED_DATA.map((item) =>
        this.foodRepository.create(this.toEntity(item)),
      );
      await this.foodRepository.save(foods);
      return;
    }

    await this.foodRepository
      .createQueryBuilder()
      .update(FoodEntity)
      .set({ imageUrls: [DEFAULT_FOOD_IMAGE_URL] })
      .where('imageUrls IS NULL OR imageUrls = :empty', { empty: '[]' })
      .execute();
  }

  async findAll(stage: 'PREGNANT' | 'POSTPARTUM' | undefined, lang: LanguageEnum) {
    const foods = await this.foodRepository.find({
      where: { isActive: true },
      select: FOOD_PUBLIC_SELECT,
      order: { category: 'ASC' },
    });

    const filtered = stage ? this.filterByStage(foods, stage) : foods;

    const localized = filtered
      .map((food) => this.localize(food, lang))
      .sort(
        (a, b) =>
          a.category.localeCompare(b.category) || a.name.localeCompare(b.name),
      );

    return { foods: localized };
  }

  private localize(food: FoodEntity, lang: LanguageEnum) {
    const resolve = (record: Record<LanguageEnum, string>) =>
      record[lang] ?? record[LanguageEnum.English];

    return {
      id: food.id,
      name: resolve(food.name),
      category: translateFoodCategory(food.category, lang),
      benefits: resolve(food.benefits),
      mamaVoiceTip: resolve(food.mamaVoiceTip),
      dangerWarning: food.dangerWarning ? resolve(food.dangerWarning) : null,
      preparationTips: resolve(food.preparationTips),
      affordabilityRating: food.affordabilityRating,
      availabilityRating: food.availabilityRating,
      imageUrls: food.imageUrls,
      nutritionalValues: food.nutritionalValues,
      suitableFor: food.suitableFor,
      trimesterRecommendation: food.trimesterRecommendation,
      keyNutrients: translateFoodTerms(food.keyNutrients, lang),
      servingSuggestion: resolve(food.servingSuggestion),
      pairsWellWith: translateFoodTerms(food.pairsWellWith, lang),
      avoidWith: food.avoidWith
        ? (food.avoidWith[lang] ?? food.avoidWith[LanguageEnum.English])
        : null,
      isHighIron: food.isHighIron,
      isHighFolate: food.isHighFolate,
      isHighCalcium: food.isHighCalcium,
      isHighProtein: food.isHighProtein,
      isHighVitaminC: food.isHighVitaminC,
    };
  }

  private toEntity(item: FoodItem): Partial<FoodEntity> {
    return {
      name: item.name,
      category: item.category,
      benefits: item.benefits,
      mamaVoiceTip: item.mamaVoiceTip,
      dangerWarning: item.dangerWarning,
      preparationTips: item.preparationTips,
      affordabilityRating: item.affordabilityRating,
      availabilityRating: item.availabilityRating,
      imageUrls:
        item.imageUrl && item.imageUrl.length > 0
          ? item.imageUrl
          : [DEFAULT_FOOD_IMAGE_URL],
      nutritionalValues: item.nutritionalValues,
      suitableFor: item.suitableFor,
      trimesterRecommendation: item.trimesterRecommendation,
      keyNutrients: item.keyNutrients,
      servingSuggestion: item.servingSuggestion,
      pairsWellWith: item.pairsWellWith,
      avoidWith: item.avoidWith,
      isHighIron: item.isHighIron,
      isHighFolate: item.isHighFolate,
      isHighCalcium: item.isHighCalcium,
      isHighProtein: item.isHighProtein,
      isHighVitaminC: item.isHighVitaminC,
    };
  }

  private filterByStage(foods: FoodEntity[], stage: 'PREGNANT' | 'POSTPARTUM') {
    const stageEnum =
      stage === 'PREGNANT' ? FoodStageEnum.Pregnant : FoodStageEnum.Postpartum;

    return foods.filter(
      (food) =>
        food.suitableFor.includes(FoodStageEnum.Both) ||
        food.suitableFor.includes(stageEnum),
    );
  }
}
