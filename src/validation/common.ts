import Joi from 'joi';
import { OrderTypeEnum } from '../utils/enum/base';
import { start } from 'repl';
import { query } from 'express';

export default class CommonValidation {
  static pagination = {
    page: Joi.number().integer().min(1).optional(),
    limit: Joi.number().integer().min(1).optional(),
    sortBy: Joi.string().allow(null, ''),
    sortType: Joi.string().valid(...Object.values(OrderTypeEnum)).optional(),
  };

  static paginationWithDatePicker = {
    query: Joi.object().keys({
      ...this.pagination,
      date: Joi.date().iso().optional(),
      timezoneOffset: Joi.number().optional(),
      textSearch: Joi.string().trim().allow(null, '').optional(),
    })
  }
}