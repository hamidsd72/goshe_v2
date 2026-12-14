// Migrated from views/users/ShowConnection.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, asset, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const defaultAvatar = asset('@/assets/default-avatar.svg');
const options = {
  name: 'ShowConnection',
  data() {
    return {
      me: '',
      items: '',
      currentUserId: null,
      next: '',
      previous: '',
      sendbtn: true,
      amount: 0,
      content: '',
      attach: '',
      price: '',
      send: true,
      msgSendBtn: true,
      isAuthor: 'author',
      attachName: ''
    };
  },
  created() {
    axios.get(`userauthor/?userId=${this.$route.params.id}`).then(response => {
      if (response.data.results.length > 0) {
        this.me = response.data.results[0];
        if (this.$route.params.id != this.$route.params.requestUser) {
          this.amount = response.data.results[0].msg_price;
          axios.get('api/auth/users/me/').then(response => {
            axios.get(`amount-user/${response.data.id}/`).then(response => {
              if (response.data.amount < this.me.msg_price) {
                this.sendbtn = false;
              }
            });
          });
        }
      }
    }).catch(e => void 0);
    this.studentUpdate();
  },
  mounted() {
    axios.post('completedMessage/', {
      userId: this.$route.params.id
    }).then(response => void 0).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    switchPage(link) {
      axios.get(`${link}`).then(response => {
        this.items = response.data.results;
        this.next = response.data.previous;
        this.previous = response.data.next;
      });
    },
    studentUpdate: function () {
      if (this.$route.params.id) {
        axios.get('api/auth/users/me/').then(response => {
          this.currentUserId = response.data.id;
          axios.get(`message/?userId=${response.data.id}&followId=${this.$route.params.id}`).then(response => {
            this.items = response.data.results;
            this.next = response.data.next;
            this.previous = response.data.previous;
          }).catch(e => void 0);
        });
        this.$timeout(this.studentUpdate, 5000);
      }
    },
    processFile(event) {
      var currentdate = new Date();
      var datetime = currentdate.getFullYear() + '' + currentdate.getMonth() + '' + currentdate.getDay() + '' + currentdate.getHours() + '' + currentdate.getMinutes() + '' + currentdate.getSeconds();
      let file = event.target.files[0];
      if (!file) return;
      let custom = file.slice(0, file.size);
      this.attachName = file.name;
      this.attach = new File([custom], `${this.$route.params.id}-${this.$route.params.requestUser}-${this.items.length}-${datetime}-${file.name}`);
    },
    sendMsg() {
      this.msgSendBtn = false;
      if (this.content.length > 4) {
        axios.get('api/auth/users/me/').then(response => {
          if (this.$route.params.id != this.$route.params.requestUser) {
            this.isAuthor = 'notAuthor';
            axios.get(`amount-user/${response.data.id}/`).then(response => {
              if (response.data.amount >= this.me.msg_price * 10) {
                this.price = response.data.amount - this.me.msg_price * 10;
                localStorage.setItem("amount", this.price);
                this.$store.state.amount = this.price;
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
          fd.append('username', response.data.username);
          fd.append('userId', response.data.id);
          fd.append('sendTo', this.$route.params.id);
          fd.append('content', this.content);
          fd.append('isAuthor', this.isAuthor);
          fd.append('amount', this.amount);
          axios.post('send_massege/', fd).then(response => {
            void 0;
            this.content = '';
            this.attach = '';
            this.attachName = '';
            this.msgSendBtn = true;
            // SMS is handled by send_massege/.
            // axios.post('notification-for-users', {
            //   "userId": this.$route.params.id,
            //   "bodyId": "74630"
            // }).then(response => void 0).catch(e => void 0);
          }).catch(e => void 0);
        });
      } else {
        this.msgSendBtn = true;
        alert('برای ارسال پیام حداقل ۵ کاراکتر نیاز است');
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "ShowConnection container pt-lg-5"
  }, false, element("div", {
    "className": "bg-white p-3 rounded border ShowConnectionCard"
  }, false, element("div", {
    "className": "col-12 d-none d-lg-block text-right mb-4"
  }, false, element(resolve(options, "router-link"), {
    "to": "/connection",
    "className": "btn btn-secondary"
  }, true, "برگشتن")), ctx.items.length ? element("div", {
    "className": "selected-user text-light text-center"
  }, false, " تعداد ", text(`${ctx.items.length} `), " پیام در این گفتگو وجود دارد ") : element("div", {
    "className": "selected-user text-secondary text-center"
  }, false, "برای شروع یک پیام ارسال کنید"), list(ctx.items, message => {
    const sender = message.userId;
    const outgoing = sender?.id != null && String(sender.id) === String(ctx.currentUserId);
    const senderName = sender?.first_name;
    return (
      <div key={message.id} className="chat-box chatContainerScroll mb-4 col-12">
        <div className="col-lg-10 bg-light rounded px-2  " style={outgoing ? { marginLeft: 'auto' } : { marginRight: 'auto' }}>
          <div className={`row py-2 ${outgoing ? '' : 'flex-row-reverse'}`}>
            <div className="col-auto">
              <img className="img-sm-circle rounded-circle img-border-glass" src={sender?.avatar || defaultAvatar} alt="" />
              <p className='m-1 m-lg-2 fw-bolder'>{senderName === 'علی ناییج' ? 'مدیر گوش شنوا' : senderName || 'کاربر'}</p>
            </div>
            <div className="col text-right text-break" style={{ minWidth: 0 }}>
              <p className="m-0 text-end">{message.content}</p>
              {message.attach && (
                <a className="d-block mt-2" href={message.attach} target="_blank" rel="noopener noreferrer">
                  <img key={message.attach} src={message.attach} className="img-fluid rounded d-block" alt="تصویر پیوست"
                    onError={event => { event.currentTarget.hidden = true; event.currentTarget.classList.remove('d-block'); }} />
                  مشاهده پیوست
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }), ctx.previous || ctx.next ? element("div", {
    "className": "container text-right"
  }, false, ctx.previous ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": () => {
      ctx.switchPage(ctx.previous);
    }
  }, false, "صفحه قبل") : null, ctx.next ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": () => {
      ctx.switchPage(ctx.next);
    }
  }, false, "صفحه بعد") : null) : null, element("div", {
    "className": "col-12 p-2"
  }, false, !ctx.sendbtn | !ctx.send ? element("div", {}, false, element(resolve(options, "router-link"), {
    "to": "/transaction/create"
  }, true, "ابتدا حساب خود را شارژ کنید")) : element("div", {}, false, element("textarea", {
    "className": "form-control text-right",
    "rows": "4",
    "placeholder": "نوشتن پیام برای ارسال",
    "__model": {
      value: ctx.content,
      set: $eventValue => {
        ctx.content = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), element("div", {
    "className": "pt-3 text-right"
  }, false, ctx.msgSendBtn == true ? element("div", {
    "className": "btn btn-secondary btn-file ml-4"
  }, false, " الحاق تصویر ", element("input", {
    "type": "file",
    "className": "custom-file-input",
    "accept": "image/*",
    "onChange": $event => {
      ctx.processFile($event);
    }
  }, false)) : null, ctx.msgSendBtn == true ? element("button", {
    "className": "btn btn-success",
    "onClick": () => {
      ctx.sendMsg();
    }
  }, false, "ارسال پیام ") : element("button", {
    "className": "btn btn-success",
    "disabled": true
  }, false, "...ارسال")), ctx.attachName ? element("div", {
    "className": "pt-3 text-info"
  }, false, text(`به پیام شما الحاق شد ${ctx.attachName} : تصویر با نام`)) : null))))), props, options);
}
