// Migrated from App.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import "@/styles/App.css";
import Navbar from "@/components/Navbar.jsx";
import MessageNotifications from '@/app/MessageNotifications.jsx';
const options = {
  name: 'App',
  components: {
    Navbar
  },
  data() {
    return {
      userId: ''
    };
  },
  watch: {
    $route() {
      this.$store.dispatch("onStart");
      this.$store.commit("onStarted");
    }
  },
  mounted() {
    this.$store.dispatch("onStart");
    this.$store.commit("onStarted");
    this.userId = localStorage.getItem("userId");
    this.$store.state.amount = localStorage.getItem("amount");
  },
  methods: {
    alert_pwa_toggle() {
      document.querySelector('#pwaAlert').classList.toggle('d-none');
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "id": "main",
    "style": "direction: rtl;"
  }, false, <MessageNotifications token={ctx.$store.state.token} />, ctx.$route.name != 'Home' ? element("div", {}, false, element(resolve(options, "Navbar"), {}, true), !ctx.$store.state.pwaCheck ? element("div", {
    "className": "col-12 d-lg-none"
  }, false, element("div", {
    "id": "pwaAlert",
    "className": "row mb-2 py-2 bg-light"
  }, false, element("div", {
    "className": "col-2 col-lg-1 p-0"
  }, false, element("button", {
    "className": "close",
    "style": "float: unset !important;",
    "onClick": $event => {
      ctx.alert_pwa_toggle?.($event);
    }
  }, false, "×")), element("div", {
    "className": "col p-0 text-center"
  }, false, element(resolve(options, "router-link"), {
    "to": "/",
    "className": "text-dark ml-4"
  }, true, "نصب اپلیکیشن")))) : null) : null, element("div", {
    "className": "routerView"
  }, false, element(resolve(options, "router-view"), {}, true)), ctx.$store.state.runAnimation ? element("div", {
    "className": "layout-ring bg-light"
  }, false, element("div", {
    "className": "ring"
  }, false, " گوش شنوا ", element("span", {}, false))) : null, ctx.$route.name != 'Home' ? element("footer", {}, false, element("div", {
    "className": "bg-light"
  }, false, element("div", {
    "className": "container"
  }, false, element("div", {
    "className": "row pt-2"
  }, false, element("div", {
    "className": "col-lg col-12 body"
  }, false, element("div", {
    "className": "p-2 mt-1 redu20"
  }, false, element("h6", {
    "className": "title pb-3 border-bottom text-dark"
  }, false, "قابلیت های گوش شنوا"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col"
  }, false, element("p", {
    "className": "m-0 mt-2 text-lg-right"
  }, false, element("a", {
    "href": "https://gosheshenava.com/terms/",
    "className": "text-dark"
  }, false, "قوانین و مقررات")), !ctx.$store.state.isAuthenticated ? element("p", {
    "className": "m-0 mt-2 text-lg-right"
  }, false, element(resolve(options, "router-link"), {
    "to": "/register",
    "className": "text-dark"
  }, true, "ثبت نام مشاور")) : null), element("div", {
    "className": "col"
  }, false, element("p", {
    "className": "m-0 mt-2 text-lg-right"
  }, false, element(resolve(options, "router-link"), {
    "to": "/questions",
    "className": "text-dark"
  }, true, "سوالات متداول")), element("p", {
    "className": "m-0 mt-2 text-lg-right"
  }, false, element(resolve(options, "router-link"), {
    "to": "/ticket",
    "className": "text-dark"
  }, true, "پشتیبانی")), element("p", {
    "className": "m-0 mt-2 text-lg-right"
  }, false, element(resolve(options, "router-link"), {
    "to": "/about",
    "className": "text-dark"
  }, true, "درباره ما")))))), element("div", {
    "className": "col-lg col-12 body"
  }, false, element("div", {
    "className": "p-2 mt-1 redu20"
  }, false, element("h6", {
    "className": "title pb-3 border-bottom text-dark"
  }, false, "درباره گوش شنوا"), element("p", {
    "className": "m-0 content line-h text-dark text-lg-right py-2"
  }, false, " گوش شنوا ارائه‌دهنده خدمات مشاوره ی آنلاین و پل ارتباطی میان کاربران با ارائه‌دهندگان خدمات مشاوره روانشناسی و خانواده و همچنین خدمات پزشکی و پرستاری در منزل است. گوش شنوا راهکاری ساده و سریع و ۲۴ ساعته برای دسترسی به خدمات مشاوره ی است. با ورود به سرویس پزشک و مشاور گوش شنوا و مشخص کردن نیاز خود در حوزه پزشکی، روانشناسی یا حقوقی می‌توانید دسترسی سریع و آسان به خدمات روانشناسی و سلامت را تجربه کنید ")))))), element("div", {
    "className": "col-12 border-top text-muted py-3 mb-5 mb-lg-0 small"
  }, false, " کلیه حقوق اپلیکیشن برای سامانه هوشمند گوش شنوا محفوظ می باشد ")) : null, ctx.$route.path == '/ticket' ? element("div", {
    "className": "m-5 p-5"
  }, false) : null, element("div", {
    "className": "modal",
    "id": "myModal"
  }, false, element("div", {
    "className": "modal-dialog modal-sm"
  }, false, element("div", {
    "className": "modal-content"
  }, false, element("div", {
    "className": "modal-body"
  }, false, "لینک واسط شما ", text(ctx.userId)), element("div", {
    "className": "modal-footer"
  }, false, element("button", {
    "type": "button",
    "className": "btn btn-danger",
    "data-dismiss": "modal"
  }, false, "بستن"))))))), props, options);
}
