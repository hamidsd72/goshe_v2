// Migrated from views/users/Revenue.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'RevenuePage',
  data() {
    return {
      author: '',
      price: null,
      subject: 'درخواست برداشت',
      access: true,
      sum: 0,
      myCalls: 0,
      myMessage: 0,
      myRevenue: 0
    };
  },
  mounted() {
    this.$store.state.filter = false;
    axios.get('callAndMessageLog/').then(response => {
      void 0;
      if (response.data.myCalls * 50 / 1000 > 1) {
        this.myCalls = parseInt(response.data.myCalls / 1000 * 50);
      }
      if (response.data.myMessage * 50 / 100 > 1) {
        this.myMessage = parseInt(response.data.myMessage / 100 * 50);
      }
      if (response.data.myRevenue) {
        this.myRevenue = response.data.myRevenue;
      }
      this.sum = this.myCalls + this.myMessage - this.myRevenue;
      axios.get('/api/auth/users/me/').then(response => {
        axios.get(`/userauthor/?userId=${response.data.id}`).then(response => {
          this.author = response.data.results[0];
        }).catch(e => void 0);
      }).catch(e => void 0);
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    send() {
      if (this.price === null || this.price < 9999) {
        alert('حداقل مبلغ درخواستی ۱۰,۰۰۰ تومان میباشد');
      } else if (this.price > this.myCalls + this.myMessage) {
        alert('مبلغ درخواستی بیشتر از درآمدهای مشاور هست');
      } else {
        this.$store.state.runAnimation = true;
        this.access = false;
        axios.get('/api/auth/users/me/').then(response => {
          const fd = new FormData();
          fd.append('userId', response.data.id);
          fd.append('subject', this.subject);
          fd.append('content', `لطفا مبلغ ${this.price} تومان را به شماره شبا ${this.author.shaba} واریز نمایید`);
          axios.post('ticket/', fd).then(response => {
            void 0;
            this.access = true;
            this.$router.push("/ticket");
          }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
        });
      }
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
    "className": "ticket container pt-lg-5"
  }, false, element("div", {
    "className": "card text-center"
  }, false, element("div", {
    "className": "card-header h6 font-weight-bold"
  }, false, "بررسی درآمد من"), ctx.access && ctx.author ? element("div", {
    "className": "card-body"
  }, false, ctx.author.userId ? element("div", {}, false, element("img", {
    "src": ctx.author.userId.avatar,
    "className": "img-big-circle rounded-circle shadow",
    "alt": "گوش شنوا"
  }, false), element("div", {
    "className": "col-12 py-3"
  }, false, text(String([ctx.author.userId.first_name, ctx.author.userId.last_name].join(" "))), element("div", {
    "className": "pt-2"
  }, false, text(ctx.author.shaba), " شبا"))) : null, element("div", {
    "className": "row py-3 border-bottom"
  }, false, element("div", {
    "className": "col-lg mb-3"
  }, false, element("div", {
    "className": "bg-light border rounded p-3"
  }, false, " میزان درآمد مشاوره تلفنی ", element("h6", {
    "className": "m-0 py-2"
  }, false, text(ctx.formatMoney(ctx.myCalls))))), element("div", {
    "className": "col-lg mb-3"
  }, false, element("div", {
    "className": "bg-light border rounded p-3"
  }, false, " میزان درآمد مشاوره متنی ", element("h6", {
    "className": "m-0 py-2"
  }, false, text(ctx.formatMoney(ctx.myMessage))))), element("div", {
    "className": "col-lg mb-3"
  }, false, element("div", {
    "className": "bg-light border rounded p-3"
  }, false, " میزان دریافتی مشاور ", element("h6", {
    "className": "m-0 py-2"
  }, false, text(ctx.formatMoney(ctx.myRevenue))))), element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-light border rounded p-3"
  }, false, " مانده درآمد مشاور ", element("h6", {
    "className": "m-0 py-2"
  }, false, text(ctx.formatMoney(ctx.sum)))))), element("div", {
    "className": "col-12 py-3"
  }, false, element("label", {
    "htmlFor": "price"
  }, false, "مبلغ را جهت برداشت از حساب وارد کنید"), element("input", {
    "type": "number",
    "className": "form-control mb-3 mx-auto",
    "style": "max-width: 240px;",
    "placeholder": "مبلغ به تومان میباشد",
    "__model": {
      value: ctx.price,
      set: $eventValue => {
        ctx.price = $eventValue;
      },
      number: false
    },
    "__inputType": "number"
  }, false), ctx.price ? element("p", {}, false, text(ctx.formatMoney(ctx.price))) : null, element("button", {
    "className": "btn btn-primary",
    "onClick": $event => {
      ctx.send?.($event);
    }
  }, false, "درخواست برداشت از حساب"))) : null))), props, options);
}
