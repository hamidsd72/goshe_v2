// Migrated from components/HelloWorld.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, asset, inheritAttrs } from '@/migration/runtime.jsx';
const options = {
  name: 'HelloWorld'
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "HelloWorld"
  }, false, element("img", {
    "src": asset('@/assets/banner3.jpg'),
    "className": "img img-big d-none d-lg-block",
    "style": "border-radius: 0px 0px 20px 20px;"
  }, false))), props, options);
}
