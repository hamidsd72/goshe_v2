// Migrated from components/Post.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, resolve, inheritAttrs } from '@/migration/runtime.jsx';
const options = {
  name: 'PostPage',
  props: {
    item: null,
    category: null
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "Posts p-3 shadow"
  }, false, element("img", {
    "src": ctx.item.baner,
    "className": "img h-150",
    "alt": ctx.item.subject
  }, false), element("h1", {
    "className": "d-none d-lg-block large"
  }, false, text(ctx.item.subject)), element("h1", {
    "className": "d-lg-none medium"
  }, false, text(ctx.item.subject)), element(resolve(options, "router-link"), {
    "to": {
      name: 'ShowBlog',
      params: {
        id: ctx.item.id,
        slug: ctx.item.slug,
        subject: ctx.item.subject
      }
    },
    "className": "text-dark"
  }, true, element("p", {
    "className": "line-h",
    "dangerouslySetInnerHTML": {
      __html: ctx.item.content.substr(100, 99) + '...ادامه مطلب' ?? ''
    }
  }, false)), ctx.item.AuthorId.userId.last_name == 'ناییج' && ctx.item.AuthorId.userId.first_name == 'علی' ? element("p", {
    "className": "text-muted text-left"
  }, false, text(ctx.item.jpublish), element("br", {}, false), " نویسنده : مدیریت گوش شنوا") : element("p", {
    "className": "text-muted text-left"
  }, false, text(ctx.item.jpublish), element("br", {}, false), " نویسنده : ", text(ctx.item.AuthorId.userId.first_name + ' ' + ctx.item.AuthorId.userId.last_name)), element("p", {
    "className": "text-right"
  }, false, " دسته ", text(String(ctx.category).replace(',', ' و '))))), props, options);
}
