// Migrated from views/App.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import "@/styles/views_App.css";
import Navbar from "@/components/Navbar.jsx";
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
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "id": "main"
  }, false, element("div", {
    "id": "nav"
  }, false, element(resolve(options, "Navbar"), {}, true)), element(resolve(options, "router-view"), {}, true), element("footer", {
    "className": "p-5"
  }, false, element("div", {
    "className": "row pr-lg-5 pl-lg-5 text-dark"
  }, false, element("div", {
    "className": "col-lg col-12 body d-none d-lg-block"
  }, false, element("div", {
    "className": "p-2 mt-1 redu20"
  }, false, element("h5", {
    "className": "title"
  }, false, "عضویت در خبرنامه"), element("h6", {
    "className": "text-light content"
  }, false))), element("div", {
    "className": "col-lg col-12 body d-none d-lg-block"
  }, false, element("div", {
    "className": "p-2 mt-1 redu20"
  }, false, element("h5", {
    "className": "title"
  }, false, "مجوزهای گوش شنوا"), element("h6", {
    "className": "text-light content"
  }, false, element("a", {
    "referrerpolicy": "origin",
    "target": "_blank",
    "href": "https://trustseal.enamad.ir/?id=246276&Code=zlJ2ZNhYaGu6SXWGiyFN"
  }, false, element("img", {
    "referrerpolicy": "origin",
    "src": "https://Trustseal.eNamad.ir/logo.aspx?id=246276&Code=zlJ2ZNhYaGu6SXWGiyFN",
    "alt": "",
    "style": "cursor:pointer",
    "id": "zlJ2ZNhYaGu6SXWGiyFN"
  }, false))))), element("div", {
    "className": "col-lg col-12 body d-none d-lg-block"
  }, false, element("div", {
    "className": "p-2 mt-1 redu20"
  }, false, element("h5", {
    "className": "title"
  }, false, "قابلیت های گوش شنوا"), element("h6", {
    "className": "text-light"
  }, false, element("div", {
    "className": "mt-3"
  }, false, element("a", {
    "href": "https://gosheshenava.com/terms/",
    "className": "text-light"
  }, false, "قوانین و مقررات")), !ctx.$store.state.isAuthenticated ? element("div", {
    "className": "mt-3"
  }, false, element(resolve(options, "router-link"), {
    "to": "/register",
    "className": "text-light"
  }, true, "ثبت نام مشاور")) : null, element("div", {
    "className": "mt-3"
  }, false, element(resolve(options, "router-link"), {
    "to": "/questions",
    "className": "text-light"
  }, true, "سوالات متداول")), element("div", {
    "className": "mt-3"
  }, false, element(resolve(options, "router-link"), {
    "className": "text-light",
    "to": "/ticket"
  }, true, "پشتیبانی")), element("div", {
    "className": "mt-3"
  }, false, element(resolve(options, "router-link"), {
    "to": "/about",
    "className": "text-light"
  }, true, "درباره ما"))))), element("div", {
    "className": "col-lg col-12 body d-none d-lg-block"
  }, false, element("div", {
    "className": "p-2 mt-1 redu20"
  }, false, element("h5", {
    "className": "title"
  }, false, "درباره گوش شنوا"), element("h6", {
    "className": "text-light content line-h"
  }, false, " گوش شنوا ارائه‌دهنده خدمات مشاوره ی آنلاین و پل ارتباطی میان کاربران با ارائه‌دهندگان خدمات مشاوره روانشناسی و خانواده و همچنین خدمات پزشکی و پرستاری در منزل است. گوش شنوا راهکاری ساده و سریع و ۲۴ ساعته برای دسترسی به خدمات مشاوره ی است. با ورود به سرویس پزشک و مشاور گوش شنوا و مشخص کردن نیاز خود در حوزه پزشکی، روانشناسی یا حقوقی می‌توانید دسترسی سریع و آسان به خدمات روانشناسی و سلامت را تجربه کنید "))), element("div", {
    "className": "col-lg col-12 body d-lg-none"
  }, false, element("div", {
    "className": "p-2 mt-1 redu20"
  }, false, element("h5", {
    "className": "title"
  }, false, "درباره گوش شنوا"), element("h6", {
    "className": "text-light text-right line-h"
  }, false, " گوش شنوا ارائه‌دهنده خدمات مشاوره ی آنلاین و پل ارتباطی میان کاربران با ارائه‌دهندگان خدمات مشاوره روانشناسی و خانواده و همچنین خدمات پزشکی و پرستاری در منزل است. گوش شنوا راهکاری ساده و سریع و ۲۴ ساعته برای دسترسی به خدمات مشاوره ی است. با ورود به سرویس پزشک و مشاور گوش شنوا و مشخص کردن نیاز خود در حوزه پزشکی، روانشناسی یا حقوقی می‌توانید دسترسی سریع و آسان به خدمات روانشناسی و سلامت را تجربه کنید "))), element("div", {
    "className": "col-lg col-12 body d-lg-none"
  }, false, element("div", {
    "className": "p-2 mt-1 redu20"
  }, false, element("h5", {
    "className": "title"
  }, false, "قابلیت های گوش شنوا"), element("h6", {
    "className": "text-light"
  }, false, element("a", {
    "href": "https://gosheshenava.com/terms/",
    "className": "text-light"
  }, false, "قولنین و مقررات"), element("br", {}, false), element("br", {}, false), element(resolve(options, "router-link"), {
    "to": "/register",
    "className": "text-light"
  }, true, "ثبت نام مشاور"), element("br", {}, false), element("br", {}, false), element(resolve(options, "router-link"), {
    "to": "/questions",
    "className": "text-light"
  }, true, "سوالات متداول"), element("br", {}, false), element("br", {}, false), element(resolve(options, "router-link"), {
    "className": "text-light",
    "to": "/ticket"
  }, true, "پشتیبانی"), element("br", {}, false), element("br", {}, false), element(resolve(options, "router-link"), {
    "to": "/about",
    "className": "text-light"
  }, true, "درباره ما")))), element("div", {
    "className": "col-lg col-12 body d-lg-none"
  }, false, element("div", {
    "className": "p-2 mt-1 redu20 text-center"
  }, false, element("h5", {
    "className": "title"
  }, false, "مجوزهای گوش شنوا"), element("a", {
    "referrerpolicy": "origin",
    "target": "_blank",
    "href": "https://trustseal.enamad.ir/?id=246276&Code=zlJ2ZNhYaGu6SXWGiyFN"
  }, false, element("img", {
    "referrerpolicy": "origin",
    "src": "https://Trustseal.eNamad.ir/logo.aspx?id=246276&Code=zlJ2ZNhYaGu6SXWGiyFN",
    "alt": "",
    "style": "cursor:pointer;",
    "id": "zlJ2ZNhYaGu6SXWGiyFN"
  }, false)))), element("div", {
    "className": "col-lg col-12 body d-lg-none"
  }, false, element("div", {
    "className": "p-2 mt-1 redu20"
  }, false, element("h5", {
    "className": "title"
  }, false, "عضویت در خبرنامه"), element("h6", {
    "className": "text-light content"
  }, false))), element("div", {
    "className": "col-12 black"
  }, false, " کلیه حقوق مادی و معنوی اپلیکیشن برای سامانه هوشمند گوش شنوا محفوظ می باشد "))), ctx.$route.path == '/ticket' ? element("div", {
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
