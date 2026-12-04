// Migrated from views/Home.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, asset, inheritAttrs } from '@/migration/runtime.jsx';
import "@/styles/views_Home.css";
import axios from 'axios';
const options = {
  name: 'HomePage',
  components: {},
  data() {
    return {
      items: '',
      seconditems: '',
      letestBlog: '',
      search: '',
      results: ''
    };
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
    },
    findAuthorByFamily() {
      if (this.search.length > 2) {
        axios.post('find_author_by_last_name_list/', {
          last_name: this.search
        }).then(response => {
          if (response.data.error) {
            void 0;
          } else {
            this.results = response.data;
          }
        });
      }
    }
  },
  mounted() {
    this.$store.state.filter = false;
    axios.get('category/?category=1').then(response => {
      this.items = response.data.results;
    }).catch(e => {
      void 0;
    });
    axios.get('category/?category=2').then(response => {
      this.seconditems = response.data.results;
    }).catch(e => {
      void 0;
    });
    axios.get('letest-blog/?letest=1').then(response => {
      this.letestBlog = response.data.results;
    });
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "p-3"
  }, false, element("div", {
    "className": "Home text-center text-dark pr-1 pl-1 p-lg-5"
  }, false, element("div", {
    "className": "modal mt-lg-5",
    "id": "support"
  }, false, element("div", {
    "className": "modal-dialog"
  }, false, element("div", {
    "className": "modal-content"
  }, false, element("div", {
    "className": "modal-body"
  }, false, element("a", {
    "href": "/ticket",
    "className": "text-dark"
  }, false, " ارسال پیام پشنیبانی (تیکت) ", element("br", {}, false), !ctx.$store.state.isAuthenticated ? element("p", {
    "className": "text-dark"
  }, false, "ابتدا وارد حساب خود شوید") : null), element("hr", {}, false), element("a", {
    "href": "tel:02162999042",
    "className": "text-dark"
  }, false, "پشتیبانی تلفنی (فقط ساعات اداری)"), element("hr", {}, false), " 02162999042 ")))), element("header", {
    "className": "row"
  }, false, element("div", {
    "className": "col-xl-5 col-lg-6"
  }, false, element("img", {
    "src": asset('@/assets/qq.jpeg'),
    "className": "img",
    "alt": "مشاوره انلاین روانشناسی خانواده"
  }, false), element("div", {
    "className": "d-lg-none"
  }, false, element(resolve(options, "router-link"), {
    "className": "bg-violet btn-block text-light p-2 pr-3 pl-3 h6",
    "style": "border-radius:25px;",
    "to": "/category"
  }, true, element("p", {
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
  }, false))), " نمایش لیست مشاوران "), element("div", {
    "className": "input-group mt-4"
  }, false, element("div", {
    "className": "input-group"
  }, false, element("div", {
    "className": "input-group-append"
  }, false, element("span", {
    "className": "bg-violet pr-3 pl-3 text-light shadow",
    "style": "border-radius:20px 0px 0px 20px;"
  }, false, element("div", {
    "className": "mt-2"
  }, false, element("svg", {
    "xmlns": "http://www.w3.org/2000/svg",
    "width": "16",
    "height": "16",
    "fill": "currentColor",
    "className": "bi bi-search",
    "viewBox": "0 0 16 16"
  }, false, element("path", {
    "d": "M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"
  }, false))))), element("input", {
    "className": "form-control",
    "style": "border-radius:0px 20px 20px 0px;color:#3c0b64;border: 2px solid #3c0b64;",
    "type": "text",
    "placeholder": "یافتن مشاور",
    "__model": {
      value: ctx.search,
      set: $eventValue => {
        ctx.search = $eventValue;
      },
      number: false
    },
    "__inputType": "text",
    "onKeyUp": () => {
      ctx.findAuthorByFamily();
    }
  }, false)), ctx.results.length ? element("div", {
    "className": "col-12 small"
  }, false, list(ctx.results, result => element("div", {
    "className": "row bg-violet shadow text-right text-light mt-1",
    "key": result.id,
    "style": "border-radius: 30px;"
  }, false, element("div", {
    "className": "col-3 text-light mt-4"
  }, false, result.visit_type == 'b' ? element("div", {}, false, text(result.call_price), " تماس ", text(result.msg_price), " پیام") : result.visit_type == 'm' ? element("div", {}, false, text(result.msg_price), " پیام") : result.visit_type == 'c' ? element("div", {}, false, text(result.call_price), " تماس") : null), element("div", {
    "className": "col mt-2"
  }, false, element(resolve(options, "router-link"), {
    "to": `/profile/${result.id}/${result.userId.first_name}-${result.userId.last_name}`,
    "className": "text-light btn btn-sm",
    "style": "color: #3c0b64;"
  }, true, element("div", {
    "className": "small"
  }, false, text(`${result.userId.first_name} ${result.userId.last_name}`), result.visit_type == 'b' ? element("div", {}, false, "مشاوره بصورت تماس و پیام") : result.visit_type == 'm' ? element("div", {}, false, "مشاوره بصورت پیام") : result.visit_type == 'c' ? element("div", {}, false, "مشاوره بصورت تماس") : null))), element("div", {
    "className": "col-2 pt-1 pb-1"
  }, false, element("img", {
    "className": "img-sm-circle img-border-glass rounded-circle",
    "src": result.userId.avatar,
    "alt": result.userId.last_name
  }, false))))) : null))), element("div", {
    "className": "col d-none d-lg-block h6 content"
  }, false, element("div", {
    "className": "search mr-5 ml-5"
  }, false, element("div", {
    "className": "input-group"
  }, false, element("div", {
    "className": "input-group-append"
  }, false, element("span", {
    "className": "bg-violet pr-3 pl-3 text-light",
    "style": "border-radius:25px 0px 0px 25px;"
  }, false, element("svg", {
    "style": "margin-top: 11px;",
    "xmlns": "http://www.w3.org/2000/svg",
    "width": "24",
    "height": "24",
    "fill": "currentColor",
    "className": "bi bi-search",
    "viewBox": "0 0 16 16"
  }, false, element("path", {
    "d": "M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"
  }, false)))), element("input", {
    "className": "form-control form-control-lg",
    "type": "text",
    "style": "border-radius:0px 25px 25px 0px;",
    "placeholder": "نام یا نام خانوادگی مشاور مورد نظر را وارد کنید",
    "__model": {
      value: ctx.search,
      set: $eventValue => {
        ctx.search = $eventValue;
      },
      number: false
    },
    "__inputType": "text",
    "onKeyUp": () => {
      ctx.findAuthorByFamily();
    }
  }, false)), ctx.results.length ? element("div", {
    "className": "col-10 ml-5",
    "style": "position: absolute;padding-right: 44px;"
  }, false, list(ctx.results, result => element("div", {
    "key": result.id
  }, false, element("div", {
    "className": "row shadow bg-violet text-light mt-1",
    "style": "border-radius: 50px;"
  }, false, element("div", {
    "className": "col-4 text-light mt-5"
  }, false, result.visit_type == 'b' ? element("div", {}, false, text(result.call_price), " تماس ", text(result.msg_price), " پیام") : result.visit_type == 'm' ? element("div", {}, false, text(result.msg_price), " پیام") : result.visit_type == 'c' ? element("div", {}, false, text(result.call_price), " تماس") : null), element("div", {
    "className": "col mt-3"
  }, false, element(resolve(options, "router-link"), {
    "to": `/profile/${result.id}/${result.userId.first_name}-${result.userId.last_name}`,
    "className": "btn text-light",
    "style": "color: #3c0b64;"
  }, true, element("div", {
    "className": "mb-3"
  }, false, text(`${result.userId.first_name} ${result.userId.last_name}`)), result.visit_type == 'b' ? element("div", {}, false, "مشاوره بصورت تماس و پیام") : result.visit_type == 'm' ? element("div", {}, false, "مشاوره بصورت پیام") : result.visit_type == 'c' ? element("div", {}, false, "مشاوره بصورت تماس") : null)), element("div", {
    "className": "col-3"
  }, false, element("div", {
    "className": "pt-1 pb-1"
  }, false, element("img", {
    "className": "img-circle img-border-glass rounded-circle",
    "src": result.userId.avatar,
    "alt": result.userId.last_name
  }, false))))))) : null), element("div", {
    "className": "d-none d-xl-block"
  }, false, element("h3", {
    "className": "mt-4 mb-1"
  }, false, " : با اپلیکیشن گوش شنوا"), element("h5", {
    "className": "line-h pt-3 ml-5 mr-5"
  }, false, " مشاوره آنلاین و تلفنی با سامانه هوشمند گوش شنوا با سامانه گوش شنوا می‌توانید ۲۴ساعته و از همه جای دنیا از پزشکان و روانشناسان با تجربه و مجرب ما مشاوره بگیرید مشاوره خانواده ، مشاوره کودک ، مشاوره قبل از ازدواج ، مشاوره تحصیلی ، مشاوره جنسی و مشاوره حقوقی خانواده از دیگر خدمات سامانه هوشمند گوش شنوا است همچنین اگر حیوان خانگی دارید، می توانید از دامپزشکان مشاوره بگیرید. بعد از ورود به سرویس دکتر و مشاورسامانه گوش شنوا، شماره موبایل خود را وارد کنید و به صورت ناشناس و امن از صدها مشاور، روانشناس و پزشک با تخصص‌های متفاوت مشاوره بگیرید اگر نیاز به پرستار کودک و یا پرستاری سالمند دارید به راحتی می توانید درخواست خود را ثبت کنید تهیه آنلاین نسخه‌ی دارو، خدمت دیگر است که به شما این امکان را میدهد که بدون مراجعه به داروخانه داروهای خود را تهیه کنید ")), element("div", {
    "className": "d-xl-none"
  }, false, element("h5", {
    "className": "mt-4 mb-3"
  }, false, " : با اپلیکیشن گوش شنوا"), element("div", {
    "className": "line-h small"
  }, false, " مشاوره آنلاین و تلفنی با سامانه هوشمند گوش شنوا با سامانه گوش شنوا می‌توانید ۲۴ساعته و از همه جای دنیا از پزشکان و روانشناسان با تجربه و مجرب ما مشاوره بگیرید مشاوره خانواده ، مشاوره کودک ، مشاوره قبل از ازدواج ، مشاوره تحصیلی ، مشاوره جنسی و مشاوره حقوقی خانواده از دیگر خدمات سامانه هوشمند گوش شنوا است همچنین اگر حیوان خانگی دارید، می توانید از دامپزشکان مشاوره بگیرید. بعد از ورود به سرویس دکتر و مشاورسامانه گوش شنوا، شماره موبایل خود را وارد کنید و به صورت ناشناس و امن از صدها مشاور، روانشناس و پزشک با تخصص‌های متفاوت مشاوره بگیرید اگر نیاز به پرستار کودک و یا پرستاری سالمند دارید به راحتی می توانید درخواست خود را ثبت کنید تهیه آنلاین نسخه‌ی دارو، خدمت دیگر است که به شما این امکان را میدهد که بدون مراجعه به داروخانه داروهای خود را تهیه کنید ")))), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-12 mt-4 mb-3 h4"
  }, false, " چطور مشاوره آنلاین بگیرم؟ ", element("div", {
    "className": "h6 mt-3"
  }, false, "راهنمای قدم به قدم تا شروع گفتگو با مشاور")), element("div", {
    "className": "d-none d-lg-block col"
  }, false, element("div", {
    "className": "border redu20 pt-3 pb-3"
  }, false, element("div", {
    "className": "col-5 mx-auto mb-2"
  }, false, element("img", {
    "src": asset(`@/assets/44.jpeg`),
    "className": "img p-2 redu20"
  }, false)), element("div", {
    "className": "col-12"
  }, false, "از متخصص مشاوره بگیرید"))), element("div", {
    "className": "d-none d-lg-block col"
  }, false, element("div", {
    "className": "border redu20 pt-3 pb-3"
  }, false, element("div", {
    "className": "col-5 mx-auto mb-2"
  }, false, element("img", {
    "src": asset(`@/assets/11.jpeg`),
    "className": "img p-2 redu20"
  }, false)), element("div", {
    "className": "col-12"
  }, false, "هزینه مشاور خود را پرداخت کنید"))), element("div", {
    "className": "d-none d-lg-block col"
  }, false, element("div", {
    "className": "border redu20 pt-3 pb-3"
  }, false, element("div", {
    "className": "col-5 mx-auto mb-2"
  }, false, element("img", {
    "src": asset(`@/assets/33.jpeg`),
    "className": "img p-2 redu20"
  }, false)), element("div", {
    "className": "col-12"
  }, false, "شماره موبایل خود را وارد کنید"))), element("div", {
    "className": "d-none d-lg-block col"
  }, false, element("div", {
    "className": "border redu20 pt-3 pb-3"
  }, false, element("div", {
    "className": "col-5 mx-auto mb-2"
  }, false, element("img", {
    "src": asset(`@/assets/b.png`),
    "className": "img p-2 redu20"
  }, false)), element("div", {
    "className": "col-12"
  }, false, "مشاور خود را انتخاب کنید"))), element("div", {
    "className": "d-lg-none col-10 mx-auto mb-2 pt-2 pb-2 shadow border redu20"
  }, false, element("div", {
    "className": "col-4 mx-auto mb-2"
  }, false, element("img", {
    "src": asset(`@/assets/b.png`),
    "className": "img p-2 redu20"
  }, false)), element("div", {
    "className": "col-12"
  }, false, "مشاور خود را انتخاب کنید")), element("div", {
    "className": "d-lg-none col-10 mx-auto mb-2 pt-2 pb-2 shadow border redu20"
  }, false, element("div", {
    "className": "col-4 mx-auto mb-2"
  }, false, element("img", {
    "src": asset(`@/assets/33.jpeg`),
    "className": "img p-2 redu20"
  }, false)), element("div", {
    "className": "col-12"
  }, false, "شماره موبایل خود را وارد کنید")), element("div", {
    "className": "d-lg-none col-10 mx-auto mb-2 pt-2 pb-2 shadow border redu20"
  }, false, element("div", {
    "className": "col-4 mx-auto mb-2"
  }, false, element("img", {
    "src": asset(`@/assets/11.jpeg`),
    "className": "img p-2 redu20"
  }, false)), element("div", {
    "className": "col-12"
  }, false, "هزینه مشاور خود را پرداخت کنید")), element("div", {
    "className": "d-lg-none col-10 mx-auto mb-2 pt-2 pb-2 shadow border redu20"
  }, false, element("div", {
    "className": "col-4 mx-auto mb-2"
  }, false, element("img", {
    "src": asset(`@/assets/44.jpeg`),
    "className": "img p-2 redu20"
  }, false)), element("div", {
    "className": "col-12"
  }, false, "از متخصص مشاوره بگیرید"))), element("div", {
    "className": "pr-lg-4 pl-lg-4 row"
  }, false, element(resolve(options, "router-link"), {
    "to": "/category",
    "className": "black h4 text-center col-12 mt-3"
  }, true, "نمایش همه تخصص ها"), element("div", {
    "className": "col-12 text-right mr-5 h5"
  }, false, "مشاوره آنلاین با بهترین پزشک متخصص"), element("div", {
    "className": "col-12 text-right mr-5 h6"
  }, false, "مشاوره پزشکی‌ آنلاین و تلفنی با ", element("br", {}, false), " صدها پزشک متخصص و متعهد")), element("div", {
    "className": "p-lg-4 pt-lg-5 row"
  }, false, element("div", {
    "className": "col-12 text-right mr-5 h5"
  }, false, "مشاوره آنلاین با بهترین روانشناس"), element("div", {
    "className": "col-12 text-right mr-5 h6"
  }, false, "مشاوره تلفنی با بهترین روانشناس کودک، بهترین روانشناس خانواده و صدها مشاور آنلاین دیگر")), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-12 h4 mt-4 black text-center"
  }, false, "چرا", element("span", {
    "className": "text-dark"
  }, false, " گوش شنوا ؟")), element("div", {
    "className": "col-lg col-12 m-1"
  }, false, element("div", {
    "className": "pr-4 pr-lg-0 pl-4 pl-lg-0"
  }, false, element("div", {
    "className": "row border redu20 shadow pt-4 pb-4"
  }, false, element("div", {
    "className": "col-9"
  }, false, element("h5", {}, false, "حفظ حریم شخصی"), " ما در مشاوره روانشناسی گوش شنوا به خوبی از اطلاعات شما محافظت می کنیم "), element("div", {
    "className": "col"
  }, false, element("img", {
    "src": asset(`@/assets/c.png`),
    "className": "img redu20",
    "alt": "حفظ حریم شخصی کاربران"
  }, false))))), element("div", {
    "className": "col-lg col-12 m-1"
  }, false, element("div", {
    "className": "pr-4 pr-lg-0 pl-4 pl-lg-0"
  }, false, element("div", {
    "className": "row border redu20 shadow pt-4 pb-4"
  }, false, element("div", {
    "className": "col-9"
  }, false, element("h5", {}, false, "در هر زمان و مکان"), " در هر زمان از شبانه روز حتی ایام تعطیل به طور مستقیم با مشاوران گفتگو کنید "), element("div", {
    "className": "col"
  }, false, element("img", {
    "src": asset(`@/assets/a.png`),
    "className": "img redu20",
    "alt": "دسنرسی در هر مکان و زمان"
  }, false))))), element("div", {
    "className": "col-lg col-12 m-1"
  }, false, element("div", {
    "className": "pr-4 pr-lg-0 pl-4 pl-lg-0"
  }, false, element("div", {
    "className": "row border redu20 shadow pt-4 pb-4"
  }, false, element("div", {
    "className": "col-9"
  }, false, element("h5", {}, false, "مشاوره متخصصان و متعهد"), " مشاوره سلامتی با بهترین مشاوران ایران و مورد تایید گوش شنوا "), element("div", {
    "className": "col"
  }, false, element("img", {
    "src": asset(`@/assets/b.png`),
    "className": "img redu20",
    "alt": "مشاوره با متخصصین متعهد"
  }, false)))))), element("div", {
    "className": "pr-lg-4 pl-lg-4 row mb-4 mb-lg-5"
  }, false, element("div", {
    "className": "col-12 mt-4 h4"
  }, false, element("a", {
    "href": "https://gosheshenava.com/%d9%85%d8%ac%d9%84%d9%87-%d8%b3%d9%84%d8%a7%d9%85%d8%aa/",
    "className": "black"
  }, false, "مجله سلامت گوش شنوا")), element("div", {
    "className": "col-12 text-right mr-5 h5"
  }, false, "مطالب روانشناسی و دانستنی‌های پزشکی"), element("div", {
    "className": "col-12 text-right mr-5 h6"
  }, false, "بروزترین مقالات روانشناسی و بروزترین مطالب علمی پزشکی"))), element("hr", {
    "className": "bg-violet"
  }, false), element("div", {
    "className": "row p-2 p-lg-4 text-dark",
    "style": "border-radius: 50px;"
  }, false, element("div", {
    "className": "col-4 d-none d-lg-block"
  }, false, element("button", {
    "className": "btn btn-light btn-block text-light pt-2 pb-2 ml-2 h5",
    "style": "background-color: #3c0b64;border-radius: 20px;",
    "data-toggle": "modal",
    "data-target": "#support"
  }, false, "درخواست پشتیبانی")), element("div", {
    "className": "col mt-lg-2"
  }, false, element("a", {
    "href": "tel:02162999042",
    "className": "violet h5 d-none d-lg-block text-right mr-5"
  }, false, "021-62999042"), element("a", {
    "href": "tel:02162999042",
    "className": "violet d-lg-none"
  }, false, "021-62999042")), element("div", {
    "className": "d-lg-none col-6"
  }, false, "نیاز به راهنمایی دارید؟"), element("div", {
    "className": "d-none d-lg-block col-5 h5 mt-2"
  }, false, "نیاز به راهنمایی دارید؟"), element("div", {
    "className": "col-12 d-lg-none mt-3"
  }, false, element("button", {
    "className": "btn btn-light btn-block text-light pt-2 pb-2 ml-2 h5",
    "style": "background-color: #3c0b64;border-radius: 20px;",
    "data-toggle": "modal",
    "data-target": "#support"
  }, false, "درخواست پشتیبانی"))), element("hr", {
    "className": "bg-violet mb-5"
  }, false))), props, options);
}
