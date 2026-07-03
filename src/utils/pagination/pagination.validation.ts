import Joi from 'joi';
import {
  PAGINATION_DEFAULT_LIMIT,
  PAGINATION_DEFAULT_PAGE,
  PAGINATION_MAX_LIMIT,
} from './pagination.constants';

export const paginationQueryValidator = Joi.object({
  page: Joi.number()
    .integer()
    .min(1)
    .default(PAGINATION_DEFAULT_PAGE)
    .messages({
      'number.min': 'page must be at least 1',
    }),
  limit: Joi.number()
    .integer()
    .min(1)
    .max(PAGINATION_MAX_LIMIT)
    .default(PAGINATION_DEFAULT_LIMIT)
    .messages({
      'number.min': 'limit must be at least 1',
      'number.max': `limit must not exceed ${PAGINATION_MAX_LIMIT}`,
    }),
});
