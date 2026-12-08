// Migrated from components/Messsage.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, asset, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const defaultAvatar = asset('@/assets/default-avatar.svg');
const options = {
  name: 'Message',
  props: {
    me: '',
    items: {},
    sendbtn: '',
    amount: 0,
    next: '',
    previous: ''
  },
  mounted() {
    axios.post('completedMessage/', {
      userId: this.$route.params.id
    }).then(response => void 0);
  },
  data() {
    return {
      content: '',
      attach: '',
      price: '',
      send: true,
      msgSendBtn: 'ارسال پیام',
      isAuthor: 'author',
      attachName: ''
    };
  },
  methods: {
    processFile(event) {
      var currentdate = new Date();
      var datetime = currentdate.getFullYear() + '' + currentdate.getMonth() + '' + currentdate.getDay() + '' + currentdate.getHours() + '' + currentdate.getMinutes() + '' + currentdate.getSeconds();
      $("[data-bs-dismiss=modal]").trigger({
        type: "click"
      });
      let file = event.target.files[0];
      let custom = file.slice(0, file.size);
      this.attachName = file.name;
      this.attach = new File([custom], `${this.me}-${this.$route.params.id}-${this.items.length}-${datetime}-${file.name}`);
    },
    sendMsg() {
      this.msgSendBtn = '...در حال ارسال';
      if (this.content.length > 9) {
        axios.get('/api/auth/users/me/').then(response => {
          if (this.me) {
            this.isAuthor = 'notAuthor';
            axios.get(`amount-user/${response.data.id}/`).then(response => {
              if (response.data.amount >= this.me.msg_price) {
                this.price = response.data.amount - this.me.msg_price;
                localStorage.setItem("amount", response.data.amount);
                this.$store.state.amount = response.data.amount;
                if (this.price < this.me.msg_price) {
                  this.send = false;
                }
              }
            });
          }
          const fd = new FormData();
          if (this.attach) {
            fd.append('attach', this.attach, this.attach.name);
          }
          fd.append('userId', response.data.id);
          fd.append('sendTo', this.$route.params.id);
          fd.append('content', this.content);
          fd.append('isAuthor', this.isAuthor);
          fd.append('amount', this.amount);
          axios.post('/send_massege/', fd).then(response => {
            void 0;
            this.content = '';
            this.attach = '';
            this.msgSendBtn = true;
          }).catch(e => void 0);
        });
      } else {
        alert('برای ارسال پیام حداقل ۱۰ کاراکتر نیاز است');
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {}, false, element("div", {
    "className": "col-xl-10 col-lg-11 mx-auto p-2 bg-violet redu20"
  }, false, element(resolve(options, "router-link"), {
    "to": "/connection",
    "className": "float-left ml-4 mt-4 text-light"
  }, true, "برگشت"), element("div", {
    "className": "selected-user text-light text-center"
  }, false, " شما ", text(`${ctx.items.length} `), " پیام دارید "), element("div", {
    "className": "chat-container"
  }, false, element("div", {
    "style": "overflow: auto;max-height: 500px;"
  }, false, list(ctx.items, i => element("ul", {
    "className": "chat-box chatContainerScroll",
    "key": i.id
  }, false, i.userId.id == ctx.$route.params.id ? element("li", {
    "className": "chat-right"
  }, false, element("div", {
    "className": "chat-hour text-light"
  }, false, text(i.created_at.substr(0, 10) + ',' + i.created_at.substr(11, 5))), element("div", {
    "className": "chat-text"
  }, false, text(i.content), element("br", {}, false), i.attach ? element("a", {
    "href": i.attach,
    "target": "_blank"
  }, false, "مشاهده پیوست") : null), element("div", {
    "className": "chat-avatar"
  }, false, i.userId.avatar ? element("img", {
    "src": i.userId.avatar,
    "alt": "Retail Admin"
  }, false) : element("img", {
    "src": defaultAvatar,
    "alt": "Retail Admin"
  }, false), i.userId.first_name == 'علی' && i.userId.last_name == 'ناییج' ? element("div", {
    "className": "chat-name text-success"
  }, false, "مدیر گوش شنوا") : element("div", {
    "className": "chat-name"
  }, false, text(`${i.userId.first_name} ${i.userId.last_name}`)))) : element("li", {
    "className": "chat-left"
  }, false, element("div", {
    "className": "chat-avatar"
  }, false, i.userId.avatar ? element("img", {
    "src": i.userId.avatar,
    "alt": "Retail Admin"
  }, false) : element("img", {
    "src": defaultAvatar,
    "alt": "Retail Admin"
  }, false), i.userId.first_name == 'علی' && i.userId.last_name == 'ناییج' ? element("div", {
    "className": "chat-name text-success"
  }, false, "مدیر گوش شنوا") : element("div", {
    "className": "chat-name"
  }, false, text(`${i.userId.first_name} ${i.userId.last_name}`))), element("div", {
    "className": "chat-text"
  }, false, text(i.content), element("br", {}, false), i.attach ? element("a", {
    "href": i.attach,
    "target": "_blank"
  }, false, "مشاهده پیوست") : null), element("div", {
    "className": "chat-hour text-light"
  }, false, text(i.created_at.substr(0, 10) + ',' + i.created_at.substr(11, 5))))))), !ctx.sendbtn | !ctx.send ? element("div", {}, false, element(resolve(options, "router-link"), {
    "className": "text-light",
    "to": "/transaction/create"
  }, true, "ابتدا حساب خود را شارژ کنید")) : element("div", {
    "className": "form-group mt-3 mb-0 row"
  }, false, element("div", {
    "className": "col-2 col-lg-1 btn btn-block btn-light btn-file pt-4",
    "style": "color: #3c0b64"
  }, false, element("svg", {
    "xmlns": "http://www.w3.org/2000/svg",
    "width": "24",
    "height": "24",
    "fill": "currentColor",
    "className": "bi bi-paperclip",
    "viewBox": "0 0 16 16"
  }, false, element("path", {
    "d": "M4.5 3a2.5 2.5 0 0 1 5 0v9a1.5 1.5 0 0 1-3 0V5a.5.5 0 0 1 1 0v7a.5.5 0 0 0 1 0V3a1.5 1.5 0 1 0-3 0v9a2.5 2.5 0 0 0 5 0V5a.5.5 0 0 1 1 0v7a3.5 3.5 0 1 1-7 0V3z"
  }, false)), element("input", {
    "type": "file",
    "className": "custom-file-input",
    "accept": "image/*",
    "onChange": $event => {
      ctx.processFile($event);
    }
  }, false)), element("div", {
    "className": "col"
  }, false, element("textarea", {
    "className": "form-control text-right",
    "rows": "2",
    "placeholder": "تایپ متن برای ارسال",
    "__model": {
      value: ctx.content,
      set: $eventValue => {
        ctx.content = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-2 col-lg-1 bg-white rounded text-center"
  }, false, ctx.msgSendBtn == 'ارسال پیام' ? element("button", {
    "className": "btn btn-block mt-3",
    "style": "color: #3c0b64",
    "onClick": () => {
      ctx.sendMsg();
    }
  }, false, element("svg", {
    "xmlns": "http://www.w3.org/2000/svg",
    "width": "24",
    "height": "24",
    "fill": "currentColor",
    "className": "bi bi-send-fill",
    "viewBox": "0 0 16 16"
  }, false, element("path", {
    "fillRule": "evenodd",
    "d": "M15.964.686a.5.5 0 0 0-.65-.65L.767 5.855H.766l-.452.18a.5.5 0 0 0-.082.887l.41.26.001.002 4.995 3.178 3.178 4.995.002.002.26.41a.5.5 0 0 0 .886-.083l6-15Zm-1.833 1.89.471-1.178-1.178.471L5.93 9.363l.338.215a.5.5 0 0 1 .154.154l.215.338 7.494-7.494Z"
  }, false))) : null), ctx.attachName ? element("div", {
    "className": "col-12 text-light small"
  }, false, text(`به پیام شما الحاق شد ${ctx.attachName} : تصویر با نام`)) : null))))), props, options);
}
