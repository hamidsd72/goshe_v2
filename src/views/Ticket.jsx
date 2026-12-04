// Migrated from views/Ticket.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, asset, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'TicketPage',
  data() {
    return {
      items: '',
      btn: 'ارسال پیام به پشتیبان',
      subject: '',
      content: '',
      baner: '',
      id: null,
      count: true
    };
  },
  mounted() {
    this.$store.state.filter = false;
    axios.get('api/auth/users/me/').then(response => {
      this.id = response.data.id;
      axios.get(`ticket/?userId=${response.data.id}`).then(response => {
        if (response.data.results.length) {
          this.count = false;
          this.items = response.data.results;
        }
      }).catch(e => void 0);
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    processFile(event) {
      axios.get('api/auth/users/me/').then(response => {
        var currentdate = new Date();
        var datetime = currentdate.getFullYear() + '' + currentdate.getMonth() + '' + currentdate.getDay() + '' + currentdate.getHours() + '' + currentdate.getMinutes() + '' + currentdate.getSeconds();
        let file = event.target.files[0];
        let custom = file.slice(0, file.size);
        this.baner = new File([custom], `${response.data.id}-${datetime}-${file.name}`);
      });
    },
    send() {
      if (this.subject.length > 5 && this.content.length > 5) {
        this.btn = '...در حال ارسال';
        axios.get('api/auth/users/me/').then(response => {
          const fd = new FormData();
          if (this.baner) {
            fd.append('baner', this.baner, this.baner.name);
          }
          fd.append('userId', response.data.id);
          fd.append('subject', this.subject);
          fd.append('content', this.content);
          axios.post('ticket/', fd).then(response => {
            void 0;
            this.subject = '';
            this.content = '';
            this.baner = '';
            alert('.پیام ارسال شد');
            location.reload();
          }).catch(e => {
            void 0;
            alert('در ورود اطلاعات مشگلی وجود دارد');
          });
        }).catch(e => void 0);
      } else {
        alert('عنوان و بدنه تیکت حداقل ۵ کاراکتر باشد');
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "ticket container text-dark pt-lg-5"
  }, false, element("div", {
    "className": "card rounded bg-white mb-4"
  }, false, element("div", {
    "className": "card-header bg-white"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col text-right my-auto"
  }, false, element("button", {
    "type": "button",
    "className": "btn btn-primary",
    "data-toggle": "modal",
    "data-target": "#exampleModal"
  }, false, "ارسال پیام")), element("div", {
    "className": "col-auto text-left"
  }, false, element("a", {
    "href": "tel:02162999042",
    "className": "btn btn-outline-info"
  }, false, "تماس با پشتیبان")), element("div", {
    "className": "col-auto"
  }, false, element("div", {
    "className": "d-none d-lg-block"
  }, false, element(resolve(options, "router-link"), {
    "to": "/dashboard",
    "className": "btn btn-danger"
  }, true, element("i", {
    "className": "fa fa-close"
  }, false)))))), ctx.items && ctx.items.length ? element("div", {
    "className": "card-body bg-white"
  }, false, list(ctx.items, item => element("div", {
    "key": item.id,
    "className": "rounded mb-4 p-3"
  }, false, item.userId ? element("div", {
    "className": "row text-right"
  }, false, element("div", {
    "className": "col rounded"
  }, false, element("h1", {
    "className": "medium"
  }, false, text(item.subject)), element("p", {
    "className": "m-0"
  }, false, text(item.content)), item.baner ? element("a", {
    "href": item.baner,
    "className": "mr-5",
    "target": "_blank"
  }, false, "مشاهده تصویر الحاقی") : null, element("div", {
    "className": "text-left"
  }, false, text(item.jpublish))), element("div", {
    "className": "col-auto"
  }, false, item.userId && item.userId.avatar ? element("img", {
    "src": item.userId.avatar,
    "className": "img-circle rounded-circle",
    "alt": item.userId
  }, false) : element("img", {
    "src": asset('@/assets/banner3.jpg'),
    "className": "img-circle rounded-circle",
    "alt": item.userId
  }, false))) : element("div", {
    "className": "row text-left"
  }, false, element("div", {
    "className": "col-auto"
  }, false, element("img", {
    "src": asset('@/assets/phone.png'),
    "className": "img-circle rounded-circle",
    "alt": "گوش شنوا"
  }, false)), element("div", {
    "className": "col rounded text-right"
  }, false, element("h1", {
    "className": "medium pt-2 pr-2"
  }, false, text(item.subject)), element("p", {
    "className": "m-0"
  }, false, text(item.content)), item.baner ? element("a", {
    "href": item.baner,
    "target": "_blank"
  }, false, "مشاهده تصویر الحاقی") : null, element("div", {
    "className": "text-left"
  }, false, text(item.jpublish))))))) : null, element("div", {
    "className": "modal fade",
    "id": "exampleModal",
    "tabIndex": "-1",
    "role": "dialog",
    "aria-labelledby": "exampleModalLabel",
    "aria-hidden": "true"
  }, false, element("div", {
    "className": "modal-dialog",
    "role": "document"
  }, false, element("div", {
    "className": "modal-content"
  }, false, element("div", {
    "className": "modal-header"
  }, false, element("h6", {
    "className": "modal-title",
    "id": "exampleModalLabel"
  }, false, "ارسال پیام"), element("button", {
    "type": "button",
    "className": "close",
    "data-dismiss": "modal",
    "aria-label": "Close"
  }, false, element("span", {
    "aria-hidden": "true"
  }, false, "×"))), element("div", {
    "className": "modal-body"
  }, false, element("input", {
    "type": "text",
    "className": "form-control text-center",
    "placeholder": "موضوع تیکت",
    "__model": {
      value: ctx.subject,
      set: $eventValue => {
        ctx.subject = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), element("textarea", {
    "className": "form-control text-center",
    "rows": "10",
    "placeholder": "توضیحات تیکت",
    "__model": {
      value: ctx.content,
      set: $eventValue => {
        ctx.content = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "modal-footer"
  }, false, element("div", {
    "className": "btn btn-secondary btn-file"
  }, false, " الحاق تصویر ", element("input", {
    "type": "file",
    "accept": "image/*",
    "onChange": $event => {
      ctx.processFile($event);
    }
  }, false)), ctx.btn == '...در حال ارسال' ? element("button", {
    "className": "btn btn-success mr-4",
    "disabled": true
  }, false, "...در حال ارسال") : element("button", {
    "className": "btn btn-success mr-4",
    "onClick": $event => {
      ctx.send?.($event);
    }
  }, false, "ارسال پیام")))))))), props, options);
}
