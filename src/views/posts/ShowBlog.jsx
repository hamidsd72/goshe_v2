// Migrated from views/posts/ShowBlog.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import "@/styles/views_posts_ShowBlog.css";
import axios from 'axios';
import Star from "@/components/Star.jsx";
const options = {
  name: 'ShowBlog',
  components: {
    Star
  },
  data() {
    return {
      itemFound: true,
      item: {},
      author: '',
      cat: {},
      category: '',
      letestBlog: ''
    };
  },
  mounted() {
    axios.get(`blog/${this.$route.params.id}/`).then(response => {
      this.itemFound = false;
      this.item = response.data;
      this.author = `${response.data.AuthorId.userId.first_name} ${response.data.AuthorId.userId.last_name}`;
      this.category = response.data.category;
      axios.get(`letest-blog/?category=${response.data.category[0]}`).then(response => {
        this.letestBlog = response.data.results;
      });
    }).catch(e => {
      void 0;
    });
    axios.get('/category/').then(response => {
      this.cat = response.data.results;
    }).catch(e => {
      void 0;
    });
  },
  methods: {
    categoreis(category) {
      let list = [];
      for (let index = 0; index < this.cat.length; index++) {
        if (category.includes(this.cat[index].id)) {
          list.push(this.cat[index].title);
        }
      }
      return list;
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "ShowBlog container text-dark"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col mt-4 d-none d-lg-block"
  }, false, element("div", {
    "className": "col-12 mb-5 text-left d-none d-lg-block"
  }, false, element(resolve(options, "router-link"), {
    "to": "/blog"
  }, true, "بازگشت به مقالات")), element("div", {
    "className": "p-2 border redu20 text-right shadow"
  }, false, element("h6", {
    "className": "mt-2 mr-2"
  }, false, "مطالب مرتبط"), element("hr", {
    "className": "text-dark"
  }, false), element("div", {
    "className": "col-12"
  }, false, list(ctx.letestBlog, item => element("div", {
    "key": item.id,
    "className": "row border redu20 mb-2"
  }, false, element("div", {
    "className": "col-4"
  }, false, element("img", {
    "className": "img-circle rounded",
    "src": item.baner,
    "alt": item.subject
  }, false)), element("h1", {
    "className": "col mt-4 medium"
  }, false, element("a", {
    "href": `/blog/${item.id}/${item.slug}`,
    "className": "text-dark"
  }, false, text(item.subject)))))))), element("div", {
    "className": "col-lg-8"
  }, false, element("div", {
    "className": "mt-3 mb-3 bg-violet border redu20 p-lg-3 p-2"
  }, false, element(resolve(options, "router-link"), {
    "className": "text-light h6",
    "to": "/category"
  }, true, element("span", {
    "className": "text-success"
  }, false, element("svg", {
    "xmlns": "http://www.w3.org/2000/svg",
    "width": "16",
    "height": "16",
    "fill": "currentColor",
    "className": "bi bi-circle-fill",
    "viewBox": "0 0 16 16"
  }, false, element("circle", {
    "cx": "8",
    "cy": "8",
    "r": "8"
  }, false))), " لیست مشاوران ")), ctx.itemFound ? element("div", {
    "className": "ring"
  }, false, " بارگذاری ", element("span", {}, false)) : null, element("div", {
    "className": "mt-3 p-3 p-lg-5 border redu20 text-right shadow"
  }, false, element("div", {
    "className": "col-12 mb-5 mb-lg-0"
  }, false, element("h1", {
    "className": "d-none d-lg-block large"
  }, false, text(ctx.item.subject)), element("h6", {
    "className": "float-left"
  }, false, ctx.item.stars & ctx.item.stars == 1 ? element("div", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true)) : ctx.item.stars & ctx.item.stars == 2 ? element("div", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true)) : ctx.item.stars & ctx.item.stars == 3 ? element("div", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true)) : ctx.item.stars & ctx.item.stars == 4 ? element("div", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true)) : element("div", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true))), element("h1", {
    "className": "d-lg-none medium"
  }, false, text(ctx.item.subject)), element("p", {
    "className": "text-muted"
  }, false, text(ctx.item.jpublish), element("br", {
    "className": "mb-1"
  }, false), ctx.author == 'علی ناییج' ? element("span", {}, false, "مدیریت گوش شنوا") : element("span", {}, false, text(ctx.author))), element("p", {
    "className": "text-right"
  }, false, " دسته ", text(String(ctx.categoreis(ctx.category)).replace(',', ' و '))), element("img", {
    "className": "img",
    "src": ctx.item.baner,
    "alt": ctx.item.subject
  }, false), element("div", {
    "className": "m-lg-3 d-none d-lg-block",
    "style": "line-height: 2;text-align: justify;text-align-last: right;",
    "dangerouslySetInnerHTML": {
      __html: ctx.item.content ?? ''
    }
  }, false), element("div", {
    "className": "text-center d-lg-none",
    "dangerouslySetInnerHTML": {
      __html: ctx.item.content ?? ''
    }
  }, false)))), element("div", {
    "className": "col-12 mt-4 mb-5 d-lg-none"
  }, false, element("div", {
    "className": "p-4 border redu20 text-right shadow"
  }, false, element("h6", {}, false, "مطالب مرتبط"), element("br", {}, false), list(ctx.letestBlog, item => element("div", {
    "key": item.id,
    "className": "row border redu20 mt-2 p-1"
  }, false, element("div", {
    "className": "col-3"
  }, false, element("img", {
    "className": "img-sm-circle rounded",
    "src": item.baner,
    "alt": item.subject
  }, false)), element("h1", {
    "className": "col mt-2 medium"
  }, false, element("a", {
    "href": `/blog/${item.id}/${item.slug}`,
    "className": "text-dark"
  }, false, text(item.subject)))))))))), props, options);
}
