// Migrated from views/auth/Register.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, classes, inheritAttrs } from '@/migration/runtime.jsx';
import { normalizeDigits, normalizeMobileInput, isValidIranMobile, isValidOtp } from "@/utils/authOtp.js";
import axios from 'axios';
const options = {
  name: 'RegisterPage',
  data() {
    return {
      password: 'zxcvbnm,./72ZXCVB',
      username: '',
      newUsername: [],
      usernameE: null,
      usernameEM: null,
      codeE: null,
      codeEM: null,
      submited: false,
      nextStep: false,
      code: '',
      calling: true,
      alert: false,
      newCode: [],
      timer: 120
    };
  },
  methods: {
    studentUpdate: function () {
      if (this.timer > 0) {
        this.timer -= 1;
        this.$timeout(this.studentUpdate, 1000);
      }
    },
    doAuthor() {
      if (!isValidOtp(this.code)) {
        this.codeE = true;
        this.codeEM = "کد باید عددی و حداقل ۵ رقم باشد";
        if (this.code.length == 0) {
          this.codeEM = "فیلد کد اجباری هست";
        }
      } else {
        this.codeE = false;
        this.codeEM = '';
        this.newCode = normalizeDigits(this.code).split('');
        axios.post('/get-code/', {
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
                this.$router.push("/uptoauthor");
              }
            });
          } else {
            this.codeE = true, this.codeEM = "کد اشتباه است ,لطفا دقت کنید ,دفعات ارسال کد ۴ بار میباشد";
          }
        }).catch(e => this.codeEM = e.response.data, this.codeE = true);
      }
    },
    createCode() {
      if (!isValidIranMobile(this.username)) {
        this.usernameE = true;
        this.usernameEM = "شماره موبایل معتبر وارد کنید";
        if (this.username.length == 0) {
          this.usernameEM = "فیلد موبایل اجباری هست";
        }
      } else {
        this.submited = true;
        this.usernameE = false;
        this.usernameEM = "";
        this.newUsername = normalizeMobileInput(this.username).split('');
        if (String(this.newUsername.join(""))[0] != 9) {
          this.usernameE = true;
          this.usernameEM = "موبایل نامعتبر, شماره باید با 9 شروع شود";
        } else {
          axios.post('/api/auth/users/', {
            password: this.password,
            username: String(this.newUsername.join(""))
          }).then(response => {
            if (response.status == 201) {
              axios.post('/create-code/', {
                username: String(this.newUsername.join(""))
              }).then(response => {
                void 0;
                this.nextStep = true;
                this.alert = true;
                this.submited = false;
                this.timer = 120;
                this.studentUpdate();
              }).catch(e => {
                this.usernameEM = e.response?.data?.errors || "ارسال کد تایید ناموفق بود";
                this.usernameE = true;
                this.submited = false;
              });
            }
          }).catch(e => {
            this.usernameE = true;
            this.submited = false;
            this.usernameEM = e.response?.data?.username?.join(" ") || "ثبت نام ناموفق بود";
          });
        }
      }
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
          username: this.username
        }).then(response => {
          if (response.data[0] == 'ok') {
            this.calling = false;
            this.timer = 91;
            this.studentUpdate();
          }
        }).catch(e => this.usernameEM = e.response.data.errors, this.usernameE = true);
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
        this.timer = 120;
        this.studentUpdate();
      }).catch(e => {
        this.alert = false;
        this.usernameE = true;
        this.usernameEM = e.response?.data?.errors || "ارسال مجدد کد ناموفق بود";
      });
    }
  },
  mounted() {
    this.$store.state.filter = false;
    this.$store.state.runAnimation = false;
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "Register"
  }, false, ctx.alert ? element("div", {
    "className": "alert alert-warning alert-dismissible fade show",
    "role": "alert"
  }, false, element("a", {
    "className": "float-right h1",
    "data-dismiss": "alert",
    "aria-label": "Close"
  }, false, element("span", {
    "aria-hidden": "true"
  }, false, "×")), element("h6", {
    "className": "violet text-center mt-2 ml-5"
  }, false, "کد تایید به شماره ارسال شد")) : null, ctx.nextStep ? element("div", {
    "className": "d-lg-none shadow redu20 bg-violet p-5 m-3"
  }, false, element("h6", {
    "className": "mb-4"
  }, false, "کد ارسال شده را وارد کنید"), element("div", {
    "className": "mt-lg-4 mb-4"
  }, false, ctx.timer >= 1 ? element("div", {
    "className": "form-group"
  }, false, element("input", {
    "type": "text",
    "inputMode": "numeric",
    "autoComplete": "one-time-code",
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
    "className": "btn btn-block btn-light",
    "style": "color:#3c0b64;",
    "onClick": $event => {
      ctx.doAuthor?.($event);
    }
  }, false, "ورود کد") : null), ctx.timer >= 1 ? element("div", {
    "className": "h5"
  }, false, " ...اعتبار کد تا ", ctx.timer >= 11 ? element("span", {
    "className": "text-light"
  }, false, text(ctx.timer)) : ctx.timer >= 6 ? element("span", {
    "className": "text-warning"
  }, false, text(ctx.timer)) : element("span", {
    "className": "text-danger"
  }, false, text(ctx.timer)), " ثانیه ") : element("div", {}, false, element("div", {
    "className": "mb-3"
  }, false, "اگر کد را دریافت نکردید از روش های زیر استفاده کنید"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col text-left"
  }, false, ctx.alert ? element("button", {
    "className": "btn btn-sm btn-light",
    "style": "color:#3c0b64;",
    "onClick": $event => {
      ctx.resendCreateCode?.($event);
    }
  }, false, "ارسال مجدد کد") : element("button", {
    "className": "btn btn-sm btn-light",
    "style": "color:#3c0b64;",
    "onClick": $event => {
      ctx.resendCreateCode?.($event);
    }
  }, false, "در حال ارسال")), element("div", {
    "className": "col text-right"
  }, false, ctx.calling ? element("button", {
    "className": "btn btn-sm btn-light",
    "style": "color:#3c0b64;",
    "onClick": $event => {
      ctx.callCreateCode?.($event);
    }
  }, false, "ارسال کد صوتی") : element("button", {
    "className": "btn btn-sm btn-light",
    "style": "color:#3c0b64;"
  }, false, "در حال ارسال")))), element("br", {}, false)) : null, element("div", {
    "className": "col-xl-8 col-lg-10 mx-auto mt-lg-4 mb-lg-4"
  }, false, element("div", {
    "className": "row m-2 pt-4 pb-4 pt-lg-5 pb-lg-5 shadow redu20 bg-text-dark"
  }, false, element("div", {
    "className": "col-lg d-none d-lg-block pt-4 pb-4"
  }, false, element("img", {
    "src": "https://my.mihanwebhost.com/templates/mwh/images/pagesIcon/login-01-01.svg",
    "className": "img",
    "alt": ""
  }, false)), element("div", {
    "className": "col-lg-7 mt-lg-4 pt-lg-4 pb-lg-4"
  }, false, ctx.nextStep ? element("div", {
    "className": "col-12 col-lg-10 mx-auto d-none d-lg-block pt-5"
  }, false, element("h5", {
    "className": "mb-4"
  }, false, "کد ارسال شده را وارد کنید"), element("div", {
    "className": "mt-lg-4 mb-4"
  }, false, ctx.timer >= 1 ? element("div", {
    "className": "form-group"
  }, false, element("input", {
    "type": "text",
    "inputMode": "numeric",
    "autoComplete": "one-time-code",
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
    "className": "btn btn-block btn-light",
    "style": "color:#3c0b64;",
    "onClick": $event => {
      ctx.doAuthor?.($event);
    }
  }, false, "ورود کد") : null), ctx.timer >= 1 ? element("div", {
    "className": "h5"
  }, false, " ...اعتبار کد تا ", ctx.timer >= 11 ? element("span", {
    "className": "text-light"
  }, false, text(ctx.timer)) : ctx.timer >= 6 ? element("span", {
    "className": "text-warning"
  }, false, text(ctx.timer)) : element("span", {
    "className": "text-danger"
  }, false, text(ctx.timer)), " ثانیه ") : element("div", {}, false, element("div", {
    "className": "mb-3"
  }, false, "اگر کد را دریافت نکردید از روش های زیر استفاده کنید"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col text-left"
  }, false, ctx.alert ? element("button", {
    "className": "btn btn-sm btn-light",
    "style": "color:#3c0b64;",
    "onClick": $event => {
      ctx.resendCreateCode?.($event);
    }
  }, false, "ارسال مجدد کد") : element("button", {
    "className": "btn btn-sm btn-light",
    "style": "color:#3c0b64;",
    "onClick": $event => {
      ctx.resendCreateCode?.($event);
    }
  }, false, "در حال ارسال")), element("div", {
    "className": "col text-right"
  }, false, ctx.calling ? element("button", {
    "className": "btn btn-sm btn-light",
    "style": "color:#3c0b64;",
    "onClick": $event => {
      ctx.callCreateCode?.($event);
    }
  }, false, "ارسال کد صوتی") : element("button", {
    "className": "btn btn-sm btn-light",
    "style": "color:#3c0b64;"
  }, false, "در حال ارسال"))))) : null, !ctx.nextStep ? element("div", {
    "className": "col-12 col-lg-10 mx-auto"
  }, false, element("h4", {
    "className": "d-none d-lg-block text-right border-bottom"
  }, false, " ثبت نام مشاور ", element("div", {
    "className": "mt-3 h6"
  }, false, "گوش شنوا شروع تحقق یک رویاست")), element("div", {
    "className": classes(["d-lg-none text-right pt-4", "h5"])
  }, false, " ثبت نام مشاور ", element("h6", {
    "className": "mt-2"
  }, false, "گوش شنوا شروع تحقق یک رویاست")), element("div", {
    "className": "form-group text-right mb-lg-4 mt-4"
  }, false, element("label", {
    "htmlFor": "usernameInput"
  }, false, "شماره موبایل خود را وارد کنید"), element("div", {
    "className": "input-group mb-2 mt-2 mt-lg-4",
    "style": "direction: ltr;"
  }, false, element("div", {
    "className": "input-group-prepend"
  }, false, element("div", {
    "className": "input-group-text"
  }, false, "+98")), element("input", {
    "type": "tel",
    "inputMode": "numeric",
    "autoComplete": "tel",
    "className": classes(["form-control text-left name", {
      'is-invalid': ctx.usernameE === true
    }]),
    "placeholder": "موبایل مثل 9128068983",
    "__model": {
      value: ctx.username,
      set: $eventValue => {
        ctx.username = $eventValue;
      },
      number: false
    },
    "__inputType": "tel"
  }, false)), ctx.usernameE ? element("div", {
    "className": "text-danger"
  }, false, text(ctx.usernameEM)) : null), element("div", {}, false, !ctx.submited ? element("button", {
    "className": "btn btn-block btn-success mb-2",
    "onClick": $event => {
      ctx.createCode?.($event);
    }
  }, false, "ثبت مشاور") : null)) : null, element("div", {
    "className": "form-group form-check"
  }, false, " با ثبت نام ", element("a", {
    "href": "https://gosheshenava.com/terms/"
  }, false, "قوانین و مقررات"), " را می پذیرم ")))))), props, options);
}
