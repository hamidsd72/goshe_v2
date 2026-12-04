import {
  normalizeDigits
} from "./authOtp.js";
import {
  normalizeIranIban,
  isValidIranIban
} from "./iranIban.js";
const AUTHOR_LIMITS = Object.freeze({
  nameMax: 150,
  certificateMin: 9,
  certificateMax: 50,
  biographyMin: 50,
  biographyMax: 2500,
  callPriceMin: 2000,
  messagePriceMin: 50,
  integerMax: 2147483647
});
const AUTHOR_DAYS = [['oneday', 'oneDay', 'شنبه'], ['twoday', 'twoDay', 'یکشنبه'], ['treeday', 'treeDay', 'دوشنبه'], ['fourday', 'fourDay', 'سه‌شنبه'], ['fiveday', 'fiveDay', 'چهارشنبه'], ['sixday', 'sixDay', 'پنجشنبه'], ['sevenday', 'sevenDay', 'جمعه']];
const text = value => String(value == null ? '' : value).trim();
function normalizeInteger(value, grouped = false) {
  let normalized = normalizeDigits(value == null ? '' : String(value)).trim();
  if (grouped && /^[0-9]{1,3}(?:[,٬][0-9]{3})+$/.test(normalized)) {
    normalized = normalized.replace(/[,٬]/g, '');
  }
  if (!/^[0-9]+$/.test(normalized)) return null;
  const number = Number(normalized);
  return Number.isInteger(number) && number <= AUTHOR_LIMITS.integerMax ? number : null;
}
function validateAuthorUser(user = {}, avatar) {
  const values = {
    first_name: text(user.first_name),
    last_name: text(user.last_name),
    codeMelly: normalizeDigits(user.codeMelly).trim()
  };
  const errors = [];
  for (const [key, label] of [['first_name', 'نام'], ['last_name', 'نام خانوادگی']]) {
    if (values[key].length < 2 || values[key].length > AUTHOR_LIMITS.nameMax) {
      errors.push(`${label} باید بین ۲ تا ۱۵۰ کاراکتر باشد.`);
    }
  }
  if (!/^[0-9]{10}$/.test(values.codeMelly)) errors.push('کد ملی باید دقیقاً ۱۰ رقم باشد.');
  if (!user.avatar && !avatar) errors.push('یک تصویر نمایه وارد کنید.');
  if (avatar && !/^image\//.test(avatar.type || '')) errors.push('فایل تصویر نمایه باید از نوع تصویر باشد.');
  return {
    values,
    errors
  };
}
function validateAuthorShaba(value) {
  const normalized = normalizeIranIban(value);
  return {
    value: normalized,
    error: normalized && !isValidIranIban(normalized) ? 'شماره شبای معتبر ایران را با IR و ۲۴ رقم وارد کنید.' : ''
  };
}
function validateAuthorInformation(form) {
  const errors = [];
  const iban = validateAuthorShaba(form.shaba);
  const uidText = normalizeDigits(form.uid == null ? '' : String(form.uid)).trim();
  const values = {
    uid: uidText ? normalizeInteger(uidText) : 123456789,
    shaba: iban.value || null,
    certificate: text(form.certificate),
    older: text(form.older),
    visit_type: form.visit_type,
    category: Array.isArray(form.category) ? form.category.map(id => normalizeInteger(id)) : [],
    call_price: form.visit_type === 'm' ? 0 : normalizeInteger(form.call_price, true),
    msg_price: form.visit_type === 'c' ? 0 : normalizeInteger(form.msg_price, true)
  };
  if (!values.category.length || values.category.some(id => !id || Array.isArray(form.cat) && !form.cat.some(category => Number(category.id) === id))) {
    errors.push('حداقل یک دستهٔ فعالیت معتبر انتخاب کنید.');
  }
  if (values.uid === null) errors.push('کد پروانه کسب باید عدد صحیح بین ۰ تا ۲۱۴۷۴۸۳۶۴۷ باشد.');
  if (values.certificate.length < AUTHOR_LIMITS.certificateMin || values.certificate.length > AUTHOR_LIMITS.certificateMax) {
    errors.push('مدرک تحصیلی باید بین ۹ تا ۵۰ کاراکتر باشد.');
  }
  if (!['m', 'c', 'b'].includes(values.visit_type)) errors.push('نوع ویزیت معتبر انتخاب کنید.');
  if (values.visit_type !== 'm' && (values.call_price === null || values.call_price < AUTHOR_LIMITS.callPriceMin)) {
    errors.push('نرخ تماس باید عدد صحیح از ۲۰۰۰ تا ۲۱۴۷۴۸۳۶۴۷ تومان باشد.');
  }
  if (values.visit_type !== 'c' && (values.msg_price === null || values.msg_price < AUTHOR_LIMITS.messagePriceMin)) {
    errors.push('نرخ پیام باید عدد صحیح از ۵۰ تا ۲۱۴۷۴۸۳۶۴۷ تومان باشد.');
  }
  if (values.older.length < AUTHOR_LIMITS.biographyMin || values.older.length > AUTHOR_LIMITS.biographyMax) {
    errors.push('بایوگرافی باید بین ۵۰ تا ۲۵۰۰ کاراکتر باشد.');
  }
  return {
    values,
    errors,
    shabaError: iban.error
  };
}
function validateAuthorHours(form) {
  const values = {},
    errors = [];
  for (const [key, field, label] of AUTHOR_DAYS) {
    const start = normalizeDigits(form[`${key}first`]).trim();
    const end = normalizeDigits(form[`${key}last`]).trim();
    const time = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/;
    if (!time.test(start) || !time.test(end) || start >= end) {
      errors.push(`ساعت شروع و پایان ${label} را معتبر وارد کنید؛ پایان باید بعد از شروع باشد.`);
    }
    values[field] = `${start},${end}`;
  }
  return {
    values,
    errors
  };
}
function validateAuthorTerms(accepted) {
  return accepted === true ? '' : 'برای ثبت درخواست، قوانین و مقررات ثبت نام مشاور را مطالعه و قبول کنید.';
}
function authorApiErrors(error) {
  const response = error && error.response;
  if (!response) return ['ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی و دوباره تلاش کنید.'];
  if ([401, 403].includes(response.status)) return ['دسترسی به این درخواست مجاز نیست؛ وضعیت ورود به حساب را بررسی کنید.'];
  const labels = {
    first_name: 'نام',
    last_name: 'نام خانوادگی',
    codeMelly: 'کد ملی',
    avatar: 'تصویر نمایه',
    uid: 'کد پروانه کسب',
    shaba: 'شماره شبا',
    category: 'دستهٔ فعالیت',
    certificate: 'مدرک تحصیلی',
    older: 'بایوگرافی',
    call_price: 'نرخ تماس',
    msg_price: 'نرخ پیام',
    visit_type: 'نوع ویزیت',
    birthDay: 'تاریخ تولد',
    province: 'استان',
    city: 'شهر',
    address: 'آدرس'
  };
  if (response.status === 400 && response.data && typeof response.data === 'object') {
    const fields = Object.keys(response.data).filter(key => labels[key]);
    if (fields.length) return fields.map(key => `${labels[key]} توسط سرور پذیرفته نشد؛ مقدار این فیلد را بررسی کنید.`);
  }
  return ['ثبت اطلاعات انجام نشد. لطفاً دوباره تلاش کنید.'];
}
export default {
  AUTHOR_LIMITS,
  AUTHOR_DAYS,
  normalizeIranIban,
  validateAuthorUser,
  validateAuthorShaba,
  validateAuthorInformation,
  validateAuthorHours,
  validateAuthorTerms,
  authorApiErrors
};
export {AUTHOR_LIMITS,AUTHOR_DAYS,normalizeIranIban,validateAuthorUser,validateAuthorShaba,validateAuthorInformation,validateAuthorHours,validateAuthorTerms,authorApiErrors};
