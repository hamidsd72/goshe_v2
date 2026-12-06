// Migrated from components/ShowCategory.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, classes, resolve, asset, inheritAttrs } from '@/migration/runtime.jsx';
import Star from "@/components/Star.jsx";
import axios from 'axios';
const options = {
  name: 'ShowCategory',
  components: {
    Star
  },
  data() {
    return {
      counter: {},
      today: ''
    };
  },
  props: {
    item: {},
    category: {}
  },
  mounted() {
    const authorId = this.item?.userId?.id;
    if (authorId == null) return;
    axios.post('countcomment/', {
      authorId
    }).then(response => this.counter = response.data).catch(() => {});
  },
  methods: {
    checkTime() {
      switch (new Date().getDay()) {
        case 0:
          this.today = this.item.twoDay;
          break;
        case 1:
          this.today = this.item.treeDay;
          break;
        case 2:
          this.today = this.item.fourDay;
          break;
        case 3:
          this.today = this.item.fiveDay;
          break;
        case 4:
          this.today = this.item.sixDay;
          break;
        case 5:
          this.today = this.item.sevenDay;
          break;
        case 6:
          this.today = this.item.oneDay;
          break;
      }
      let getHour = new Date().getHours();
      let getMinute = new Date().getMinutes();
      let start = this.today.split(',')[0];
      let end = this.today.split(',')[1];
      let startHour = start.split(':')[0];
      let endHour = end.split(':')[0];
      let startMinu = start.split(':')[1];
      let endMinu = end.split(':')[1];
      if (startHour < getHour) {
        if (endHour > getHour) {
          return true;
        } else if (endHour == getHour) {
          if (endMinu > getMinute) {
            return true;
          }
        }
      } else if (startHour == getHour) {
        if (startMinu < getMinute) {
          if (endHour > getHour) {
            return true;
          } else if (endHour == getHour) {
            if (endMinu < getMinute) {
              return true;
            }
          }
        }
      }
      return false;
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
  return inheritAttrs(React.createElement(React.Fragment, null, ctx.item?.userId?.id != null && ctx.checkTime() ? element("div", {
    "className": "ShowCategory ShowCategoryComponent py-2 p-lg-3 mb-2 mt-lg-3 rounded text-right row bg-white"
  }, false, element("div", {
    "className": "col-lg-auto"
  }, false, element("div", {
    "className": "text-center"
  }, false, ctx.item.userId.avatar ? element("img", {
    "src": ctx.item.userId.avatar,
    "alt": "avatar",
    "className": classes(["img-circle rounded-circle", ctx.item.services && ctx.checkTime() ? 'img-border-success' : 'img-border-danger'])
  }, false) : element("img", {
    "src": asset(`@/assets/phone.png`),
    "alt": "avatar",
    "className": classes(["img-circle rounded-circle", ctx.item.services && ctx.checkTime() ? 'img-border-success' : 'img-border-danger'])
  }, false)), element("div", {}, false, element("div", {
    "className": "d-none d-lg-block"
  }, false, ctx.item.services && ctx.checkTime() ? element("div", {
    "className": "text-success my-1 text-center"
  }, false, " آنلاین ", element("svg", {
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
  }, false))) : element("div", {
    "className": "text-danger my-1 text-center"
  }, false, " آفلاین ", element("svg", {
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
  }, false)))), element("div", {
    "className": "d-flex stars mb-lg-1"
  }, false, ctx.counter.stars == 0 || ctx.counter.stars == 5 ? element("div", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true)) : ctx.counter.stars == 1 ? element("div", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true)) : ctx.counter.stars == 2 ? element("div", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true)) : ctx.counter.stars == 3 ? element("div", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true)) : ctx.counter.stars == 4 ? element("div", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true)) : null, element("div", {
    "className": "mx-1"
  }, false, "نظرات")))), element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "col-12"
  }, false, ctx.item.userId.first_name ? element("h6", {
    "className": "mt-lg-1"
  }, false, text(`${ctx.item.userId.first_name} ${ctx.item.userId.last_name}`)) : element("h6", {
    "className": "mt-lg-1"
  }, false, "نام شخص وارد نشده"), list(ctx.category, cat => element("div", {
    "key": cat.id
  }, false, ctx.$route.params.slug == cat.slug ? element("div", {}, false, element("p", {
    "className": "mb-3 mt-lg-3"
  }, false, text(`${ctx.item.certificate} ,${cat.title}`))) : null))), element("div", {
    "className": "col-12"
  }, false, element("div", {
    "className": "row mb-2 pt-lg-1"
  }, false, element("div", {
    "className": "col text-center px-1"
  }, false, element("p", {
    "className": "m-0 badge badge-light p-2 p-lg-3 col-12"
  }, false, text(`+${ctx.num2fa(ctx.counter.count + 1)} مشاوره متنی `))), element("div", {
    "className": "col text-center px-1"
  }, false, element("p", {
    "className": "m-0 badge badge-light p-2 p-lg-3 col-12"
  }, false, text(`+${ctx.num2fa(ctx.counter.calls + 1)} مشاوره تلفنی `)))))), element("div", {
    "className": "col-12 my-2"
  }, false, ctx.item.services && ctx.checkTime() ? element("div", {}, false, element(resolve(options, "router-link"), {
    "to": `/profile/${ctx.item.id}/${ctx.item.userId.first_name}-${ctx.item.userId.last_name}`,
    "className": "btn py-2 bg-violet text-light btn-block"
  }, true, "شروع مشاوره")) : element("div", {}, false, element(resolve(options, "router-link"), {
    "to": `/profile/${ctx.item.id}/${ctx.item.userId.first_name}-${ctx.item.userId.last_name}`,
    "className": "btn py-2 btn-secondary btn-block"
  }, true, "شروع مشاوره")))) : null), props, options);
}
