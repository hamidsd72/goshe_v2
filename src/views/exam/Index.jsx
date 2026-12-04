// Migrated from views/exam/Index.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'ExamIndex',
  components: {},
  data() {
    return {
      usersExam: null,
      doctor: null,
      price: 0,
      subject: '',
      items: {},
      next: null,
      previous: null
    };
  },
  mounted() {
    axios.get('/api/auth/users/me/').then(response => {
      axios.get(`/userauthor/?userId=${response.data.id}`).then(response => {
        this.doctor = response.data.results[0];
        axios.get(`/users/exam/?authorId=${response.data.results[0].id}`).then(response => {
          if (response.data.results.length) {
            this.usersExam = response.data.results;
          }
        }).catch(e => void 0);
      }).catch(e => void 0);
    }).catch(e => void 0);
    axios.get(`exam/?authorId=${this.$route.params.id}`).then(response => {
      this.items = response.data.results;
      this.next = response.data.next;
      this.previous = response.data.previous;
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    showCountUsersExam(id) {
      let count = 0;
      let answer = 0;
      if (this.usersExam) {
        this.usersExam.forEach(element => {
          if (element.examId.id === id) {
            if (element.authorAnswer === null) {
              answer += 1;
            }
            count += 1;
          }
        });
      }
      count = count > 0 ? count : 'بدون';
      return [count, answer];
    },
    goToUsersExam(examId, slug, userId) {
      document.querySelector('#modalClose').click();
      this.$router.push(`/users/exam/visit/${examId}/${slug}/${userId}`);
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "exam text-dark container pt-lg-5"
  }, false, element("div", {
    "className": "bg-white p-3 rounded border row"
  }, false, element("h4", {
    "className": "col text-right"
  }, false, "آزمون های من"), ctx.doctor ? element("div", {
    "className": "col-auto"
  }, false, ctx.doctor.id == ctx.$route.params.id ? element(resolve(options, "router-link"), {
    "to": "/exam/create",
    "className": "btn btn-success"
  }, true, "ایجاد آزمون") : null) : null, element("div", {
    "className": "col-12 pt-4"
  }, false, ctx.items.length ? element("div", {}, false, list(ctx.items, item => element("div", {
    "key": item.id,
    "className": "text-right row rounded bg-light mb-2 py-lg-3"
  }, false, element("div", {
    "className": "col my-auto"
  }, false, element("h6", {}, false, text(item.name)), element("p", {
    "className": "m-0"
  }, false, text(`${ctx.showCountUsersExam(item.id)[0]} شرکت کننده `), ctx.showCountUsersExam(item.id)[1] > 0 ? element("span", {
    "className": "bg-warning rounded px-2"
  }, false, text(`${ctx.showCountUsersExam(item.id)[1]} در انتظار پاسخ`)) : null)), ctx.doctor && ctx.doctor.id == ctx.$route.params.id ? element("div", {
    "className": "col-auto"
  }, false, ctx.showCountUsersExam(item.id)[1] > 0 ? element("button", {
    "className": "btn btn-info ml-3",
    "data-toggle": "modal",
    "data-target": "#usersExamList"
  }, false, "لیست شرکت کنندگان") : null, element(resolve(options, "router-link"), {
    "to": `/exam/${item.id}/${item.name}`,
    "className": "btn btn-primary"
  }, true, "مدیریت آزمون")) : element("div", {
    "className": "col-auto"
  }, false, element(resolve(options, "router-link"), {
    "to": `/exam/visit/${item.id}/${item.slug}`,
    "className": "btn btn-info"
  }, true, "نمایش آزمون"))))) : element("div", {
    "className": "text-center text-danger h6"
  }, false, " آزمونی یافت نشد ")), element("div", {
    "className": "modal fade",
    "id": "usersExamList",
    "tabIndex": "-1",
    "aria-labelledby": "exampleModalLabel",
    "aria-hidden": "true"
  }, false, element("div", {
    "className": "modal-dialog mt-5"
  }, false, element("div", {
    "className": "modal-content"
  }, false, element("div", {
    "className": "modal-header"
  }, false, element("h5", {
    "className": "modal-title",
    "id": "exampleModalLabel"
  }, false, "نمایش آزمون کاربران"), element("button", {
    "type": "button",
    "className": "close",
    "data-dismiss": "modal",
    "aria-label": "Close"
  }, false)), element("div", {
    "className": "modal-body"
  }, false, list(ctx.usersExam, userExam => element("div", {
    "key": userExam.id
  }, false, userExam.authorAnswer === null || userExam.authorAnswer == '' ? element("div", {
    "className": "text-right rounded"
  }, false, element("div", {
    "className": "float-left"
  }, false, userExam.examId ? element("button", {
    "className": "btn btn-info",
    "onClick": () => {
      ctx.goToUsersExam(userExam.examId.id, userExam.examId.slug, userExam.userId.id);
    }
  }, false, "نمایش آزمون") : null), userExam.userId.first_name || userExam.userId.last_name ? element("p", {
    "className": "m-0"
  }, false, text(userExam.userId.first_name + ' ' + userExam.userId.last_name)) : element("p", {
    "className": "m-0"
  }, false, "نام کاربر وارد نشده"), element("hr", {}, false)) : null)), element("div", {
    "className": "text-right"
  }, false, element("button", {
    "type": "button",
    "className": "btn btn-secondary mx-3",
    "data-dismiss": "modal",
    "id": "modalClose"
  }, false, "انصراف"))))))))), props, options);
}
