// Migrated from views/exam/Create.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'ExamCreate',
  components: {},
  data() {
    return {
      user: null,
      doctor: null,
      amount: 0,
      name: ''
    };
  },
  mounted() {
    axios.get('/api/auth/users/me/').then(response => {
      this.user = response.data;
      axios.get(`/userauthor/?userId=${response.data.id}`).then(response => this.doctor = response.data.results[0]).catch(e => void 0);
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    createExam() {
      var currentdate = new Date();
      var datetime = currentdate.getFullYear() + '' + currentdate.getMonth() + '' + currentdate.getDay() + '' + currentdate.getHours() + '' + currentdate.getMinutes() + '' + currentdate.getSeconds();
      if (this.name.length > 5) {
        this.$store.state.runAnimation = true;
        const fd = new FormData();
        fd.append('amount', this.amount);
        fd.append('authorId', this.doctor.id);
        fd.append('name', this.name);
        fd.append('slug', this.doctor.id + datetime);
        fd.append('userId', this.user.id);
        axios.post('/exam/', fd).then(response => {
          void 0;
          this.$router.push(`/exam/${response.data.id}/${response.data.name}`);
        }).catch(e => {
          this.$store.state.runAnimation = false;
          void 0;
          alert('در ورود اطلاعات مشگلی وجود دارد');
        }).finally(() => this.$store.state.runAnimation = false);
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "exam exam_create text-dark container pt-lg-5"
  }, false, element("div", {
    "className": "bg-white p-3 rounded border row"
  }, false, element("h4", {
    "className": "col-12 text-right"
  }, false, "ایجاد آزمون جدید"), element("p", {
    "className": "col-12 text-right pb-4"
  }, false, "لطفا برای ایجاد آزمون عنوان و مبلغ پرداختی را وارد کنید"), element("div", {
    "className": "col-lg-6 text-right"
  }, false, element("label", {
    "htmlFor": "name"
  }, false, "عنوان آزمون (الزامی) "), element("input", {
    "type": "text",
    "className": "form-control",
    "placeholder": "آزمون تست هوش",
    "__model": {
      value: ctx.name,
      set: $eventValue => {
        ctx.name = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-lg-6 text-right"
  }, false, element("label", {
    "htmlFor": "amount"
  }, false, "هزینه شرکت در آزمون (الزامی) تومان "), element("input", {
    "type": "number",
    "className": "form-control",
    "placeholder": "5000",
    "__model": {
      value: ctx.amount,
      set: $eventValue => {
        ctx.amount = $eventValue;
      },
      number: false
    },
    "__inputType": "number"
  }, false)), element("div", {
    "className": "col-12 text-right py-4"
  }, false, ctx.name === '' || ctx.amount < 1 ? element("button", {
    "className": "btn btn-outline-secondary",
    "disabled": true
  }, false, "ثبت آزمون") : element("button", {
    "className": "btn btn-outline-success",
    "onClick": () => {
      ctx.createExam();
    }
  }, false, "ثبت آزمون"))))), props, options);
}
