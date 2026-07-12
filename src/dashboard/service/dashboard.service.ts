import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { UserService } from '../../user/service/user.service';
import { LanguageEnum, MotherStageEnum } from '../../user/enum/user.enum';
import {
    NIGERIA_VACCINE_SCHEDULE,
    findScheduleEntry,
    resolveVaccineName,
} from '../../vaccines/constants/vaccine-schedule';
import { resolvePostpartumStatusText, resolvePregnantStatusText } from '../constants/dashboard-text';

const MS_PER_DAY = 1000 * 60 * 60 * 24;

@Injectable()
export class DashboardService {
    constructor(private readonly userService: UserService) { }

    async getDashboard(userId: string, lang: LanguageEnum) {
        const user = await this.userService.find({ id: userId });
        if (!user) {
            throw new NotFoundException('User not found');
        }

        if (!user.motherStage || !user.targetDate) {
            throw new BadRequestException('Profile is incomplete. Please set your profile first.');
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const targetDate = new Date(user.targetDate);
        targetDate.setHours(0, 0, 0, 0);

        if (user.motherStage === MotherStageEnum.Pregnant) {
            return this.buildPregnantDashboard(user.firstName, today, targetDate, lang);
        }

        return this.buildPostpartumDashboard(user.firstName, today, targetDate, lang);
    }

    private buildPregnantDashboard(
        firstName: string | null,
        today: Date,
        dueDate: Date,
        lang: LanguageEnum,
    ) {
        const daysUntilDue = Math.round((dueDate.getTime() - today.getTime()) / MS_PER_DAY);
        const pregnancyWeek = Math.max(1, Math.min(40, 40 - Math.ceil(daysUntilDue / 7)));

        const firstVaccine = findScheduleEntry('vax-0');

        return {
            firstName: firstName ?? '',
            statusText: resolvePregnantStatusText(lang, pregnancyWeek),
            currentWeek: pregnancyWeek,
            daysToNextVaccine: Math.max(0, daysUntilDue),
            nextVaccineName: firstVaccine ? resolveVaccineName(firstVaccine, lang) : null,
        };
    }

    private buildPostpartumDashboard(
        firstName: string | null,
        today: Date,
        birthDate: Date,
        lang: LanguageEnum,
    ) {
        const babyAgeDays = Math.round((today.getTime() - birthDate.getTime()) / MS_PER_DAY);
        const babyAgeWeeks = Math.floor(babyAgeDays / 7);

        const nextVaccine = NIGERIA_VACCINE_SCHEDULE.find((v) => v.weekAge > babyAgeWeeks);

        let daysToNextVaccine: number | null = null;
        let nextVaccineName: string | null = null;

        if (nextVaccine) {
            const nextDue = new Date(birthDate);
            nextDue.setDate(nextDue.getDate() + nextVaccine.weekAge * 7);
            daysToNextVaccine = Math.max(0, Math.round((nextDue.getTime() - today.getTime()) / MS_PER_DAY));
            nextVaccineName = resolveVaccineName(nextVaccine, lang);
        }

        return {
            firstName: firstName ?? '',
            statusText: resolvePostpartumStatusText(lang, babyAgeWeeks),
            currentWeek: babyAgeWeeks,
            daysToNextVaccine,
            nextVaccineName,
        };
    }
}
