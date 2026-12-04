// Migrated from components/Profile.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, classes, resolve, asset, inheritAttrs } from '@/migration/runtime.jsx';
import { isValidOtp } from "@/utils/authOtp.js";
import axios from 'axios';
import Star from "@/components/Star.jsx";
const options = {
  name: 'ProfileComponent',
  components: {
    Star
  },
  props: {
    item: {},
    category: {},
    comment: {},
    itemNotFounf: null,
    allow: null,
    follow: null,
    numbers: null,
    meUnmber: null,
    auth_user: null,
    amount: null,
    activeCallLog: null
  },
  data() {
    return {
      setPays: false,
      anime: false,
      stars: 0,
      comments: 0,
      setstars: 5,
      setcontent: '',
      older: false,
      msgPay: 'درخواست مشاوره 30 دقیقه ای',
      price: 0,
      today: '',
      password: 'zxcvbnm,./72ZXCVB',
      username: '',
      usernameE: null,
      usernameEM: null,
      codeE: null,
      codeEM: null,
      nextStep: false,
      submited: false,
      code: '',
      calling: true,
      alert: false,
      newUsername: [],
      newCode: [],
      timer: 91,
      pass: false,
      number: 0
    };
  },
  computed: {
    geterStarsAndComments: function () {
      let sta = 0;
      let com = 0;
      for (let index = 0; index < this.comment.length; index++) {
        if (this.comment[index].content) {
          com += 1;
        }
        sta += this.comment[index].stars;
      }
      sta = sta / this.comment.length;
      if (!sta) {
        sta = 0;
      }
      return [sta, com];
    }
  },
  methods: {
    pay() {
      if (this.price == 0) {
        this.price = parseInt(this.item.call_price) * 300;
      }
      this.msgPay = '...در حال انتقال به درگاه پرداخت';
      axios.get('/api/auth/users/me/').then(response => {
        axios.post("/transaction/", {
          userId: response.data.id,
          amount: this.price,
          authorLink: `/profile/${this.$route.params.id}/${this.$route.params.fullname}`
        }).then(response => {
          if (response.data.id) {
            this.paymentCreate(response.data.id);
          }
        }).catch(e => {
          void 0, alert('مشگل در ارسال اطلاعات');
        });
      }).catch(e => void 0);
    },
    paymentCreate(order_id) {
      axios.post("/gateway/paystar/create/link/", {
        order_id: order_id
      }).then(response => {
        if (response.data.link) {
          window.location.href = response.data.link;
        }
      }).catch(e => {
        void 0;
        if (e.response.data.msg === 'مشگل ناشناخته') {
          this.paymentCreate(order_id);
        } else {
          alert('مشگل در ارتباط با سامانه دوباره لطفا امتحان کنید');
          location.reload();
        }
      });
    },
    setPay(time) {
      this.setPays = true;
      this.price = parseInt(this.item.call_price) * time * 10;
      this.msgPay = `درخواست مشاوره ${time} دقیقه ای`;
      let lists = ['.setPay10', '.setPay30', '.setPay60'];
      for (let index = 0; index < lists.length; index++) {
        const btn_lists = document.querySelectorAll(lists[index]);
        btn_lists.forEach(btn => {
          btn.classList.remove('violet');
          btn.classList.remove('border-violet');
          btn.classList.add('border');
        });
      }
      let btns = document.querySelectorAll(`.setPay${time}`);
      btns.forEach(btn => {
        btn.classList.remove('border');
        btn.classList.add('violet');
        btn.classList.add('border-violet');
      });
    },
    studentUpdate: function () {
      if (this.timer > 0) {
        this.timer -= 1;
        this.$timeout(this.studentUpdate, 1000);
      }
    },
    doLogin() {
      if (!isValidOtp(this.code)) {
        this.codeE = true;
        this.codeEM = "کد باید عددی و حداقل ۵ رقم باشد";
        if (this.code.length == 0) {
          this.codeEM = "فیلد کد اجباری هست";
        }
      } else {
        this.codeE = false;
        this.codeEM = '';
        this.newCode = [];
        for (let index = 0; index < this.code.length; index++) {
          switch (this.code[index]) {
            case '۰':
              this.newCode.push('0');
              break;
            case '۱':
              this.newCode.push('1');
              break;
            case '۲':
              this.newCode.push('2');
              break;
            case '۳':
              this.newCode.push('3');
              break;
            case '۴':
              this.newCode.push('4');
              break;
            case '۵':
              this.newCode.push('5');
              break;
            case '۶':
              this.newCode.push('6');
              break;
            case '۷':
              this.newCode.push('7');
              break;
            case '۸':
              this.newCode.push('8');
              break;
            case '۹':
              this.newCode.push('9');
              break;
            default:
              this.newCode.push(this.code[index]);
          }
        }
        axios.post('get-code/', {
          code: String(this.newCode.join("")),
          username: String(this.newUsername.join(""))
        }).then(response => {
          if (response.data.allow) {
            axios.post('/api/auth/token/login/', {
              password: this.password,
              username: String(this.newUsername.join(""))
            }).then(response => {
              if (response.status == 200) {
                this.$store.commit("login", response.data.auth_token);
                document.querySelector('#loginModalClose').click();
              }
            });
          } else {
            this.codeE = true, this.codeEM = "کد اشتباه است ,لطفا دقت کنید ,دفعات ارسال کد ۴ بار میباشد";
          }
        }).catch(e => this.codeEM = e.response.data, this.codeE = true);
      }
    },
    createCode() {
      if (this.username.length < 10 || this.username.length > 10) {
        this.usernameE = true;
        this.usernameEM = "موبایل باید ۱۰ شماره باشد";
        if (this.username.length == 0) {
          this.usernameEM = "فیلد موبایل اجباری هست";
        }
      } else {
        this.submited = true;
        this.usernameE = false;
        this.usernameEM = "";
        this.newUsername = [];
        for (let index = 0; index < this.username.length; index++) {
          switch (this.username[index]) {
            case '۰':
              this.newUsername.push('0');
              break;
            case '۱':
              this.newUsername.push('1');
              break;
            case '۲':
              this.newUsername.push('2');
              break;
            case '۳':
              this.newUsername.push('3');
              break;
            case '۴':
              this.newUsername.push('4');
              break;
            case '۵':
              this.newUsername.push('5');
              break;
            case '۶':
              this.newUsername.push('6');
              break;
            case '۷':
              this.newUsername.push('7');
              break;
            case '۸':
              this.newUsername.push('8');
              break;
            case '۹':
              this.newUsername.push('9');
              break;
            default:
              this.newUsername.push(this.username[index]);
          }
        }
        if (String(this.newUsername.join(""))[0] != 9) {
          this.usernameE = true;
          this.usernameEM = "موبایل نامعتبر, شماره باید با 9 شروع شود";
        } else {
          axios.post('/create-code/', {
            username: String(this.newUsername.join(""))
          }).then(response => {
            void 0;
            this.nextStep = true;
            this.alert = true;
            this.submited = false;
            this.studentUpdate();
          }).catch(e => {
            if (e.response.data.errors == "شماره یافت نشد") {
              axios.post('/api/auth/users/', {
                password: this.password,
                username: String(this.newUsername.join(""))
              }).then(response => {
                if (response.status == 201) {
                  axios.post('/create-code/', {
                    username: response.data.username
                  }).then(response => {
                    void 0;
                    this.nextStep = true;
                    this.alert = true;
                    this.submited = false;
                    this.studentUpdate();
                  }).catch(e => this.usernameEM = e.response.data.errors, this.usernameE = true);
                }
              }).catch(e => {
                this.usernameE = true;
                this.usernameEM = e.response.data.username.join(" ");
                this.submited = false;
              });
            }
          });
        }
      }
    },
    resendCreateCode() {
      this.alert = false;
      axios.post('/create-code/', {
        username: String(this.newUsername.join(""))
      }).then(response => {
        void 0;
        this.nextStep = true;
        this.alert = true;
        this.timer = 91;
        this.studentUpdate();
      });
    },
    callCreateCode() {
      if (this.username.length < 10 || this.username.length > 10) {
        this.usernameE = true;
        this.usernameEM = "موبایل باید ۱۰ شماره باشد";
        if (this.username.length == 0) {
          this.usernameEM = "فیلد موبایل اجباری هست";
        }
      } else {
        this.usernameE = false;
        this.usernameEM = "";
        axios.post('/call-create-code/', {
          username: String(this.newUsername.join(""))
        }).then(response => {
          if (response.data[0] == 'ok') {
            this.calling = false;
            this.timer = 91;
            this.studentUpdate();
          }
        }).catch(e => this.usernameEM = e.response.data.errors, this.usernameE = true);
      }
    },
    doFollow() {
      this.anime = true;
      axios.get('/api/auth/users/me/').then(response => {
        let uId = response.data.id;
        axios.post('/createfollower/', {
          userId: uId,
          followId: this.item.userId.id,
          requestUser: uId
        }).then(response => {
          void 0;
          axios.post('/createfollower/', {
            userId: this.item.userId.id,
            followId: uId,
            requestUser: uId
          }).then(response => {
            void 0;
            this.$router.push("/connection");
          }).catch(e => {
            e.response;
          });
        }).catch(e => {
          e.response;
        });
      });
    },
    categoryInline(cat) {
      let array = [this.item.certificate];
      for (let index = 0; index < cat.length; index++) {
        for (let i = 0; i < this.category.length; i++) {
          if (this.category[i].id == cat[index]) {
            array.push(' ');
            array.push(this.category[i].title);
          }
        }
      }
      return array;
    },
    doComment() {
      if (this.setcontent.length < 5) {
        alert('حداقل یک کلمه نظر بنویسید');
      } else {
        axios.get('/api/auth/users/me/').then(response => {
          axios.post('/comment/', {
            stars: this.setstars,
            content: this.setcontent,
            userId: response.data.id,
            authorId: this.item.userId.id
          }).then(response => {
            void 0;
            this.setstars = 0;
            this.setcontent = '';
            this.$router.push("/connection");
          }).catch(e => {
            void 0;
          });
        }).catch(e => {
          e.response;
        });
      }
    },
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
    call() {
      if (this.number === 0) {
        this.number = this.meUnmber;
      }
      axios.post('call_create/', {
        "userNember": String(this.number),
        "userIdAuthor": this.item.userId.id
      }).then(response => alert("وضعیت مکالمه : " + response.data.type + " موجودی اولیه : " + response.data.FirstCredit + " هزینه هر دقیقه مشاوره : " + response.data.AmountPerMin)).catch(e => alert(e.response.data.msg));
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
  return inheritAttrs(React.createElement(React.Fragment, null, !ctx.itemNotFounf ? element("div", {}, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-lg-8"
  }, false, element("div", {
    "className": "profile-card-view bg-white rounded text-dark p-3 pt-5 mt-5"
  }, false, element("div", {
    "className": "avatar"
  }, false, element("div", {
    "className": "box"
  }, false, ctx.item.userId.avatar ? element("img", {
    "src": ctx.item.userId.avatar,
    "alt": "avatar",
    "className": classes(["img-circle rounded-circle", ctx.item.services && ctx.checkTime() ? 'img-border-success' : 'img-border-danger'])
  }, false) : element("img", {
    "src": asset(`@/assets/phone.png`),
    "alt": "avatar",
    "className": classes(["img-circle rounded-circle", ctx.item.services && ctx.checkTime() ? 'img-border-success' : 'img-border-danger'])
  }, false), ctx.item.userId.first_name ? element("h6", {
    "className": "text-dark font-weight-bold m-0 mt-3"
  }, false, text(String([ctx.item.userId.first_name, ctx.item.userId.last_name].join(' ')))) : element("h6", {
    "className": "text-dark font-weight-bold m-0 mt-3"
  }, false, "نام شخص وارد نشده"), element("p", {
    "className": "text-dark m-0 mt-1 text-small"
  }, false, text(ctx.$store.state.consolationCategory)))), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-auto"
  }, false, ctx.activeCallLog > 0 ? element("div", {
    "className": "badge badge-light text-danger p-2 rounded"
  }, false, element("i", {
    "className": "fas fa-circle mx-1 text-danger"
  }, false), " درحال مکالمه ") : element("div", {
    "className": classes(["badge badge-light p-2 rounded", ctx.item.services && ctx.checkTime() ? 'text-success' : 'text-danger'])
  }, false, element("i", {
    "className": classes(["fas fa-circle mx-1", ctx.item.services && ctx.checkTime() ? 'text-success' : 'text-danger'])
  }, false), text(ctx.item.services && ctx.checkTime() ? 'دردسترس' : 'آفلاین'))), element("div", {
    "className": "col"
  }, false), element("div", {
    "className": "col-auto"
  }, false, element("div", {
    "className": "badge badge-light p-1"
  }, false, parseInt(ctx.geterStarsAndComments[0]) > 0 && parseInt(ctx.geterStarsAndComments[0]) < 2 ? element("span", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true)) : parseInt(ctx.geterStarsAndComments[0]) > 1 && parseInt(ctx.geterStarsAndComments[0]) < 3 ? element("span", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true)) : parseInt(ctx.geterStarsAndComments[0]) > 2 && parseInt(ctx.geterStarsAndComments[0]) < 4 ? element("span", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true), element(resolve(options, "Star"), {}, true)) : parseInt(ctx.geterStarsAndComments[0]) > 3 && parseInt(ctx.geterStarsAndComments[0]) < 5 ? element("span", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {}, true)) : element("span", {}, false, element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true), element(resolve(options, "Star"), {
    "className": "text-zard"
  }, true)))), element("div", {
    "className": "col-lg-12 pt-5"
  }, false, element("div", {
    "className": "row"
  }, false, ctx.item.visit_type == 'm' || ctx.item.visit_type == 'b' ? element("div", {
    "className": "col"
  }, false, element("p", {
    "className": "m-0 p-1 py-2 p-lg-3 text-sm-small text-dark bg-light rounded"
  }, false, " مشاوره متنی ", text(ctx.num2fa(ctx.item.msg_price) + ' تومان '))) : null, ctx.item.visit_type == 'm' && ctx.item.visit_type == 'c' || ctx.item.visit_type == 'b' ? element("div", {
    "className": "col-auto border-left mx-1 mx-lg-0 p-0"
  }, false) : null, ctx.item.visit_type == 'c' || ctx.item.visit_type == 'b' ? element("div", {
    "className": "col"
  }, false, element("p", {
    "className": "m-0 p-1 py-2 p-lg-3 text-sm-small text-dark bg-light rounded"
  }, false, " مشاوره تلفنی ", text(ctx.num2fa(ctx.item.call_price) + ' تومان '))) : null), ctx.$store.state.isAuthenticated && ctx.allow ? element("div", {
    "className": "pt-2 float-left"
  }, false, ctx.follow ? element("button", {
    "className": "btn btn-light rounded"
  }, false, element("i", {
    "className": "fa fa-bookmark text-dark"
  }, false)) : null, !ctx.follow ? element("button", {
    "className": "btn btn-light rounded",
    "onClick": () => {
      ctx.doFollow();
    }
  }, false, element("i", {
    "className": "fa fa-bookmark text-info"
  }, false)) : null) : null), element("div", {
    "className": "col-12 rounded text-dark p-3 text-right"
  }, false, element("h6", {
    "className": "text-right border-top pt-3"
  }, false, element("i", {
    "className": "fa-solid fa-circle-info violet h5 m-0 ml-2"
  }, false), "درباره مشاور"), element("p", {
    "className": "p-2 line-h"
  }, false, text(ctx.num2fa(ctx.item.older)))), element("div", {
    "className": "d-lg-none col-12 text-dark"
  }, false, ctx.allow && ctx.item.services && ctx.checkTime() ? element("div", {
    "className": "row px-3"
  }, false, ctx.activeCallLog > 0 ? element("div", {
    "className": "col p-1 mb-2"
  }, false, element("button", {
    "className": "btn btn-sm btn-danger btn-block rounded"
  }, false, "مشاور در حال مکالمه میباشد")) : element("div", {
    "className": "col-12"
  }, false, ctx.item.visit_type == 'b' || 'c' ? element("div", {
    "className": "mb-2"
  }, false, element("p", {
    "className": "small"
  }, false, element("i", {
    "className": "fas fa-circle violet mx-1"
  }, false), "جهت رزرو نوبت این مشاور کلیک کند"), element(resolve(options, "router-link"), {
    "to": `/visits/${ctx.item.id}/${ctx.item.userId.first_name + '-' + ctx.item.userId.last_name}`,
    "className": "btn btn-info btn-block rounded mb-2"
  }, true, "رزرو نوبت مشاور"), ctx.$store.state.isAuthenticated && ctx.amount > ctx.item.call_price * 10 ? element("div", {}, false, ctx.numbers.length ? element("button", {
    "className": "btn btn-sm btn-success btn-block rounded py-1",
    "data-toggle": "modal",
    "data-target": "#callModal"
  }, false, "شروع مشاوره تلفنی") : element("button", {
    "className": "btn btn-sm btn-success btn-block rounded py-1",
    "onClick": () => {
      ctx.call(ctx.item.userId.id);
    }
  }, false, "شروع مشاوره تلفنی")) : element("div", {}, false, ctx.$store.state.isAuthenticated ? element(resolve(options, "router-link"), {
    "className": "btn btn-sm btn-success btn-block rounded py-1",
    "to": "/transaction/create"
  }, true, "شروع مشاوره تلفنی") : element("button", {
    "className": "btn btn-sm btn-success btn-block rounded py-1",
    "data-toggle": "modal",
    "data-target": "#myModal"
  }, false, "شروع مشاوره تلفنی"))) : null), ctx.item.visit_type == 'b' || 'm' ? element("div", {
    "className": "col-12"
  }, false, ctx.follow ? element(resolve(options, "router-link"), {
    "className": "btn btn-success btn-block rounded py-1",
    "to": ctx.$store.state.isAuthenticated ? `/showconnection/${ctx.item.userId.id}/${ctx.auth_user}` : ''
  }, true, "درخواست مشاوره متنی") : element("button", {
    "className": "btn btn-sm btn-success btn-block rounded py-1",
    "data-toggle": ctx.$store.state.isAuthenticated ? '' : 'modal',
    "data-target": ctx.$store.state.isAuthenticated ? '' : '#myModal',
    "onClick": () => {
      ctx.$store.state.isAuthenticated ? ctx.doFollow() : '';
    }
  }, false, "شروع مشاوره متنی")) : null) : element("div", {
    "className": "mt-3 row"
  }, false, element("div", {
    "className": "col"
  }, false, element("button", {
    "className": "btn btn-sm btn-secondary btn-block rounded"
  }, false, "شروع مشاوره تلفنی")), element("div", {
    "className": "col"
  }, false, element("button", {
    "className": "btn btn-sm btn-secondary btn-block rounded"
  }, false, "شروع مشاوره متنی"))), element("div", {
    "className": "mt-3 text-right"
  }, false, element("p", {
    "className": "my-2"
  }, false, "مشاوره تلفنی ", element("br", {}, false), element("small", {}, false, "شروع تماس بلافاصله بعد از ثبت درخواست")), element("p", {
    "className": "col-12 my-2 text-center text-info"
  }, false, "ابتدا یکی از بسته های زیر را انتخاب کنید"), element("div", {
    "className": "col-12"
  }, false, element("div", {
    "className": "row p-2 border rounded optradio_m setPay10"
  }, false, element("div", {
    "className": "col text-right"
  }, false, "10 دقیقه | ", text(`${parseInt(ctx.item.call_price) * 10} تومان`)), element("div", {
    "className": "col-2 pl-2"
  }, false, element("input", {
    "type": "radio",
    "className": "form-check-input",
    "name": "optradio",
    "onClick": () => {
      ctx.setPay(10);
    }
  }, false))), element("div", {
    "className": "row p-2 border rounded mt-2 optradio_c setPay30"
  }, false, element("div", {
    "className": "col text-right"
  }, false, "30 دقیقه | ", text(`${parseInt(ctx.item.call_price) * 30} تومان`)), element("div", {
    "className": "col-2 pl-2"
  }, false, element("input", {
    "type": "radio",
    "className": "form-check-input",
    "name": "optradio",
    "onClick": () => {
      ctx.setPay(30);
    }
  }, false))), element("div", {
    "className": "row p-2 border rounded my-2 optradio_b setPay60"
  }, false, element("div", {
    "className": "col text-right"
  }, false, "60 دقیقه | ", text(`${parseInt(ctx.item.call_price) * 60} تومان`)), element("div", {
    "className": "col-2 pl-2"
  }, false, element("input", {
    "type": "radio",
    "className": "form-check-input",
    "name": "optradio",
    "onClick": () => {
      ctx.setPay(60);
    }
  }, false)))), element("button", {
    "className": classes(["btn btn-block rounded", ctx.setPays ? 'btn-violet' : 'd-none']),
    "data-toggle": "modal",
    "data-target": ctx.$store.state.isAuthenticated ? '#payment_modal' : '#myModal'
  }, false, text(ctx.msgPay)))), element("div", {
    "className": "col-12 text-dark p-3 mt-3 text-right p-3"
  }, false, element("h6", {
    "className": "text-right border-top pt-3"
  }, false, element("i", {
    "className": "fa-solid fa-clock violet h5 m-0 ml-2"
  }, false), "ساعت های پاسخگویی به مشاوره تلفنی"), ctx.item.oneDay && ctx.item.twoDay && ctx.item.treeDay && ctx.item.fourDay && ctx.item.fiveDay && ctx.item.sixDay && ctx.item.sevenDay ? element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-lg-6 mt-2 mt-lg-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-2"
  }, false, element("div", {
    "className": "bg-violet text-light rounded p-2 px-3 mb-1 mb-lg-2"
  }, false, "شنبه"), element("p", {
    "className": "m-0 px-3"
  }, false, text(ctx.num2fa(`از ${ctx.item.oneDay.substr(0, 5)} الی ${ctx.item.oneDay.substr(6, 5)}`))))), element("div", {
    "className": "col-lg-6 mt-2 mt-lg-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-2"
  }, false, element("div", {
    "className": "bg-violet text-light rounded p-2 px-3 mb-1 mb-lg-2"
  }, false, "یکشنبه"), element("p", {
    "className": "m-0 px-3"
  }, false, text(ctx.num2fa(`از ${ctx.item.twoDay.substr(0, 5)} الی ${ctx.item.twoDay.substr(6, 5)}`))))), element("div", {
    "className": "col-lg-6 mt-2 mt-lg-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-2"
  }, false, element("div", {
    "className": "bg-violet text-light rounded p-2 px-3 mb-1 mb-lg-2"
  }, false, "دوشنبه"), element("p", {
    "className": "m-0 px-3"
  }, false, text(ctx.num2fa(`از ${ctx.item.treeDay.substr(0, 5)} الی ${ctx.item.treeDay.substr(6, 5)}`))))), element("div", {
    "className": "col-lg-6 mt-2 mt-lg-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-2"
  }, false, element("div", {
    "className": "bg-violet text-light rounded p-2 px-3 mb-1 mb-lg-2"
  }, false, "سه شنبه"), element("p", {
    "className": "m-0 px-3"
  }, false, text(ctx.num2fa(`از ${ctx.item.fourDay.substr(0, 5)} الی ${ctx.item.fourDay.substr(6, 5)}`))))), element("div", {
    "className": "col-lg-6 mt-2 mt-lg-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-2"
  }, false, element("div", {
    "className": "bg-violet text-light rounded p-2 px-3 mb-1 mb-lg-2"
  }, false, "چهارشنبه"), element("p", {
    "className": "m-0 px-3"
  }, false, text(ctx.num2fa(`از ${ctx.item.fiveDay.substr(0, 5)} الی ${ctx.item.fiveDay.substr(6, 5)}`))))), element("div", {
    "className": "col-lg-6 mt-2 mt-lg-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-2"
  }, false, element("div", {
    "className": "bg-violet text-light rounded p-2 px-3 mb-1 mb-lg-2"
  }, false, "پنج شنبه"), element("p", {
    "className": "m-0 px-3"
  }, false, text(ctx.num2fa(`از ${ctx.item.sixDay.substr(0, 5)} الی ${ctx.item.sixDay.substr(6, 5)}`))))), element("div", {
    "className": "col-lg-12 mt-2 mt-lg-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-2"
  }, false, element("div", {
    "className": "bg-violet text-light rounded p-2 px-3 mb-1 mb-lg-2"
  }, false, "جمعه"), element("p", {
    "className": "m-0 px-3"
  }, false, text(ctx.num2fa(`از ${ctx.item.sevenDay.substr(0, 5)} الی ${ctx.item.sevenDay.substr(6, 5)}`)))))) : null), element("div", {
    "className": "col-12 rounded text-dark p-3"
  }, false, element("h6", {
    "className": "text-right border-top pt-3 pb-2"
  }, false, element("i", {
    "className": "fa fa-check-circle violet h5 m-0 ml-2"
  }, false), "تضمین گوش شنوا"), element("div", {
    "className": "px-2"
  }, false, element("div", {
    "className": "col-12 text-right py-2"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-auto px-0"
  }, false, element("img", {
    "src": asset('@/assets/account.png'),
    "className": "img-circle-28 rounded-circle p-1 border",
    "alt": "مشاوران تأیید شده"
  }, false)), element("div", {
    "className": "col px-1 pt-1"
  }, false, element("h6", {
    "className": "p-0"
  }, false, "مشاوران تأیید شده")), element("div", {
    "className": "col-12 p-0"
  }, false, element("p", {
    "className": "my-1 text-secondary"
  }, false, "همه ی مشاوران طی یک فرایند دقیق تأیید شده اند")))), element("div", {
    "className": "col-12 text-right py-2"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-auto px-0"
  }, false, element("img", {
    "src": asset('@/assets/love.png'),
    "className": "img-circle-28 rounded-circle p-1 border",
    "alt": "مشاوران تأیید شده"
  }, false)), element("div", {
    "className": "col px-1 pt-1"
  }, false, element("h6", {
    "className": "p-0"
  }, false, "رضایت تضمین شده")), element("div", {
    "className": "col-12 p-0"
  }, false, element("p", {
    "className": "my-1 text-secondary"
  }, false, "اگر از مشاور راضی نبودید. هزینه بازگردانده میشود")))), element("div", {
    "className": "col-12 text-right py-2"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-auto px-0"
  }, false, element("img", {
    "src": asset('@/assets/lock.png'),
    "className": "img-circle-28 rounded-circle p-1 border",
    "alt": "مشاوران تأیید شده"
  }, false)), element("div", {
    "className": "col px-1 pt-1"
  }, false, element("h6", {
    "className": "p-0"
  }, false, "۱۰۰% حفظ حریم شخصی")), element("div", {
    "className": "col-12 p-0"
  }, false, element("p", {
    "className": "my-1 text-secondary"
  }, false, "جزئیات مشاوره و شماره تماس محرمانه خواهد ماند")))))), element("div", {
    "className": "d-lg-none col-12 text-right mb-2"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-auto"
  }, false, element("i", {
    "className": "fas fa-chalkboard-teacher violet h5"
  }, false)), element("div", {
    "className": "col p-0"
  }, false, "آزمون های مشاور")), element("p", {
    "className": "small"
  }, false, element("i", {
    "className": "fas fa-circle violet mx-1"
  }, false), "جهت شرکت در آزمون های مشاور کلیک کند"), element(resolve(options, "router-link"), {
    "to": `/exam/${ctx.item.id}`,
    "className": "btn btn-sm btn-info btn-block rounded"
  }, true, "آزمون های مشاور")), element("div", {
    "className": "col-12 rounded text-dark text-right p-3 comments mb-3"
  }, false, element("h6", {
    "className": "text-right border-top pt-3"
  }, false, element("i", {
    "className": "fa-regular fa-message ml-2"
  }, false), "امتیاز و نظرات کاربران"), element("h5", {
    "className": "text-center"
  }, false, text(ctx.num2fa(ctx.geterStarsAndComments[1]) + ' نظر دارد ')), ctx.allow && ctx.follow ? element("div", {
    "className": "my-3"
  }, false, element("div", {
    "className": "input"
  }, false, element("div", {
    "className": "input-group"
  }, false, element("textarea", {
    "name": "setcontent",
    "id": "setcontent",
    "className": "form-control rounded",
    "rows": "4",
    "__model": {
      value: ctx.setcontent,
      set: $eventValue => {
        ctx.setcontent = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("button", {
    "className": classes(["btn float-left my-2", ctx.setcontent.length > 5 ? 'btn-success' : 'd-none']),
    "onClick": $event => {
      ctx.doComment?.($event);
    }
  }, false, "ثبت نظر شما"), element("div", {
    "className": "col-6 col-lg-3 my-2 p-0"
  }, false, element("select", {
    "className": "form-control",
    "__model": {
      value: ctx.setstars,
      set: $eventValue => {
        ctx.setstars = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false, element("option", {
    "value": "1"
  }, false, "۱ ستاره"), element("option", {
    "value": "2"
  }, false, "۲ ستاره"), element("option", {
    "value": "3"
  }, false, "۳ ستاره"), element("option", {
    "value": "4"
  }, false, "۴ ستاره"), element("option", {
    "value": "5"
  }, false, "۵ ستاره"))))) : null, list(ctx.comment, c => element("div", {
    "key": c.id,
    "className": "border rounded p-2 mb-2"
  }, false, element("div", {
    "className": "float-left m-1 bg-success p-1 px-2 text-light rounded rounded d-flex"
  }, false, element("p", {
    "className": "m-0 px-1"
  }, false, text(ctx.num2fa(c.stars))), element(resolve(options, "Star"), {
    "className": "text-light"
  }, true)), element("p", {
    "className": "my-1 text-secondary"
  }, false, text(ctx.num2fa(`${c.created_at.substr(0, 10)} ${c.created_at.substr(11, 5)}`))), text(c.content))))))), element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "profile-card-view bg-white rounded text-dark p-3 pt-4 mt-5 d-none d-lg-block",
    "style": "max-height: 500px;"
  }, false, ctx.allow && ctx.item.services && ctx.checkTime() ? element("div", {}, false, ctx.activeCallLog > 0 ? element("div", {
    "className": "my-2"
  }, false, element("button", {
    "className": "btn btn-outline-danger btn-block rounded"
  }, false, "مشاور در حال مکالمه میباشد")) : element("div", {}, false, ctx.item.visit_type == 'b' || 'c' ? element("div", {
    "className": "my-2"
  }, false, ctx.$store.state.isAuthenticated && ctx.amount > ctx.item.call_price * 10 ? element("div", {}, false, ctx.numbers.length ? element("button", {
    "className": "btn btn-outline-success btn-block rounded",
    "data-toggle": "modal",
    "data-target": "#callModal"
  }, false, "شروع مشاوره تلفنی") : element("button", {
    "className": "btn btn-outline-success btn-block rounded",
    "onClick": () => {
      ctx.call(ctx.item.userId.id);
    }
  }, false, "شروع مشاوره تلفنی")) : element("div", {}, false, ctx.$store.state.isAuthenticated ? element(resolve(options, "router-link"), {
    "className": "btn btn-outline-success btn-block rounded",
    "to": "/transaction/create"
  }, true, "شروع مشاوره تلفنی") : element("button", {
    "className": "btn btn-outline-success btn-block rounded",
    "data-toggle": "modal",
    "data-target": "#myModal"
  }, false, "شروع مشاوره تلفنی"))) : null), ctx.item.visit_type == 'b' || 'm' ? element("div", {}, false, ctx.follow ? element(resolve(options, "router-link"), {
    "className": "btn btn-outline-success btn-block rounded",
    "to": ctx.$store.state.isAuthenticated ? `/showconnection/${ctx.item.userId.id}/${ctx.auth_user}` : ''
  }, true, "شروع مشاوره متنی") : element("button", {
    "className": "btn btn-outline-success btn-block rounded",
    "data-toggle": ctx.$store.state.isAuthenticated ? '' : 'modal',
    "data-target": ctx.$store.state.isAuthenticated ? '' : '#myModal',
    "onClick": () => {
      ctx.$store.state.isAuthenticated ? ctx.doFollow() : '';
    }
  }, false, "شروع مشاوره متنی")) : null) : element("div", {}, false, element("button", {
    "className": "btn btn-secondary btn-block rounded my-3"
  }, false, "شروع مشاوره تلفنی"), element("button", {
    "className": "btn btn-secondary btn-block rounded"
  }, false, "شروع مشاوره متنی")), element("div", {
    "className": "mt-3 text-right"
  }, false, element("button", {
    "className": "float-left btn py-0",
    "data-toggle": "modal",
    "data-target": "#information"
  }, false, element("i", {
    "className": "fa-solid fa-circle-info h5 violet"
  }, false)), element("div", {
    "className": "d-flex"
  }, false, element("i", {
    "className": "fa-solid fa-mobile violet ml-2 h5"
  }, false), element("p", {
    "className": "m-0 mx-1"
  }, false, "مشاوره تلفنی")), element("p", {
    "className": "small"
  }, false, element("i", {
    "className": "fas fa-circle violet mx-1"
  }, false), "شروع تماس بلافاصله بعد از ثبت درخواست"), element("p", {
    "className": "my-2 text-center text-info"
  }, false, "ابتدا یکی از بسته های زیر را انتخاب کنید"), element("div", {
    "className": "col-12"
  }, false, element("div", {
    "className": "row p-2 border rounded optradio_m setPay10"
  }, false, element("div", {
    "className": "col text-right"
  }, false, text(ctx.num2fa(`10 دقیقه | ${parseInt(ctx.item.call_price) * 10} تومان`))), element("div", {
    "className": "col-2 pl-2"
  }, false, element("input", {
    "type": "radio",
    "className": "form-check-input",
    "name": "optradio",
    "onClick": () => {
      ctx.setPay(10);
    }
  }, false))), element("div", {
    "className": "row p-2 border rounded mt-2 optradio_c setPay30"
  }, false, element("div", {
    "className": "col text-right"
  }, false, text(ctx.num2fa(`30 دقیقه | ${parseInt(ctx.item.call_price) * 30} تومان`))), element("div", {
    "className": "col-2 pl-2"
  }, false, element("input", {
    "type": "radio",
    "className": "form-check-input",
    "name": "optradio",
    "onClick": () => {
      ctx.setPay(30);
    }
  }, false))), element("div", {
    "className": "row p-2 border rounded my-2 optradio_b setPay60"
  }, false, element("div", {
    "className": "col text-right"
  }, false, text(ctx.num2fa(`60 دقیقه | ${parseInt(ctx.item.call_price) * 60} تومان`))), element("div", {
    "className": "col-2 pl-2"
  }, false, element("input", {
    "type": "radio",
    "className": "form-check-input",
    "name": "optradio",
    "onClick": () => {
      ctx.setPay(60);
    }
  }, false)))), element("button", {
    "className": classes(["btn btn-block rounded", ctx.setPays ? 'btn-violet' : 'd-none']),
    "data-toggle": "modal",
    "data-target": ctx.$store.state.isAuthenticated ? '#payment_modal' : '#myModal'
  }, false, text(ctx.num2fa(ctx.msgPay))))), ctx.item.services && !ctx.checkTime() ? element("div", {
    "className": "profile-card-view bg-white rounded text-dark p-3 pt-4 mt-3 d-none d-lg-block",
    "style": "max-height: 500px;"
  }, false, ctx.item.visit_type == 'b' || 'c' ? element("div", {
    "className": "text-right"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-auto"
  }, false, element("i", {
    "className": "far fa-calendar violet h5"
  }, false)), element("div", {
    "className": "col p-0"
  }, false, "رزرو نوبت مشاور")), element("p", {
    "className": "small"
  }, false, element("i", {
    "className": "fas fa-circle violet mx-1"
  }, false), "جهت رزرو نوبت این مشاور کلیک کند"), element(resolve(options, "router-link"), {
    "to": `/visits/${ctx.item.id}/${ctx.item.userId.first_name + '-' + ctx.item.userId.last_name}`,
    "className": "btn btn-info btn-block rounded"
  }, true, "رزرو نوبت مشاور")) : null) : null, element("div", {
    "className": "profile-card-view bg-white rounded text-dark p-3 pt-4 mt-3 d-none d-lg-block",
    "style": "max-height: 500px;"
  }, false, element("div", {
    "className": "text-right"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-auto"
  }, false, element("i", {
    "className": "fas fa-chalkboard-teacher violet h5"
  }, false)), element("div", {
    "className": "col p-0"
  }, false, "آزمون های مشاور")), element("p", {
    "className": "small"
  }, false, element("i", {
    "className": "fas fa-circle violet mx-1"
  }, false), "جهت شرکت در آزمون های مشاور کلیک کند"), element(resolve(options, "router-link"), {
    "to": `/exam/${ctx.item.id}`,
    "className": "btn btn-info btn-block rounded"
  }, true, "آزمون های مشاور"))))), element("div", {
    "className": "modal",
    "id": "myModal"
  }, false, "`` ", element("div", {
    "className": "modal-dialog text-dark"
  }, false, element("div", {
    "className": "modal-content mt-5"
  }, false, element("div", {
    "className": "p-3 bg-light text-right"
  }, false, ctx.nextStep ? element("h6", {}, false, "کد ارسال شده را وارد کنید") : element("h6", {}, false, "ثبت نام یا ورود به ناحیه کاربری")), element("div", {
    "className": "modal-body"
  }, false, ctx.nextStep ? element("div", {}, false, ctx.timer >= 1 ? element("div", {
    "className": "form-group"
  }, false, element("input", {
    "type": "text",
    "className": classes(["form-control text-left name", {
      'is-invalid': ctx.codeE === true
    }]),
    "placeholder": "کد ۵ رقمی را وارد کنید",
    "__model": {
      value: ctx.code,
      set: $eventValue => {
        ctx.code = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), ctx.codeE ? element("div", {
    "className": "text-danger"
  }, false, text(ctx.codeEM)) : null) : null, ctx.timer >= 1 ? element("button", {
    "className": "btn btn-info btn-block text-light mb-2",
    "onClick": $event => {
      ctx.doLogin?.($event);
    }
  }, false, "ورود کد") : null, ctx.timer >= 1 ? element("div", {}, false, " ...اعتبار کد تا ", ctx.timer >= 11 ? element("span", {}, false, text(ctx.timer)) : ctx.timer >= 6 ? element("span", {
    "className": "text-warning"
  }, false, text(ctx.timer)) : element("span", {
    "className": "text-danger"
  }, false, text(ctx.timer)), " ثانیه ") : element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-12 mb-3"
  }, false, "اگر کد را دریافت نکردید از روش های زیر استفاده کنید"), element("div", {
    "className": "col-auto col-lg text-left"
  }, false, ctx.alert ? element("button", {
    "className": "btn btn-info",
    "onClick": $event => {
      ctx.resendCreateCode?.($event);
    }
  }, false, "ارسال مجدد کد") : element("button", {
    "className": "btn btn-secondary",
    "onClick": $event => {
      ctx.resendCreateCode?.($event);
    }
  }, false, "در حال ارسال")), element("div", {
    "className": "col-auto col-lg text-right"
  }, false, ctx.calling ? element("button", {
    "className": "btn btn-info",
    "onClick": $event => {
      ctx.callCreateCode?.($event);
    }
  }, false, "اعلام کد از طریق تماس") : element("button", {
    "className": "btn btn-secondary"
  }, false, "در حال ارسال")))) : element("div", {
    "className": "form-group text-right"
  }, false, element("label", {
    "htmlFor": "usernameInput"
  }, false, "شماره موبایل خود را وارد کنید"), element("div", {
    "className": "input-group m-0 mt-2"
  }, false, element("input", {
    "type": "text",
    "className": classes(["form-control text-left name", {
      'is-invalid': ctx.usernameE === true
    }]),
    "onPaste": $event => {
      if ((() => {
        return false;
      })() === false) $event.preventDefault();
    },
    "placeholder": "فرمت موبایل 9121237788",
    "__model": {
      value: ctx.username,
      set: $eventValue => {
        ctx.username = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), element("div", {
    "className": "input-group-prepend"
  }, false, element("div", {
    "className": "input-group-text"
  }, false, "+98"))), element("div", {
    "className": "text-dangerfeedback"
  }, false, text(ctx.usernameEM)))), element("div", {
    "className": "d-flex p-2 border-top"
  }, false, !ctx.submited && !ctx.nextStep ? element("button", {
    "className": "btn btn-success ml-2",
    "onClick": $event => {
      ctx.createCode?.($event);
    }
  }, false, "ورود یا ثبت نام") : null, element("button", {
    "type": "button",
    "className": "btn btn-secondary",
    "id": "loginModalClose",
    "data-dismiss": "modal"
  }, false, "انصراف"))))), element("div", {
    "className": "modal text-dark",
    "id": "callModal"
  }, false, element("div", {
    "className": "modal-dialog mt-5"
  }, false, element("div", {
    "className": "modal-content"
  }, false, element("div", {
    "className": "p-3 bg-light"
  }, false, element("h5", {
    "className": "text-right m-2"
  }, false, "تماس با ", text(String([ctx.item.userId.first_name, ctx.item.userId.last_name].join(' '))))), element("div", {
    "className": "modal-body"
  }, false, ctx.number ? element("h6", {}, false, "تماس از شماره ", element("span", {}, false, text(String(ctx.number)))) : element("h6", {}, false, "یک شماره انتخاب کنید"), element("button", {
    "className": "btn btn-outline-info btn-block",
    "onClick": () => {
      ctx.number = ctx.meUnmber;
    }
  }, false, "استفاده از شماره : ", text(ctx.meUnmber)), ctx.numbers.length ? element("div", {
    "className": "my-2"
  }, false, list(ctx.numbers, num => element("div", {
    "key": num.id
  }, false, element("button", {
    "className": "btn btn-outline-info btn-block",
    "onClick": () => {
      ctx.number = num.number;
    }
  }, false, "استفاده از شماره : ", text(num.subject))))) : null), element("div", {
    "className": "d-flex p-2 border-top"
  }, false, !ctx.number ? element("button", {
    "className": "btn btn-success mx-2",
    "disabled": true
  }, false, "مشاوره تلفنی") : element("button", {
    "className": "btn btn-success mx-2",
    "onClick": () => {
      ctx.call(ctx.item.userId.id);
    }
  }, false, "مشاوره تلفنی"), element("button", {
    "type": "button",
    "className": "btn btn-secondary",
    "data-dismiss": "modal"
  }, false, "انصراف")), element("div", {
    "className": "modal-footer row"
  }, false, element("div", {
    "className": "col text-right"
  }, false))))), element("div", {
    "className": "modal text-dark",
    "id": "information"
  }, false, element("div", {
    "className": "modal-dialog mt-5"
  }, false, element("div", {
    "className": "modal-content"
  }, false, element("div", {
    "className": "modal-body p-0"
  }, false, element("div", {
    "className": "p-2 pb-5"
  }, false, element("h6", {
    "className": "float-right p-2 mt-1"
  }, false, "راهنمای مشاوره تلفنی"), element("button", {
    "type": "button",
    "className": "btn text-secondary float-left",
    "data-dismiss": "modal"
  }, false, element("i", {
    "className": "fa fa-close text-danger h5"
  }, false))), element("div", {
    "className": "bg-light p-3 text-right p-justify"
  }, false, element("p", {
    "className": "my-4"
  }, false, element("i", {
    "className": "fas fa-circle mx-1 text-info"
  }, false), " قابلیت ارسال پیام و فایل تا ۲۴ ساعت بعد از مشاوره "), element("p", {
    "className": "my-4"
  }, false, element("i", {
    "className": "fas fa-circle mx-1 text-info"
  }, false), " ارسال مدارک پزشکی قبل از تماس برای پزشک "), element("p", {
    "className": "my-4"
  }, false, element("i", {
    "className": "fas fa-circle mx-1 text-info"
  }, false), " برقراری تماس خودکار و امن بلافاصله بعد از درخواست توسط شماره 02162999042 "), element("p", {
    "className": "my-4"
  }, false, element("i", {
    "className": "fas fa-circle mx-1 text-info"
  }, false), " در مشاوره تلفنی، بعد از ثبت درخواست، بلافاصله توسط شماره 02162999042 با شما تماس گرفته خواهد شد. "), element("p", {
    "className": "my-4"
  }, false, element("i", {
    "className": "fas fa-circle mx-1 text-info"
  }, false), " در رزرو مشاوره تلفنی، مشاور یا پزشک حداکثر تا 24 ساعت با شما تماس میگیرد در غیر این صورت درخواست شما به صورت خودکار لغو و وجه پرداختی شما به حساب کاربریتان باز می‌گردد. "), element("p", {
    "className": "my-4"
  }, false, element("i", {
    "className": "fas fa-circle mx-1 text-info"
  }, false), " در صورتی که تماس برقرار شده قبل از اتمام زمان مشاوره به دلایل فنی قطع گردد، از طریق تماس با پشتیبانی، ادامه تماس شما برقرار خواهد شد. "), element("p", {
    "className": "my-4"
  }, false, element("i", {
    "className": "fas fa-circle mx-1 text-info"
  }, false), " در صورتی که تماس برقرار شده زیر 1 دقیقه باشد، مبلغ مشاوره، به حساب کاربری گوش شنوا شما باز خواهد گشت. ")))))), element("div", {
    "className": "modal text-dark",
    "id": "payment_modal"
  }, false, element("div", {
    "className": "modal-dialog mt-5"
  }, false, element("div", {
    "className": "modal-content"
  }, false, element("div", {
    "className": "modal-body p-0"
  }, false, element("div", {
    "className": "p-2 pb-5"
  }, false, element("h6", {
    "className": "float-left p-2 mt-1"
  }, false, "جزییات سفارش"), element("button", {
    "type": "button",
    "className": "btn text-secondary float-right",
    "data-dismiss": "modal"
  }, false, "انصراف")), element("div", {
    "className": "avatar"
  }, false, element("div", {
    "className": "box"
  }, false, ctx.item.userId.avatar ? element("img", {
    "src": ctx.item.userId.avatar,
    "alt": "avatar",
    "className": classes(["img-circle rounded-circle", ctx.item.services && ctx.checkTime() ? 'img-border-success' : 'img-border-danger'])
  }, false) : element("img", {
    "src": asset(`@/assets/phone.png`),
    "alt": "avatar",
    "className": classes(["img-circle rounded-circle", ctx.item.services && ctx.checkTime() ? 'img-border-success' : 'img-border-danger'])
  }, false), ctx.item.userId.first_name ? element("h6", {
    "className": "text-dark font-weight-bold m-0 my-2 my-lg-3"
  }, false, text(String([ctx.item.userId.first_name, ctx.item.userId.last_name].join(' ')))) : element("h6", {
    "className": "text-dark font-weight-bold m-0 my-2 my-lg-3"
  }, false, "نام شخص وارد نشده"))), element("div", {
    "className": "bg-light p-3 text-right"
  }, false, element("p", {
    "className": "my-2"
  }, false, " پس از تکمیل فرآیند پرداخت ارتباط شما با مشاور بصورت خودکار ایجاد میشود "))), element("div", {
    "className": "modal-footer"
  }, false, element("button", {
    "className": "btn btn-success bnn-block rounded",
    "onClick": () => {
      ctx.pay();
    }
  }, false, "پرداخت و ارتباط با مشاوره")))))) : null), props, options);
}
