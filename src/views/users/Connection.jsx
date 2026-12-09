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
      authors: [],
      next: '',
      previous: ''
    };
  },
  mounted() {
    this.$store.state.filter = false;
    axios.get('api/auth/users/me/').then(response => {
      const filter = this.$route.query.unread === '1' ? '&unread=1' : '';
      return this.switchPage(`follower/?userId=${response.data.id}${filter}`);
    }).catch(() => {}).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    author(items, userId) {
      return items.find(item => item.userId == userId) || false;
    },
    async switchPage(link) {
      try {
        const { data } = await axios.get(link);
        this.items = data.results;
        this.next = data.next;
        this.previous = data.previous;
        this.itemNotFound = data.results.length > 0;
        this.authors = [];
        const ids = data.results.filter(item => item.requestUser && item.followId).map(item => item.followId.id);
        if (ids.length) {
          const { data: authors } = await axios.post('find_author_list/', { list: ids });
          this.authors = Array.isArray(authors) ? authors : [];
        }
      } catch {
        // Keep the current list if a page request fails.
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  const unreadOnly = ctx.$route.query.unread === '1';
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
  }, false))), unreadOnly ? (
    <div className="d-flex justify-content-between align-items-center mb-3">
      <h2 className="h6 mb-0">گفت‌وگوهای خوانده‌نشده</h2>
      <a href="/connection">همهٔ گفت‌وگوها</a>
    </div>
  ) : null, ctx.itemNotFound ? element("div", {}, false, element("div", {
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
    "key": item.followId?.id ?? item.id,
    "className": "col-lg-4"
  }, false, item.followId ? element(resolve(options, "HeadMessage"), {
    "item": item,
    "author": ctx.author(ctx.authors, item.followId.id)
  }, true) : null))), ctx.previous || ctx.next ? element("div", {
    "className": "mt-5 text-left"
  }, false, ctx.previous ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": event => {
      event.preventDefault();
      ctx.switchPage(ctx.previous);
    }
  }, false, "صفحه قبل") : null, ctx.next ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": event => {
      event.preventDefault();
      ctx.switchPage(ctx.next);
    }
  }, false, "صفحه بعد") : null) : null) : element("div", {
    "className": "text-danger h6"
  }, false, unreadOnly ? "گفت‌وگوی خوانده‌نشده‌ای ندارید" : "موردی یافت نشد")))), props, options);
}
