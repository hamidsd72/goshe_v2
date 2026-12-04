// Migrated from views/authors/Author.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, asset, inheritAttrs } from '@/migration/runtime.jsx';
import "@/styles/views_authors_Author.css";
import { AUTHOR_LIMITS, normalizeIranIban, validateAuthorUser, validateAuthorShaba, validateAuthorInformation, validateAuthorHours, validateAuthorTerms, authorApiErrors } from "../../utils/Author_validations.js";
import axios from 'axios';
import ConsultantRegistrationTerms from "@/components/ConsultantRegistrationTerms.jsx";
const options = {
  name: 'AuthorPage',
  components: {
    ConsultantRegistrationTerms
  },
  data() {
    return {
      anime: false,
      loading: true,
      limits: AUTHOR_LIMITS,
      loadError: [],
      submitErrors: [],
      first: false,
      second: false,
      error_a: [],
      error_user: [],
      cat: [],
      user: {},
      avatar: '',
      uid: null,
      shaba: null,
      shabaError: '',
      acceptedTerms: false,
      termsError: '',
      visit_type: 'b',
      call_price: 0,
      msg_price: 0,
      older: "",
      certificate: null,
      category: [],
      onedayfirst: '08:00',
      onedaylast: '08:01',
      twodayfirst: '08:00',
      twodaylast: '08:01',
      treedayfirst: '08:00',
      treedaylast: '08:01',
      fourdayfirst: '08:00',
      fourdaylast: '08:01',
      fivedayfirst: '08:00',
      fivedaylast: '08:01',
      sixdayfirst: '08:00',
      sixdaylast: '08:01',
      sevendayfirst: '08:00',
      sevendaylast: '08:01'
    };
  },
  methods: {
    updateShaba(event) {
      this.shaba = normalizeIranIban(event.target.value);
      event.target.value = this.shaba;
      this.shabaError = '';
    },
    validateShaba() {
      const result = validateAuthorShaba(this.shaba);
      this.shaba = result.value;
      this.shabaError = result.error;
      return !result.error;
    },
    setAvatar(event) {
      const file = event.target.files[0];
      if (file) this.avatar = file;
    },
    previousStep() {
      if (this.anime) return;
      this.submitErrors = [];
      if (this.second) this.second = false;else this.first = false;
    },
    async is_valid_user() {
      if (this.anime || this.loading || !this.user.id) return;
      const result = validateAuthorUser(this.user, this.avatar);
      this.error_user = result.errors;
      if (result.errors.length) return;
      Object.assign(this.user, result.values);
      this.anime = true;
      try {
        const fd = new FormData();
        Object.entries(result.values).forEach(([key, value]) => fd.append(key, value));
        if (this.avatar) fd.append('avatar', this.avatar, this.avatar.name);
        const response = await axios.patch(`/my-user/${this.user.id}/`, fd);
        Object.assign(this.user, response.data);
        this.first = true;
      } catch (error) {
        this.error_user = authorApiErrors(error);
      } finally {
        this.anime = false;
      }
    },
    validateInformation() {
      const result = validateAuthorInformation(this);
      this.error_a = result.errors;
      this.shabaError = result.shabaError;
      if (result.errors.length || result.shabaError) return null;
      Object.assign(this, result.values);
      return result.values;
    },
    is_valid_a() {
      if (this.anime || this.loading) return;
      if (this.validateInformation()) this.second = true;
    },
    async doAuthor() {
      if (this.anime || this.loading) return;
      this.submitErrors = [];
      this.termsError = validateAuthorTerms(this.acceptedTerms);
      if (this.termsError) return;
      const information = this.validateInformation();
      if (!information) {
        this.second = false;
        return;
      }
      const hours = validateAuthorHours(this);
      this.submitErrors = hours.errors;
      if (hours.errors.length) return;
      this.anime = true;
      try {
        const user = await axios.get('/api/auth/users/me/');
        await axios.post('/createauthor/', {
          ...information,
          ...hours.values,
          userId: user.data.id
        });
        alert('ثبت نام مشاور با موفقیت انجام شد در انتظار تایید ناظر');
        this.$router.push('/dashboard');
      } catch (error) {
        this.submitErrors = authorApiErrors(error);
      } finally {
        this.anime = false;
      }
    },
    async loadForm() {
      this.loading = true;
      this.loadError = [];
      try {
        const currentUser = await axios.get('/api/auth/users/me/');
        const [profile, author, categories] = await Promise.all([axios.get(`/my-user/${currentUser.data.id}/`), axios.get(`/userauthor/?userId=${currentUser.data.id}`), axios.get('/category/')]);
        this.user = profile.data;
        const authors = Array.isArray(author.data) ? author.data : author.data.results;
        if (authors && authors.length) {
          this.$router.push('/dashboard');
          return;
        }
        this.cat = Array.isArray(categories.data) ? categories.data : categories.data.results;
        this.cat = this.cat || [];
        this.first = validateAuthorUser(this.user, this.avatar).errors.length === 0;
      } catch (error) {
        this.loadError = authorApiErrors(error);
        if (error.response && error.response.status === 401) {
          this.$store.commit('logout');
          this.$router.push('/login');
        }
      } finally {
        this.loading = false;
        this.$store.state.runAnimation = false;
      }
    }
  },
  mounted() {
    this.loadForm();
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "Author col-lg-6 mx-auto mt-lg-5 m-3 pt-3 pb-3 p-lg-5 bg-white rounded text-dark"
  }, false, element("h3", {
    "className": "mb-5"
  }, false, "تکمیل اطلاعات کاربری"), ctx.loadError.length ? element("div", {
    "className": "text-danger mb-3",
    "role": "alert"
  }, false, list(ctx.loadError, error => element("div", {
    "key": error
  }, false, text(error))), element("button", {
    "type": "button",
    "className": "btn btn-info mt-2",
    "disabled": ctx.loading,
    "onClick": $event => {
      ctx.loadForm?.($event);
    }
  }, false, "تلاش مجدد")) : null, !ctx.first ? element("div", {
    "className": "row text-right"
  }, false, !ctx.user.avatar ? element("div", {
    "className": "col-lg btn btn-block btn-file mb-4",
    "style": "color: #3c0b64"
  }, false, element("img", {
    "src": asset('@/assets/edit.png'),
    "className": "my-img img-radius",
    "alt": "User-Profile-Image"
  }, false), element("br", {}, false), " تصویر آواتار ", element("input", {
    "type": "file",
    "accept": "image/*",
    "onChange": $event => {
      ctx.setAvatar($event);
    }
  }, false)) : null, element("div", {
    "className": "col-lg-8"
  }, false, element("div", {
    "className": "form-group"
  }, false, element("label", {
    "htmlFor": "last_name"
  }, false, "نام خانوادگی کاربر"), element("input", {
    "id": "last_name",
    "type": "text",
    "className": "form-control",
    "maxLength": ctx.limits.nameMax,
    "__model": {
      value: ctx.user.last_name,
      set: $eventValue => {
        ctx.user.last_name = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group"
  }, false, element("label", {
    "htmlFor": "first_name"
  }, false, "نام کاربر"), element("input", {
    "id": "first_name",
    "type": "text",
    "className": "form-control",
    "maxLength": ctx.limits.nameMax,
    "__model": {
      value: ctx.user.first_name,
      set: $eventValue => {
        ctx.user.first_name = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group"
  }, false, element("label", {
    "htmlFor": "codeMelly"
  }, false, "کدملی کاربر"), element("input", {
    "id": "codeMelly",
    "type": "text",
    "inputMode": "numeric",
    "className": "form-control name text-left",
    "__model": {
      value: ctx.user.codeMelly,
      set: $eventValue => {
        ctx.user.codeMelly = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false))), ctx.error_user.length > 0 ? element("div", {
    "className": "text-center text-danger col-12 mt-2"
  }, false, list(ctx.error_user, error => element("div", {
    "key": error.id
  }, false, text(error)))) : null, element("div", {
    "className": "col-12"
  }, false, element("button", {
    "disabled": ctx.anime || ctx.loading || !ctx.user.id,
    "className": "btn btn-info mt-3",
    "onClick": $event => {
      ctx.is_valid_user?.($event);
    }
  }, false, "مرحله بعدی"))) : null, ctx.first && !ctx.second ? element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "form-group col-lg-6"
  }, false, element("label", {
    "htmlFor": "category"
  }, false, "دسته ی فعالیت"), element("select", {
    "id": "category",
    "multiple": true,
    "className": "form-control",
    "__model": {
      value: ctx.category,
      set: $eventValue => {
        ctx.category = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false, list(ctx.cat, c => element("option", {
    "value": c.id,
    "key": c.id
  }, false, text(c.title))))), element("div", {
    "className": "form-group col-lg-6"
  }, false, element("label", {
    "htmlFor": "uid"
  }, false, "کد پروانه کسب ", element("small", {
    "className": "text-"
  }, false, "(میتونی بعدا وارد کنی)")), element("input", {
    "id": "uid",
    "type": "text",
    "inputMode": "numeric",
    "className": "form-control name",
    "placeholder": "کد صنفی مشاور",
    "__model": {
      value: ctx.uid,
      set: $eventValue => {
        ctx.uid = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), element("div", {
    "className": "mt-4"
  }, false, element("label", {
    "htmlFor": "shaba"
  }, false, "شماره شبا ", element("small", {}, false, "(میتونی بعدا وارد کنی)")), element("input", {
    "id": "shaba",
    "type": "text",
    "className": "form-control text-left",
    "dir": "ltr",
    "inputMode": "text",
    "autoComplete": "off",
    "autocapitalize": "characters",
    "spellcheck": "false",
    "placeholder": "IR760140040004110176408212",
    "value": ctx.shaba,
    "aria-invalid": !!ctx.shabaError,
    "aria-describedby": "shaba-help shaba-error",
    "onInput": $event => {
      ctx.updateShaba?.($event);
    }
  }, false), element("small", {
    "id": "shaba-help",
    "className": "form-text text-muted"
  }, false, "شماره شبا شامل IR و ۲۴ رقم است. ارقام فارسی به لاتین تبدیل می‌شوند."), ctx.shabaError ? element("div", {
    "id": "shaba-error",
    "className": "text-danger",
    "role": "alert"
  }, false, text(ctx.shabaError)) : null)), element("div", {
    "className": "form-group col-lg-6"
  }, false, element("label", {
    "htmlFor": "certificate"
  }, false, "مدرک تحصیلی"), element("input", {
    "id": "certificate",
    "type": "text",
    "className": "form-control",
    "maxLength": ctx.limits.certificateMax,
    "placeholder": "مقطع تحصیلی + رشته تحصیلی",
    "__model": {
      value: ctx.certificate,
      set: $eventValue => {
        ctx.certificate = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group col-lg-6"
  }, false, element("label", {
    "htmlFor": "visit_type"
  }, false, "نوع ویزیت"), element("select", {
    "id": "visit_type",
    "className": "form-control",
    "__model": {
      value: ctx.visit_type,
      set: $eventValue => {
        ctx.visit_type = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false, element("option", {
    "value": "m"
  }, false, "فقط پیام"), element("option", {
    "value": "c"
  }, false, "فقط تماس"), element("option", {
    "value": "b"
  }, false, "هردو حالت"))), ctx.visit_type != 'm' ? element("div", {
    "className": "form-group col name"
  }, false, element("label", {
    "htmlFor": "call_price"
  }, false, "نرخ تماس"), element("input", {
    "id": "call_price",
    "type": "text",
    "inputMode": "numeric",
    "className": "form-control",
    "placeholder": "حداقل ۲۰۰۰ تومان",
    "__model": {
      value: ctx.call_price,
      set: $eventValue => {
        ctx.call_price = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), element("small", {
    "className": "text-muted"
  }, false, "مبلغ به تومان؛ ارقام فارسی و لاتین پذیرفته می‌شوند.")) : null, ctx.visit_type != 'c' ? element("div", {
    "className": "form-group col name"
  }, false, element("label", {
    "htmlFor": "msg_price"
  }, false, "نرخ پیام"), element("input", {
    "id": "msg_price",
    "type": "text",
    "inputMode": "numeric",
    "className": "form-control",
    "placeholder": "حداقل ۵۰ تومان",
    "__model": {
      value: ctx.msg_price,
      set: $eventValue => {
        ctx.msg_price = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), element("small", {
    "className": "text-muted"
  }, false, "مبلغ به تومان؛ ارقام فارسی و لاتین پذیرفته می‌شوند.")) : null, element("div", {
    "className": "form-group col-12"
  }, false, element("label", {
    "htmlFor": "older"
  }, false, "بایوگرافی کوتاه"), element("textarea", {
    "id": "older",
    "className": "form-control",
    "name": "older",
    "rows": "3",
    "maxLength": ctx.limits.biographyMax,
    "__model": {
      value: ctx.older,
      set: $eventValue => {
        ctx.older = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), ctx.error_a.length > 0 ? element("div", {
    "className": "text-center text-danger col-12 mt-2"
  }, false, list(ctx.error_a, error => element("div", {
    "key": error.id
  }, false, text(error)))) : null, element("div", {
    "className": "col-12"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-auto"
  }, false, element("button", {
    "disabled": ctx.anime,
    "className": "btn btn-info mt-3",
    "onClick": $event => {
      ctx.previousStep?.($event);
    }
  }, false, "مرحله قبلی")), element("div", {
    "className": "col-auto"
  }, false, element("button", {
    "disabled": ctx.anime || ctx.loading,
    "className": "btn btn-info mt-3",
    "onClick": $event => {
      ctx.is_valid_a?.($event);
    }
  }, false, "مرحله بعدی"))))) : null, ctx.first && ctx.second ? element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-12 h4"
  }, false, "تنظیم ساعت کاری روزهای هفته", element("hr", {}, false)), element("div", {
    "className": "col-12 text-right"
  }, false, element("div", {
    "className": "mb-2"
  }, false, element("h5", {}, false, "شنبه ها"), element("label", {}, false, "از ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 ml-2 redu20 border border-info text-dark",
    "name": "onedayfirst",
    "__model": {
      value: ctx.onedayfirst,
      set: $eventValue => {
        ctx.onedayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("label", {}, false, "تا ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 mb-2 redu20 border border-info text-dark",
    "name": "onedaylast",
    "__model": {
      value: ctx.onedaylast,
      set: $eventValue => {
        ctx.onedaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("hr", {}, false)), element("div", {
    "className": "mb-2"
  }, false, element("h5", {}, false, "یکشنبه ها"), element("label", {}, false, "از ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 ml-2 redu20 border border-info text-dark",
    "name": "twodayfirst",
    "__model": {
      value: ctx.twodayfirst,
      set: $eventValue => {
        ctx.twodayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("label", {}, false, "تا ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 mb-2 redu20 border border-info text-dark",
    "name": "twodaylast",
    "__model": {
      value: ctx.twodaylast,
      set: $eventValue => {
        ctx.twodaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("hr", {}, false)), element("div", {
    "className": "mb-2"
  }, false, element("h5", {}, false, "دوشنبه ها"), element("label", {}, false, "از ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 ml-2 redu20 border border-info text-dark",
    "name": "treedayfirst",
    "__model": {
      value: ctx.treedayfirst,
      set: $eventValue => {
        ctx.treedayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("label", {}, false, "تا ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 mb-2 redu20 border border-info text-dark",
    "name": "treedaylast",
    "__model": {
      value: ctx.treedaylast,
      set: $eventValue => {
        ctx.treedaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("hr", {}, false)), element("div", {
    "className": "mb-2"
  }, false, element("h5", {}, false, "سه شنبه ها"), element("label", {}, false, "از ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 ml-2 redu20 border border-info text-dark",
    "name": "fourdayfirst",
    "__model": {
      value: ctx.fourdayfirst,
      set: $eventValue => {
        ctx.fourdayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("label", {}, false, "تا ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 mb-2 redu20 border border-info text-dark",
    "name": "fourdaylast",
    "__model": {
      value: ctx.fourdaylast,
      set: $eventValue => {
        ctx.fourdaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("hr", {}, false)), element("div", {
    "className": "mb-2"
  }, false, element("h5", {}, false, "چهارشنبه ها"), element("label", {}, false, "از ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 ml-2 redu20 border border-info text-dark",
    "name": "fivedayfirst",
    "__model": {
      value: ctx.fivedayfirst,
      set: $eventValue => {
        ctx.fivedayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("label", {}, false, "تا ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 mb-2 redu20 border border-info text-dark",
    "name": "fivedaylast",
    "__model": {
      value: ctx.fivedaylast,
      set: $eventValue => {
        ctx.fivedaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("hr", {}, false)), element("div", {
    "className": "mb-2"
  }, false, element("h5", {}, false, "پنج شنبه ها"), element("label", {}, false, "از ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 ml-2 redu20 border border-info text-dark",
    "name": "sixdayfirst",
    "__model": {
      value: ctx.sixdayfirst,
      set: $eventValue => {
        ctx.sixdayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("label", {}, false, "تا ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 mb-2 redu20 border border-info text-dark",
    "name": "sixdaylast",
    "__model": {
      value: ctx.sixdaylast,
      set: $eventValue => {
        ctx.sixdaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("hr", {}, false)), element("div", {
    "className": "mb-2"
  }, false, element("h4", {}, false, "جمعه ها"), element("label", {}, false, "از ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 ml-2 redu20 border border-info text-dark",
    "name": "sevendayfirst",
    "__model": {
      value: ctx.sevendayfirst,
      set: $eventValue => {
        ctx.sevendayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("label", {}, false, "تا ساعت ", element("input", {
    "type": "time",
    "className": "mr-2 mb-2 redu20 border border-info text-dark",
    "name": "sevendaylast",
    "__model": {
      value: ctx.sevendaylast,
      set: $eventValue => {
        ctx.sevendaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, false)), element("hr", {}, false))), element("div", {
    "className": "col-12 text-right border rounded p-3 mt-3",
    "dir": "rtl"
  }, false, element("button", {
    "type": "button",
    "className": "btn btn-link p-0 mb-3",
    "data-toggle": "modal",
    "data-target": "#consultant-registration-terms",
    "aria-haspopup": "dialog"
  }, false, " قوانین و مقررات ثبت نام مشاور "), element("div", {
    "className": "d-flex align-items-start"
  }, false, element("input", {
    "id": "consultant-terms-accepted",
    "type": "checkbox",
    "className": "mt-1 ml-2",
    "aria-invalid": !!ctx.termsError,
    "aria-describedby": "consultant-terms-error",
    "__model": {
      value: ctx.acceptedTerms,
      set: $eventValue => {
        ctx.acceptedTerms = $eventValue;
      },
      number: false
    },
    "__inputType": "checkbox",
    "onChange": () => {
      ctx.termsError = '';
    }
  }, false), element("label", {
    "htmlFor": "consultant-terms-accepted",
    "className": "mb-0"
  }, false, "با ثبت نام در پلتفرم تمامی قوانین و مقررات را قبول دارم.")), ctx.termsError ? element("div", {
    "id": "consultant-terms-error",
    "className": "text-danger mt-2",
    "role": "alert"
  }, false, text(ctx.termsError)) : null), ctx.submitErrors.length ? element("div", {
    "className": "col-12 text-danger mt-3",
    "role": "alert"
  }, false, list(ctx.submitErrors, error => element("div", {
    "key": error
  }, false, text(error)))) : null, element("div", {
    "className": "col-auto"
  }, false, element("button", {
    "disabled": ctx.anime,
    "className": "btn btn-info mt-3",
    "onClick": $event => {
      ctx.previousStep?.($event);
    }
  }, false, "مرحله قبلی")), element("div", {
    "className": "col-auto"
  }, false, element("button", {
    "disabled": !ctx.acceptedTerms || ctx.anime || ctx.loading,
    "className": "btn btn-info mt-3",
    "onClick": () => {
      ctx.doAuthor();
    }
  }, false, text(ctx.anime ? 'در حال ارسال…' : 'ثبت درخواست')))) : null, element(resolve(options, "ConsultantRegistrationTerms"), {}, true))), props, options);
}
