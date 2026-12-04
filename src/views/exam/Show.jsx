// Migrated from views/exam/Show.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, classes, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'ExamShow',
  components: {},
  data() {
    return {
      item: null,
      items: {},
      question: '',
      optionA: null,
      optionB: null,
      optionC: null,
      optionD: null,
      type: false,
      baner: null,
      banerName: null
    };
  },
  mounted() {
    axios.get(`question/?examId=${this.$route.params.id}`).then(response => {
      this.item = this.$route.params.slug;
      this.items = response.data.results;
      this.next = response.data.next;
      this.previous = response.data.previous;
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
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
    multyAnswer() {
      let answer_boxs = document.querySelectorAll('.multi_answer');
      answer_boxs.forEach(box => {
        box.classList.toggle('d-none');
      });
      this.type = !this.type;
    },
    processFile(event) {
      axios.get('api/auth/users/me/').then(response => {
        var currentdate = new Date();
        var datetime = currentdate.getFullYear() + '' + currentdate.getMonth() + '' + currentdate.getDay() + '' + currentdate.getHours() + '' + currentdate.getMinutes() + '' + currentdate.getSeconds();
        let file = event.target.files[0];
        let custom = file.slice(0, file.size);
        this.baner = new File([custom], `${response.data.id}-exam${this.$route.params.id}-${datetime}-${file.name}`);
        this.banerName = file.name;
      }).catch(e => void 0);
    },
    createExam() {
      if (this.question.length > 5) {
        this.$store.state.runAnimation = true;
        const fd = new FormData();
        if (this.baner) {
          fd.append('baner', this.baner, this.baner.name);
        }
        fd.append('examId', this.$route.params.id);
        fd.append('question', this.question);
        fd.append('type', this.type);
        fd.append('optionA', this.optionA);
        fd.append('optionB', this.optionB);
        fd.append('optionC', this.optionC);
        fd.append('optionD', this.optionD);
        axios.post('/question/', fd).then(response => {
          void 0;
          location.reload();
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
    "className": "exam exam_show text-dark container pt-lg-5"
  }, false, element("div", {
    "className": "bg-white p-3 rounded border row"
  }, false, element("h4", {
    "className": "col-12 text-right"
  }, false, text(ctx.item)), element("div", {
    "className": "col-12 text-right pt-3"
  }, false, element("label", {
    "htmlFor": "question"
  }, false, "سوال آزمون (الزامی) "), element("textarea", {
    "rows": "6",
    "className": "form-control",
    "__model": {
      value: ctx.question,
      set: $eventValue => {
        ctx.question = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-md-6 col-lg-3 text-right multi_answer d-none mt-3"
  }, false, element("label", {
    "htmlFor": "optionA"
  }, false, "گزینه الف"), element("input", {
    "type": "text",
    "className": "form-control",
    "__model": {
      value: ctx.optionA,
      set: $eventValue => {
        ctx.optionA = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-md-6 col-lg-3 text-right multi_answer d-none mt-3"
  }, false, element("label", {
    "htmlFor": "optionB"
  }, false, "گزینه ب"), element("input", {
    "type": "text",
    "className": "form-control",
    "__model": {
      value: ctx.optionB,
      set: $eventValue => {
        ctx.optionB = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-md-6 col-lg-3 text-right multi_answer d-none mt-3"
  }, false, element("label", {
    "htmlFor": "optionC"
  }, false, "گزینه ج"), element("input", {
    "type": "text",
    "className": "form-control",
    "__model": {
      value: ctx.optionC,
      set: $eventValue => {
        ctx.optionC = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-md-6 col-lg-3 text-right multi_answer d-none mt-3"
  }, false, element("label", {
    "htmlFor": "optionD"
  }, false, "گزینه د"), element("input", {
    "type": "text",
    "className": "form-control",
    "__model": {
      value: ctx.optionD,
      set: $eventValue => {
        ctx.optionD = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "col-auto py-4"
  }, false, element("div", {
    "className": "btn btn-primary btn-file"
  }, false, " قراردادن تصویر ", element("input", {
    "type": "file",
    "accept": "image/*",
    "onChange": $event => {
      ctx.processFile($event);
    }
  }, false))), element("div", {
    "className": "col-auto py-4"
  }, false, element("button", {
    "className": classes(["btn", ctx.type === true ? 'btn-success' : 'btn-secondary']),
    "onClick": () => {
      ctx.multyAnswer();
    }
  }, false, "آزمون چهارگزینه ای میباشد")), ctx.banerName ? element("p", {
    "className": "text-info my-1"
  }, false, text(`تصویر با نام ${ctx.banerName} اضافه شد`)) : null, element("div", {
    "className": "col-12 text-right pb-4"
  }, false, ctx.question.length < 5 ? element("button", {
    "className": "btn btn-outline-secondary",
    "disabled": true
  }, false, "ثبت سوال به آزمون") : element("button", {
    "className": "btn btn-outline-success",
    "onClick": () => {
      ctx.createExam();
    }
  }, false, "ثبت سوال به آزمون")), element("div", {
    "className": "col-12"
  }, false, list(ctx.items, item => element("div", {
    "key": item.id,
    "className": "text-right row rounded bg-light mb-2 py-lg-3"
  }, false, element("div", {
    "className": "col-lg-auto my-auto text-center"
  }, false, element("a", {
    "href": item.baner,
    "target": "_blank",
    "rel": "noopener noreferrer"
  }, false, element("img", {
    "src": item.baner,
    "alt": "baner",
    "style": "height: 100px"
  }, false))), element("div", {
    "className": "col-lg pt-2 pt-lg-0"
  }, false, element("h6", {}, false, text(item.question)), item.optionA != '' ? element("p", {
    "className": "mb-2"
  }, false, text(item.optionA)) : null, item.optionB != '' ? element("p", {
    "className": "mb-2"
  }, false, text(item.optionB)) : null, item.optionC != '' ? element("p", {
    "className": "mb-2"
  }, false, text(item.optionC)) : null, item.optionD != '' ? element("p", {
    "className": "mb-2"
  }, false, text(item.optionD)) : null))))))), props, options);
}
