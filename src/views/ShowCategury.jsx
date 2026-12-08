// Migrated from views/ShowCategury.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
import ShowCategory from "@/components/ShowCategory.jsx";
import { categoryTitle, usePageTitle } from '@/seo/pageTitle.js';
const options = {
  name: 'ShowCategury',
  components: {
    ShowCategory
  },
  data() {
    return {
      status: true,
      items: {},
      category: {},
      itemNotFounf: true,
      previous: '',
      next: '',
      onlineAuthor: 0,
      myCategory: this.$route.params.slug,
      types: [{
        slug: 'b',
        content: 'هر دو'
      }, {
        slug: 'c',
        content: 'تماس'
      }, {
        slug: 'm',
        content: 'پیام'
      }],
      results: '',
      search: ''
    };
  },
  methods: {
    refreshCategory(type) {
      let inp_m = document.querySelector('.optradio_m');
      let inp_c = document.querySelector('.optradio_c');
      let inp_b = document.querySelector('.optradio_b');
      inp_m.classList.remove('violet');
      inp_c.classList.remove('violet');
      inp_b.classList.remove('violet');
      inp_m.classList.remove('border-violet');
      inp_c.classList.remove('border-violet');
      inp_b.classList.remove('border-violet');
      inp_m.classList.remove('border');
      inp_c.classList.remove('border');
      inp_b.classList.remove('border');
      if (type === 'm') {
        inp_m.classList.add('border-violet');
        inp_m.classList.add('violet');
        inp_m.classList.remove('border');
      }
      if (type === 'c') {
        inp_c.classList.add('border-violet');
        inp_c.classList.add('violet');
        inp_c.classList.remove('border');
      }
      if (type === 'b') {
        inp_b.classList.add('border-violet');
        inp_b.classList.add('violet');
        inp_b.classList.remove('border');
      }
      if (type === 'b') {
        axios.get(`author/?services=1&status=1&category=${this.$route.params.slug}`).then(response => {
          this.items = response.data.results;
          this.previous = response.data.previous;
          this.next = response.data.next;
        }).catch(e => {
          void 0;
        });
      } else {
        axios.get(`author/?services=1&status=1&visit_type=${type}&category=${this.$route.params.slug}`).then(response => {
          this.items = response.data.results;
          this.previous = response.data.previous;
          this.next = response.data.next;
        }).catch(e => {
          void 0;
        });
      }
    },
    switchPage(link) {
      axios.get(`${link}`).then(response => {
        this.items = response.data.results;
        this.previous = response.data.previous;
        this.next = response.data.next;
      }).catch(e => {
        void 0;
      });
    },
    checkStatus() {
      this.status = !this.status;
      let offlineItems = document.querySelectorAll('.offline');
      if (this.status === false) {
        offlineItems.forEach(offlineItem => {
          offlineItem.classList.add('d-none');
        });
      } else {
        offlineItems.forEach(offlineItem => {
          offlineItem.classList.remove('d-none');
        });
      }
    },
    openNavRight() {
      document.getElementById("right").style.width = "250px";
    },
    closeNavRight() {
      document.getElementById("right").style.width = "0";
    },
    cat() {
      for (let index = 0; index < this.category.length; index++) {
        if (this.category[index].slug == this.$route.params.slug) {
          return this.category[index].title;
        }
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
            this.results = response.data.filter(item => item?.userId?.id != null);
          }
        }).catch(e => {
          void 0;
          if (e.response.data.error && e.response.data.error == 'Author By This Name Or Family Not Found') {
            document.querySelector('.search-bar-category-alert').classList.remove('d-none');
            this.results = '';
          }
        });
      }
    }
  },
  mounted() {
    this.$store.state.runAnimation = true;
    this.$store.state.filter = true;
    axios.get(`author/?services=1&status=1&category=${this.$route.params.slug}`).then(response => {
      this.items = response.data.results;
      this.previous = response.data.previous;
      this.next = response.data.next;
      if (response.data.results[0]) {
        this.itemNotFounf = false;
      }
    }).catch(e => {
      void 0;
    });
    axios.get('category/').then(response => {
      this.category = response.data.results;
      response.data.results.forEach(ele => {
        if (ele.slug == this.$route.params.slug) {
          this.$store.state.consolationCategory = ele.title;
        }
      });
    }).catch(e => {
      void 0;
    }).finally(() => this.$store.state.runAnimation = false);
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  usePageTitle(categoryTitle(ctx.category, ctx.$route.params.slug));
  return inheritAttrs(React.createElement(React.Fragment, null, !ctx.$store.state.runAnimation ? element("div", {
    "className": "ShowCategury container pt-lg-5"
  }, false, element("div", {
    "className": "col-12 p-2 p-lg-3 rounded bg-white text-right"
  }, false, element("h6", {
    "className": "mb-2 lh-normal text-dark"
  }, false, "لیست بهترین مشاورهای ", text(ctx.cat()), " در گوش شنوا"), element("p", {
    "className": "col-8 p-0 d-none d-lg-block small"
  }, false, " با گوش شنوامی‌توانید ۲۴ ساعته و از همه جای دنیا مشاوره پزشکی و مشاوره روانشناسی بگیرید. گوش شنوابه صورت تخصصی و با حفظ حریم خصوصی، اقدام به ارایه مشاوره آنلاین و مشاوره تلفنی و مشاوره ویدئویی در زمینه‌ی مشاوره اضطراب و استرس کرده است. به راحتی با مشاوران خود صحبت کنید ")), element("div", {
    "className": "search search-bar-category"
  }, false, element("div", {
    "className": "col-12 bg-white p-3 mt-2 mt-lg-3 rounded"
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
  }, false, element("svg", {
    "xmlns": "http://www.w3.org/2000/svg",
    "width": "16",
    "height": "16",
    "fill": "currentColor",
    "className": "bi bi-search",
    "viewBox": "0 0 16 16"
  }, false, element("path", {
    "d": "M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"
  }, false))))), element("p", {
    "className": "m-0 pt-2 text-danger search-bar-category-alert d-none"
  }, false, "مشاوری با این نام خانوادگی یافت نشد")), ctx.results.length ? element("div", {
    "className": "col-xl-7 col-lg-8 mx-auto"
  }, false, list(ctx.results, result => element("div", {
    "key": result.id
  }, false, element(resolve(options, "router-link"), {
    "to": `/profile/${result.id}/${result.userId.first_name}-${result.userId.last_name}`
  }, true, element("div", {
    "className": "row bg-light rounded my-2 mb-lg-0 text-right findAuthorByFamilyList"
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
    "className": "pt-1"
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
  }, false)))))))) : null), element("div", {
    "className": "col-12"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-lg-4 text-dark p-0 pl-lg-4 pt-lg-3"
  }, false, element("div", {
    "className": "bg-white mt-1 py-3 rounded d-none d-lg-block"
  }, false, element("label", {
    "htmlFor": "categoryInput",
    "className": "pb-2"
  }, false, "نمایش لیست مشاوران"), element("div", {
    "className": "form-check col-11 mx-auto pb-1"
  }, false, element(resolve(options, "router-link"), {
    "to": "/category",
    "className": "btn btn-outline-info btn-block"
  }, true, "نمایش لیست مشاوران"))), element("div", {
    "className": "bg-white mt-2 py-3 rounded"
  }, false, element("label", {
    "htmlFor": "categoryInput"
  }, false, "نوع ارتباط"), element("div", {
    "className": "col-11 mx-auto"
  }, false, element("div", {
    "className": "row p-2 border rounded optradio_m"
  }, false, element("div", {
    "className": "col text-right"
  }, false, "مشاوره متنی"), element("div", {
    "className": "col-2 pl-2"
  }, false, element("input", {
    "type": "radio",
    "className": "form-check-input",
    "name": "optradio",
    "onClick": () => {
      ctx.refreshCategory('m');
    }
  }, false))), element("div", {
    "className": "row p-2 border rounded mt-2 optradio_c"
  }, false, element("div", {
    "className": "col text-right"
  }, false, "مشاوره تلفنی"), element("div", {
    "className": "col-2 pl-2"
  }, false, element("input", {
    "type": "radio",
    "className": "form-check-input",
    "name": "optradio",
    "onClick": () => {
      ctx.refreshCategory('c');
    }
  }, false))), element("div", {
    "className": "row border-violet violet p-2 rounded mt-2 optradio_b"
  }, false, element("div", {
    "className": "col text-right"
  }, false, "تلفنی و متنی"), element("div", {
    "className": "col-2 pl-2"
  }, false, element("input", {
    "type": "radio",
    "className": "form-check-input",
    "name": "optradio",
    "checked": true,
    "onClick": () => {
      ctx.refreshCategory('b');
    }
  }, false)))))), element("div", {
    "className": "col-lg p-0"
  }, false, element("div", {
    "className": "ShowCateguryBox rounded my-lg-1"
  }, false, list(ctx.items, item => item?.userId?.id != null ? element("div", {
    "key": item.id,
    "className": "col-12"
  }, false, element(resolve(options, "ShowCategory"), {
    "item": item,
    "category": ctx.category
  }, true)) : null), ctx.previous || ctx.next ? element("div", {
    "className": "my-4"
  }, false, ctx.previous ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": () => {
      ctx.switchPage(ctx.previous);
    }
  }, false, "صفحه قبل") : null, ctx.next ? element("a", {
    "href": "#",
    "className": "m-2 border redu20 p-2 shadow text-dark",
    "onClick": () => {
      ctx.switchPage(ctx.next);
    }
  }, false, "صفحه بعد") : null) : null)), element("div", {
    "id": "accordion",
    "className": "text-right my-3"
  }, false, element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "card-link",
    "data-toggle": "collapse",
    "href": "#collapseOne"
  }, false, element("div", {
    "className": "card-header text-dark"
  }, false, " آیا هزینه برقراری تماس تلفنی هم برای من محسوب می‌شود؟ آیا باید هزینه‌ تماس را روی قبض تلفن خود بپردازم؟ ")), element("div", {
    "id": "collapseOne",
    "className": "collapse show",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " خیر. پس از زدن دکمه تماس توسط شما گوش شنوا بلافاصله با تلفن همراه‌تان تماس می‌گیرد و شما را به مشاور مورد نظر متصل می‌کند. بنابراین، برای مشاوره تلفنی گرفتن، گوش شنوا با شماره تلفن شما تماس می‌گیرد و هزینه تماس‌ برقرار شده توسط گوش شنوا پرداخت می‌شود و کاربران تنها حق مشاوره را می‌پردازند. بنابراین هیچ هزینه‌ای در قبض تلفن کاربران و مشاوران منظور نمی‌شود. "))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseTwo"
  }, false, element("div", {
    "className": "card-header text-dark"
  }, false, " پزشکان و مشاوران چگونه می توانند خود را در سایت شما ثبت نام کنند؟ ")), element("div", {
    "id": "collapseTwo",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " پزشکان به راحتی می توانند با ثبت نام و اخذ نام کاربری نسبت به تکمیل فرم مربوطه اقدام کنند. اطلاعات وارد شده بعد از تایید توسط واحد مسئول قابل نمایش بر روی سایت است. "))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseThree"
  }, false, element("div", {
    "className": "card-header text-dark"
  }, false, " نمی دانم برای مشاوره با چه پزشک / روانشناسی باید صحبت کنم؟ ")), element("div", {
    "id": "collapseThree",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " در صورتی که در انتخاب مشاور خود تردید دارید، می‌توانید توضیحات پروفایل پزشکان و مشاوران گوش شنوا را مطالعه کنید. نظرات دیگر کاربران می‌تواند به شما در انتخاب مشاور کمک کند. "))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseFour"
  }, false, element("div", {
    "className": "card-header text-dark"
  }, false, " آیا امکان برگشت وجه حساب کاربری وجود دارد؟ ")), element("div", {
    "id": "collapseFour",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " خیر ، مبلغی که در حساب کاربری می باشد صرفا به خاطر این است که شما در سامانه هوشمند گوش شنوا با مشاوران صحبت کنید. "))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseFive"
  }, false, element("div", {
    "className": "card-header text-dark"
  }, false, " نام کاربری خود را فراموش کردم و نمیدانم با کدام مشاور صحبت کردم! ")), element("div", {
    "id": "collapseFive",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " برای این مورد در سامانه امکانی فراهم شده است تا شما به راحتی بتوانید به راحتی با مشاوران که صحبت داشته اید را جستجو کنید و نام کاربری هر فرد شماره موبایل او می باشد. "))))))) : null), props, options);
}
