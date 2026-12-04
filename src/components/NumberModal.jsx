// Migrated from components/NumberModal.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, classes, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'NumberModal',
  props: {
    userId: {
      type: [Number, String],
      required: true
    }
  },
  emits: ['created'],
  data() {
    return {
      subject: '',
      number: '',
      error: '',
      saving: false
    };
  },
  methods: {
    async submit() {
      if (this.saving) return;
      if (!this.number || !this.subject) {
        this.error = 'فیلد شماره تماس و عنوان اجباری هست';
        return;
      }
      if (!/^[0-9]{10}$/.test(this.number) || this.subject.length < 3) {
        this.error = 'شماره تماس باید ۱۰ رقم لاتین و عنوان حداقل ۳ کاراکتر باشد';
        return;
      }
      this.saving = true;
      this.error = '';
      try {
        await axios.post('numbers/', {
          userId: this.userId,
          number: this.number,
          subject: this.subject
        });
        this.$emit('created');
        this.number = '';
        this.subject = '';
        this.$refs.close.click();
      } catch {
        this.error = 'ثبت شماره ناموفق بود. دوباره تلاش کنید.';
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
    "className": "modal text-dark",
    "id": "numberModal",
    "tabIndex": "-1",
    "role": "dialog",
    "aria-labelledby": "numberModalTitle"
  }, false, element("div", {
    "className": "modal-dialog"
  }, false, element("div", {
    "className": "modal-content"
  }, false, element("div", {
    "className": "modal-body"
  }, false, element("h5", {
    "id": "numberModalTitle",
    "className": "text-right mt-1 m-3"
  }, false, "ثبت شماره جدید"), element("label", {
    "htmlFor": "numberModalSubject"
  }, false, "عنوان برای شماره"), element("input", {
    "id": "numberModalSubject",
    "type": "text",
    "className": classes(["form-control mb-2", {
      'is-invalid': ctx.error
    }]),
    "placeholder": "شماره رایتل من",
    "__model": {
      value: ctx.subject,
      set: $eventValue => {
        ctx.subject = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), element("label", {
    "htmlFor": "numberModalNumber"
  }, false, "شماره تماس"), element("input", {
    "id": "numberModalNumber",
    "type": "text",
    "className": classes(["form-control mb-1", {
      'is-invalid': ctx.error
    }]),
    "placeholder": "9121231234",
    "__model": {
      value: ctx.number,
      set: $eventValue => {
        ctx.number = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), ctx.error ? element("div", {
    "className": "text-danger",
    "role": "alert"
  }, false, text(ctx.error)) : null, element("small", {
    "className": "text-muted d-block"
  }, false, "فرمت شماره 9121231234 و به لاتین باشد"), element("small", {
    "className": "text-muted d-block"
  }, false, "فرمت شماره تلفن ثابت 2177883322 (کد شهر بدون صفر ابتدا + شماره تلفن) و به لاتین باشد")), element("div", {
    "className": "modal-footer row"
  }, false, element("div", {
    "className": "col text-left"
  }, false, element("button", {
    "ref": element => {
      ctx.$refs["close"] = element;
    },
    "type": "button",
    "className": "btn btn-danger",
    "data-dismiss": "modal"
  }, false, "انصراف")), element("div", {
    "className": "col text-right"
  }, false, element("button", {
    "type": "button",
    "disabled": ctx.saving,
    "className": "btn text-light",
    "style": "background-color: #3c0b64;",
    "onClick": $event => {
      ctx.submit?.($event);
    }
  }, false, "ثبت شماره"))))))), props, options);
}
