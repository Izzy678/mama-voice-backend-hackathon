import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { NutritionalValues } from '../dto/food.dto';
import {
  FoodCategoryEnum,
  FoodStageEnum,
  TrimesterEnum,
} from '../enum/food.enum';
import { LanguageEnum } from '../../user/enum/user.enum';

@Entity('foods')
export class FoodEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'jsonb' })
  name: Record<LanguageEnum, string>;

  @Column({ type: 'simple-enum', enum: FoodCategoryEnum })
  category: FoodCategoryEnum;

  @Column({ type: 'jsonb' })
  benefits: Record<LanguageEnum, string>;

  @Column({ type: 'jsonb' })
  mamaVoiceTip: Record<LanguageEnum, string>;

  @Column({ type: 'jsonb', nullable: true })
  dangerWarning: Record<LanguageEnum, string> | null;

  @Column({ type: 'jsonb' })
  preparationTips: Record<LanguageEnum, string>;

  @Column({ type: 'smallint' })
  affordabilityRating: number;

  @Column({ type: 'smallint' })
  availabilityRating: number;

  @Column({ type: 'jsonb', nullable: true })
  imageUrls: string[] | null;

  @Column({ type: 'jsonb' })
  nutritionalValues: NutritionalValues;

  @Column({ type: 'simple-array' })
  suitableFor: FoodStageEnum[];

  @Column({ type: 'simple-array' })
  trimesterRecommendation: TrimesterEnum[];

  @Column({ type: 'simple-array' })
  keyNutrients: string[];

  @Column({ type: 'jsonb' })
  servingSuggestion: Record<LanguageEnum, string>;

  @Column({ type: 'simple-array' })
  pairsWellWith: string[];

  @Column({ type: 'jsonb', nullable: true })
  avoidWith: Record<LanguageEnum, string[]> | null;

  @Column({ type: 'boolean', default: false })
  isHighIron: boolean;

  @Column({ type: 'boolean', default: false })
  isHighFolate: boolean;

  @Column({ type: 'boolean', default: false })
  isHighCalcium: boolean;

  @Column({ type: 'boolean', default: false })
  isHighProtein: boolean;

  @Column({ type: 'boolean', default: false })
  isHighVitaminC: boolean;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
