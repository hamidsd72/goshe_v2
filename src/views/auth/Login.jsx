// Migrated from views/auth/Login.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, classes, inheritAttrs } from '@/migration/runtime.jsx';
import { normalizeDigits, normalizeMobileInput, isValidIranMobile, isValidOtp } from "@/utils/authOtp.js";
import axios from 'axios';
const options = {
  name: 'LoginPage',
  data() {
    return {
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
      timer: 120
    };
  },
  methods: {
    alert_msg_toggle() {
      document.querySelector('#alert_msg').classList.toggle('d-none');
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
                this.$router.push("/dashboard");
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
          axios.post('/create-code/', {
            username: String(this.newUsername.join(""))
          }).then(response => {
            void 0;
            this.nextStep = true;
            this.alert = true;
            this.timer = 120;
            this.submited = false;
            this.studentUpdate();
          }).catch(e => {
            if (e.response?.data?.errors == "شماره یافت نشد") {
              axios.post('/api/auth/users/', {
                password: this.password,
                username: String(this.newUsername.join(""))
              }).then(response => {
                if (response.status == 201) {
                  return axios.post('/create-code/', {
                    username: response.data.username
                  });
                }
                return null;
              }).then(response => {
                if (response) {
                  this.nextStep = true;
                  this.alert = true;
                  this.timer = 120;
                  this.submited = false;
                  this.studentUpdate();
                }
              }).catch(e => {
                this.usernameE = true;
                this.usernameEM = e.response?.data?.errors || e.response?.data?.username?.join(" ") || "ارسال کد تایید ناموفق بود";
                this.submited = false;
              });
            } else {
              this.usernameE = true;
              this.usernameEM = e.response?.data?.errors || "ارسال کد تایید ناموفق بود";
              this.nextStep = false;
              this.alert = false;
              this.submited = false;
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
        this.alert_msg_toggle;
        this.timer = 120;
        this.studentUpdate();
      }).catch(e => {
        this.alert = false;
        this.usernameE = true;
        this.usernameEM = e.response?.data?.errors || "ارسال مجدد کد ناموفق بود";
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
            this.timer = 20;
            this.studentUpdate();
          }
        }).catch(e => {
          void 0;
          this.usernameEM = e.response.data.errors;
          this.usernameE = true;
        });
      }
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
    "className": "Login pt-lg-5 container"
  }, false, element("div", {
    "className": "col-12"
  }, false, ctx.alert ? element("div", {
    "id": "alert_msg",
    "className": "row mb-2 py-3 bg-success text-light"
  }, false, element("div", {
    "className": "col-2 col-lg-1 p-0"
  }, false, element("button", {
    "className": "close",
    "style": "float: unset !important;",
    "onClick": $event => {
      ctx.alert_msg_toggle?.($event);
    }
  }, false, "×")), element("div", {
    "className": "col p-0 text-center"
  }, false, element("h6", {
    "className": "m-0 p-0"
  }, false, "کد تایید ارسال شد"))) : null, element("div", {
    "className": "col-lg-6 mx-auto py-3 rounded bg-white mt-lg-4 py-lg-4"
  }, false, ctx.nextStep ? element("div", {
    "className": "col-12 col-lg-10 mx-auto"
  }, false, element("div", {
    "className": "text-right border-bottom pb-2 mb-3"
  }, false, element("h5", {}, false, "کد ارسال شده را وارد کنید")), element("div", {
    "className": "mb-3"
  }, false, element("div", {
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
  }, false, text(ctx.codeEM)) : null), element("button", {
    "className": "btn btn-block btn-success",
    "onClick": $event => {
      ctx.doLogin?.($event);
    }
  }, false, "ورود کد")), ctx.timer >= 1 ? element("div", {}, false, " ...درخواست مجدد کد تا ", ctx.timer >= 11 ? element("span", {
    "className": "text-dark"
  }, false, text(ctx.timer)) : ctx.timer >= 6 ? element("span", {
    "className": "text-warning"
  }, false, text(ctx.timer)) : element("span", {
    "className": "text-danger"
  }, false, text(ctx.timer)), " ثانیه ") : element("div", {}, false, element("div", {
    "className": "row mt-2 mt-lg-4"
  }, false, element("div", {
    "className": "col"
  }, false, ctx.alert ? element("button", {
    "className": "btn btn-sm btn-block btn-light text-info fs-sm-12",
    "onClick": $event => {
      ctx.resendCreateCode?.($event);
    }
  }, false, "ارسال مجدد کد") : element("button", {
    "className": "btn btn-sm btn-block btn-light text-info fs-sm-12",
    "onClick": $event => {
      ctx.resendCreateCode?.($event);
    }
  }, false, "در حال ارسال")), element("div", {
    "className": "col"
  }, false, ctx.calling ? element("button", {
    "className": "btn btn-sm btn-block btn-light text-info fs-sm-12",
    "onClick": $event => {
      ctx.callCreateCode?.($event);
    }
  }, false, "ارسال کد صوتی") : element("button", {
    "className": "btn btn-sm btn-block btn-light text-info fs-sm-12"
  }, false, "در حال ارسال")))), element("br", {}, false)) : null, !ctx.nextStep ? element("div", {
    "className": "col-12 col-lg-10 mx-auto"
  }, false, element("div", {
    "className": "text-right border-bottom"
  }, false, element("h5", {}, false, "ثبت نام یا ورود به ناحیه کاربری"), element("p", {
    "className": "my-3"
  }, false, "گوش شنوا شروع تحقق یک رویاست")), element("div", {
    "className": "form-group text-right pt-3"
  }, false, element("label", {
    "htmlFor": "usernameInput"
  }, false, "شماره موبایل خود را وارد کنید"), element("div", {
    "className": "input-group bg-light border rounded mt-3"
  }, false, element("input", {
    "type": "tel",
    "inputMode": "numeric",
    "autoComplete": "tel",
    "className": classes(["form-control text-left bg-transparent border-none name", {
      'is-invalid': ctx.usernameE === true
    }]),
    "placeholder": "9128068983",
    "__model": {
      value: ctx.username,
      set: $eventValue => {
        ctx.username = $eventValue;
      },
      number: false
    },
    "__inputType": "tel"
  }, false), element("div", {
    "className": "input-group-prepend rounded"
  }, false, element("div", {
    "className": "input-group-text rounded"
  }, false, "+98"))), element("div", {
    "className": "text-danger feedback"
  }, false, text(ctx.usernameEM))), !ctx.submited ? element("button", {
    "className": "btn btn-block btn-success mb-2",
    "onClick": $event => {
      ctx.createCode?.($event);
    }
  }, false, "ورود یا ثبت نام") : null) : null, element("div", {
    "className": "form-group form-check"
  }, false, " با ورود ", element("a", {
    "href": "https://gosheshenava.com/terms/",
    "className": "text-muted"
  }, false, "قوانین و مقررات"), " را می پذیرم "))))), props, options);
}
