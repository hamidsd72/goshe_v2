// Migrated from views/exam/Visit.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, classes, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'ExamShow',
  components: {},
  data() {
    return {
      items: {},
      answer: false,
      myExam: null,
      exam: null,
      active: false,
      answersList: null
    };
  },
  mounted() {
    axios.get(`question/?examId=${this.$route.params.id}`).then(response => {
      this.items = response.data.results;
      this.next = response.data.next;
      this.previous = response.data.previous;
      axios.get(`visit/exam/?examId=${this.$route.params.id}`).then(response => {
        if (response.data.results.length) {
          this.myExam = response.data.results[0];
          if (response.data.results[0].active === true) {
            this.active = true;
          }
        }
      }).catch(e => void 0);
      axios.get(`exam/?slug=${this.$route.params.slug}`).then(response => {
        this.exam = response.data.results[0];
      }).catch(e => void 0);
      axios.post(`answer/question/visit/exam`, {
        examId: this.$route.params.id
      }).then(response => {
        if (response.data.length) {
          this.answersList = response.data;
          response.data.forEach(answer => {
            this.items.forEach((question, index) => {
              if (answer.questionId === question.id) {
                this.items[index].answer = answer.answer;
              }
            });
          });
        }
      }).catch(e => void 0);
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    sendAnswer(id) {
      let examId = this.$route.params.id;
      let answer = document.querySelector(`.answer${id}`).value;
      if (answer.length > 0) {
        document.querySelector(`#btn${id}`).classList.add('d-none');
        this.$store.state.runAnimation = true;
        axios.post('/answer/visit/new/', {
          examId: examId,
          questionId: id,
          answer: answer
        }).then(response => {
          void 0;
        }).catch(e => {
          alert(e.response.data.error);
          void 0;
        }).finally(() => this.$store.state.runAnimation = false);
      } else {
        alert('پاسخ این سوال وارد نشده');
      }
    },
    payJoinedExam() {
      this.$store.state.runAnimation = true;
      let examId = this.$route.params.id;
      axios.post('/payment-exam/', {
        examId: examId,
        questionId: this.myExam.id
      }).then(response => {
        if (response.data.amount) {
          this.active = true;
        }
        void 0;
      }).catch(e => {
        alert(e.response.data.error);
        void 0;
      }).finally(() => this.$store.state.runAnimation = false);
    },
    joinToExam() {
      axios.get('/api/auth/users/me/').then(response => {
        this.$store.state.runAnimation = true;
        let userId = response.data.id;
        let examId = this.$route.params.id;
        axios.post('/create/visit/exam/', {
          examId: examId,
          userId: userId
        }).then(response => {
          this.myExam = response.data;
        }).catch(e => void 0);
      }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
    },
    setTextAnswer(id) {
      let answer = document.querySelector(`.answer${id}`).value;
      if (answer.length > 0) {
        document.querySelector(`#btn${id}`).classList.remove('d-none');
      } else {
        document.querySelector(`#btn${id}`).classList.add('d-none');
      }
    },
    setAnswer(id, answer, className) {
      let optionAItem = document.querySelector(`.optionA${id}`);
      let optionBItem = document.querySelector(`.optionB${id}`);
      let optionCItem = document.querySelector(`.optionC${id}`);
      let optionDItem = document.querySelector(`.optionD${id}`);
      optionAItem.classList.remove('btn-success');
      optionBItem.classList.remove('btn-success');
      optionCItem.classList.remove('btn-success');
      optionDItem.classList.remove('btn-success');
      optionAItem.classList.add('btn-info');
      optionBItem.classList.add('btn-info');
      optionCItem.classList.add('btn-info');
      optionDItem.classList.add('btn-info');
      let selectedBtn = document.querySelector(`.${className}${id}`);
      selectedBtn.classList.remove('btn-info');
      selectedBtn.classList.add('btn-success');
      document.querySelector(`.answer${id}`).value = answer;
      document.querySelector(`#btn${id}`).classList.remove('d-none');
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
    "className": "exam exam_show text-dark container pt-lg-5"
  }, false, ctx.exam ? element("div", {
    "className": "bg-white p-3 rounded border row"
  }, false, element("h4", {
    "className": "col-12 text-right"
  }, false, text(ctx.exam.name)), element("h6", {
    "className": "col-12 text-right"
  }, false, text(`${ctx.num2fa(ctx.items.length)} سوال دارد`)), ctx.active ? element("div", {
    "className": "col-12 pt-3"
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
  }, false, element("h6", {}, false, text(item.question)), !item.answer ? element("div", {}, false, ctx.myExam.authorAnswer === null ? element("div", {}, false, item.type ? element("div", {
    "className": "row my-4",
    "id": `answer${item.id}`
  }, false, item.optionA != '' ? element("div", {
    "className": "col-lg"
  }, false, element("button", {
    "className": classes(["btn btn-sm btn-info btn-block", `optionA${item.id}`]),
    "onClick": () => {
      ctx.setAnswer(item.id, item.optionA, 'optionA');
    }
  }, false, text(item.optionA))) : null, item.optionB != '' ? element("div", {
    "className": "col-lg"
  }, false, element("button", {
    "className": classes(["btn btn-sm btn-info btn-block", `optionB${item.id}`]),
    "onClick": () => {
      ctx.setAnswer(item.id, item.optionB, 'optionB');
    }
  }, false, text(item.optionB))) : null, item.optionC != '' ? element("div", {
    "className": "col-lg"
  }, false, element("button", {
    "className": classes(["btn btn-sm btn-info btn-block", `optionC${item.id}`]),
    "onClick": () => {
      ctx.setAnswer(item.id, item.optionC, 'optionC');
    }
  }, false, text(item.optionC))) : null, item.optionD != '' ? element("div", {
    "className": "col-lg"
  }, false, element("button", {
    "className": classes(["btn btn-sm btn-info btn-block", `optionD${item.id}`]),
    "onClick": () => {
      ctx.setAnswer(item.id, item.optionD, 'optionD');
    }
  }, false, text(item.optionD))) : null, element("div", {
    "className": "col-12"
  }, false, element("textarea", {
    "className": "form-control d-none",
    "rows": "3"
  }, false), element("button", {
    "id": `btn${item.id}`,
    "className": "btn btn-outline-success mt-3 d-none",
    "onClick": () => {
      ctx.sendAnswer(item.id);
    }
  }, false, "تایید پاسخ"))) : element("div", {
    "id": `answer${item.id}`
  }, false, element("textarea", {
    "className": "form-control",
    "rows": "3",
    "onKeyUp": () => {
      ctx.setTextAnswer(item.id);
    }
  }, false), element("button", {
    "id": `btn${item.id}`,
    "className": "btn btn-outline-success mt-3 d-none",
    "onClick": () => {
      ctx.sendAnswer(item.id);
    }
  }, false, "تایید پاسخ"))) : null) : element("div", {}, false, element("p", {
    "className": "my-3"
  }, false, text(item.answer))))))) : null, ctx.exam ? element("div", {
    "className": "col-12 text-right pt-4"
  }, false, ctx.myExam ? element("div", {}, false, element("p", {
    "className": "my-3"
  }, false, text(ctx.myExam.authorAnswer)), !ctx.active ? element("div", {}, false, ctx.$store.state.amount ? element("div", {}, false, ctx.$store.state.amount >= ctx.exam.amount ? element("button", {
    "className": "btn btn-outline-success",
    "onClick": () => {
      ctx.payJoinedExam();
    }
  }, false, "پرداخت و ثبت پاسخ") : element("div", {}, false, element("p", {
    "className": "my-3"
  }, false, "موجودی جهت شرکت در آزمون کافی نیست"), element(resolve(options, "router-link"), {
    "to": "/transaction/create",
    "className": "btn btn-outline-info"
  }, true, "افزایش موجودی"))) : null) : null) : element("div", {}, false, element("button", {
    "className": "btn btn-outline-success",
    "onClick": () => {
      ctx.joinToExam();
    }
  }, false, "شرکت در آزمون"))) : null) : null)), props, options);
}
