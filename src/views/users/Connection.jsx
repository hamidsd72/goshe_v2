// Migrated from views/users/Connection.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, list, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
import HeadMessage from "@/components/HeadMessage.jsx";
const options = {
  name: 'ConnectionPage',
  components: {
    HeadMessage
  },
  data() {
    return {
      items: '',
      itemNotFound: false,
      idS: [],
      authors: '',
      next: '',
      previous: ''
    };
  },
  mounted() {
    this.$store.state.filter = false;
    axios.get('api/auth/users/me/').then(response => {
      axios.get(`follower/?userId=${response.data.id}`).then(response => {
        this.items = response.data.results;
        this.next = response.data.next;
        this.previous = response.data.previous;
        if (response.data.results.length) {
          this.itemNotFound = true;
        }
        for (let index = 0; index < this.items.length; index++) {
          if (this.items[index].requestUser) {
            this.idS.push(this.items[index].followId.id);
          }
          axios.post('find_author_list/', {
            list: this.idS
          }).then(response => this.authors = response.data).catch(e => void 0);
        }
      }).catch(e => void 0);
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    author(items, userId) {
      for (let index = 0; index < items.length; index++) {
        if (items[index].userId == userId) {
          return items[index];
        }
      }
      return false;
    },
    switchPage(link) {
      axios.get(link).then(response => {
        void 0;
        this.items = response.data.results;
        this.next = response.data.next;
        this.previous = response.data.previous;
        if (response.data.results.length) {
          this.itemNotFound = true;
        }
        for (let index = 0; index < this.items.length; index++) {
          if (this.items[index].requestUser) {
            this.idS.push(this.items[index].followId.id);
          }
          axios.post('find_author_list/', {
            list: this.idS
          }).then(response => this.authors = response.data).catch(e => void 0);
        }
      }).catch(e => void 0);
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "Connection container pt-lg-5"
  }, false, element("div", {
    "className": "bg-white p-3 rounded mb-4"
  }, false, element("div", {
    "className": "col-12 d-none d-lg-block text-right mb-4"
  }, false, element(resolve(options, "router-link"), {
    "to": "/dashboard",
    "className": "btn btn-danger"
  }, true, element("i", {
    "className": "fa fa-close"
  }, false))), ctx.itemNotFound ? element("div", {}, false, element("div", {
    "className": "px-lg-5 pb-4 border-bottom"
  }, false, element("div", {
    "className": "input-group bg-light rounded"
  }, false, element("input", {
    "className": "form-control rounded border-none bg-transparent",
    "placeholder": "(بزودی) جستجو"
  }, false), element("div", {
    "className": "input-group-btn"
  }, false, element("button", {
    "type": "button",
    "className": "btn btn-info"
  }, false, element("i", {
    "className": "fas fa-search"
  }, false))))), element("div", {
    "className": "row"
  }, false, list(ctx.items, item => element("div", {
    "key": item.id,
    "className": "col-lg-4"
  }, false, item.followId ? element(resolve(options, "HeadMessage"), {
    "item": item,
    "author": ctx.author(ctx.authors, item.followId.id)
  }, true) : null))), ctx.previous || ctx.next ? element("div", {
    "className": "mt-5 text-left"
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
  }, false, "صفحه بعد") : null) : null) : element("div", {
    "className": "text-danger h6"
  }, false, "موردی یافت نشد")))), props, options);
}
