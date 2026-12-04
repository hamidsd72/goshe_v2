// Migrated from views/users/Dashboard.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, classes, resolve, asset, inheritAttrs } from '@/migration/runtime.jsx';
import { paginatedResults } from "@/utils/apiTransport.js";
import { missingProfileFields } from "@/utils/consultantProfile.js";
import axios from 'axios';
import DatePicker from "@/migration/DatePicker.jsx";
import NumberModal from "@/components/NumberModal.jsx";
const options = {
  name: 'DashboardPage',
  components: {
    DatePicker,
    NumberModal
  },
  data() {
    return {
      numbers: null,
      numbersLoadError: '',
      profileLoading: true,
      profileLoadError: '',
      anime: false,
      edit: false,
      imageAvatar: true,
      user: {},
      amount: '',
      doctor: [],
      servicesSaving: false,
      servicesError: '',
      category: {},
      is_doctor: false,
      msgNotSee: 0,
      onedayfirst: '',
      onedaylast: '',
      twodayfirst: '',
      twodaylast: '',
      treedayfirst: '',
      treedaylast: '',
      fourdayfirst: '',
      fourdaylast: '',
      fivedayfirst: '',
      fivedaylast: '',
      sixdayfirst: '',
      sixdaylast: '',
      sevendayfirst: '',
      sevendaylast: '',
      usersVisits: 0
    };
  },
  mounted() {
    this.$store.state.filter = false;
    return axios.get('/api/auth/users/me/').then(response => {
      axios.get('numbers/').then(response => {
        this.numbers = paginatedResults(response);
      }).catch(() => {
        this.numbersLoadError = 'دریافت شماره‌ها ناموفق بود. دوباره تلاش کنید.';
      });
      localStorage.setItem("userId", response.data.id);
      localStorage.setItem("username", response.data.username);
      this.$store.state.userId = response.data.id;
      this.$store.state.username = response.data.username;
      axios.get(`messageNotSee/`).then(response => this.msgNotSee = response.data.messageNotSee);
      axios.get(`/amount-user/${response.data.id}/`).then(response => {
        localStorage.setItem("amount", response.data.amount);
        this.$store.state.amount = response.data.amount;
        this.amount = response.data.amount;
      });
      return axios.get(`/my-user/${response.data.id}/`).then(response => {
        this.user = response.data;
        if (response.data.first_name.length && response.data.last_name.length) {
          localStorage.setItem("username", response.data.first_name + ' ' + response.data.last_name);
          this.$store.state.username = response.data.first_name + ' ' + response.data.last_name;
        }
        return axios.get(`/userauthor/?userId=${response.data.id}`).then(response => {
          if (response.data.results.length) {
            this.is_doctor = true;
            localStorage.setItem("doctor", response.data.results[0].id);
            this.$store.state.doctor = response.data.results[0].id;
            this.doctor = response.data.results;
            if (missingProfileFields(this.user).length) {
              this.$router.replace('/complete-profile');
              return;
            }
            this.onedayfirst = response.data.results[0].oneDay.substr(0, 5);
            this.onedaylast = response.data.results[0].oneDay.substr(6, 5);
            this.twodayfirst = response.data.results[0].twoDay.substr(0, 5);
            this.twodaylast = response.data.results[0].twoDay.substr(6, 5);
            this.treedayfirst = response.data.results[0].treeDay.substr(0, 5);
            this.treedaylast = response.data.results[0].treeDay.substr(6, 5);
            this.fourdayfirst = response.data.results[0].fourDay.substr(0, 5);
            this.fourdaylast = response.data.results[0].fourDay.substr(6, 5);
            this.fivedayfirst = response.data.results[0].fiveDay.substr(0, 5);
            this.fivedaylast = response.data.results[0].fiveDay.substr(6, 5);
            this.sixdayfirst = response.data.results[0].sixDay.substr(0, 5);
            this.sixdaylast = response.data.results[0].sixDay.substr(6, 5);
            this.sevendayfirst = response.data.results[0].sevenDay.substr(0, 5);
            this.sevendaylast = response.data.results[0].sevenDay.substr(6, 5);
            axios.get('/category/').then(response => this.category = response.data.results);
          }
        });
      });
    }).catch(e => {
      this.profileLoadError = 'دریافت مشخصات ناموفق بود. دوباره تلاش کنید.';
      if (e.response && e.response.status === 401) {
        this.$store.commit("logout");
        this.$router.push("/login");
      }
    }).finally(() => {
      this.profileLoading = false;
      this.$store.state.runAnimation = false;
    });
  },
  methods: {
    async toggleServices() {
      const doctor = this.doctor[0];
      if (!doctor || !this.user.id || this.servicesSaving) return;
      const services = !doctor.services;
      if (!window.confirm(`وضعیت نمایش ${services ? 'فعال' : 'غیرفعال'} میشود`)) return;
      this.servicesSaving = true;
      this.servicesError = '';
      try {
        const {
          data
        } = await axios.patch(`/createauthor/${this.user.id}/`, {
          services
        });
        if (!data || typeof data.services !== 'boolean') throw new Error('Invalid service status');
        doctor.services = data.services;
      } catch (error) {
        this.servicesError = 'تغییر وضعیت نمایش ناموفق بود؛ دوباره تلاش کنید.';
      } finally {
        this.servicesSaving = false;
      }
    },
    doEdit() {
      this.anime = true;
      axios.patch(`/my-user/${this.user.id}/`, {
        first_name: this.user.first_name,
        last_name: this.user.last_name,
        birthDay: this.user.birthDay,
        codeMelly: this.user.codeMelly,
        province: this.user.province,
        city: this.user.city,
        address: this.user.address
      }).then(response => {
        void 0;
        this.edit = false;
      }).catch(e => {
        void 0;
        document.querySelector('.errors_box').classList.remove('d-none');
        var show_error = document.querySelector('.errors_list');
        show_error.innerHTML = JSON.stringify(e.response.data);
      });
      if (this.is_doctor) {
        let e_oneDay = this.onedayfirst + ',' + this.onedaylast;
        if (this.onedayfirst == '' || this.onedaylast == '') {
          e_oneDay = this.doctor[0].oneDay;
        }
        let e_twoDay = this.twodayfirst + ',' + this.twodaylast;
        if (this.twodayfirst == '' || this.twodaylast == '') {
          e_twoDay = this.doctor[0].twoDay;
        }
        let e_treeDay = this.treedayfirst + ',' + this.treedaylast;
        if (this.treedayfirst == '' || this.treedaylast == '') {
          e_treeDay = this.doctor[0].treeDay;
        }
        let e_fourDay = this.fourdayfirst + ',' + this.fourdaylast;
        if (this.fourdayfirst == '' || this.fourdaylast == '') {
          e_fourDay = this.doctor[0].fourDay;
        }
        let e_fiveDay = this.fivedayfirst + ',' + this.fivedaylast;
        if (this.fivedayfirst == '' || this.fivedaylast == '') {
          e_fiveDay = this.doctor[0].fiveDay;
        }
        let e_sixDay = this.sixdayfirst + ',' + this.sixdaylast;
        if (this.sixdayfirst == '' || this.sixdaylast == '') {
          e_sixDay = this.doctor[0].sixDay;
        }
        let e_sevenDay = this.sevendayfirst + ',' + this.sevendaylast;
        if (this.sevendayfirst == '' || this.sevendaylast == '') {
          e_sevenDay = this.doctor[0].sevenDay;
        }
        axios.patch(`/createauthor/${this.user.id}/`, {
          uid: this.doctor[0].uid,
          call_price: this.doctor[0].call_price,
          msg_price: this.doctor[0].msg_price,
          status: this.doctor[0].status,
          older: this.doctor[0].older,
          shaba: this.doctor[0].shaba,
          visit_type: this.doctor[0].visit_type,
          services: this.doctor[0].services,
          category: this.doctor[0].category,
          certificate: this.doctor[0].certificate,
          oneDay: e_oneDay,
          twoDay: e_twoDay,
          treeDay: e_treeDay,
          fourDay: e_fourDay,
          fiveDay: e_fiveDay,
          sixDay: e_sixDay,
          sevenDay: e_sevenDay
        }).then(response => {
          void 0;
        }).catch(e => {
          void 0;
          document.querySelector('.errors_box').classList.remove('d-none');
          var show_error = document.querySelector('.errors_list');
          show_error.innerHTML = JSON.stringify(e.response.data);
        });
      }
    },
    setAvatar(event) {
      this.$store.state.runAnimation = true;
      this.imageAvatar = false;
      document.querySelectorAll('.closeModal').forEach(modal => {
        modal.click();
      });
      let file = event.target.files[0];
      let custom = file.slice(0, file.size);
      this.avatar = new File([custom], this.user.id + '-' + file.name);
      const fd = new FormData();
      fd.append('avatar', this.avatar, this.avatar.name);
      axios.patch(`/my-user/${this.user.id}/`, fd).then(response => {
        this.edit = false;
        this.user.avatar = response.data.avatar;
      }).catch(e => {
        void 0, alert('مشگل در ارسال اطلاعات کاربر');
      }).finally(() => this.$store.state.runAnimation = false);
    },
    formatMoney(number) {
      let money = (number / 10).toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
      });
      if (money.length > 0) {
        return `تومان ${money.substr(1, money.length - 4)}`;
      }
    },
    refreshNumbers() {
      return axios.get('numbers/').then(response => {
        this.numbers = paginatedResults(response);
        this.numbersLoadError = '';
      }).catch(() => {
        this.numbersLoadError = 'دریافت شماره‌ها ناموفق بود. دوباره تلاش کنید.';
      });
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
    "className": "Dashboard pt-lg-5 pb-3"
  }, false, ctx.msgNotSee > 0 ? element("div", {
    "className": "alert alert-warning alert-dismissible fade show",
    "role": "alert"
  }, false, element("a", {
    "className": "float-right h1",
    "data-dismiss": "alert",
    "aria-label": "Close"
  }, false, element("span", {
    "aria-hidden": "true"
  }, false, "×")), element(resolve(options, "router-link"), {
    "to": "/connection"
  }, true, element("h6", {
    "className": "violet text-center ml-5"
  }, false, "تعداد ", text(ctx.msgNotSee), " پیام خوانده نشده دارید. برای دیدن کلیک کنید"))) : null, element("div", {
    "className": "errors_box alert alert-danger alert-dismissible d-none"
  }, false, element("button", {
    "type": "button",
    "className": "close",
    "onClick": () => {
      document.querySelector('.errors_box').classList.add('d-none');
    }
  }, false, "×"), element("strong", {}, false, "خطا!"), element("p", {
    "className": "errors_list"
  }, false)), ctx.profileLoading ? element("p", {
    "className": "text-center"
  }, false, "در حال دریافت مشخصات…") : null, ctx.profileLoadError ? element("div", {
    "className": "alert alert-danger",
    "role": "alert"
  }, false, text(ctx.profileLoadError), element("button", {
    "type": "button",
    "className": "btn btn-info mr-2",
    "onClick": () => {
      ctx.$router.go(0);
    }
  }, false, "تلاش مجدد")) : null, !ctx.profileLoading && !ctx.profileLoadError ? element("div", {
    "className": "container"
  }, false, element(resolve(options, "NumberModal"), {
    "user-id": ctx.user.id,
    "onCreated": $event => {
      ctx.refreshNumbers?.($event);
    }
  }, true), element("div", {
    "className": "user-card-full"
  }, false, element("div", {
    "className": "col-12 text-right"
  }, false, element("div", {
    "className": "row rounded border bg-white"
  }, false, element("div", {
    "className": "col-12 border-bottom"
  }, false, element("div", {
    "className": "d-none d-lg-block"
  }, false, element("div", {
    "className": "text-right row py-3"
  }, false, element("div", {
    "className": "col-auto"
  }, false, element(resolve(options, "router-link"), {
    "to": "/transaction",
    "className": "btn btn-block btn-info rounded"
  }, true, "صورتحساب")), ctx.doctor.length ? element("div", {
    "className": "col-auto"
  }, false, element(resolve(options, "router-link"), {
    "to": "/revenue",
    "className": "btn btn-block btn-info rounded"
  }, true, "درآمد من")) : null, element("div", {
    "className": "col-auto"
  }, false, element(resolve(options, "router-link"), {
    "to": "/callLog",
    "className": "btn btn-block btn-info rounded"
  }, true, "تماس ها ")), element("div", {
    "className": "col-auto"
  }, false, element(resolve(options, "router-link"), {
    "to": "/notification",
    "className": "btn btn-block btn-info rounded"
  }, true, "اعلانات")), element("div", {
    "className": "col-auto"
  }, false, element(resolve(options, "router-link"), {
    "to": "/connection",
    "className": "btn btn-block btn-info rounded"
  }, true, "مشاوران من")), element("div", {
    "className": "col-auto"
  }, false, element(resolve(options, "router-link"), {
    "to": "/my-reservations",
    "className": "btn btn-block btn-info rounded"
  }, true, "نوبت‌های رزروشده من")), element("div", {
    "className": "col-auto"
  }, false, ctx.doctor[0] ? element(resolve(options, "router-link"), {
    "to": `/visits/show/${ctx.$store.state.doctor}`,
    "className": "btn btn-block btn-info rounded"
  }, true, "درخواست نوبت ", text(ctx.usersVisits > 0 ? ctx.usersVisits : '')) : null), element("div", {
    "className": "col-auto"
  }, false, ctx.doctor[0] ? element(resolve(options, "router-link"), {
    "to": `/exam/${ctx.$store.state.doctor}`,
    "className": "btn btn-block btn-info rounded"
  }, true, "آزمون ها") : null)))), element("div", {
    "className": "col-lg-3 bg-c-lite-green user-profile rounded"
  }, false, element("div", {
    "className": "mt-2 mb-2"
  }, false), element("div", {
    "className": "card-block text-center"
  }, false, element("div", {
    "className": "pt-2"
  }, false, element("div", {
    "className": "text-center"
  }, false, ctx.user.avatar ? element("img", {
    "src": ctx.user.avatar,
    "className": "user-avatar rounded-circle img-border-light",
    "alt": "User-Profile-Image"
  }, false) : element("img", {
    "src": asset('@/assets/edit.png'),
    "className": "my-img img-radius img-border-light",
    "alt": "User-Profile-Image"
  }, false), element("h6", {
    "className": "text-light pt-3"
  }, false, text(ctx.user.first_name + ' ' + ctx.user.last_name)), element("h6", {
    "className": "text-light pt-1"
  }, false, text(ctx.num2fa(ctx.user.username)))), ctx.imageAvatar ? element("div", {
    "className": "btn btn-light btn-block btn-file rounded mt-3"
  }, false, " ارسال تصویر نمایه ", ctx.imageAvatar ? element("input", {
    "type": "file",
    "accept": "image/*",
    "onChange": $event => {
      ctx.setAvatar($event);
    }
  }, false) : null) : null, ctx.doctor[0] ? element("button", {
    "type": "button",
    "className": classes(["btn btn-block rounded mt-3", ctx.doctor[0].services ? 'btn-success' : 'btn-danger']),
    "disabled": ctx.servicesSaving,
    "aria-busy": ctx.servicesSaving,
    "onClick": $event => {
      ctx.toggleServices?.($event);
    }
  }, false, text(ctx.doctor[0].services ? 'آنلاین هستم' : 'آفلاین هستم')) : null, ctx.servicesError ? element("p", {
    "className": "alert alert-danger mt-2",
    "role": "alert"
  }, false, text(ctx.servicesError)) : null, element("button", {
    "data-toggle": "modal",
    "data-target": "#numberModal",
    "className": "btn btn-light btn-block my-3 rounded text-dark"
  }, false, "افزودن شماره"), element(resolve(options, "router-link"), {
    "to": "/my-reservations",
    "className": "btn btn-light btn-block my-3 rounded text-dark d-lg-none"
  }, true, "نوبت‌های رزروشده من"), element("button", {
    "type": "button",
    "className": classes(["btn btn-block mb-3 rounded text-dark", ctx.edit ? 'btn-success' : 'btn-light']),
    "onClick": () => {
      ctx.edit = !ctx.edit;
    }
  }, false, "ویرایش اطلاعات"), element("div", {
    "className": "modal fade",
    "id": "fileupload"
  }, false, element("div", {
    "className": "modal-dialog modal-xl"
  }, false, element("div", {
    "className": "modal-content"
  }, false, element("div", {
    "className": "modal-body col-10 mx-auto rounded"
  }, false, element("h6", {
    "className": "text-right"
  }, false, "انتخاب فایل"), element("br", {}, false), element("div", {
    "className": "custom-file mb-4"
  }, false, ctx.imageAvatar ? element("input", {
    "type": "file",
    "className": "custom-file-input",
    "accept": "image/*",
    "onChange": $event => {
      ctx.setAvatar($event);
    }
  }, false) : null, element("label", {
    "className": "custom-file-label",
    "htmlFor": "customFile"
  }, false, "اینجا کلیک کنید"))), element("div", {
    "className": "modal-footer"
  }, false, element("button", {
    "type": "button",
    "className": "btn btn-secondary closeModal",
    "data-dismiss": "modal"
  }, false, "بستن")))))))), element("div", {
    "className": "col-lg"
  }, false, !ctx.edit ? element("div", {
    "className": "card-block"
  }, false, element("h6", {
    "className": "text-right border-bottom m-0 py-2 my-2"
  }, false, "شماره های من"), ctx.numbersLoadError ? element("div", {
    "className": "alert alert-danger",
    "role": "alert"
  }, false, text(ctx.numbersLoadError)) : null, ctx.numbers ? element("div", {
    "className": "row mt-3 mb-3"
  }, false, list(ctx.numbers, number => element("div", {
    "className": "col-lg-4 col-6 text-right",
    "key": number.id
  }, false, element("div", {
    "className": "card rounded"
  }, false, element("div", {
    "className": "card-header rounded m-1 p-2 bg-violet text-light"
  }, false, "عنوان شماره : ", text(number.subject)), element("div", {
    "className": "card-body text-dark p-2 px-3"
  }, false, text(ctx.num2fa(number.number))))))) : null, element("h6", {
    "className": "text-right border-bottom m-0 pb-2 mb-2"
  }, false, "کاربر"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-lg-6"
  }, false, element("h6", {
    "className": "my-1 mt-4"
  }, false, "نام کامل"), element("p", {
    "className": "m-0"
  }, false, text(ctx.user.first_name + ' ' + ctx.user.last_name || 'هنوز وارد نشده'))), element("div", {
    "className": "col-lg-6"
  }, false, element("h6", {
    "className": "my-1 mt-4"
  }, false, "اعتبار"), element("p", {
    "className": "m-0"
  }, false, text(ctx.num2fa(ctx.formatMoney(parseInt(ctx.amount))))))), ctx.is_doctor ? element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-lg-6"
  }, false, element("h6", {
    "className": "my-1 mt-4"
  }, false, "شماره پروانه صنفی (uid)"), ctx.doctor[0].uid == 123456789 ? element("p", {
    "className": "m-0"
  }, false, "وارد نشده") : element("p", {
    "className": "m-0"
  }, false, text(ctx.doctor[0].uid))), element("div", {
    "className": "col-lg-6"
  }, false, element("h6", {
    "className": "my-1 mt-4"
  }, false, "تخصص"), list(ctx.doctor[0].category, c => element("div", {
    "key": c.id
  }, false, list(ctx.category, cat => element("div", {
    "key": cat.id
  }, false, c == cat.id ? element("p", {
    "className": "m-0"
  }, false, text(cat.title)) : null))))), element("div", {
    "className": "col-12"
  }, false, element("h6", {
    "className": "text-right border-bottom m-0 pb-2 mb-2"
  }, false, "بایوگرافی"), element("p", {
    "className": "m-0"
  }, false, text(ctx.doctor[0].older)))) : null, ctx.is_doctor ? element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-12"
  }, false, element("h6", {
    "className": "text-right border-bottom m-0 pb-2 mb-2 mt-4"
  }, false, "اطلاعات")), element("div", {
    "className": "col-6 col-lg-3"
  }, false, element("h6", {
    "className": "my-1 mt-4"
  }, false, "مدرک تحصیلی"), element("p", {
    "className": "m-0"
  }, false, text(ctx.doctor[0].certificate))), element("div", {
    "className": "col-6 col-lg-3"
  }, false, element("h6", {
    "className": "my-1 mt-4"
  }, false, "نوع ویزیت"), ctx.doctor[0].visit_type == 'c' ? element("p", {
    "className": "m-0"
  }, false, "فقط تماس") : null, ctx.doctor[0].visit_type == 'm' ? element("p", {
    "className": "m-0"
  }, false, "فقط پیام") : null, ctx.doctor[0].visit_type == 'b' ? element("p", {
    "className": "m-0"
  }, false, "پیام و تماس") : null), element("div", {
    "className": "col-6 col-lg-3"
  }, false, element("h6", {
    "className": "my-1 mt-4"
  }, false, text(ctx.doctor[0].msg_price), " تومان"), element("p", {
    "className": "m-0"
  }, false, "قیمت پیام")), element("div", {
    "className": "col-6 col-lg-3"
  }, false, element("h6", {
    "className": "my-1 mt-4"
  }, false, text(ctx.doctor[0].call_price), " تومان"), element("p", {
    "className": "m-0"
  }, false, " قیمت تماس")), ctx.is_doctor ? element("div", {
    "className": "col-12"
  }, false, element("h6", {
    "className": "text-right border-bottom m-0 pb-2 mb-2 mt-4"
  }, false, "ساعت کاری"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-lg-6 mb-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-1"
  }, false, element("h6", {
    "className": "bg-violet text-light p-1 px-2 rounded"
  }, false, "شنبه ها"), element("p", {
    "className": "m-0 pb-1 px-2 text-dark"
  }, false, text(ctx.onedayfirst), " الی ", text(ctx.onedaylast)))), element("div", {
    "className": "col-lg-6 mb-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-1"
  }, false, element("h6", {
    "className": "bg-violet text-light p-1 px-2 rounded"
  }, false, "یکشنبه ها"), element("p", {
    "className": "m-0 pb-1 px-2 text-dark"
  }, false, text(ctx.twodayfirst), " الی ", text(ctx.twodaylast)))), element("div", {
    "className": "col-lg-6 mb-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-1"
  }, false, element("h6", {
    "className": "bg-violet text-light p-1 px-2 rounded"
  }, false, "دوشنبه ها"), element("p", {
    "className": "m-0 pb-1 px-2 text-dark"
  }, false, text(ctx.treedayfirst), " الی ", text(ctx.treedaylast)))), element("div", {
    "className": "col-lg-6 mb-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-1"
  }, false, element("h6", {
    "className": "bg-violet text-light p-1 px-2 rounded"
  }, false, "سه شنبه ها"), element("p", {
    "className": "m-0 pb-1 px-2 text-dark"
  }, false, text(ctx.fourdayfirst), " الی ", text(ctx.fourdaylast)))), element("div", {
    "className": "col-lg-6 mb-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-1"
  }, false, element("h6", {
    "className": "bg-violet text-light p-1 px-2 rounded"
  }, false, "چهارشنبه ها"), element("p", {
    "className": "m-0 pb-1 px-2 text-dark"
  }, false, text(ctx.fivedayfirst), " الی ", text(ctx.fivedaylast)))), element("div", {
    "className": "col-lg-6 mb-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-1"
  }, false, element("h6", {
    "className": "bg-violet text-light p-1 px-2 rounded"
  }, false, "پنج شنبه ها"), element("p", {
    "className": "m-0 pb-1 px-2 text-dark"
  }, false, text(ctx.sixdayfirst), " الی ", text(ctx.sixdaylast)))), element("div", {
    "className": "col-12 mb-3 text-center"
  }, false, element("div", {
    "className": "bg-light rounded p-1"
  }, false, element("h6", {
    "className": "bg-violet text-light p-1 px-2 rounded"
  }, false, "جمعه ها"), element("p", {
    "className": "m-0 pb-1 px-2 text-dark"
  }, false, text(ctx.sevendayfirst), " الی ", text(ctx.sevendaylast)))))) : null) : null) : element("div", {
    "className": "card-block pb-4"
  }, false, element("h6", {
    "className": "text-right border-bottom m-0 py-2 mb-2"
  }, false, element("a", {
    "className": "text-dark",
    "data-toggle": "collapse",
    "href": "#user"
  }, false, "ویرایش اطلاعات کاربر")), element("div", {
    "id": "user",
    "className": "col-12 collapse show"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "form-group col-6"
  }, false, element("label", {
    "htmlFor": "name"
  }, false, "کدملی"), element("input", {
    "type": "text",
    "className": "form-control text-right name",
    "placeholder": "کدملی",
    "required": true,
    "__model": {
      value: ctx.user.codeMelly,
      set: $eventValue => {
        ctx.user.codeMelly = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group col-6"
  }, false, element("label", {
    "htmlFor": "name"
  }, false, "تاریخ تولد"), element(resolve(options, "date-picker"), {
    "__model": {
      value: ctx.user.birthDay,
      set: $eventValue => {
        ctx.user.birthDay = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, true)), element("div", {
    "className": "form-group col-lg-6 col-12"
  }, false, element("label", {
    "htmlFor": "name"
  }, false, "نام خانوادگی"), element("input", {
    "type": "text",
    "className": "form-control text-right",
    "placeholder": "نام خانوادگی",
    "required": true,
    "__model": {
      value: ctx.user.last_name,
      set: $eventValue => {
        ctx.user.last_name = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group col-lg-6 col-12"
  }, false, element("label", {
    "htmlFor": "name"
  }, false, "نام"), element("input", {
    "type": "text",
    "className": "form-control text-right",
    "placeholder": "نام کوچک",
    "required": true,
    "__model": {
      value: ctx.user.first_name,
      set: $eventValue => {
        ctx.user.first_name = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group col-6"
  }, false, element("label", {
    "htmlFor": "name"
  }, false, "استان"), element("input", {
    "type": "text",
    "className": "form-control text-right",
    "placeholder": "استان",
    "required": true,
    "__model": {
      value: ctx.user.province,
      set: $eventValue => {
        ctx.user.province = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group col-6"
  }, false, element("label", {
    "htmlFor": "name"
  }, false, "شهر"), element("input", {
    "type": "text",
    "className": "form-control text-right",
    "placeholder": "شهر",
    "required": true,
    "__model": {
      value: ctx.user.city,
      set: $eventValue => {
        ctx.user.city = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group col-12"
  }, false, element("label", {
    "htmlFor": "name"
  }, false, "آدرس"), element("textarea", {
    "rows": "3",
    "className": "form-control text-right",
    "__model": {
      value: ctx.user.address,
      set: $eventValue => {
        ctx.user.address = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)))), ctx.is_doctor ? element("h6", {
    "className": "text-right border-bottom m-0 py-2 mb-2"
  }, false, element("a", {
    "className": "text-dark",
    "data-toggle": "collapse",
    "href": "#doctor"
  }, false, "ویرایش اطلاعات مشاور")) : null, element("div", {
    "id": "doctor",
    "className": "col-12 collapse show"
  }, false, ctx.is_doctor ? element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "form-group col-2"
  }, false, element("label", {
    "htmlFor": "services"
  }, false, "سرویس"), element("input", {
    "type": "checkbox",
    "className": "form-control mt-2",
    "id": "services",
    "disabled": ctx.servicesSaving,
    "__model": {
      value: ctx.doctor[0].services,
      set: $eventValue => {
        ctx.doctor[0].services = $eventValue;
      },
      number: false
    },
    "__inputType": "checkbox"
  }, false)), element("div", {
    "className": "form-group col-10"
  }, false, element("label", {
    "htmlFor": "old"
  }, false, "بایوگرافی"), element("textarea", {
    "className": "form-control",
    "name": "old",
    "id": "old",
    "rows": "4",
    "__model": {
      value: ctx.doctor[0].older,
      set: $eventValue => {
        ctx.doctor[0].older = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group col-lg-6"
  }, false, element("label", {
    "htmlFor": "visit_type"
  }, false, "مدرک تحصیلی"), element("input", {
    "type": "text",
    "className": "form-control",
    "__model": {
      value: ctx.doctor[0].certificate,
      set: $eventValue => {
        ctx.doctor[0].certificate = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group col-lg-6"
  }, false, element("label", {
    "htmlFor": "services"
  }, false, "شماره پروانه صنفی"), element("input", {
    "type": "text",
    "className": "form-control",
    "id": "uid",
    "__model": {
      value: ctx.doctor[0].uid,
      set: $eventValue => {
        ctx.doctor[0].uid = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group col-lg-6"
  }, false, element("label", {
    "htmlFor": "msg_rate"
  }, false, "شماره شبا"), element("input", {
    "type": "text",
    "className": "form-control text-right name",
    "id": "msg_rate",
    "__model": {
      value: ctx.doctor[0].shaba,
      set: $eventValue => {
        ctx.doctor[0].shaba = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group col-lg-6 col-12"
  }, false, element("label", {
    "htmlFor": "view_type"
  }, false, "نوع ویزیت"), element("select", {
    "className": "form-control text-right",
    "id": "view_type",
    "__model": {
      value: ctx.doctor[0].visit_type,
      set: $eventValue => {
        ctx.doctor[0].visit_type = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false, element("option", {
    "value": "m"
  }, false, "فقط پیام"), element("option", {
    "value": "c"
  }, false, "فقط تماس"), element("option", {
    "value": "b"
  }, false, "پیام و تماس"))), element("div", {
    "className": "form-group col-6"
  }, false, element("label", {
    "htmlFor": "call_rate"
  }, false, "قیمت تماس"), element("input", {
    "type": "text",
    "className": "form-control text-right name",
    "id": "call_rate",
    "__model": {
      value: ctx.doctor[0].call_price,
      set: $eventValue => {
        ctx.doctor[0].call_price = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false), element("div", {
    "className": "form-group mt-3 d-none d-lg-block"
  }, false, element("label", {
    "htmlFor": "msg_rate"
  }, false, "قیمت پیام"), element("input", {
    "type": "text",
    "className": "form-control text-right name",
    "id": "msg_rate",
    "__model": {
      value: ctx.doctor[0].msg_price,
      set: $eventValue => {
        ctx.doctor[0].msg_price = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false))), element("div", {
    "className": "form-group col-6 d-lg-none"
  }, false, element("label", {
    "htmlFor": "msg_rate"
  }, false, "قیمت پیام"), element("input", {
    "type": "text",
    "className": "form-control text-right name",
    "id": "msg_rate",
    "__model": {
      value: ctx.doctor[0].msg_price,
      set: $eventValue => {
        ctx.doctor[0].msg_price = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false)), element("div", {
    "className": "form-group col-lg-6 col-12"
  }, false, element("label", {
    "htmlFor": "category"
  }, false, "تخصص"), element("select", {
    "multiple": true,
    "className": "form-control",
    "__model": {
      value: ctx.doctor[0].category,
      set: $eventValue => {
        ctx.doctor[0].category = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false, list(ctx.category, cat => element("option", {
    "value": cat.id,
    "key": cat.id
  }, false, text(cat.title)))))) : null), ctx.is_doctor ? element("h6", {
    "className": "text-right border-bottom m-0 py-2 mb-2"
  }, false, element("a", {
    "className": "text-dark",
    "data-toggle": "collapse",
    "href": "#collapseExample"
  }, false, "تغییر ساعت کاری روزهای هفته")) : null, element("div", {
    "id": "collapseExample",
    "className": "col-12 collapse show"
  }, false, ctx.is_doctor ? element("div", {
    "className": "small"
  }, false, element("div", {
    "className": "my-3 col-lg-12"
  }, false, element("h6", {}, false, "تغییر ساعت کاری روزهای شنبه"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-6"
  }, false, "از ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.onedayfirst,
      set: $eventValue => {
        ctx.onedayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)), element("div", {
    "className": "col-6"
  }, false, "تا ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.onedaylast,
      set: $eventValue => {
        ctx.onedaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)))), element("div", {
    "className": "my-3 col-lg-12"
  }, false, element("h6", {}, false, "تغییر ساعت کاری روزهای یکشنبه"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-6"
  }, false, "از ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.twodayfirst,
      set: $eventValue => {
        ctx.twodayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)), element("div", {
    "className": "col-6"
  }, false, "تا ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.twodaylast,
      set: $eventValue => {
        ctx.twodaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)))), element("div", {
    "className": "my-3 col-lg-12"
  }, false, element("h6", {}, false, "تغییر ساعت کاری روزهای دوشنبه"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-6"
  }, false, "از ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.treedayfirst,
      set: $eventValue => {
        ctx.treedayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)), element("div", {
    "className": "col-6"
  }, false, "تا ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.treedaylast,
      set: $eventValue => {
        ctx.treedaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)))), element("div", {
    "className": "my-3 col-lg-12"
  }, false, element("h6", {}, false, "سه تغییر ساعت کاری روزهای شنبه"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-6"
  }, false, "از ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.fourdayfirst,
      set: $eventValue => {
        ctx.fourdayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)), element("div", {
    "className": "col-6"
  }, false, "تا ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.fourdaylast,
      set: $eventValue => {
        ctx.fourdaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)))), element("div", {
    "className": "my-3 col-lg-12"
  }, false, element("h6", {}, false, "تغییر ساعت کاری روزهای چهارشنبه"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-6"
  }, false, "از ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.fivedayfirst,
      set: $eventValue => {
        ctx.fivedayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)), element("div", {
    "className": "col-6"
  }, false, "تا ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.fivedaylast,
      set: $eventValue => {
        ctx.fivedaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)))), element("div", {
    "className": "my-3 col-lg-12"
  }, false, element("h6", {}, false, "پنج تغییر ساعت کاری روزهای شنبه"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-6"
  }, false, "از ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.sixdayfirst,
      set: $eventValue => {
        ctx.sixdayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)), element("div", {
    "className": "col-6"
  }, false, "تا ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.sixdaylast,
      set: $eventValue => {
        ctx.sixdaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)))), element("div", {
    "className": "my-3 col-lg-12"
  }, false, element("h6", {}, false, "تغییر ساعت کاری روزهای جمعه"), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-6"
  }, false, "از ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.sevendayfirst,
      set: $eventValue => {
        ctx.sevendayfirst = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true)), element("div", {
    "className": "col-6"
  }, false, "تا ساعت", element(resolve(options, "date-picker"), {
    "type": "time",
    "__model": {
      value: ctx.sevendaylast,
      set: $eventValue => {
        ctx.sevendaylast = $eventValue;
      },
      number: false
    },
    "__inputType": "time"
  }, true))))) : null, element("hr", {}, false)), element("button", {
    "className": "btn btn-warning rounded",
    "disabled": ctx.servicesSaving,
    "onClick": $event => {
      ctx.doEdit?.($event);
    }
  }, false, "ویرایش اطلاعات"))))))) : null)), props, options);
}
