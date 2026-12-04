// Migrated from components/Categury.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, resolve, inheritAttrs } from '@/migration/runtime.jsx';
const options = {
  name: 'CateguryComponent',
  props: {
    id: Number,
    title: String,
    slug: String,
    baner: String
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "CateguryComponent rounded p-3 mb-3 mb-lg-4 bg-white border"
  }, false, element(resolve(options, "router-link"), {
    "to": `/showcategury/${ctx.slug}`
  }, true, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-auto"
  }, false, element("img", {
    "src": ctx.baner,
    "alt": ctx.title
  }, false)), element("div", {
    "className": "col text-right"
  }, false, element("h6", {
    "className": "text-dark"
  }, false, text(ctx.title)), element("p", {
    "className": "m-0"
  }, false, "نمایش همه مشاوران این دسته")))))), props, options);
}
