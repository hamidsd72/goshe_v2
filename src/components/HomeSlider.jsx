// Migrated from components/HomeSlider.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, asset, inheritAttrs } from '@/migration/runtime.jsx';
const options = {
  name: 'HomeSlider',
  props: {
    img: {
      type: String,
      required: false,
      default: asset('@/assets/logo.png')
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "col-lg-4 my-1"
  }, false, element("img", {
    "src": asset('@/assets/' + ctx.img),
    "alt": "logo",
    "className": "redu20 img"
  }, false))), props, options);
}
