// Migrated from views/exam/UsersExam.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, classes, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'UsersExam',
  components: {},
  data() {
    return {
      authorId: null,
      items: {},
      exam: null,
      answersList: null,
      authorAnswer: ''
    };
  },
  mounted() {
    axios.get('/api/auth/users/me/').then(response => {
      axios.get(`/userauthor/?userId=${response.data.id}`).then(response => {
        this.authorId = response.data.results[0].id;
        axios.get(`question/?examId=${this.$route.params.id}`).then(response => {
          this.items = response.data.results;
          this.next = response.data.next;
          this.previous = response.data.previous;
          axios.get(`exam/?slug=${this.$route.params.slug}`).then(response => {
            this.exam = response.data.results[0];
          }).catch(e => void 0);
          axios.post(`answer/question/visit/exam/new`, {
            examId: this.$route.params.id,
            userId: this.$route.params.userId
          }).then(response => {
            if (response.data.length) {
              this.answersList = response.data;
              response.data.forEach(answer => {
                this.items.forEach((question, index) => {
                  this.items[index].answer = 'پاسخ داده نشده';
                  if (answer.questionId === question.id) {
                    this.items[index].answer = answer.answer;
                  }
                });
              });
            }
          }).catch(e => void 0);
        }).catch(e => void 0);
      }).catch(e => void 0);
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  },
  methods: {
    sendAnswer() {
      if (this.authorAnswer.length > 0) {
        this.$store.state.runAnimation = true;
        axios.post('/author/answer/to/visit/new/', {
          userId: this.$route.params.userId,
          examId: this.$route.params.id,
          answer: this.authorAnswer
        }).then(response => {
          void 0;
          this.$router.push(`/exam/${this.authorId}`);
        }).catch(e => {
          alert(e.response.data.error);
          void 0;
        }).finally(() => this.$store.state.runAnimation = false);
      } else {
        alert('پاسخ وارد نشده');
      }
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
    "className": "exam text-dark container pt-lg-5"
  }, false, ctx.exam ? element("div", {
    "className": "bg-white p-3 rounded border row"
  }, false, element("h4", {
    "className": "col-12 text-right"
  }, false, text(ctx.exam.name)), element("h6", {
    "className": "col-12 text-right"
  }, false, text(`${ctx.num2fa(ctx.items.length)} سوال دارد`)), element("div", {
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
  }, false, element("h6", {}, false, text(item.question)), element("p", {
    "className": classes(["my-3", item.answer == 'پاسخ داده نشده' ? 'text-danger' : ''])
  }, false, text(item.answer))))), element("textarea", {
    "rows": "3",
    "className": "form-control",
    "__model": {
      value: ctx.authorAnswer,
      set: $eventValue => {
        ctx.authorAnswer = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), element("div", {
    "className": "text-right"
  }, false, element("button", {
    "className": "btn btn-outline-success mt-3",
    "onClick": () => {
      ctx.sendAnswer();
    }
  }, false, "ثبت پاسخ")))) : null)), props, options);
}
