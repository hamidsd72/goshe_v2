// Migrated from components/Navbar.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, resolve, asset, inheritAttrs } from '@/migration/runtime.jsx';
const options = {
  name: 'NavbarComponent',
  data() {
    return {
      userId: '',
      doctor: '',
      username: '',
      menuOpen: false
    };
  },
  mounted() {
    this.userId = localStorage.getItem("userId");
    this.doctor = localStorage.getItem("doctor");
    this.username = localStorage.getItem("username");
  },
  methods: {
    formatMoney(number) {
      let money = (number / 10).toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
      });
      if (money.length > 0) {
        return `تومان ${money.substr(1, money.length - 4)}`;
      }
    },
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
    },
    openNavRight() {
      document.getElementById("right").style.width = "250px";
    },
    miniNav() {
      this.menuOpen = false;
    },
    num2fa(element) {
      let faNum = '';
      element = String(element);
      for (var i = 0; i < element.length; i++) {
        switch (element[i]) {
          case '1':
            faNum = faNum + '۱';
            break;
          case '2':
            faNum = faNum + '۲';
            break;
          case '3':
            faNum = faNum + '۳';
            break;
          case '4':
            faNum = faNum + '۴';
            break;
          case '5':
            faNum = faNum + '۵';
            break;
          case '6':
            faNum = faNum + '۶';
            break;
          case '7':
            faNum = faNum + '۷';
            break;
          case '8':
            faNum = faNum + '۸';
            break;
          case '9':
            faNum = faNum + '۹';
            break;
          case '0':
            faNum = faNum + '۰';
            break;
          default:
            faNum = faNum + element[i];
            break;
        }
      }
      return faNum;
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "NavbarTop"
  }, false, element("div", {
    "className": "d-none d-lg-block"
  }, false, element("div", {
    "className": "fixed-top"
  }, false, element("nav", {
    "className": "navbar navbar-expand-lg bg-white border-bottom p-0"
  }, false, element("div", {
    "className": "collapse navbar-collapse",
    "id": "nav"
  }, false, element("div", {
    "className": "form-inline my-2 my-lg-0"
  }, false, element("a", {
    "href": "https://gosheshenava.com",
    "className": "mr-3 ml-3"
  }, false, element("img", {
    "className": "logo",
    "src": asset('@/assets/logo.png')
  }, false)), !ctx.$store.state.pwaCheck ? element(resolve(options, "router-link"), {
    "to": "/",
    "className": "text-dark"
  }, true, "اپلیکیشن") : null, ctx.$store.state.isAuthenticated ? element(resolve(options, "router-link"), {
    "to": "/transaction/create",
    "className": "text-dark"
  }, true, text(ctx.num2fa(ctx.formatMoney(ctx.$store.state.amount))), element("span", {
    "className": "text-success"
  }, false, "افزایش")) : null, ctx.$store.state.isAuthenticated && !ctx.doctor && !ctx.$store.state.doctor ? element(resolve(options, "router-link"), {
    "to": "/uptoauthor",
    "className": "text-success ml-2"
  }, true, "ثبت نام مشاور یا پزشک") : null, element(resolve(options, "router-link"), {
    "to": "/questions",
    "className": "text-dark"
  }, true, "سوالات متداول"), element(resolve(options, "router-link"), {
    "to": "/ticket",
    "className": "violet mr-2"
  }, true, "پشتیبانی"), element(resolve(options, "router-link"), {
    "className": "mr-2 text-dark",
    "to": "/category"
  }, true, element("div", {
    "className": "d-flex"
  }, false, element("p", {
    "className": "text-success m-0 ml-2"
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
  }, false))), " لیست مشاوران ")), element("div", {
    "className": "nav-item dropdown"
  }, false, ctx.$store.state.isAuthenticated ? element("a", {
    "className": "nav-item dropdown-toggle",
    "href": "#",
    "id": "navbardrop",
    "data-toggle": "dropdown"
  }, false, "منو کاربری") : null, ctx.$store.state.isAuthenticated ? element("div", {
    "className": "dropdown-menu"
  }, false, element(resolve(options, "router-link"), {
    "to": "/dashboard",
    "className": "dropdown-item"
  }, true, "ناحیه کاربری"), element(resolve(options, "router-link"), {
    "to": "/category",
    "className": "dropdown-item"
  }, true, "لیست مشاوران"), element(resolve(options, "router-link"), {
    "to": "/connection",
    "className": "dropdown-item"
  }, true, "مشاوران من"), element(resolve(options, "router-link"), {
    "to": "/callLog",
    "className": "dropdown-item"
  }, true, "تماس ها"), element(resolve(options, "router-link"), {
    "to": "/notification",
    "className": "dropdown-item"
  }, true, "اعلانات"), ctx.doctor || ctx.$store.state.doctor ? element(resolve(options, "router-link"), {
    "to": "/revenue",
    "className": "dropdown-item"
  }, true, "درآمد من") : null, element(resolve(options, "router-link"), {
    "to": "/transaction",
    "className": "dropdown-item"
  }, true, "صورتحساب"), ctx.doctor || ctx.$store.state.doctor ? element(resolve(options, "router-link"), {
    "to": `/visits/show/${ctx.$store.state.doctor}`,
    "className": "dropdown-item"
  }, true, "درخواست نوبت") : null, ctx.doctor || ctx.$store.state.doctor ? element(resolve(options, "router-link"), {
    "to": `/exam/${ctx.$store.state.doctor}`,
    "className": "dropdown-item"
  }, true, "آزمون ها") : null, ctx.doctor || ctx.$store.state.doctor ? element(resolve(options, "router-link"), {
    "to": "/create-article/",
    "className": "dropdown-item"
  }, true, "ارسال مقاله") : null) : null)), element("ul", {
    "className": "navbar-nav mr-auto"
  }, false, !ctx.$store.state.isAuthenticated ? element("li", {
    "className": "nav-item"
  }, false, element(resolve(options, "router-link"), {
    "to": "/login",
    "className": "btn bg-violet text-light px-4"
  }, true, " ورود / ثبت نام ")) : null, ctx.$store.state.isAuthenticated ? element("li", {
    "className": "nav-item"
  }, false, element(resolve(options, "router-link"), {
    "to": "/logout",
    "className": "btn btn-danger text-light px-4"
  }, true, "خروج")) : null))))), element("div", {
    "className": "d-lg-none"
  }, false, element("div", {
    "className": "fixed-bottom bg-white"
  }, false, element("nav", {
    "className": "navbar p-2"
  }, false, !ctx.$store.state.isAuthenticated ? element(resolve(options, "router-link"), {
    "className": "navbar-brand bg-violet text-light redu20",
    "to": "/login"
  }, true, "ورود") : null, ctx.$store.state.isAuthenticated ? element("div", {}, false, element("button", {
    "type": "button",
    "className": "navbar-brand bg-violet text-light redu20 border-0 m-0",
    "aria-expanded": ctx.menuOpen,
    "aria-controls": "left",
    "onClick": ctx.toggleMenu
  }, false, ctx.menuOpen ? "بستن" : "فهرست")) : null, element(resolve(options, "router-link"), {
    "to": "/category",
    "className": "navbar-brand bg-violet text-light redu20"
  }, true, "مشاوران"), element("a", {
    "href": "https://gosheshenava.com",
    "className": "navbar-brand bg-violet text-light redu20"
  }, false, "خانه")))), ctx.$store.state.isAuthenticated ? element("div", {
    "id": "left",
    "className": "sidenavLeft sidenav bg-white d-lg-none",
    "style": { width: ctx.menuOpen ? '250px' : '0' },
    "inert": !ctx.menuOpen
  }, false, element("p", {
    "className": "bg-light text-secondary py-3"
  }, false, text(ctx.username || ctx.$store.state.username)), element("div", {
    "className": "navbarSidenav col-11 mx-auto"
  }, false, ctx.$store.state.isAuthenticated ? element(resolve(options, "router-link"), {
    "to": "/dashboard",
    "className": "btn btn-sm btn-light mb-2 border rounded",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "ناحیه کاربری") : null, ctx.$store.state.isAuthenticated ? element(resolve(options, "router-link"), {
    "to": "/transaction/create",
    "className": "btn btn-sm btn-light mb-2 border border-success rounded",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "افزایش موجودی") : null, !ctx.doctor && !ctx.$store.state.doctor ? element(resolve(options, "router-link"), {
    "to": "/uptoauthor",
    "className": "btn btn-sm btn-light text-warning mb-2 border border-secondary rounded",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "ثبت نام مشاور") : null, ctx.doctor || ctx.$store.state.doctor ? element(resolve(options, "router-link"), {
    "to": `/visits/show/${ctx.$store.state.doctor}`,
    "className": "btn btn-sm btn-light mb-2 border border-secondary rounded",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "درخواست نوبت") : null, ctx.doctor || ctx.$store.state.doctor ? element(resolve(options, "router-link"), {
    "to": `/exam/${ctx.$store.state.doctor}`,
    "className": "btn btn-sm btn-light mb-2 border border-secondary rounded",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "آزمون ها") : null, ctx.doctor || ctx.$store.state.doctor ? element(resolve(options, "router-link"), {
    "to": "/revenue",
    "className": "btn btn-sm btn-light mb-2 border border-secondary rounded",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "درآمد من") : null, element(resolve(options, "router-link"), {
    "to": "/connection",
    "className": "btn btn-sm btn-light mb-2 border rounded",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "مشاوران من"), element(resolve(options, "router-link"), {
    "to": "/callLog",
    "className": "btn btn-sm btn-light mb-2 border rounded",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "تماس ها"), element(resolve(options, "router-link"), {
    "to": "/notification",
    "className": "btn btn-sm btn-light mb-2 border rounded",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "اعلانات"), element(resolve(options, "router-link"), {
    "to": "/transaction",
    "className": "btn btn-sm btn-light mb-2 border rounded",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "صورتحساب"), element(resolve(options, "router-link"), {
    "to": "/ticket",
    "className": "btn btn-sm btn-light mb-2 border rounded",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "پشتیبانی"), element(resolve(options, "router-link"), {
    "to": "/logout",
    "className": "btn btn-sm btn-danger border rounded text-white",
    "onClick": () => {
      ctx.miniNav();
    }
  }, true, "خروج از حساب"))) : null)), props, options);
}
