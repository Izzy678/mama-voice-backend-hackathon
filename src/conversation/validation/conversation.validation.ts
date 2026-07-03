import Joi from 'joi';
import { CONVERSATION_TITLE_MAX_LENGTH } from '../constants/conversation.constants';

export const updateConversationValidator = Joi.object({
  title: Joi.string()
    .trim()
    .min(1)
    .max(CONVERSATION_TITLE_MAX_LENGTH)
    .required()
    .messages({
      'string.min': 'title must not be empty',
      'any.required': 'title is required',
    }),
});

export const conversationIdParamValidator = Joi.object({
  id: Joi.string().uuid().required(),
});
