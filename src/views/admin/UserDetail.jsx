// Migrated from views/admin/UserDetail.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'AdminDashboardPage',
  data() {
    return {
      item: {}
    };
  },
  mounted() {
    axios.get(`admin-user/${this.$route.params.id}/`).then(response => this.item = response.data).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    call(number) {
      axios.get('/api/auth/users/me/').then(response => {
        axios.post('/adminCallCreate/', {
          myMobile: String(response.data.username),
          username: String(number)
        }).then(response => {
          void 0;
          alert(response.data);
        }).catch(e => alert(e.response.data));
      });
    },
    doEdit() {
      axios.patch(`admin-user/${this.$route.params.id}/`, {
        last_name: this.item.last_name,
        first_name: this.item.first_name,
        username: this.item.username,
        birthDay: this.item.birthDay,
        codeMelly: this.item.codeMelly,
        amount: this.item.amount,
        is_superuser: this.item.is_superuser,
        city: this.item.city,
        province: this.item.province,
        address: this.item.address
      }).then(response => {
        this.item = response.data;
        alert('انجام شد');
      });
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "Dashboard mt-5 col-lg-8 mx-auto"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-12 text-center"
  }, false, element("a", {
    "href": "#",
    "onClick": () => {
      ctx.call(ctx.item.username);
    }
  }, false, "تماس با کاربر"), element("br", {}, false), element("img", {
    "src": ctx.item.avatar,
    "alt": ctx.item.username,
    "className": "img-circle"
  }, false)), element("div", {
    "className": "col-lg-3 col-6"
  }, false, element("div", {
    "className": "col-12"
  }, false, "نام کوچک"), element("input", {
    "type": "text",
    "className": "form-control col",
    "__model": {
      value: ctx.item.first_name,
      set: $eventValue => {
        ctx.item.first_name = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-lg-3 col-6"
  }, false, element("div", {
    "className": "col-12"
  }, false, "نام خانوادگی"), element("input", {
    "type": "text",
    "className": "form-control col",
    "__model": {
      value: ctx.item.last_name,
      set: $eventValue => {
        ctx.item.last_name = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-lg-3 col-6"
  }, false, " شماره موبایل ", element("input", {
    "type": "text",
    "className": "form-control",
    "__model": {
      value: ctx.item.username,
      set: $eventValue => {
        ctx.item.username = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-lg-3 col-6"
  }, false, " تاریخ تولد ", element("input", {
    "type": "text",
    "className": "form-control",
    "__model": {
      value: ctx.item.birthDay,
      set: $eventValue => {
        ctx.item.birthDay = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-lg-3 col-6"
  }, false, " کدملی ", element("input", {
    "type": "text",
    "className": "form-control",
    "__model": {
      value: ctx.item.codeMelly,
      set: $eventValue => {
        ctx.item.codeMelly = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-lg-3 col-6"
  }, false, " موجودی ", element("input", {
    "type": "number",
    "className": "form-control",
    "__model": {
      value: ctx.item.amount,
      set: $eventValue => {
        ctx.item.amount = $eventValue;
      },
      number: false
    },
    "__inputType": "number"
  }, false)), element("div", {
    "className": "col-lg-3 col-6"
  }, false, " شهر ", element("input", {
    "type": "text",
    "className": "form-control",
    "__model": {
      value: ctx.item.city,
      set: $eventValue => {
        ctx.item.city = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-lg-3 col-6"
  }, false, " استان ", element("input", {
    "type": "text",
    "className": "form-control",
    "__model": {
      value: ctx.item.province,
      set: $eventValue => {
        ctx.item.province = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-lg-2 col-3 text-danger"
  }, false, " سوپریوزر ", element("input", {
    "type": "checkbox",
    "className": "form-control",
    "__model": {
      value: ctx.item.is_superuser,
      set: $eventValue => {
        ctx.item.is_superuser = $eventValue;
      },
      number: false
    },
    "__inputType": "checkbox"
  }, false)), element("div", {
    "className": "col-lg-10 col"
  }, false, " آدرس ", element("input", {
    "type": "text",
    "className": "form-control",
    "__model": {
      value: ctx.item.address,
      set: $eventValue => {
        ctx.item.address = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-12 text-center mt-5"
  }, false, element("button", {
    "className": "btn btn-success",
    "onClick": $event => {
      ctx.doEdit?.($event);
    }
  }, false, "ارسال تغییرات"))))), props, options);
}
