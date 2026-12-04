// Migrated from views/About.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, asset, inheritAttrs } from '@/migration/runtime.jsx';
const options = {
  name: 'AboutPage',
  mounted() {
    this.$store.state.filter = false;
    this.$store.state.runAnimation = false;
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "about container pt-lg-5"
  }, false, element("div", {
    "className": "bg-white p-3 rounded border row"
  }, false, element("h4", {
    "className": "text-right"
  }, false, "ارتباط با ما"), element("div", {
    "className": "col-12 text-center"
  }, false, element("img", {
    "src": asset('@/assets/logo.png'),
    "className": "logo bg-white border logo rounded-circle rounded-circle p-1",
    "alt": "کوش شنوا"
  }, false)), element("div", {
    "className": "text-center col-12 pt-5"
  }, false, element("p", {
    "className": "py-4"
  }, false, "آدرس : تهران ستارخان , نرسیده به میدان توحید"), element("p", {}, false, "کوچه کوثر یکم , پلاک ۴۰ واحد ۲"), element("p", {}, false, "تلفن پشتیبانی : ۶۲۹۹۹۰۴۲-۰۲۱"), element("p", {}, false, " موبایل پشتیبانی : ", element("span", {}, false, "۹۲۰۸۰۶۸۹۸۳")), element("p", {
    "className": "py-4"
  }, false, "ایمیل : info@goshshenava"))))), props, options);
}
