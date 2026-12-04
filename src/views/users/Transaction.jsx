// Migrated from views/users/Transaction.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'TransactionPage',
  components: {},
  data() {
    return {
      transaction: {}
    };
  },
  methods: {
    formatMoney(number) {
      let money = (number / 10).toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
      });
      if (money.length > 0) {
        return `تومان ${money.substr(1, money.length - 4)}`;
      }
    },
    gatway(link) {
      window.location.href = link;
    }
  },
  mounted() {
    this.$store.state.filter = false;
    axios.get(`/transaction/?userId=${JSON.parse(localStorage.getItem("userId"))}`).then(response => this.transaction = response.data.results).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "Transaction container pt-lg-5"
  }, false, element("div", {
    "className": "bg-white p-3 rounded border"
  }, false, element("div", {
    "className": "col-12 d-none d-lg-block text-right mb-4"
  }, false, element(resolve(options, "router-link"), {
    "to": "/dashboard",
    "className": "btn btn-danger"
  }, true, element("i", {
    "className": "fa fa-close"
  }, false))), ctx.transaction.length ? element("div", {
    "className": "px-2 px-4 text-right"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, "مبلغ"), element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, "تاریخ")), list(ctx.transaction, t => element("div", {
    "key": t.id,
    "className": "row"
  }, false, element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, text(ctx.formatMoney(t.amount))), element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, text(t.jpublish))))) : element("div", {
    "className": "text-danger h6"
  }, false, "موردی یافت نشد")))), props, options);
}
