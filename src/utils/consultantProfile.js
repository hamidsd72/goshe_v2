import {
  normalizeDigits
} from "./authOtp.js";
const PROFILE_FIELDS = [{
  key: 'first_name',
  label: 'نام',
  max: 150
}, {
  key: 'last_name',
  label: 'نام خانوادگی',
  max: 150
}, {
  key: 'birthDay',
  label: 'تاریخ تولد',
  max: 12
}, {
  key: 'codeMelly',
  label: 'کد ملی',
  max: 10
}, {
  key: 'province',
  label: 'استان',
  max: 100
}, {
  key: 'city',
  label: 'شهر',
  max: 100
}, {
  key: 'address',
  label: 'آدرس',
  max: 250
}];
const DOCUMENT_TITLES = ['تصویر سلفی', 'کارت ملی', 'شناسنامه', 'پروانه کار'];
const text = value => String(value == null ? '' : value).trim();
function missingProfileFields(user) {
  return PROFILE_FIELDS.filter(field => !text(user[field.key]));
}
function validateProfileCompletion(user) {
  const values = {},
    errors = [];
  for (const field of PROFILE_FIELDS) {
    const value = text(user[field.key]);
    values[field.key] = ['codeMelly', 'birthDay'].includes(field.key) ? normalizeDigits(value) : value;
    if (!value) errors.push(`${field.label} را وارد کنید.`);else if (value.length > field.max) errors.push(`${field.label} حداکثر ${field.max} کاراکتر است.`);
  }
  if (values.codeMelly && !/^[0-9]{10}$/.test(values.codeMelly)) errors.push('کد ملی باید دقیقاً ۱۰ رقم باشد.');
  return {
    values,
    errors
  };
}
export default {
  PROFILE_FIELDS,
  DOCUMENT_TITLES,
  missingProfileFields,
  validateProfileCompletion
};
export {PROFILE_FIELDS,DOCUMENT_TITLES,missingProfileFields,validateProfileCompletion};
