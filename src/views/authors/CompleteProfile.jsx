// Migrated from views/authors/CompleteProfile.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import { PROFILE_FIELDS, DOCUMENT_TITLES, missingProfileFields, validateProfileCompletion } from "@/utils/consultantProfile.js";
import { authorApiErrors } from "@/utils/Author_validations.js";
import axios from 'axios';
import DatePicker from "@/migration/DatePicker.jsx";
const options = {
  name: 'CompleteConsultantProfile',
  components: {
    DatePicker
  },
  data() {
    return {
      user: {},
      fields: PROFILE_FIELDS,
      documentTitles: DOCUMENT_TITLES,
      documentTitle: '',
      documentFile: null,
      documentSent: false,
      loading: true,
      ready: false,
      loadFailed: false,
      saving: false,
      errors: []
    };
  },
  mounted() {
    this.loadProfile();
  },
  methods: {
    async loadProfile() {
      this.loading = true;
      this.loadFailed = false;
      this.errors = [];
      try {
        const current = await axios.get('/api/auth/users/me/');
        const [profile, author] = await Promise.all([axios.get(`/my-user/${current.data.id}/`), axios.get(`/userauthor/?userId=${current.data.id}`)]);
        const authors = Array.isArray(author.data) ? author.data : author.data.results;
        if (!authors || !authors.length || !missingProfileFields(profile.data).length) {
          this.$router.replace('/dashboard');
          return;
        }
        this.user = profile.data;
        this.ready = true;
      } catch (error) {
        this.errors = authorApiErrors(error);
        this.loadFailed = true;
      } finally {
        this.loading = false;
        this.$store.state.runAnimation = false;
      }
    },
    selectDocument(event) {
      this.documentFile = event.target.files[0] || null;
    },
    async submit() {
      if (!this.ready || this.loading || this.saving) return;
      const result = validateProfileCompletion(this.user);
      this.errors = result.errors;
      if (!this.documentSent) {
        if (!DOCUMENT_TITLES.includes(this.documentTitle)) this.errors.push('نوع مدرک را انتخاب کنید.');
        if (!this.documentFile || !/^image\//.test(this.documentFile.type)) this.errors.push('یک تصویر مدرک انتخاب کنید.');
      }
      if (this.errors.length) return;
      this.saving = true;
      try {
        if (!this.documentSent) {
          const body = new FormData();
          body.append('userId', this.user.id);
          body.append('title', this.documentTitle);
          body.append('baner', this.documentFile, this.documentFile.name);
          await axios.post('document/', body);
          this.documentSent = true;
        }
        const response = await axios.patch(`/my-user/${this.user.id}/`, result.values);
        if (!response.data || missingProfileFields(response.data).length) {
          this.errors = ['اطلاعات کامل ذخیره نشد. موارد خواسته‌شده را بررسی و دوباره ارسال کنید.'];
          return;
        }
        this.user = response.data;
        this.$router.replace('/dashboard');
      } catch (error) {
        this.errors = authorApiErrors(error);
      } finally {
        this.saving = false;
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "container py-4 text-right",
    "dir": "rtl"
  }, false, element("div", {
    "className": "col-lg-8 mx-auto bg-white border rounded p-4"
  }, false, element("h1", {
    "className": "h4 mb-3"
  }, false, "تکمیل مشخصات مشاور"), element("p", {}, false, "برای ورود به داشبورد، مشخصات زیر را تکمیل و یک تصویر مدرک ارسال کنید."), ctx.errors.length ? element("div", {
    "className": "alert alert-danger",
    "role": "alert"
  }, false, list(ctx.errors, error => element("div", {
    "key": error
  }, false, text(error)))) : null, ctx.loading ? element("p", {}, false, "در حال دریافت اطلاعات…") : null, ctx.loadFailed ? element("button", {
    "type": "button",
    "className": "btn btn-info",
    "onClick": $event => {
      ctx.loadProfile?.($event);
    }
  }, false, "تلاش مجدد") : null, ctx.ready ? element("form", {
    "novalidate": true,
    "onSubmit": $event => {
      $event.preventDefault();
      ctx.submit?.($event);
    }
  }, false, element("fieldset", {
    "disabled": ctx.saving
  }, false, element("div", {
    "className": "row"
  }, false, list(ctx.fields, field => element("div", {
    "key": field.key,
    "className": "form-group"
  }, false, element("label", {
    "htmlFor": 'profile-' + field.key
  }, false, text(field.label)), field.key === 'birthDay' ? element(resolve(options, "date-picker"), {
    "input-id": "profile-birthDay",
    "format": "jYYYY/jMM/jDD",
    "__model": {
      value: ctx.user.birthDay,
      set: $eventValue => {
        ctx.user.birthDay = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, true) : field.key === 'address' ? element("textarea", {
    "id": 'profile-' + field.key,
    "className": "form-control",
    "rows": "3",
    "maxLength": field.max,
    "required": true,
    "__model": {
      value: ctx.user[field.key],
      set: $eventValue => {
        ctx.user[field.key] = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false) : element("input", {
    "id": 'profile-' + field.key,
    "type": "text",
    "className": "form-control",
    "inputMode": field.key === 'codeMelly' ? 'numeric' : 'text',
    "maxLength": field.max,
    "required": true,
    "__model": {
      value: ctx.user[field.key],
      set: $eventValue => {
        ctx.user[field.key] = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)))), !ctx.documentSent ? element("div", {
    "className": "border rounded p-3 mb-3"
  }, false, element("p", {}, false, "ارسال یک مدرک کافی است؛ یکی از موارد زیر را انتخاب کنید."), element("label", {
    "htmlFor": "profile-document-title"
  }, false, "نوع مدرک"), element("select", {
    "id": "profile-document-title",
    "className": "form-control mb-3",
    "__model": {
      value: ctx.documentTitle,
      set: $eventValue => {
        ctx.documentTitle = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false, element("option", {
    "value": ""
  }, false, "انتخاب کنید"), list(ctx.documentTitles, title => element("option", {
    "key": title,
    "value": title
  }, false, text(title)))), element("label", {
    "htmlFor": "profile-document-file"
  }, false, "تصویر مدرک"), element("input", {
    "id": "profile-document-file",
    "type": "file",
    "className": "form-control-file",
    "accept": "image/*",
    "onChange": $event => {
      ctx.selectDocument?.($event);
    }
  }, false)) : element("p", {
    "className": "text-success",
    "role": "status"
  }, false, "مدرک شما ارسال شد؛ نیازی به ارسال مجدد در این فرم نیست."), element("button", {
    "type": "submit",
    "className": "btn btn-info"
  }, false, text(ctx.saving ? 'در حال ارسال…' : 'ثبت اطلاعات و ورود به داشبورد')))) : null))), props, options);
}
