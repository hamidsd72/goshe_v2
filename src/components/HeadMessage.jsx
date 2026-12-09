// Migrated from components/HeadMessage.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, classes, resolve, asset, inheritAttrs } from '@/migration/runtime.jsx';
import { paginatedResults } from "@/utils/apiTransport.js";
import axios from 'axios';
const defaultAvatar = asset('@/assets/default-avatar.svg');
const options = {
  name: 'HeadMessage',
  props: {
    item: null,
    author: null
  },
  data() {
    return {
      user: '',
      myUser: '',
      today: '',
      counter: 0,
      meUnmber: '',
      numbers: '',
      number: null
    };
  },
  methods: {
    time(item) {
      switch (new Date().getDay()) {
        case 0:
          this.today = item.twoDay;
          break;
        case 1:
          this.today = item.treeDay;
          break;
        case 2:
          this.today = item.fourDay;
          break;
        case 3:
          this.today = item.fiveDay;
          break;
        case 4:
          this.today = item.sixDay;
          break;
        case 5:
          this.today = item.sevenDay;
          break;
        case 6:
          this.today = item.oneDay;
          break;
      }
      let getHour = new Date().getHours();
      let getMinute = new Date().getMinutes();
      let start = this.today.split(',')[0];
      let end = this.today.split(',')[1];
      let startHour = start.split(':')[0];
      let endHour = end.split(':')[0];
      let startMinu = start.split(':')[1];
      let endMinu = end.split(':')[1];
      if (this.author.services) {
        if (startHour < getHour) {
          if (endHour > getHour) {
            return true;
          } else if (endHour == getHour) {
            if (endMinu > getMinute) {
              return true;
            }
          }
        } else if (startHour == getHour) {
          if (startMinu < getMinute) {
            if (endHour > getHour) {
              return true;
            } else if (endHour == getHour) {
              if (endMinu < getMinute) {
                return true;
              }
            }
          }
        }
      }
      return false;
    },
    findAuthor(id, first_name, last_name) {
      axios.get(`createauthor/?userId=${id}`).then(response => this.$router.push(`/profile/${response.data.results[0].id}/${first_name}${last_name}`));
    },
    call(userId, mobile) {
      axios.post('call_create/', {
        "userNember": mobile,
        "userIdAuthor": userId
      }).then(response => alert("وضعیت مکالمه : " + response.data.type + " موجودی اولیه : " + response.data.FirstCredit + " هزینه هر دقیقه مشاوره : " + response.data.AmountPerMin)).catch(e => alert(e.response.data.msg));
    },
    num2fa(element) {
      let faNum = '';
      element = String(element);
      for (var i = 0; i < element.length; i++) {
        switch (element[i]) {
          case '1':
            faNum = faNum + '۱';
            break;
          case '2':
            faNum = faNum + '۲';
            break;
          case '3':
            faNum = faNum + '۳';
            break;
          case '4':
            faNum = faNum + '۴';
            break;
          case '5':
            faNum = faNum + '۵';
            break;
          case '6':
            faNum = faNum + '۶';
            break;
          case '7':
            faNum = faNum + '۷';
            break;
          case '8':
            faNum = faNum + '۸';
            break;
          case '9':
            faNum = faNum + '۹';
            break;
          case '0':
            faNum = faNum + '۰';
            break;
          default:
            faNum = faNum + element[i];
            break;
        }
      }
      return faNum;
    }
  },
  mounted() {
    axios.get('/api/auth/users/me/').then(response => {
      this.myUser = response.data.id;
      this.meUnmber = response.data.username;
    });
    if (!Number.isInteger(this.item.unread_count)) {
      axios.post('newestFromUserMessage/', {
        userId: this.item.followId.id
      }).then(response => this.counter = response.data.messageNotSee).catch(() => {});
    }
    axios.get('numbers/').then(response => {
      this.numbers = paginatedResults(response);
    }).catch(() => {
      this.numbers = [];
    });
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  const unreadCount = ctx.item.unread_count ?? ctx.counter;
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "connection-component card mb-0 mt-4"
  }, false, element("div", {
    "className": "card-body bg-light"
  }, false, element("div", {
    "className": "connection-component-avatar"
  }, false, element("div", {
    "className": classes(["text-right", unreadCount > 0 ? 'text-success' : 'text-secondary'])
  }, false, "پیام ", text(ctx.num2fa(unreadCount)), " جدید"), ctx.item.followId.avatar ? element("img", {
    "src": ctx.item.followId.avatar,
    "alt": ctx.item.followId.id,
    "className": "img-circle rounded-circle img-border-glass"
  }, false) : element("img", {
    "src": defaultAvatar,
    "alt": ctx.item.followId.id,
    "className": "img-circle rounded-circle img-border-glass"
  }, false)), element("div", {
    "className": "details"
  }, false, ctx.myUser == ctx.item.requestUser ? element("div", {}, false, element("button", {
    "className": "btn btn-link mt-1",
    "onClick": () => {
      ctx.findAuthor(ctx.item.followId.id, ctx.item.followId.first_name, ctx.item.followId.last_name);
    }
  }, false, " پروفایل ", text(ctx.item.followId.first_name + ' ' + ctx.item.followId.last_name)), element("div", {
    "className": "row pt-2"
  }, false, ctx.author & ctx.author.visit_type == 'b' || 'c' ? element("div", {
    "className": "col"
  }, false, ctx.author && ctx.time(ctx.author) ? element("div", {}, false, ctx.numbers.length ? element("button", {
    "type": "button",
    "className": "btn btn-sm btn-success redu20",
    "data-toggle": "modal",
    "data-target": "#callModal",
    "onClick": () => {
      ctx.$store.state.file = ctx.item;
    }
  }, false, "مشاوره تلفنی") : element("a", {
    "href": "#",
    "className": "btn btn-sm btn-success redu20",
    "onClick": () => {
      ctx.call(ctx.item.followId.id, ctx.meUnmber);
    }
  }, false, "مشاوره تلفنی")) : element("div", {
    "className": "btn btn-sm btn-danger redu20"
  }, false, "مشاوره تلفنی")) : null, ctx.author && ctx.author.visit_type == 'b' || 'm' ? element("div", {
    "className": "col"
  }, false, element(resolve(options, "router-link"), {
    "className": "btn btn-sm btn-primary redu20",
    "to": {
      name: 'ShowConnection',
      params: {
        id: ctx.item.followId.id,
        requestUser: ctx.item.requestUser
      }
    }
  }, true, " مشاوره متنی ")) : null)) : element("div", {
    "className": "col mt-3"
  }, false, element("h6", {
    "className": "mb-3"
  }, false, text(`${ctx.item.followId.first_name} ${ctx.item.followId.last_name || 'نام کاربر واردنشده'}`)), ctx.item.followId.first_name && ctx.item.followId.last_name ? element("div", {}, false, element(resolve(options, "router-link"), {
    "to": {
      name: 'ShowConnection',
      params: {
        id: ctx.item.followId.id,
        requestUser: ctx.item.requestUser
      }
    },
    "className": "btn btn-sm btn-primary redu20"
  }, true, ctx.item.followId.first_name == 'علی' && ctx.item.followId.last_name == 'ناییج' ? element("span", {
    "className": "text-success"
  }, false, " مدیر گوش شنوا ") : element("span", {
    "className": "text-white"
  }, false, "کاربر درخواست کننده"))) : element(resolve(options, "router-link"), {
    "to": {
      name: 'ShowConnection',
      params: {
        id: ctx.item.followId.id,
        requestUser: ctx.item.requestUser
      }
    },
    "className": "btn btn-sm btn-primary redu20"
  }, true, "کاربر درخواست کننده"))))), element("div", {
    "className": "modal text-dark",
    "id": "callModal"
  }, false, element("div", {
    "className": "modal-dialog mt-5 text-center"
  }, false, element("div", {
    "className": "modal-content"
  }, false, ctx.$store.state.file.followId ? element("div", {
    "className": "p-3 bg-violet text-light"
  }, false, element("h5", {
    "className": "text-right m-2"
  }, false, "تماس با ", text(String([ctx.$store.state.file.followId.first_name, ctx.$store.state.file.followId.last_name].join(' '))))) : null, element("div", {
    "className": "modal-body"
  }, false, element("div", {
    "className": "m-3"
  }, false, element("button", {
    "className": "btn text-light btn-block",
    "style": "background-color: #3c0b64;",
    "onClick": () => {
      ctx.number = ctx.meUnmber;
    }
  }, false, "استفاده از شماره : ", text(ctx.meUnmber))), ctx.numbers.length ? element("div", {
    "className": "pr-3 pl-3"
  }, false, list(ctx.numbers, num => element("div", {
    "key": num.id
  }, false, element("button", {
    "className": "btn text-light btn-block mb-3",
    "style": "background-color: #3c0b64;",
    "onClick": () => {
      ctx.number = num.number;
    }
  }, false, "استفاده از شماره : ", text(num.subject))))) : null, ctx.number ? element("h6", {}, false, "تماس از شماره ", element("span", {}, false, text(String(ctx.number)))) : element("h6", {}, false, "یک شماره انتخاب کنید")), ctx.$store.state.file.userId ? element("div", {
    "className": "modal-footer row"
  }, false, element("div", {
    "className": "col text-left"
  }, false, element("button", {
    "type": "button",
    "className": "btn btn-danger",
    "data-dismiss": "modal"
  }, false, "انصراف")), element("div", {
    "className": "col text-right"
  }, false, !ctx.number ? element("button", {
    "className": "btn text-light",
    "style": "background-color: #3c0b64;",
    "disabled": true
  }, false, "مشاوره تلفنی") : element("button", {
    "className": "btn text-light",
    "style": "background-color: #3c0b64;",
    "onClick": () => {
      ctx.call(ctx.$store.state.file.followId.id, String(ctx.number));
    }
  }, false, "مشاوره تلفنی"))) : null)))), props, options);
}
