import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request, Response } from 'express';
import { LanguageEnum } from '../../user/enum/user.enum';
import { normalizeDetectedLanguage } from '../../voice/constants/resolve-detected-language';
import { Token } from '../../auth/dto/auth.dto';

export function resolveEffectiveRequestLanguage(
  queryLang: string | undefined,
  tokenLanguage: LanguageEnum | null | undefined,
): LanguageEnum {
  return (
    normalizeDetectedLanguage(queryLang) ?? tokenLanguage ?? LanguageEnum.English
  );
}

export const ResolvedLanguage = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): LanguageEnum => {
    const request: Request = ctx.switchToHttp().getRequest();
    const response: Response = ctx.switchToHttp().getResponse();
    const tokenData = response.locals.tokenData as { token: Token } | undefined;

    return resolveEffectiveRequestLanguage(
      request.query?.lang as string | undefined,
      tokenData?.token?.language,
    );
  },
);
