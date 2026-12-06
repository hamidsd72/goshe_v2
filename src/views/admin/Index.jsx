// Migrated from views/admin/Index.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, asset, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
import Logs from "@/components/Logs.jsx";
const options = {
  name: 'AdminIndex',
  components: {
    Logs
  },
  data() {
    return {
      p_tickets: '',
      n_tickets: '',
      tickets: '',
      p_authors: '',
      n_authors: '',
      authors: '',
      messages: '',
      p_messages: '',
      n_messages: '',
      logs: '',
      access: '',
      userId: '',
      cat: '',
      subject: null,
      content: null,
      baner: null,
      btn: 'ارسال پاسخ',
      findAuthors: '',
      username: '',
      numberToCall: ''
    };
  },
  mounted() {
    this.$store.state.filter = false;
    this.$store.state.section = 'admin';
    axios.get('/api/auth/users/me/').then(response => {
      axios.get(`amount-user/${response.data.id}/`).then(response => this.access = response.data).catch(e => void 0);
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    findAuthor() {
      this.findAuthors = [];
      axios.post('adminFindAuthorByUsername/', {
        username: this.username
      }).then(response => this.findAuthors = response.data);
    },
    lastDays(days) {
      if (this.$store.state.section == 'tickets') {
        axios.get(`admin-view-ticket/?lastday=${days}`).then(response => {
          this.tickets = response.data.results;
          this.p_tickets = response.data.previous;
          this.n_tickets = response.data.next;
        });
      } else if (this.$store.state.section == 'authors') {
        axios.get(`adminuserauthor/?lastday=${days}`).then(response => {
          this.authors = response.data.results;
          this.p_authors = response.data.previous;
          this.n_authors = response.data.next;
        });
      } else if (this.$store.state.section == 'messages') {
        axios.get(`message/?lastday=${days}`).then(response => {
          this.messages = response.data.results;
          this.p_messages = response.data.previous;
          this.n_messages = response.data.next;
        });
      }
    },
    sections(section) {
      this.$store.state.section = section;
      if (section == 'tickets') {
        axios.get('admin-view-ticket/').then(response => {
          this.tickets = response.data.results;
          this.p_tickets = response.data.previous;
          this.n_tickets = response.data.next;
        });
      } else if (section == 'authors') {
        axios.get('adminuserauthor/?status=0').then(response => {
          this.authors = response.data.results;
          this.p_authors = response.data.previous;
          this.n_authors = response.data.next;
        });
        axios.get('category/').then(response => {
          this.cat = response.data.results;
        });
      } else if (section == 'messages') {
        axios.get('message/?lastday=7').then(response => {
          this.messages = response.data.results;
          this.p_messages = response.data.previous;
          this.n_messages = response.data.next;
        });
      } else if (section == 'Accounts') {
        axios.post('admincallAndMessageLog/').then(response => {
          this.logs = response.data;
        });
      }
    },
    answer(item) {
      this.userId = item;
      this.subject = `پاسخ به موضوع : ${item.subject}`;
    },
    processFile(event) {
      var currentdate = new Date();
      var datetime = currentdate.getFullYear() + '' + currentdate.getMonth() + '' + currentdate.getDay() + '' + currentdate.getHours() + '' + currentdate.getMinutes() + '' + currentdate.getSeconds();
      let file = event.target.files[0];
      let custom = file.slice(0, file.size);
      this.baner = new File([custom], `admin-${datetime}-${file.name}`);
    },
    sendMsg() {
      if (this.subject.length > 5 && this.content.length > 5) {
        this.btn = '...در حال ارسال';
        const fd = new FormData();
        if (this.baner) {
          fd.append('baner', this.baner, this.baner.name);
        }
        fd.append('sendTo', this.userId.userId);
        fd.append('subject', this.subject);
        fd.append('content', this.content);
        axios.post('admin-view-ticket/', fd).then(response => {
          void 0;
          this.subject = '';
          this.content = '';
          this.baner = '';
          alert('.پیام ارسال شد');
        }).catch(e => {
          void 0;
        });
        axios.get(`my-user/${this.userId.userId}/`).then(response => {
          axios.post('SendAdminMsgToUser/', {
            bodyId: "72809",
            username: response.data.username,
            param: String(`پاسخ به تیکت شماره ${this.userId.id}`)
          }).then(response => alert(response.data.msg, response.data.errors));
        });
        axios.post('admin-ticket/', {
          userId: this.userId.userId
        }).then(response => {
          void 0;
          location.reload();
        });
      } else {
        alert('عنوان و بدنه تیکت حداقل ۵ کاراکتر باشد');
      }
    },
    completedMsg() {
      axios.post('admin-ticket/', {
        userId: this.userId.userId
      }).then(response => {
        void 0;
        location.reload();
      });
    },
    authSwitchPage(link) {
      axios.get(`${link}`).then(response => {
        this.authors = response.data.results;
        this.p_authors = response.data.previous;
        this.n_authors = response.data.next;
      });
    },
    tickSwitchPage(link) {
      axios.get(`${link}`).then(response => {
        this.tickets = response.data.results;
        this.p_tickets = response.data.previous;
        this.n_tickets = response.data.next;
      });
    },
    msgSwitchPage(link) {
      axios.get(`${link}`).then(response => {
        this.messages = response.data.results;
        this.p_messages = response.data.previous;
        this.n_messages = response.data.next;
      });
    },
    categoreis(category) {
      let list = [];
      for (let index = 0; index < this.cat.length; index++) {
        if (category.includes(this.cat[index].id)) {
          list.push(this.cat[index].title);
        }
      }
      return list;
    },
    call(number) {
      void 0;
      axios.get('/api/auth/users/me/').then(response => {
        axios.post('/adminCallCreate/', {
          myMobile: String(response.data.username),
          username: String(this.numberToCall)
        }).then(response => {
          void 0;
          alert(response.data);
        }).catch(e => alert(e.response.data));
      });
    },
    toAuthor(userId) {
      const userPath = `/admin/user/${userId}`;
      axios.get(`userauthor/?userId=${userId}`).then(response => {
        const authorId = response.data.results?.[0]?.id;
        this.$router.push(authorId == null ? userPath : `/admin/user-author/${authorId}`);
      }, () => this.$router.push(userPath));
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, ctx.access.is_superuser ? element("div", {
    "className": "admin"
  }, false, element("div", {
    "className": "modal",
    "id": "myModal"
  }, false, element("div", {
    "className": "modal-dialog modal-xl"
  }, false, element("div", {
    "className": "modal-content"
  }, false, element("div", {
    "className": "modal-header"
  }, false, element("h6", {
    "className": "modal-title"
  }, false, "پاسخ به کاربر", text(ctx.userId.userId)), element("button", {
    "type": "button",
    "className": "close",
    "data-dismiss": "modal"
  }, false, "×")), element("div", {
    "className": "modal-body"
  }, false, element("div", {
    "className": "form-group"
  }, false, element("input", {
    "type": "text",
    "className": "form-control text-center",
    "placeholder": "عنوان پیام",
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
  }, false, element("textarea", {
    "className": "form-control text-center",
    "rows": "3",
    "placeholder": "توضیحات پیام",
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
  }, false, element("div", {
    "className": "custom-file text-left"
  }, false, element("input", {
    "type": "file",
    "className": "custom-file-input",
    "accept": "image/*",
    "onChange": $event => {
      ctx.processFile($event);
    }
  }, false), element("label", {
    "className": "custom-file-label text-center",
    "htmlFor": "customFile"
  }, false, "اگر الحاق دارد, اینجا کلیک کنید")))), element("div", {
    "className": "modal-footer row"
  }, false, element("div", {
    "className": "col"
  }, false, element("button", {
    "className": "btn btn-danger",
    "onClick": () => {
      ctx.completedMsg();
    }
  }, false, "نادیده گرفتن")), element("div", {
    "className": "col"
  }, false, element("button", {
    "className": "btn text-light",
    "style": "background-color: #3c0b64;",
    "onClick": () => {
      ctx.sendMsg();
    }
  }, false, text(ctx.btn))))))), element("div", {
    "className": "d-none d-lg-block"
  }, false, element("button", {
    "className": "btn btn-warning text-light fixed-bottom ml-5 mb-5",
    "onClick": () => {
      ctx.$store.state.section = 'admin';
    }
  }, false, "برگشت به منو")), element("div", {
    "className": "d-lg-none"
  }, false, element("button", {
    "className": "btn btn-warning text-light fixed-top",
    "onClick": () => {
      ctx.$store.state.section = 'admin';
    }
  }, false, "برگشت به منو")), element("div", {
    "className": "text-right pb-3 pt-lg-4"
  }, false, element("button", {
    "className": "btn btn-outline-secondary",
    "onClick": () => {
      ctx.lastDays(7);
    }
  }, false, "هفته گذشته"), element("button", {
    "className": "btn btn-outline-secondary",
    "onClick": () => {
      ctx.lastDays(30);
    }
  }, false, "ماه گذشته")), element("div", {
    "className": "p-lg-5 text-light text-right"
  }, false, ctx.$store.state.section == 'admin' ? element("div", {
    "className": "col-lg-4 col-11 mx-auto shadow redu20 bg-violet p-3 p-lg-5"
  }, false, element(resolve(options, "router-link"), {
    "to": "/admin/accounting",
    "className": "btn btn-block btn-light"
  }, true, "محاسبات کارکرد مشاوران"), element("hr", {}, false), element("button", {
    "className": "btn btn-block btn-light",
    "onClick": () => {
      ctx.sections('authors');
    }
  }, false, "رفتن به مدیریت مشاوران"), element("hr", {}, false), element("button", {
    "className": "btn btn-block btn-light",
    "onClick": () => {
      ctx.sections('tickets');
    }
  }, false, "رفتن به مدیریت تیکت ها"), element("hr", {}, false), element("button", {
    "className": "btn btn-block btn-light",
    "onClick": () => {
      ctx.sections('messages');
    }
  }, false, "رفتن به مدیریت پیام ها"), element("hr", {}, false), element("button", {
    "className": "btn btn-block btn-light",
    "onClick": () => {
      ctx.sections('Accounts');
    }
  }, false, "رفتن به مدیریت هزینه ها"), element("hr", {}, false), element("button", {
    "className": "btn btn-block btn-light",
    "onClick": () => {
      ctx.sections('dials');
    }
  }, false, "تماس با کاربران")) : ctx.$store.state.section == 'dials' ? element("div", {
    "className": "violet col-lg-6 mx-auto"
  }, false, element("div", {
    "className": "col-12"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-6 col-lg-4"
  }, false, element("button", {
    "className": "bg-violet text-light p-2 pr-4 pl-4 border",
    "style": "border-radius: 10px;",
    "onClick": () => {
      ctx.call();
    }
  }, false, "تماس")), element("div", {
    "className": "col"
  }, false, element("input", {
    "type": "number",
    "placeholder": "شماره رو وارد کن بعد اینتر بزن",
    "className": "form-control",
    "__model": {
      value: ctx.numberToCall,
      set: $eventValue => {
        ctx.numberToCall = $eventValue;
      },
      number: false
    },
    "__inputType": "number"
  }, false))))) : ctx.$store.state.section == 'tickets' ? element("div", {
    "className": "text-dark"
  }, false, list(ctx.tickets, item => element("div", {
    "key": item.id
  }, false, item.userId ? element("div", {
    "className": "row text-right"
  }, false, element("div", {
    "className": "col-lg-10 col-9 border shadow redu-left mt-2 mb-3"
  }, false, element("h1", {
    "className": "medium pt-2 pr-2"
  }, false, element("button", {
    "className": "btn btn-light",
    "onClick": () => {
      ctx.toAuthor(item.userId);
    }
  }, false, text(item.subject), " - ", text(item.userId))), element("h2", {
    "className": "small"
  }, false, text(item.content)), item.baner ? element("a", {
    "href": item.baner,
    "className": "mr-5",
    "target": "_blank"
  }, false, "مشاهده تصویر الحاقی") : element("a", {
    "className": "mr-5",
    "target": "_blank"
  }, false)), element("div", {
    "className": "col-lg-2 col-3"
  }, false, element("a", {
    "href": "#"
  }, false, item.userId ? element("img", {
    "src": asset('@/assets/banner3.jpg'),
    "className": "float-left img-big-circle rounded-circle d-none d-lg-block",
    "alt": item.userId
  }, false) : null, item.userId ? element("img", {
    "src": asset('@/assets/banner3.jpg'),
    "className": "img-circle rounded-circle d-lg-none",
    "alt": item.userId
  }, false) : null)), element("div", {
    "className": "col"
  }, false, element("a", {
    "href": "#",
    "data-toggle": "modal",
    "data-target": "#myModal",
    "className": "border redu20 p-2 text-dark",
    "onClick": () => {
      ctx.answer(item);
    }
  }, false, "پاسخ دادن")), element("div", {
    "className": "col-8 mx-auto"
  }, false, text(item.jpublish))) : null)), element("div", {
    "className": "m-4 text-left"
  }, false, ctx.p_tickets ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": () => {
      ctx.tickSwitchPage(ctx.p_tickets);
    }
  }, false, "صفحه قبل") : null, ctx.n_tickets ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": () => {
      ctx.tickSwitchPage(ctx.n_tickets);
    }
  }, false, "صفحه بعد") : null)) : ctx.$store.state.section == 'authors' ? element("div", {
    "className": "text-dark"
  }, false, list(ctx.authors, item => element("div", {
    "key": item.id
  }, false, item ? element("div", {
    "className": "card"
  }, false, item.userId ? element("div", {
    "className": "card-header"
  }, false, "آی دی کاربری مشاور ", text(item.userId.id)) : null, item.userId ? element("div", {
    "className": "card-body row"
  }, false, element("div", {
    "className": "col col-lg text-left"
  }, false, element("img", {
    "src": item.userId.avatar,
    "alt": item.id,
    "className": "img img-big-circle"
  }, false)), element("div", {
    "className": "col col-lg-9 h6"
  }, false, text(item.userId.username), " : شماره موبایل مشاور ", element("br", {}, false), element("br", {}, false), " نام و نام خانوادگی مشاور : ", text(item.userId.first_name), text(item.userId.last_name), element("br", {}, false))) : null, element("div", {
    "className": "card-header"
  }, false, "آی دی مشاور ", text(item.id)), element("div", {
    "className": "card-body row"
  }, false, element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.shaba), " : شماره شبا"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.uid), " : شماره پروانه کسب"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.call_price), " : قیمت هر پیام"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.msg_price), " : قیمت هر دقیقه تماس"), element("div", {
    "className": "col-12"
  }, false, text(item.older), " : بایوگرافی"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.oneDay), " : روز اول"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.twoDay), " : روز دوم"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.treeDay), " : روز سوم"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.fourDay), " : روز جهارم"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.fiveDay), " : روز پنجم"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.sixDay), " : روز ششم"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.sevenDay), " : روز هفتم"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.visit_type), " : ویزیت"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.services), " : سرویس"), element("div", {
    "className": "col-6 col-lg-3 text-danger"
  }, false, text(item.status), " : تایید"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.certificate), " : مدرک"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(String(ctx.categoreis(item.category))), " : دسته ی فعالیت"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, text(item.created_at), " : تاریخ ثبت")), element("div", {
    "className": "card-footer"
  }, false, element("div", {
    "className": "row text-center m-lg-3"
  }, false, element("div", {
    "className": "col"
  }, false, element(resolve(options, "router-link"), {
    "to": `/admin/user-author/${item.id}`,
    "className": "border redu20 text-dark shadow p-2 pr-2 pl-2 pr-lg-5 pl-lg-5"
  }, true, "ویرایش اطلاعات مشاور")), element("div", {
    "className": "col"
  }, false, item.userId ? element(resolve(options, "router-link"), {
    "to": `/admin/user/${item.userId.id}`,
    "className": "border redu20 text-dark shadow p-2 pr-2 pl-2 pr-lg-5 pl-lg-5"
  }, true, "ویرایش اطلاعات کاربر") : null)))) : null)), element("div", {
    "className": "m-4 text-left"
  }, false, ctx.p_authors ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": () => {
      ctx.authSwitchPage(ctx.p_authors);
    }
  }, false, "صفحه قبل") : null, ctx.n_authors ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": () => {
      ctx.authSwitchPage(ctx.n_authors);
    }
  }, false, "صفحه بعد") : null)) : ctx.$store.state.section == 'messages' ? element("div", {
    "className": "text-dark"
  }, false, list(ctx.messages, item => element("div", {
    "key": item.id
  }, false, item.userId ? element("div", {
    "className": "card"
  }, false, element("div", {
    "className": "card-header"
  }, false, text([item.userId.id, item.userId.username, item.userId.first_name, item.userId.last_name])), element("div", {
    "className": "car-body row p-lg-3"
  }, false, element("div", {
    "className": "col col-lg-3 text-left"
  }, false, element("img", {
    "className": "img-circle",
    "src": item.userId.avatar,
    "alt": item.userId.username
  }, false)), element("div", {
    "className": "col"
  }, false, text(item.content), element("br", {}, false), item.attach ? element("a", {
    "href": item.attach
  }, false, "مشاهده پیوست") : null, element("br", {}, false), text(item.created_at)))) : null)), element("div", {
    "className": "m-4 text-left"
  }, false, ctx.p_messages ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": () => {
      ctx.msgSwitchPage(ctx.p_messages);
    }
  }, false, "صفحه قبل") : null, ctx.n_messages ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": () => {
      ctx.msgSwitchPage(ctx.n_messages);
    }
  }, false, "صفحه بعد") : null)) : ctx.$store.state.section == 'Accounts' ? element("div", {
    "className": "text-dark"
  }, false, element("div", {
    "className": "card text-dark"
  }, false, element("div", {
    "className": "card-header h4"
  }, false, "بخش حسابداری "), ctx.logs ? element("div", {
    "className": "card-body"
  }, false, element("div", {
    "className": "col-12 col-lg-6 mx-auto"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-3"
  }, false, element("button", {
    "className": "bg-violet text-light p-2 pr-4 pl-4 border",
    "style": "border-radius: 10px;",
    "onClick": () => {
      ctx.findAuthor();
    }
  }, false, "یافتن")), element("div", {
    "className": "col"
  }, false, element("input", {
    "id": "blah",
    "type": "text",
    "placeholder": "شماره به لاتین یا فامیلی",
    "className": "form-control",
    "__model": {
      value: ctx.username,
      set: $eventValue => {
        ctx.username = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), ctx.findAuthors ? element("div", {
    "className": "col-12"
  }, false, list(ctx.findAuthors, author => element("div", {
    "key": author.id,
    "className": "col-12"
  }, false, author ? element("div", {
    "className": "mt-3"
  }, false, element(resolve(options, "router-link"), {
    "to": `/admin/user-author/${author.id}`,
    "className": "text-dark"
  }, true, text(String([author.userId.username, author.userId.first_name || '', author.userId.last_name || ''].join(' '))))) : null))) : null)), element(resolve(options, "Logs"), {
    "logs": ctx.logs
  }, true)) : null)) : null)) : null), props, options);
}
