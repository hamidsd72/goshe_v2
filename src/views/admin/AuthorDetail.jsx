// Migrated from views/admin/AuthorDetail.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'AdminPage',
  data() {
    return {
      access: '',
      item: '',
      cat: '',
      payback: 0,
      btn: 'ارسال پاسخ',
      logs: '',
      calls: '',
      messages: ''
    };
  },
  mounted() {
    this.$store.state.filter = false;
    axios.get('/api/auth/users/me/').then(response => {
      axios.get(`/amount-user/${response.data.id}/`).then(response => {
        this.access = response.data;
        axios.get(`adminuserauthor/${this.$route.params.id}/`).then(response => {
          this.item = response.data;
          axios.get(`AdminShowUserCall/?userId=${response.data.userId.id}`).then(response => this.calls = response.data.results).catch(e => void 0);
          axios.get(`AdminShowUserMessage/?userId=${response.data.userId.id}`).then(response => this.messages = response.data.results).catch(e => void 0);
          axios.post('admincallAndMessageLog/', {
            userId: response.data.userId.id
          }).then(response => this.logs = response.data).catch(e => void 0);
        }).catch(e => void 0);
        axios.get('/category/').then(response => {
          this.cat = response.data.results;
        }).catch(e => void 0);
      }).catch(e => void 0);
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    categoreis(category) {
      let list = [];
      for (let index = 0; index < this.cat.length; index++) {
        if (category.includes(this.cat[index].id)) {
          list.push(this.cat[index].title);
        }
      }
      return list;
    },
    update() {
      axios.patch(`adminauthor/${this.item.id}/`, {
        uid: this.item.uid,
        call_price: this.item.call_price,
        msg_price: this.item.msg_price,
        status: this.item.status,
        older: this.item.older,
        shaba: this.item.shaba,
        visit_type: this.item.visit_type,
        services: this.item.services,
        category: this.item.category,
        certificate: this.item.certificate,
        oneDay: this.item.oneDay,
        twoDay: this.item.twoDay,
        treeDay: this.item.treeDay,
        fourDay: this.item.fourDay,
        fiveDay: this.item.fiveDay,
        sixDay: this.item.sixDay,
        sevenDay: this.item.sevenDay
      }).then(response => {
        void 0;
        alert('انجام شد برای اطمینان از تغییرات بارگذاری مجدد کنید');
      }).catch(e => {
        void 0, alert('مشگل در ارسال اطلاعات تخصص کاربر');
      });
    },
    sendMsg(bodyId) {
      const user = this.item.userId;
      const fullName = [user.first_name, user.last_name].map(name => (name || '').trim()).filter(Boolean).join(' ');
      axios.post('SendAdminMsgToUser/', {
        bodyId: bodyId,
        username: user.username,
        param: fullName
      }).then(response => alert(response.data.msg, response.data.errors)).catch(e => void 0);
    },
    sendPayback() {
      axios.post('admin-transaction/', {
        userId: this.item.userId.id,
        type: 'w',
        amount: this.payback
      }).then(response => {
        void 0;
        axios.get(`adminuserauthor/${this.$route.params.id}/`).then(response => {
          axios.post('admincallAndMessageLog/', {
            userId: response.data.userId.id
          }).then(response => this.logs = response.data);
        });
      });
    },
    formatMoney(number) {
      if (number > 0) {
        return new Intl.NumberFormat('fa').format(number) + ' تومان ';
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "admin container"
  }, false, ctx.access.is_superuser ? element("div", {
    "className": "mt-5 text-right text-dark"
  }, false, ctx.item ? element("div", {
    "className": "card"
  }, false, ctx.item.userId ? element("div", {
    "className": "card-header"
  }, false, text(ctx.item.userId.id), " : شناسه کاربری") : null, element("div", {
    "className": "card-body row"
  }, false, element("div", {
    "className": "col-lg-2"
  }, false, ctx.item.userId.avatar ? element("img", {
    "src": ctx.item.userId.avatar,
    "alt": ctx.item.id,
    "className": "img-big-circle"
  }, false) : null), element("div", {
    "className": "col-lg mt-3 mt-lg-5"
  }, false, text(ctx.item.userId.username), " : شماره موبایل کاربر"), element("div", {
    "className": "col-lg mt-3 mt-lg-5"
  }, false, "نام کامل : ", text(String([ctx.item.userId.first_name || 'بدون اسم', ctx.item.userId.last_name || 'بدون فامیلی'].join(' '))))), element("div", {
    "className": "card-header"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-6"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.shaba,
      set: $eventValue => {
        ctx.item.shaba = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : شماره شبا"), element("div", {
    "className": "col-6"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.uid,
      set: $eventValue => {
        ctx.item.uid = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : شماره پروانه کسب"), element("div", {
    "className": "col-6"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.call_price,
      set: $eventValue => {
        ctx.item.call_price = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : قیمت هر پیام"), element("div", {
    "className": "col-6"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.msg_price,
      set: $eventValue => {
        ctx.item.msg_price = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : قیمت هر دقیقه تماس"), element("div", {
    "className": "col-12 mt-2 mb-2"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.older,
      set: $eventValue => {
        ctx.item.older = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : بایوگرافی"), element("div", {
    "className": "col-lg-3 col-6"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.oneDay,
      set: $eventValue => {
        ctx.item.oneDay = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : oneDay"), element("div", {
    "className": "col-lg-3 col-6"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.twoDay,
      set: $eventValue => {
        ctx.item.twoDay = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : twoDay"), element("div", {
    "className": "col-lg-3 col-6"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.treeDay,
      set: $eventValue => {
        ctx.item.treeDay = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : treeDay"), element("div", {
    "className": "col-lg-3 col-6"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.fourDay,
      set: $eventValue => {
        ctx.item.fourDay = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : fourDay"), element("div", {
    "className": "col-lg-3 col-6"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.fiveDay,
      set: $eventValue => {
        ctx.item.fiveDay = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : fiveDay"), element("div", {
    "className": "col-lg-3 col-6"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.sixDay,
      set: $eventValue => {
        ctx.item.sixDay = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : sixDay"), element("div", {
    "className": "col-lg-3 col-12"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.sevenDay,
      set: $eventValue => {
        ctx.item.sevenDay = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : sevenDay"), element("div", {
    "className": "col-lg-3 col-12"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.visit_type,
      set: $eventValue => {
        ctx.item.visit_type = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : نوع ویزیت"), element("div", {
    "className": "col-6 col-lg-3"
  }, false, element("input", {
    "className": "form-control",
    "type": "checkbox",
    "__model": {
      value: ctx.item.services,
      set: $eventValue => {
        ctx.item.services = $eventValue;
      },
      number: false
    },
    "__inputType": "checkbox"
  }, false), " : سرویس مشاور"), element("div", {
    "className": "col-6 col-lg-3 text-danger"
  }, false, element("input", {
    "className": "form-control",
    "type": "checkbox",
    "__model": {
      value: ctx.item.status,
      set: $eventValue => {
        ctx.item.status = $eventValue;
      },
      number: false
    },
    "__inputType": "checkbox"
  }, false), " : تایید مشاور"), element("div", {
    "className": "col-lg-6 col-12"
  }, false, element("input", {
    "className": "form-control",
    "type": "text",
    "__model": {
      value: ctx.item.certificate,
      set: $eventValue => {
        ctx.item.certificate = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), " : مدرک"), element("div", {
    "className": "col-12"
  }, false, ctx.item.category ? element("div", {
    "className": "col-12"
  }, false, "دسته ی فعالیت : ", text(String(ctx.categoreis(ctx.item.category)))) : null, text(ctx.item.created_at), " : تاریخ ثبت "), element("div", {
    "className": "col-12"
  }, false, element("div", {
    "className": "row mt-1"
  }, false, element("div", {
    "className": "col text-left"
  }, false, element("button", {
    "className": "btn btn-danger mt-3 mb-2",
    "onClick": () => {
      ctx.sendMsg('602431');
    }
  }, false, "پیام عدم تایید")), element("div", {
    "className": "col text-center"
  }, false, element("button", {
    "className": "btn btn-success mt-3 mb-2",
    "onClick": () => {
      ctx.sendMsg('602428');
    }
  }, false, "پیام تایید")), element("div", {
    "className": "col"
  }, false, element("button", {
    "className": "btn btn-info mt-3 mb-2",
    "onClick": () => {
      ctx.update();
    }
  }, false, "ویرایش مشاور"))))))) : null, element("div", {
    "className": "card"
  }, false, element("div", {
    "className": "card-header h5"
  }, false, "ایجاد تراکنش بازپرداخت"), element("div", {
    "className": "card-body row"
  }, false, element("div", {
    "className": "col mt-4"
  }, false, element("button", {
    "className": "btn btn-primary mt-1",
    "onClick": () => {
      ctx.sendPayback();
    }
  }, false, "ارسال")), element("div", {
    "className": "col-lg-4 col-8"
  }, false, element("label", {
    "htmlFor": "payback"
  }, false, "مبلغ به لاتین"), element("input", {
    "type": "number",
    "className": "form-control",
    "name": "payback",
    "__model": {
      value: ctx.payback,
      set: $eventValue => {
        ctx.payback = $eventValue;
      },
      number: false
    },
    "__inputType": "number"
  }, false)))), element("div", {
    "className": "card"
  }, false, element("div", {
    "className": "card-header h5"
  }, false, "شناسه مشاور ", text(ctx.item.id)), ctx.logs ? element("div", {
    "className": "card-body row p-4"
  }, false, element("div", {
    "className": "col-6 col-lg-4 mb-3"
  }, false, "جمع مبلغ تماس های مشاور : ", text(ctx.formatMoney(parseInt(ctx.logs.call / 1000 * 50)))), element("div", {
    "className": "col-6 col-lg-4 mb-3"
  }, false, "جمع مبلغ پیام های مشاور : ", text(ctx.formatMoney(parseInt(ctx.logs.message / 100 * 50) || 0))), element("div", {
    "className": "col-6 col-lg-4 mb-3"
  }, false, "جمع مبلغ خرید های کاربر : ", text(ctx.formatMoney(ctx.logs.buy / 10))), element("div", {
    "className": "col-6 col-lg-4"
  }, false, "جمع مبلغ هدیه های سیستم به کاربر : ", text(ctx.formatMoney(ctx.logs.gift || 0))), element("div", {
    "className": "col-6 col-lg-4 mb-3"
  }, false, "جمع مبلغ پرداختی به مشاور : ", text(ctx.formatMoney(ctx.logs.revenue || 0))), element("div", {
    "className": "col-6 col-lg-4 mb-3 text-success"
  }, false, "مانده مبلغ مشاور : ", text(ctx.formatMoney(parseInt(ctx.logs.call / 1000 * 50) + parseInt(ctx.logs.message / 100 * 50) - (ctx.logs.revenue || 0)))), element("div", {
    "className": "col-12"
  }, false, ctx.logs.list_call ? element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-12 m-2"
  }, false, "گزارش تماس ها"), element("div", {
    "className": "col-3"
  }, false, " today : ", text(ctx.formatMoney(ctx.logs.list_call.today))), element("div", {
    "className": "col-3"
  }, false, " week : ", text(ctx.formatMoney(ctx.logs.list_call.week))), element("div", {
    "className": "col-3"
  }, false, " month : ", text(ctx.formatMoney(ctx.logs.list_call.month))), element("div", {
    "className": "col-3"
  }, false, " year : ", text(ctx.formatMoney(ctx.logs.list_call.year)))) : null, ctx.logs.list_message ? element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-12 m-2"
  }, false, "گزارش پیام ها"), element("div", {
    "className": "col-3"
  }, false, " today : ", text(ctx.formatMoney(ctx.logs.list_message.today))), element("div", {
    "className": "col-3"
  }, false, " week : ", text(ctx.formatMoney(ctx.logs.list_message.week))), element("div", {
    "className": "col-3"
  }, false, " month : ", text(ctx.formatMoney(ctx.logs.list_message.month))), element("div", {
    "className": "col-3"
  }, false, " year : ", text(ctx.formatMoney(ctx.logs.list_message.year)))) : null)) : null, element("div", {
    "className": "card-header h5"
  }, false, "تماس های مشاور"), ctx.calls.length > 0 ? element("div", {
    "className": "card-body p-4"
  }, false, list(ctx.calls, call => element("div", {
    "key": call.id
  }, false, element("div", {
    "className": "mb-3 row border"
  }, false, text(call))))) : null, element("div", {
    "className": "card-header h5"
  }, false, "پیام های مشاور"), ctx.messages.length > 0 ? element("div", {
    "className": "card-body p-4"
  }, false, list(ctx.messages, message => element("div", {
    "key": message.id
  }, false, message.userId ? element("div", {
    "className": "mb-4 row border shadow"
  }, false, element("div", {
    "className": "col-lg"
  }, false, text(message.userId.username)), element("div", {
    "className": "col-lg"
  }, false, text(String([message.userId.first_name, message.userId.last_name].join(' ')))), element("div", {
    "className": "col-lg-12"
  }, false, text(message.content)), text(message)) : null))) : null)) : element("div", {
    "className": "col-lg-6 col-10 mx-auto mt-5 p-5 shadow redu20 bg-violet text-danger text-center"
  }, false, " شما مجوز استفاده از این بخش را ندارید "))), props, options);
}
