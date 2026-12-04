// Migrated from views/Pwa.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, asset, inheritAttrs } from '@/migration/runtime.jsx';
const options = {
  name: 'PwaPage',
  data() {
    return {
      pwaCheck: null
    };
  },
  mounted() {
    this.$store.state.runAnimation = false;
    this.pwaCheck = localStorage.getItem("pwa");
    if (this.pwaCheck === null) {
      localStorage.setItem("pwa", false);
    }
    if (this.pwaCheck == 'true') {
      this.$router.push('/category');
    }
  },
  methods: {
    understand() {
      localStorage.setItem("pwa", true);
      this.$store.state.pwaCheck = true;
      this.$router.push('/category');
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "container"
  }, false, element("div", {
    "className": "PwaPage pt-lg-4"
  }, false, element("img", {
    "src": asset('@/assets/logo.png'),
    "className": "logo bg-white border logo rounded-circle rounded-circle p-1",
    "alt": "کوش شنوا"
  }, false), element("div", {
    "className": "text-secondary mt-3"
  }, false, element("h4", {
    "className": "mb-4 text-center"
  }, false, "نصب ورژن PWA اپلیکیشن گوش شنوا"), element("div", {
    "className": "text-right px-lg-5"
  }, false, element("h6", {
    "className": "pt-3 mb-3 border-top"
  }, false, "در مرورگر سافاری (ios)"), element("p", {
    "className": "small-font text-secondary"
  }, false, element("i", {
    "className": "fa-solid fa-arrow-up-from-bracket mx-1"
  }, false), " در نوار پایین روی دکمه Share کلیک کنید "), element("p", {
    "className": "small-font text-secondary"
  }, false, " در منوی باز شده در قسمت پایین صفحه گزینه "), element("p", {
    "className": "small-font text-secondary"
  }, false, element("i", {
    "className": "fa-regular fa-square-plus mx-1"
  }, false), " Add To Home Screen را انتخاب کنید "), element("p", {
    "className": "small-font text-secondary"
  }, false, " در مرحله بعد در قسمت بالا روی Add کلیک کنید "), element("h6", {
    "className": "pt-3 mb-3 border-top"
  }, false, "در مرورگر کروم (android)"), element("p", {
    "className": "small-font text-secondary"
  }, false, " از منو کناری (نوبار) گزینه ", element("br", {}, false), " افزودن به صفحه اصلی (Add To Home Screen) را انتخاب کنید ")), element("div", {
    "className": "pwa-fixed-bottom"
  }, false, element("div", {
    "className": "box p-2"
  }, false, element("button", {
    "className": "btn btn-block text-light bg-violet",
    "onClick": () => {
      ctx.understand();
    }
  }, false, "متوجه شدم"))))))), props, options);
}
