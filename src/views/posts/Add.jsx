// Migrated from views/posts/Add.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'Add',
  date() {
    return {
      subject: '',
      content: '',
      baner: '',
      category: '',
      error: false
    };
  },
  methods: {
    doAdd() {
      let item = {
        title: this.message,
        slug: this.message.replaceAll(" ", "-").toLowerCase(),
        description: this.description,
        img: this.img
      };
      axios.post('/item/', item).then(response => {
        this.$router.push(`/showcategury/${item.slug}`);
      }).catch(e => {
        void 0;
        this.error = true;
      });
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "Add"
  }, false, ctx.error ? element("div", {
    "className": "alert alert-danger"
  }, false, "مشگل در ارسال اطلاعات") : null, element("form", {
    "className": "col-lg-6 col-10 mx-auto mt-5",
    "onSubmit": $event => {
      $event.preventDefault();
      ctx.doAdd?.($event);
    }
  }, false, element("div", {
    "className": "form-group"
  }, false, element("label", {
    "htmlFor": "subject"
  }, false, "عنوان مقاله"), element("input", {
    "type": "text",
    "className": "form-control",
    "name": "subject",
    "placeholder": "",
    "__model": {
      value: ctx.subject,
      set: $eventValue => {
        ctx.subject = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group"
  }, false, element("label", {
    "htmlFor": "content"
  }, false, "محتوا مقاله"), element("textarea", {
    "className": "form-control",
    "name": "content",
    "rows": "8",
    "__model": {
      value: ctx.content,
      set: $eventValue => {
        ctx.content = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group"
  }, false, element("label", {
    "htmlFor": "baner"
  }, false, "تصویر برای مقاله"), element("input", {
    "type": "text",
    "className": "form-control",
    "name": "baner",
    "placeholder": "",
    "__model": {
      value: ctx.baner,
      set: $eventValue => {
        ctx.baner = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group"
  }, false, element("label", {
    "htmlFor": "baner"
  }, false, "دسته بندی مقاله"), element("input", {
    "type": "text",
    "className": "form-control",
    "name": "baner",
    "placeholder": "",
    "__model": {
      value: ctx.baner,
      set: $eventValue => {
        ctx.baner = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("button", {
    "type": "submit",
    "className": "btn btn-primary mt-3"
  }, false, "تایید و ارسال")))), props, options);
}
