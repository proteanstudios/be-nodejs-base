// custom-validator.ts
import Joi, { string } from 'joi';
import regex from '../constants/regex-pattern';
import { IMAGEVALID } from '../enum/common';

// Hàm kiểm tra emoji
const hasEmojis = (value: string) => regex.emojis.test(value);

// Hàm kiểm tra HTML
const hasHTML = (value: string) => regex.html.test(value);

// Hàm kiểm tra khoảng trắng
const hasSpaces = (value: string) => !regex.spaces.test(value);

// Hàm tổng hợp để sử dụng
export const validateRegex = (value: string, helpers: Joi.CustomHelpers) => {
  const errors = [];
  if (hasEmojis(value)) {
    errors.push('emojis');
    // return helpers.error('string.pattern.emojis');
  }
  if (hasHTML(value)) {
    errors.push('html/css');
    // return helpers.error('string.pattern.html');
  }
  if (hasSpaces(value)) {
    errors.push('spaces');
    // return helpers.error('string.pattern.spaces');
  }
  
  if (errors.length > 0) {
    // if(errors.length === 1) {
    //   return helpers.message({
    //     custom: `string.pattern.invalid`,
    //     context: {issue: errors[0]}
    //   });
    // } 
    return helpers.error(`string.pattern.mix.invalid`, {issue: errors})
    // return helpers.message({
    //   custom: `string.pattern.mix.invalid`,
    //   context: {issues: key}
    // });
  }
  return value;
};

export const validateRegexWithSpace = (value: string, helpers: Joi.CustomHelpers) => {
  const errors = [];
  if (hasEmojis(value)) {
    errors.push('emojis');
    // return helpers.error('string.pattern.emojis');
  }
  if (hasHTML(value)) {
    errors.push('html/css');
    // return helpers.error('string.pattern.html');
  }  
  if (errors.length > 0) {
    return helpers.error(`string.pattern.mix.invalid`, {issue: errors})
  }
  return value;
}

export const validateTypeImage = (value: string, helpers: Joi.CustomHelpers) => {
  let allow = [];
  for(const t of Object.keys(IMAGEVALID)) {
    allow.push(t);
  }

  if(!allow.includes(value)) {
    return helpers.error(`image.invalid`, {issue: allow});
  }
}
