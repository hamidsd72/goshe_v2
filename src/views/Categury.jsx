// Migrated from views/Categury.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import { paginatedResults } from "@/utils/apiTransport.js";
import axios from 'axios';
import Categury from "@/components/Categury.jsx";
const options = {
  name: 'CategoryPage',
  components: {
    Categury
  },
  data() {
    return {
      items: [],
      results: [],
      loadError: '',
      loadingCategories: false,
      search: ''
    };
  },
  mounted() {
    this.$store.state.filter = false;
    this.$store.state.runAnimation = false;
    this.loadCategories();
  },
  methods: {
    async loadCategories() {
      if (this.loadingCategories) return;
      this.loadingCategories = true;
      this.loadError = '';
      try {
        this.items = paginatedResults(await axios.get('category/'));
      } catch (error) {
        const status = error.response?.status;
        this.loadError = !status || [502, 503, 504].includes(status)
          ? 'سرویس دسته‌بندی‌ها در دسترس نیست. دوباره تلاش کنید.'
          : 'دریافت دسته‌بندی‌ها ناموفق بود. دوباره تلاش کنید.';
      } finally {
        this.loadingCategories = false;
      }
    },
    findAuthorByFamily() {
      if (this.search.length > 2) {
        axios.post('find_author_by_last_name_list/', {
          last_name: this.search
        }).then(response => {
          document.querySelector('.search-bar-category-alert').classList.add('d-none');
          if (response.data.error) {
            void 0;
          } else {
            this.results = response.data;
          }
        }).catch(e => {
          void 0;
          if (e.response?.data?.error === 'Author By This Name Or Family Not Found') {
            document.querySelector('.search-bar-category-alert').classList.remove('d-none');
            this.results = [];
          }
        });
      }
    },
    fullBox() {
      let box = document.querySelector('#findAuthorByFamilySearchBox');
      box.classList.remove('col-lg-8');
      box.classList.add('col-12');
      box.classList.add('pt-3');
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, !ctx.$store.state.runAnimation ? element("div", {
    "className": "Category container"
  }, false, element("div", {
    "className": "search search-bar-category pt-1 pt-lg-5 mb-3"
  }, false, element("div", {
    "className": "col-12"
  }, false, element("div", {
    "className": "bg-white p-3 rounded border row"
  }, false, element("div", {
    "className": "col-lg text-right"
  }, false, element("h6", {
    "className": "text-dark"
  }, false, "دسته بندی های مشاوره گوش شنوا"), element("p", {
    "className": "m-0 pb-2 pb-lg-0"
  }, false, "مشاوره آنلاین با بهترین متخصصین")), element("div", {
    "className": "col-lg-8 p-0",
    "style": "transition: 0.2s",
    "id": "findAuthorByFamilySearchBox",
    "onMouseOver": $event => {
      ctx.fullBox?.($event);
    }
  }, false, element("div", {
    "className": "input-group bg-light rounded"
  }, false, element("input", {
    "className": "form-control rounded border-none bg-transparent",
    "type": "text",
    "placeholder": "نام خانوادگی مشاور را وارد کنید",
    "__model": {
      value: ctx.search,
      set: $eventValue => {
        ctx.search = $eventValue;
      },
      number: false
    },
    "__inputType": "text",
    "onKeyUp": $event => {
      ctx.findAuthorByFamily?.($event);
    }
  }, false), element("div", {
    "className": "input-group-append rounded"
  }, false, element("span", {
    "className": "pr-3 pl-3 pt-2 mt-1"
  }, false, element("i", {
    "className": "fas fa-search"
  }, false)))), element("p", {
    "className": "m-0 pt-2 text-danger search-bar-category-alert d-none"
  }, false, "مشاوری با این نام خانوادگی یافت نشد")))), ctx.results.length ? element("div", {
    "className": "col-xl-7 col-lg-8 mx-auto"
  }, false, list(ctx.results, result => element("div", {
    "key": result.id
  }, false, element(resolve(options, "router-link"), {
    "to": `/profile/${result.id}/${result.userId.first_name}-${result.userId.last_name}`
  }, true, element("div", {
    "className": "row bg-light rounded mt-2 text-right findAuthorByFamilyList"
  }, false, element("div", {
    "className": "col-auto my-auto"
  }, false, element("div", {
    "className": "py-2"
  }, false, element("img", {
    "className": "img-sm-circle img-border-glass rounded-circle",
    "src": result.userId.avatar,
    "alt": result.userId.last_name
  }, false))), element("div", {
    "className": "col-6 col-lg p-0 my-auto"
  }, false, element("div", {
    "className": "float-left small"
  }, false, element("div", {}, false, result.visit_type == 'm' || result.visit_type == 'b' ? element("span", {
    "className": "badge badge-secondary rounded ml-1 p-1"
  }, false, "پیام") : null, result.visit_type == 'c' || result.visit_type == 'b' ? element("span", {
    "className": "badge badge-secondary rounded mr-1 p-1"
  }, false, "تماس") : null), element("div", {
    "className": "mt-1 mr-3"
  }, false, element("span", {
    "className": "badge badge-success rounded p-1"
  }, false, "فعال"))), element("div", {
    "className": "text-right text-dark"
  }, false, text(`${result.userId.first_name} ${result.userId.last_name}`), element("p", {
    "className": "m-0 text-secondary small"
  }, false))), element("div", {
    "className": "col col-lg-auto text-light my-auto"
  }, false, element("button", {
    "className": "btn btn-light"
  }, false, element("i", {
    "className": "fa fa-angle-left text-success"
  }, false)))))))) : null), ctx.loadError ? element("div", {
    "className": "alert alert-danger",
    "role": "alert"
  }, false, text(ctx.loadError), element("button", {
    "type": "button",
    "className": "btn btn-sm btn-outline-danger mr-2",
    "onClick": ctx.loadCategories
  }, false, "تلاش مجدد")) : null, ctx.loadingCategories ? element("p", {
    "role": "status"
  }, false, "در حال دریافت دسته‌بندی‌ها…") : null, ctx.items.length ? element("div", {
    "className": "row"
  }, false, list(ctx.items, item => element("div", {
    "className": "col-lg-6",
    "key": item.id
  }, false, element(resolve(options, "Categury"), {
    "id": item.id,
    "title": item.title,
    "slug": item.slug,
    "baner": item.baner
  }, true)))) : null) : null), props, options);
}
