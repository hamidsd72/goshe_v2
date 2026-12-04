// Migrated from views/users/TransactionCreate.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'TransactionCreate',
  data() {
    return {
      user: {},
      msg: '',
      amount: null,
      price: 10,
      submit: true
    };
  },
  mounted() {
    this.$store.state.filter = false;
    axios.get('/api/auth/users/me/').then(response => this.user = response.data).catch(e => {
      void 0;
      this.$store.commit("logout");
      this.$router.push("/login");
    }).finally(() => this.$store.state.runAnimation = false);
    this.price = localStorage.getItem("amount");
  },
  methods: {
    Transaction() {
      if (!this.amount || this.amount < 9999) {
        this.msg = "حداقل مبلغ 10000 تومان میباشد";
      } else {
        this.msg = '';
        this.submit = false;
        axios.post("transaction/", {
          userId: this.user.id,
          amount: this.amount,
          authorLink: '/dashboard'
        }).then(response => {
          if (response.data.id) {
            this.paymentCreate(response.data.id);
          }
        }).catch(e => {
          void 0, alert('مشگل در ارسال اطلاعات');
        });
      }
    },
    formatMoney(number) {
      let money = (number / 10).toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
      });
      if (money.length > 0) {
        return `تومان ${money.substr(1, money.length - 4)}`;
      }
    },
    paymentCreate(order_id) {
      axios.post("/gateway/paystar/create/link/", {
        order_id: order_id
      }).then(response => {
        if (response.data.link) {
          window.location.href = response.data.link;
        }
      }).catch(e => {
        void 0;
        if (e.response.data.msg === 'مشگل ناشناخته') {
          this.paymentCreate(order_id);
        } else {
          alert('مشگل در ارتباط با سامانه دوباره لطفا امتحان کنید');
          location.reload();
        }
      });
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "TransactionCreate pt-lg-5"
  }, false, element("div", {
    "className": "container"
  }, false, element("div", {
    "className": "card rounded"
  }, false, element("div", {
    "className": "card-header"
  }, false, element("h6", {
    "className": "text-right mb-3"
  }, false, "شماره موبایل کاربر : ", text(ctx.user.username)), element("h6", {
    "className": "text-right"
  }, false, "اعتبار فعلی شما : ", text(ctx.formatMoney(ctx.price)))), element("div", {
    "className": "row p-2 m-1"
  }, false, element("div", {
    "className": "col-12 py-4 pb-lg-0 redu20 text-dark"
  }, false, text(ctx.msg), !ctx.submit ? element("div", {
    "className": "col-lg-4 mx-auto"
  }, false, " ...در حال انتقال به درگاه پرداخت ", element("div", {
    "className": "text-muted mt-1"
  }, false, "درصورت بروز خطا در انتقال با پشتیبانی تماس بگیرید")) : null), element("div", {
    "className": "col-12 px-lg-5"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-md-6 col-lg-4 mt-4"
  }, false, element("div", {
    "className": "card rounded"
  }, false, element("h5", {
    "className": "card-header text-secondary"
  }, false, "شارژ کیف پول"), element("h6", {
    "className": "text-info pt-4 mt-2"
  }, false, "مبلغ قابل پرداخت"), element("h5", {
    "className": "py-4"
  }, false, "۲۵,۰۰۰تومان"), ctx.amount == 250000 ? element("button", {
    "className": "btn btn-success",
    "onClick": () => {
      ctx.Transaction();
    }
  }, false, "پرداخت") : element("button", {
    "className": "btn btn-primary",
    "onClick": () => {
      ctx.amount = 250000;
    }
  }, false, "اتخاب بسته"))), element("div", {
    "className": "col-md-6 col-lg-4 mt-4"
  }, false, element("div", {
    "className": "card rounded"
  }, false, element("h5", {
    "className": "card-header text-secondary"
  }, false, "شارژ کیف پول"), element("h6", {
    "className": "text-info pt-4 mt-2"
  }, false, "مبلغ قابل پرداخت"), element("h5", {
    "className": "py-4"
  }, false, "۵۰,۰۰۰تومان"), ctx.amount == 500000 ? element("button", {
    "className": "btn btn-success",
    "onClick": () => {
      ctx.Transaction();
    }
  }, false, "پرداخت") : element("button", {
    "className": "btn btn-primary",
    "onClick": () => {
      ctx.amount = 500000;
    }
  }, false, "اتخاب بسته"))), element("div", {
    "className": "col-md-6 col-lg-4 mt-4"
  }, false, element("div", {
    "className": "card rounded"
  }, false, element("h5", {
    "className": "card-header text-secondary"
  }, false, "شارژ کیف پول"), element("h6", {
    "className": "text-info pt-4 mt-2"
  }, false, "مبلغ قابل پرداخت"), element("h5", {
    "className": "py-4"
  }, false, "۱۰۰,۰۰۰تومان"), ctx.amount == 1000000 ? element("button", {
    "className": "btn btn-success",
    "onClick": () => {
      ctx.Transaction();
    }
  }, false, "پرداخت") : element("button", {
    "className": "btn btn-primary",
    "onClick": () => {
      ctx.amount = 1000000;
    }
  }, false, "اتخاب بسته"))), element("div", {
    "className": "col-md-6 col-lg-4 mt-4"
  }, false, element("div", {
    "className": "card rounded"
  }, false, element("h5", {
    "className": "card-header text-secondary"
  }, false, "شارژ کیف پول"), element("h6", {
    "className": "text-info pt-4 mt-2"
  }, false, "مبلغ قابل پرداخت"), element("h5", {
    "className": "py-4"
  }, false, "۲۰۰,۰۰۰تومان"), ctx.amount == 2000000 ? element("button", {
    "className": "btn btn-success",
    "onClick": () => {
      ctx.Transaction();
    }
  }, false, "پرداخت") : element("button", {
    "className": "btn btn-primary",
    "onClick": () => {
      ctx.amount = 2000000;
    }
  }, false, "اتخاب بسته"))), element("div", {
    "className": "col-md-6 col-lg-4 mt-4"
  }, false, element("div", {
    "className": "card rounded"
  }, false, element("h5", {
    "className": "card-header text-secondary"
  }, false, "شارژ کیف پول"), element("h6", {
    "className": "text-info pt-4 mt-2"
  }, false, "مبلغ قابل پرداخت"), element("h5", {
    "className": "py-4"
  }, false, "۵۰۰,۰۰۰تومان"), ctx.amount == 5000000 ? element("button", {
    "className": "btn btn-success",
    "onClick": () => {
      ctx.Transaction();
    }
  }, false, "پرداخت") : element("button", {
    "className": "btn btn-primary",
    "onClick": () => {
      ctx.amount = 5000000;
    }
  }, false, "اتخاب بسته"))), element("div", {
    "className": "col-md-6 col-lg-4 mt-4"
  }, false, element("div", {
    "className": "card rounded"
  }, false, element("h5", {
    "className": "card-header text-secondary"
  }, false, "شارژ کیف پول"), element("h6", {
    "className": "text-info mt-4"
  }, false, "مبلغ قابل پرداخت"), element("h5", {
    "className": "py-4"
  }, false, "۱,۰۰۰,۰۰۰تومان"), ctx.amount == 10000000 ? element("button", {
    "className": "btn btn-success",
    "onClick": () => {
      ctx.Transaction();
    }
  }, false, "پرداخت") : element("button", {
    "className": "btn btn-primary",
    "onClick": () => {
      ctx.amount = 10000000;
    }
  }, false, "اتخاب بسته")))))))))), props, options);
}
