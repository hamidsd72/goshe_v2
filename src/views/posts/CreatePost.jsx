// Migrated from views/posts/CreatePost.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'CreatePost',
  date() {
    return {
      subject: '',
      content: '',
      attach: '',
      animations: false
    };
  },
  mounted() {
    this.$store.state.runAnimation = false;
  },
  methods: {
    processFile(event) {
      this.animations = true;
      var currentdate = new Date();
      var datetime = currentdate.getFullYear() + '' + currentdate.getMonth() + '' + currentdate.getDay() + '' + currentdate.getHours() + '' + currentdate.getMinutes() + '' + currentdate.getSeconds();
      let file = event.target.files[0];
      let custom = file.slice(0, file.size);
      axios.get('api/auth/users/me/').then(response => {
        axios.get(`createauthor/?userId=${response.data.id}`).then(response => this.attach = new File([custom], `${response.data.results[0].id}-${datetime}-${file.name}`)).catch(e => void 0);
      }).catch(e => void 0);
    },
    sendMsg() {
      this.animations = true;
      if (this.subject && this.content && this.attach && this.subject.length > 9 && this.content.length > 99) {
        axios.get('api/auth/users/me/').then(response => {
          axios.get(`createauthor/?userId=${response.data.id}`).then(response => {
            const fd = new FormData();
            fd.append('baner', this.attach, this.attach.name);
            fd.append('AuthorId', response.data.results[0].id);
            fd.append('subject', this.subject);
            fd.append('category', response.data.results[0].category);
            fd.append('content', this.content);
            axios.post('post/', fd).then(response => {
              void 0;
              this.subject = '';
              this.content = '';
              this.attach = '';
              this.animations = false;
            }).catch(e => {
              alert('مشگل در ارسال اطلاعات');
              void 0;
            });
          }).catch(e => void 0);
        }).catch(e => void 0);
      } else {
        alert('عنوان مقاله حداقل ۱۰ کاراکتر و متن مقاله حداقل ۱۰۰ کاراکتر باشد و یک تصویر مناسب نیز داشته باشد');
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "CreatePost container pt-lg-5"
  }, false, element("div", {
    "className": "bg-white rounded card text-right"
  }, false, element("div", {
    "className": "card-header"
  }, false, element("div", {
    "className": "d-none d-lg-block float-left mt-1"
  }, false, element(resolve(options, "router-link"), {
    "to": "/dashboard",
    "className": "btn btn-danger"
  }, true, element("i", {
    "className": "fa fa-close"
  }, false))), element("h5", {
    "className": "p-2"
  }, false, "ارسال مقاله")), element("div", {
    "className": "card-body p-3 px-lg-4"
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
    "rows": "12",
    "__model": {
      value: ctx.content,
      set: $eventValue => {
        ctx.content = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "custom-file text-left"
  }, false, element("input", {
    "type": "file",
    "className": "custom-file-input",
    "accept": "image/*",
    "onChange": $event => {
      ctx.processFile($event);
    }
  }, false), element("label", {
    "className": "custom-file-label",
    "htmlFor": "customFile"
  }, false, "تصویر برای مقاله")), element("button", {
    "className": "btn btn-success mt-3",
    "onClick": $event => {
      ctx.sendMsg?.($event);
    }
  }, false, "ارسال مقاله"))))), props, options);
}
