// Migrated from views/users/Notification.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'NotificationPage',
  components: {},
  data() {
    return {
      notify: {}
    };
  },
  mounted() {
    this.$store.state.filter = false;
    axios.get(`notify/?userId=${JSON.parse(localStorage.getItem("userId"))}`).then(response => this.notify = response.data.results).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "Notification container mt-5"
  }, false, element("div", {
    "className": "bg-white p-3 rounded border"
  }, false, element("div", {
    "className": "col-12 d-none d-lg-block text-right mb-4"
  }, false, element(resolve(options, "router-link"), {
    "to": "/dashboard",
    "className": "btn btn-danger"
  }, true, element("i", {
    "className": "fa fa-close"
  }, false))), ctx.notify.length ? element("div", {
    "className": "px-2 px-4 text-right"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, "نوع"), element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, "عنوان"), element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, "متن")), list(ctx.notify, t => element("div", {
    "key": t.id,
    "className": "row"
  }, false, element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, text(t.type)), element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, text(t.title)), element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, text(t.content))))) : element("div", {
    "className": "text-danger h6"
  }, false, "موردی یافت نشد")))), props, options);
}
