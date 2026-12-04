// Migrated from views/posts/Blog.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, list, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
import Posts from "@/components/Post.jsx";
const options = {
  name: 'BlogPage',
  components: {
    Posts
  },
  data() {
    return {
      itemFound: true,
      items: {},
      cat: {}
    };
  },
  mounted() {
    axios.get('/blog/').then(response => {
      if (response.data.results.length) {
        this.items = response.data.results;
        this.itemFound = false;
      }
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
    "className": "Blog text-dark container"
  }, false, ctx.itemFound ? element("div", {
    "className": "ring"
  }, false, " بارگذاری ", element("span", {}, false)) : null, element("div", {
    "className": "row"
  }, false, list(ctx.items, item => element("div", {
    "key": item.id,
    "className": "text-right col-lg-4"
  }, false, element(resolve(options, "Posts"), {
    "item": item,
    "category": ctx.categoreis(item.category)
  }, true)))))), props, options);
}
