// Migrated from views/admin/Accounting.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, classes, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import "@/styles/views_admin_Accounting.css";
import axios from 'axios';
const accountingCollator = new Intl.Collator('fa-IR', {
  numeric: true,
  sensitivity: 'base'
});
const options = {
  name: 'AdminAccounting',
  data() {
    return {
      loading: false,
      error: '',
      report: null,
      consultants: [],
      selected: [],
      sortKey: '',
      sortDirection: 'asc',
      reportFilters: {},
      reportRevision: 0,
      bankPreview: null,
      bankLoading: false,
      bankError: '',
      paymentAmounts: {},
      settlementPreview: null,
      settlementBusy: false,
      settlementError: '',
      bankReference: '',
      paidAt: '',
      transferCompleted: false,
      pendingConfirmation: null,
      settlementReceipt: null,
      history: null,
      historyPage: 1,
      historyError: '',
      reversal: null,
      reportType: 'performance',
      detailedReport: null,
      detailedFilters: {},
      reportBusy: false,
      reportError: '',
      filters: {
        start: '',
        end: '',
        search: '',
        consultant: ''
      },
      statuses: {
        settled: 'مانده تسویه‌شده',
        partial: 'پرداخت جزئی',
        unpaid: 'دارای مانده'
      },
      columns: [{
        key: 'first_name',
        label: 'نام'
      }, {
        key: 'last_name',
        label: 'نام خانوادگی'
      }, {
        key: 'phone',
        label: 'شماره تماس'
      }, {
        key: 'iban',
        label: 'شماره شبا'
      }, {
        key: 'call_share',
        label: 'کارکرد تماس',
        money: true
      }, {
        key: 'message_share',
        label: 'کارکرد پیام',
        money: true
      }, {
        key: 'previous_payments',
        label: 'واریزی قبل از دوره',
        money: true
      }, {
        key: 'tax',
        label: 'مالیات',
        money: true
      }, {
        key: 'gross_earnings',
        label: 'کارکرد ناخالص',
        money: true
      }, {
        key: 'deductions',
        label: 'کسورات تا پایان دوره',
        money: true
      }, {
        key: 'opening_balance',
        label: 'مانده انتقالی',
        money: true
      }, {
        key: 'payable',
        label: 'قابل پرداخت پیش از پرداخت دوره',
        money: true
      }, {
        key: 'paid_in_period',
        label: 'پرداخت‌شده در دوره',
        money: true
      }, {
        key: 'balance',
        label: 'مانده در پایان بازه',
        money: true
      }, {
        key: 'current_payable',
        label: 'بدهی فعلی برای واریز',
        money: true
      }, {
        key: 'period_remaining_payable',
        label: 'سقف پرداخت بازه با کنترل بدهی فعلی',
        money: true
      }, {
        key: 'settlement_status',
        label: 'وضعیت پرداخت'
      }]
    };
  },
  computed: {
    rows() {
      return this.report ? this.report.results : [];
    },
    sortedRows() {
      const column = this.columns.find(column => column.key === this.sortKey);
      if (!column) return this.rows;
      const direction = this.sortDirection === 'asc' ? 1 : -1;
      return [...this.rows].sort((left, right) => {
        const leftValue = this.sortValue(left, column);
        const rightValue = this.sortValue(right, column);
        if (leftValue === null && rightValue === null) return 0;
        if (leftValue === null) return 1;
        if (rightValue === null) return -1;
        const comparison = column.money ? leftValue - rightValue : accountingCollator.compare(leftValue, rightValue);
        return comparison * direction;
      });
    },
    selectedTotal() {
      return this.rows.filter(row => this.selected.includes(row.user_id)).reduce((sum, row) => sum + this.remainingPayable(row), 0);
    }
  },
  mounted() {
    this.$store.state.filter = false;
    this.$store.state.runAnimation = false;
    this.load(true);
    this.loadHistory();
  },
  watch: {
    selected: {
      deep: true,
      handler() {
        this.bankPreview = null;
        this.bankError = '';
        if (!this.pendingConfirmation) this.settlementPreview = null;
        this.paymentAmounts = Object.fromEntries(this.selected.map(id => [id, this.paymentAmounts[id] || this.remainingPayable(this.rows.find(row => row.user_id === id))]));
      }
    }
  },
  methods: {
    remainingPayable(row) {
      return row.period_remaining_payable === undefined ? Math.max(row.balance, 0) : row.period_remaining_payable;
    },
    sortColumn(key) {
      this.sortDirection = this.sortKey === key && this.sortDirection === 'asc' ? 'desc' : 'asc';
      this.sortKey = key;
    },
    sortValue(row, column) {
      let value = row[column.key];
      if (column.key === 'settlement_status') value = this.statuses[value];
      if (column.key === 'iban' && row.iban_ambiguous) value = 'چند شبای متفاوت';
      if (value === null || value === undefined || String(value).trim() === '') return null;
      if (column.money) return Number.isFinite(Number(value)) ? Number(value) : null;
      return String(value).trim();
    },
    async loadDetailedReport() {
      this.reportBusy = true;
      this.reportError = '';
      this.detailedReport = null;
      const report = this.report;
      const revision = this.reportRevision;
      const params = {
        ...this.reportFilters,
        report_type: this.reportType
      };
      try {
        const response = await axios.get('admin-accounting/reports/', {
          params
        });
        if (this.report === report && this.reportRevision === revision) {
          this.detailedReport = response.data;
          this.detailedFilters = params;
        }
      } catch (error) {
        this.reportError = 'دریافت گزارش تفصیلی ناموفق بود.';
      } finally {
        this.reportBusy = false;
      }
    },
    async exportReport(fileType) {
      this.reportBusy = true;
      this.reportError = '';
      try {
        const response = await axios.get('admin-accounting/reports/export/', {
          params: {
            ...this.detailedFilters,
            file_type: fileType
          },
          responseType: fileType === 'xlsx' ? 'blob' : 'json'
        });
        const data = fileType === 'xlsx' ? response.data : new Blob([response.data.html], {
          type: 'text/html;charset=utf-8'
        });
        const url = URL.createObjectURL(data);
        if (fileType === 'xlsx') {
          const link = document.createElement('a');
          link.href = url;
          link.download = `consultant-${this.detailedFilters.report_type}.xlsx`;
          document.body.appendChild(link);
          link.click();
          link.remove();
          this.$timeout(() => URL.revokeObjectURL(url), 1000);
        } else {
          const frame = document.createElement('iframe');
          frame.title = 'چاپ گزارش مالی';
          frame.setAttribute('sandbox', 'allow-same-origin allow-modals');
          frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:1200px;height:800px;';
          frame.onload = () => {
            try {
              frame.contentWindow.focus();
              frame.contentWindow.print();
            } catch (error) {
              this.reportError = 'مرورگر اجازه چاپ نداد. تنظیمات چاپ مرورگر را بررسی کنید.';
            }
          };
          frame.src = url;
          document.body.appendChild(frame);
          this.$timeout(() => {
            frame.remove();
            URL.revokeObjectURL(url);
          }, 120000);
        }
      } catch (error) {
        this.reportError = 'تهیه خروجی ناموفق بود. گزارش را تازه کنید و دوباره تلاش کنید.';
      } finally {
        this.reportBusy = false;
      }
    },
    formatDate(value) {
      return new Date(value).toLocaleString('fa-IR');
    },
    async loadHistory(page = 1) {
      try {
        const response = await axios.get('admin-accounting/settlements/', {
          params: {
            page
          },
          timeout: 30000
        });
        this.history = response.data;
        this.historyPage = page;
        this.historyError = '';
      } catch (error) {
        this.historyError = 'دریافت سوابق پرداخت ناموفق بود.';
      }
    },
    async previewSettlement() {
      this.settlementBusy = true;
      this.settlementError = '';
      this.settlementPreview = null;
      const selected = [...this.selected];
      const report = this.report;
      const revision = this.reportRevision;
      try {
        const payments = selected.map(id => ({
          user_id: id,
          amount_toman: Number(this.paymentAmounts[id])
        }));
        const response = await axios.post('admin-accounting/settlements/preview/', {
          ...this.reportFilters,
          payments
        });
        if (this.report === report && this.reportRevision === revision && JSON.stringify(selected) === JSON.stringify(this.selected)) {
          this.settlementPreview = response.data;
          this.transferCompleted = false;
        }
      } catch (error) {
        this.settlementError = 'پیش‌نمایش پرداخت ناموفق بود. مبلغ، مانده و شبای افراد انتخابی را بررسی کنید.';
      } finally {
        this.settlementBusy = false;
      }
    },
    async confirmSettlement() {
      this.settlementBusy = true;
      this.settlementError = '';
      if (!this.pendingConfirmation) {
        const date = new Date(this.paidAt);
        if (!Number.isFinite(date.getTime())) {
          this.settlementError = 'تاریخ و ساعت واریز معتبر نیست.';
          this.settlementBusy = false;
          return;
        }
        this.pendingConfirmation = {
          token: this.settlementPreview.token,
          bank_reference: this.bankReference,
          paid_at: date.toISOString(),
          bank_transfer_completed: this.transferCompleted
        };
      }
      try {
        const response = await axios.post('admin-accounting/settlements/confirm/', this.pendingConfirmation);
        this.settlementReceipt = response.data;
        this.pendingConfirmation = null;
        this.settlementPreview = null;
        this.bankReference = '';
        this.paidAt = '';
        this.transferCompleted = false;
        await this.load();
        await this.loadHistory();
      } catch (error) {
        this.settlementError = error.response && error.response.data.detail ? error.response.data.detail : 'نتیجه ثبت پرداخت مشخص نشد. با دکمه پیگیری، همان درخواست را دوباره بررسی کنید.';
        if (error.response && [400, 403, 409].includes(error.response.status)) {
          this.pendingConfirmation = null;
          this.settlementPreview = null;
        }
      } finally {
        this.settlementBusy = false;
      }
    },
    openReversal(payment) {
      const bytes = crypto.getRandomValues(new Uint8Array(16));
      bytes[6] = bytes[6] & 15 | 64;
      bytes[8] = bytes[8] & 63 | 128;
      const hex = Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('');
      const requestId = [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-');
      this.reversal = {
        payment,
        request_id: requestId,
        reason: '',
        bank_reference: '',
        paid_at: '',
        confirmed: false,
        pendingPayload: null
      };
    },
    async submitReversal() {
      this.settlementBusy = true;
      this.historyError = '';
      try {
        if (!this.reversal.pendingPayload) {
          this.reversal.pendingPayload = {
            request_id: this.reversal.request_id,
            reason: this.reversal.reason,
            bank_reference: this.reversal.bank_reference,
            paid_at: new Date(this.reversal.paid_at).toISOString(),
            correction_confirmed: this.reversal.confirmed
          };
        }
        const response = await axios.post(`admin-accounting/settlements/${this.reversal.payment.id}/reverse/`, this.reversal.pendingPayload);
        this.settlementReceipt = response.data;
        this.reversal = null;
        await this.load();
        await this.loadHistory();
      } catch (error) {
        this.historyError = 'ثبت یا پیگیری برگشت ناموفق بود. همان اطلاعات و شناسه را برای تلاش مجدد حفظ کنید.';
        if (error.response && [400, 403, 409].includes(error.response.status)) this.reversal.pendingPayload = null;
      } finally {
        this.settlementBusy = false;
      }
    },
    async previewBank() {
      this.bankLoading = true;
      this.bankError = '';
      this.bankPreview = null;
      const selected = [...this.selected];
      const report = this.report;
      const revision = this.reportRevision;
      try {
        const response = await axios.post('admin-accounting/bank/preview/', {
          ...this.reportFilters,
          selected
        });
        if (this.report === report && this.reportRevision === revision && JSON.stringify(selected) === JSON.stringify(this.selected)) {
          this.bankPreview = response.data;
        }
      } catch (error) {
        this.bankError = 'دریافت پیش‌نمایش ناموفق بود. انتخاب‌ها و دسترسی خود را بررسی کنید.';
      } finally {
        this.bankLoading = false;
      }
    },
    async downloadBank() {
      this.bankLoading = true;
      this.bankError = '';
      try {
        const response = await axios.post('admin-accounting/bank/download/', {
          token: this.bankPreview.token
        }, {
          responseType: 'blob'
        });
        const url = URL.createObjectURL(response.data);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'parsian-consultants.txt';
        document.body.appendChild(link);
        link.click();
        link.remove();
        this.$timeout(() => URL.revokeObjectURL(url), 1000);
      } catch (error) {
        this.bankError = 'دانلود ناموفق بود. ممکن است پیش‌نمایش منقضی شده یا مانده و اطلاعات بانکی تغییر کرده باشد. دوباره پیش‌نمایش بگیرید.';
        this.bankPreview = null;
      } finally {
        this.bankLoading = false;
      }
    },
    money(value) {
      return new Intl.NumberFormat('fa-IR').format(value);
    },
    selectAll(checked) {
      this.selected = checked ? this.rows.map(row => row.user_id) : [];
    },
    async load(initial = false) {
      this.error = '';
      if (this.filters.start && this.filters.end && this.filters.start > this.filters.end) {
        this.error = 'تاریخ پایان باید بعد از تاریخ شروع باشد.';
        return;
      }
      this.loading = true;
      const revision = ++this.reportRevision;
      this.selected = [];
      this.detailedReport = null;
      try {
        const params = Object.fromEntries(Object.entries(this.filters).filter(([, value]) => value !== ''));
        const response = await axios.get('admin-accounting/report/', {
          params,
          timeout: 30000
        });
        if (revision !== this.reportRevision) return;
        this.report = response.data;
        this.reportFilters = params;
        if (initial === true) this.consultants = response.data.results;
      } catch (error) {
        if (revision !== this.reportRevision) return;
        this.error = error.response && [401, 403].includes(error.response.status) ? 'دسترسی به این بخش فقط برای مدیر مجاز است.' : 'دریافت گزارش ناموفق بود. دوباره تلاش کنید.';
      } finally {
        if (revision === this.reportRevision) this.loading = false;
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "container-fluid py-4 text-right",
    "dir": "rtl",
    "data-m-696e672e767565": ""
  }, false, element(resolve(options, "router-link"), {
    "to": "/admin",
    "className": "btn btn-light mb-3",
    "data-m-696e672e767565": ""
  }, true, "بازگشت به مدیریت"), element("h1", {
    "className": "h4",
    "data-m-696e672e767565": ""
  }, false, "محاسبات کارکرد مشاوران"), element("p", {
    "data-m-696e672e767565": ""
  }, false, "تمام مبالغ به تومان است. مالیات در انتظار تعیین است."), element("form", {
    "className": "row align-items-end",
    "data-m-696e672e767565": "",
    "onSubmit": $event => {
      $event.preventDefault();
      ctx.load?.($event);
    }
  }, false, element("div", {
    "className": "col-md-2",
    "data-m-696e672e767565": ""
  }, false, element("label", {
    "htmlFor": "accounting-start",
    "data-m-696e672e767565": ""
  }, false, "از تاریخ میلادی"), element("input", {
    "id": "accounting-start",
    "type": "date",
    "className": "form-control",
    "__model": {
      value: ctx.filters.start,
      set: $eventValue => {
        ctx.filters.start = $eventValue;
      },
      number: false
    },
    "__inputType": "date",
    "data-m-696e672e767565": ""
  }, false)), element("div", {
    "className": "col-md-2",
    "data-m-696e672e767565": ""
  }, false, element("label", {
    "htmlFor": "accounting-end",
    "data-m-696e672e767565": ""
  }, false, "تا تاریخ میلادی"), element("input", {
    "id": "accounting-end",
    "type": "date",
    "className": "form-control",
    "__model": {
      value: ctx.filters.end,
      set: $eventValue => {
        ctx.filters.end = $eventValue;
      },
      number: false
    },
    "__inputType": "date",
    "data-m-696e672e767565": ""
  }, false)), element("div", {
    "className": "col-md-3",
    "data-m-696e672e767565": ""
  }, false, element("label", {
    "htmlFor": "accounting-search",
    "data-m-696e672e767565": ""
  }, false, "نام، نام خانوادگی یا تماس"), element("input", {
    "id": "accounting-search",
    "className": "form-control",
    "__model": {
      value: ctx.filters.search,
      set: $eventValue => {
        ctx.filters.search = $eventValue;
      },
      number: false
    },
    "__inputType": "text",
    "data-m-696e672e767565": ""
  }, false)), element("div", {
    "className": "col-md-3",
    "data-m-696e672e767565": ""
  }, false, element("label", {
    "htmlFor": "accounting-consultant",
    "data-m-696e672e767565": ""
  }, false, "مشاور"), element("select", {
    "id": "accounting-consultant",
    "className": "form-control",
    "__model": {
      value: ctx.filters.consultant,
      set: $eventValue => {
        ctx.filters.consultant = $eventValue;
      },
      number: false
    },
    "__inputType": "text",
    "data-m-696e672e767565": ""
  }, false, element("option", {
    "value": "",
    "data-m-696e672e767565": ""
  }, false, "همه مشاوران"), list(ctx.consultants, row => element("option", {
    "key": row.user_id,
    "value": row.user_id,
    "data-m-696e672e767565": ""
  }, false, text(row.first_name), text(row.last_name), " — ", text(row.phone))))), element("div", {
    "className": "col-md-2",
    "data-m-696e672e767565": ""
  }, false, element("button", {
    "className": "btn btn-primary mt-2",
    "disabled": ctx.loading,
    "data-m-696e672e767565": ""
  }, false, "نمایش گزارش"))), ctx.error ? element("p", {
    "role": "alert",
    "className": "alert alert-danger mt-3",
    "data-m-696e672e767565": ""
  }, false, text(ctx.error)) : null, ctx.loading ? element("p", {
    "role": "status",
    "className": "mt-3",
    "data-m-696e672e767565": ""
  }, false, "در حال دریافت گزارش…") : null, ctx.report && !ctx.loading && !ctx.error ? element(React.Fragment, {}, false, element("div", {
    "className": "my-3",
    "data-m-696e672e767565": ""
  }, false, "تعداد مشاوران ", text(ctx.rows.length), " | مجموع کارکرد ", text(ctx.money(ctx.report.totals.gross_earnings)), " | مجموع مانده ", text(ctx.money(ctx.report.totals.balance))), element("div", {
    "className": "alert alert-info",
    "data-m-696e672e767565": ""
  }, false, " بدهی فعلی مشاوران این گزارش برای واریز ", text(ctx.money(ctx.report.totals.current_payable)), " تومان ", element("div", {
    "data-m-696e672e767565": ""
  }, false, "سقف پرداخت این بازه با کنترل بدهی فعلی ", text(ctx.money(ctx.report.totals.period_remaining_payable)), " تومان"), element("small", {
    "data-m-696e672e767565": ""
  }, false, "بدهی فعلی شامل کل کارکرد و پرداخت‌های ثبت‌شده تا زمان دریافت گزارش است. مبلغ پرداخت در تاریخ آینده با کارکرد جدید تغییر می‌کند.")), element("section", {
    "className": "border rounded p-3 mb-3",
    "aria-label": "گزارش‌های مالی",
    "data-m-696e672e767565": ""
  }, false, element("h2", {
    "className": "h5",
    "data-m-696e672e767565": ""
  }, false, "گزارش‌های مالی"), element("label", {
    "htmlFor": "accounting-report-type",
    "data-m-696e672e767565": ""
  }, false, "نوع گزارش"), element("select", {
    "id": "accounting-report-type",
    "className": "form-control mb-2",
    "disabled": ctx.reportBusy,
    "__model": {
      value: ctx.reportType,
      set: $eventValue => {
        ctx.reportType = $eventValue;
      },
      number: false
    },
    "__inputType": "text",
    "data-m-696e672e767565": "",
    "onChange": () => {
      ctx.detailedReport = null;
    }
  }, false, element("option", {
    "value": "performance",
    "data-m-696e672e767565": ""
  }, false, "کارکرد تماس و پیام"), element("option", {
    "value": "deductions",
    "data-m-696e672e767565": ""
  }, false, "مالیات و کسورات"), element("option", {
    "value": "payments",
    "data-m-696e672e767565": ""
  }, false, "پرداخت‌ها و کسورات ثبت‌شده"), element("option", {
    "value": "balances",
    "data-m-696e672e767565": ""
  }, false, "مانده بدهی به مشاوران"), element("option", {
    "value": "settlements",
    "data-m-696e672e767565": ""
  }, false, "اسناد تسویه و برگشت")), element("p", {
    "data-m-696e672e767565": ""
  }, false, "گزارش با فیلترهای آخرین گزارش نمایش‌داده‌شده تهیه می‌شود. خروجی‌ها داده‌های لحظه تهیه را دارند."), element("button", {
    "className": "btn btn-outline-primary",
    "disabled": ctx.reportBusy,
    "data-m-696e672e767565": "",
    "onClick": $event => {
      ctx.loadDetailedReport?.($event);
    }
  }, false, "نمایش گزارش تفصیلی"), element("button", {
    "className": "btn btn-outline-success mr-2",
    "disabled": !ctx.detailedReport || ctx.reportBusy,
    "data-m-696e672e767565": "",
    "onClick": () => {
      ctx.exportReport('xlsx');
    }
  }, false, "دریافت Excel"), element("button", {
    "className": "btn btn-outline-secondary mr-2",
    "disabled": !ctx.detailedReport || ctx.reportBusy,
    "data-m-696e672e767565": "",
    "onClick": () => {
      ctx.exportReport('print');
    }
  }, false, "چاپ و ذخیره PDF"), ctx.reportError ? element("p", {
    "role": "alert",
    "className": "text-danger mt-2",
    "data-m-696e672e767565": ""
  }, false, text(ctx.reportError)) : null, ctx.reportBusy ? element("p", {
    "role": "status",
    "data-m-696e672e767565": ""
  }, false, "در حال تهیه گزارش…") : null, ctx.detailedReport ? element(React.Fragment, {}, false, element("h3", {
    "className": "h6 mt-3",
    "data-m-696e672e767565": ""
  }, false, text(ctx.detailedReport.title)), element("p", {
    "data-m-696e672e767565": ""
  }, false, text(ctx.detailedReport.filter_description), " | بازه ", text(ctx.detailedReport.start || 'ابتدای سوابق'), " تا ", text(ctx.detailedReport.end || 'آخرین سوابق')), element("p", {
    "data-m-696e672e767565": ""
  }, false, text(ctx.detailedReport.note)), list(ctx.detailedReport.summary, item => element("div", {
    "key": item.label,
    "data-m-696e672e767565": ""
  }, false, text(item.label), text(ctx.money(item.amount)), " تومان")), element("div", {
    "className": "table-responsive mt-2",
    "data-m-696e672e767565": ""
  }, false, element("table", {
    "className": "table table-bordered text-nowrap",
    "data-m-696e672e767565": ""
  }, false, element("thead", {
    "data-m-696e672e767565": ""
  }, false, element("tr", {
    "data-m-696e672e767565": ""
  }, false, list(ctx.detailedReport.columns, column => element("th", {
    "key": column.key,
    "data-m-696e672e767565": ""
  }, false, text(column.label))))), element("tbody", {
    "data-m-696e672e767565": ""
  }, false, list(ctx.detailedReport.rows, (row, index) => element("tr", {
    "key": index,
    "data-m-696e672e767565": ""
  }, false, list(ctx.detailedReport.columns, column => element("td", {
    "key": column.key,
    "data-m-696e672e767565": ""
  }, false, text(row[column.key] === null || row[column.key] === '' ? '—' : column.numeric ? ctx.money(row[column.key]) : row[column.key]))))), !ctx.detailedReport.rows.length ? element("tr", {
    "data-m-696e672e767565": ""
  }, false, element("td", {
    "colSpan": ctx.detailedReport.columns.length,
    "data-m-696e672e767565": ""
  }, false, "رکوردی یافت نشد.")) : null)))) : null), element("div", {
    "className": "my-3",
    "data-m-696e672e767565": ""
  }, false, "تعداد انتخاب ", text(ctx.selected.length), " | سقف پرداخت این گزارش برای افراد انتخاب‌شده ", text(ctx.money(ctx.selectedTotal)), " تومان"), element("section", {
    "className": "border rounded p-3 mb-3",
    "aria-label": "ثبت پرداخت واقعی",
    "data-m-696e672e767565": ""
  }, false, element("h2", {
    "className": "h5",
    "data-m-696e672e767565": ""
  }, false, "تأیید واریز واقعی"), list(ctx.rows.filter(item => ctx.selected.includes(item.user_id)), row => element("div", {
    "key": row.user_id,
    "className": "row mb-2",
    "data-m-696e672e767565": ""
  }, false, element("label", {
    "className": "col-md-5",
    "htmlFor": 'payment-' + row.user_id,
    "data-m-696e672e767565": ""
  }, false, text(row.first_name), text(row.last_name), " — مبلغ پرداخت‌شده به تومان"), element("div", {
    "className": "col-md-4",
    "data-m-696e672e767565": ""
  }, false, element("input", {
    "id": 'payment-' + row.user_id,
    "className": "form-control",
    "type": "number",
    "min": "1",
    "max": "2147483647",
    "step": "1",
    "disabled": ctx.settlementBusy || !!ctx.pendingConfirmation,
    "__model": {
      value: ctx.paymentAmounts[row.user_id],
      set: $eventValue => {
        ctx.paymentAmounts[row.user_id] = $eventValue;
      },
      number: false
    },
    "__inputType": "number",
    "data-m-696e672e767565": "",
    "onInput": () => {
      ctx.settlementPreview = null;
    }
  }, false)))), element("button", {
    "className": "btn btn-outline-success",
    "disabled": !ctx.selected.length || ctx.settlementBusy || !!ctx.pendingConfirmation,
    "data-m-696e672e767565": "",
    "onClick": $event => {
      ctx.previewSettlement?.($event);
    }
  }, false, "بازبینی مبالغ پرداخت"), ctx.settlementError ? element("p", {
    "role": "alert",
    "className": "text-danger mt-2",
    "data-m-696e672e767565": ""
  }, false, text(ctx.settlementError)) : null, ctx.settlementPreview ? element("div", {
    "className": "mt-3",
    "data-m-696e672e767565": ""
  }, false, element("ul", {
    "data-m-696e672e767565": ""
  }, false, list(ctx.settlementPreview.rows, row => element("li", {
    "key": row.user_id,
    "data-m-696e672e767565": ""
  }, false, text(row.first_name), text(row.last_name), " — ", text(row.iban), " — ", text(ctx.money(row.amount_toman)), " تومان"))), element("p", {
    "data-m-696e672e767565": ""
  }, false, "جمع پرداخت ", text(ctx.money(ctx.settlementPreview.total_toman)), " تومان"), element("label", {
    "htmlFor": "settlement-reference",
    "data-m-696e672e767565": ""
  }, false, "مرجع یکتای واریز بانکی (حروف انگلیسی و اعداد)"), element("input", {
    "id": "settlement-reference",
    "className": "form-control mb-2",
    "disabled": ctx.settlementBusy || !!ctx.pendingConfirmation,
    "__model": {
      value: ctx.bankReference,
      set: $eventValue => {
        ctx.bankReference = $eventValue;
      },
      number: false
    },
    "__inputType": "text",
    "data-m-696e672e767565": ""
  }, false), element("label", {
    "htmlFor": "settlement-paid-at",
    "data-m-696e672e767565": ""
  }, false, "تاریخ و ساعت واقعی واریز به وقت دستگاه"), element("input", {
    "id": "settlement-paid-at",
    "type": "datetime-local",
    "className": "form-control mb-2",
    "disabled": ctx.settlementBusy || !!ctx.pendingConfirmation,
    "__model": {
      value: ctx.paidAt,
      set: $eventValue => {
        ctx.paidAt = $eventValue;
      },
      number: false
    },
    "__inputType": "datetime-local",
    "data-m-696e672e767565": ""
  }, false), element("label", {
    "data-m-696e672e767565": ""
  }, false, element("input", {
    "type": "checkbox",
    "disabled": ctx.settlementBusy || !!ctx.pendingConfirmation,
    "__model": {
      value: ctx.transferCompleted,
      set: $eventValue => {
        ctx.transferCompleted = $eventValue;
      },
      number: false
    },
    "__inputType": "checkbox",
    "data-m-696e672e767565": ""
  }, false), " واریز بانکی برای تمام افراد این فهرست انجام شده و مبالغ را تأیید می‌کنم."), element("div", {
    "data-m-696e672e767565": ""
  }, false, element("button", {
    "className": "btn btn-success",
    "disabled": ctx.settlementBusy || !ctx.transferCompleted || !ctx.bankReference || !ctx.paidAt,
    "data-m-696e672e767565": "",
    "onClick": $event => {
      ctx.confirmSettlement?.($event);
    }
  }, false, text(ctx.pendingConfirmation ? 'پیگیری همان درخواست پرداخت' : 'تأیید نهایی و ثبت اسناد پرداخت')))) : null), ctx.settlementReceipt ? element("p", {
    "className": "alert alert-success",
    "role": "status",
    "data-m-696e672e767565": ""
  }, false, "سند گروه ", text(ctx.settlementReceipt.id), " با مرجع ", text(ctx.settlementReceipt.bank_reference), " ثبت شد.") : null, element("button", {
    "className": "btn btn-outline-primary mb-3",
    "disabled": !ctx.selected.length || ctx.bankLoading,
    "data-m-696e672e767565": "",
    "onClick": $event => {
      ctx.previewBank?.($event);
    }
  }, false, "پیش‌نمایش فایل پارسیان"), ctx.bankError ? element("p", {
    "role": "alert",
    "className": "alert alert-danger",
    "data-m-696e672e767565": ""
  }, false, text(ctx.bankError)) : null, ctx.bankPreview ? element("section", {
    "className": "border rounded p-3 mb-3",
    "aria-label": "پیش‌نمایش بانکی",
    "data-m-696e672e767565": ""
  }, false, element("h2", {
    "className": "h5",
    "data-m-696e672e767565": ""
  }, false, "پیش‌نمایش فایل پارسیان"), element("p", {
    "data-m-696e672e767565": ""
  }, false, "تعداد معتبر ", text(ctx.bankPreview.rows.length), " | مجموع ", text(ctx.money(ctx.bankPreview.total_rial)), " ریال"), element("p", {
    "data-m-696e672e767565": ""
  }, false, "مبلغ فایل با مانده فعلی حساب کنترل شده است. دانلود فایل را پس از بازبینی فهرست انجام دهید."), element("ul", {
    "data-m-696e672e767565": ""
  }, false, list(ctx.bankPreview.rows, row => element("li", {
    "key": row.user_id,
    "data-m-696e672e767565": ""
  }, false, text(row.first_name), text(row.last_name), " — ", element("span", {
    "dir": "ltr",
    "data-m-696e672e767565": ""
  }, false, text(row.iban)), " — ", text(ctx.money(row.amount_rial)), " ریال"))), list(ctx.bankPreview.excluded, row => element("div", {
    "key": row.user_id,
    "className": "text-danger",
    "data-m-696e672e767565": ""
  }, false, text(row.first_name), text(row.last_name), " (شناسه ", text(row.user_id), ") — ", text(row.errors.join(' / ')))), element("button", {
    "className": "btn btn-primary mt-2",
    "disabled": !ctx.bankPreview.token || ctx.bankLoading,
    "data-m-696e672e767565": "",
    "onClick": $event => {
      ctx.downloadBank?.($event);
    }
  }, false, "دانلود TXT با مجموع نمایش‌داده‌شده")) : null, element("p", {
    "className": "small",
    "data-m-696e672e767565": ""
  }, false, "مانده برابر مانده انتقالی + کارکرد دوره − پرداخت دوره است. کسورات شامل پرداخت‌های w تا پایان بازه است. وضعیت پرداخت بر اساس مانده حساب محاسبه می‌شود."), element("div", {
    "className": "table-responsive",
    "data-m-696e672e767565": ""
  }, false, element("table", {
    "className": "table table-bordered table-striped text-nowrap",
    "data-m-696e672e767565": ""
  }, false, element("thead", {
    "data-m-696e672e767565": ""
  }, false, element("tr", {
    "data-m-696e672e767565": ""
  }, false, element("th", {
    "scope": "col",
    "data-m-696e672e767565": ""
  }, false, element("input", {
    "type": "checkbox",
    "aria-label": "انتخاب همه نتایج",
    "checked": ctx.rows.length > 0 && ctx.selected.length === ctx.rows.length,
    "disabled": !ctx.rows.length,
    "data-m-696e672e767565": "",
    "onChange": $event => {
      ctx.selectAll($event.target.checked);
    }
  }, false)), list(ctx.columns, column => element("th", {
    "key": column.key,
    "scope": "col",
    "className": "accounting-sort-header",
    "aria-sort": ctx.sortKey === column.key ? ctx.sortDirection === 'asc' ? 'ascending' : 'descending' : 'none',
    "data-m-696e672e767565": ""
  }, false, element("button", {
    "type": "button",
    "className": classes(["accounting-sort-button", {
      'is-active': ctx.sortKey === column.key
    }]),
    "aria-label": 'مرتب‌سازی ' + column.label + (ctx.sortKey === column.key && ctx.sortDirection === 'asc' ? ' به صورت نزولی' : ' به صورت صعودی'),
    "data-m-696e672e767565": "",
    "onClick": () => {
      ctx.sortColumn(column.key);
    }
  }, false, element("span", {
    "data-m-696e672e767565": ""
  }, false, text(column.label)), element("span", {
    "className": "accounting-sort-arrows",
    "aria-hidden": "true",
    "data-m-696e672e767565": ""
  }, false, element("span", {
    "className": classes(["accounting-sort-arrow is-up", {
      'is-active': ctx.sortKey === column.key && ctx.sortDirection === 'asc'
    }]),
    "data-m-696e672e767565": ""
  }, false), element("span", {
    "className": classes(["accounting-sort-arrow is-down", {
      'is-active': ctx.sortKey === column.key && ctx.sortDirection === 'desc'
    }]),
    "data-m-696e672e767565": ""
  }, false))))))), element("tbody", {
    "data-m-696e672e767565": ""
  }, false, list(ctx.sortedRows, row => element("tr", {
    "key": row.user_id,
    "data-m-696e672e767565": ""
  }, false, element("td", {
    "data-m-696e672e767565": ""
  }, false, element("input", {
    "type": "checkbox",
    "value": row.user_id,
    "aria-label": 'انتخاب ' + row.first_name + ' ' + row.last_name,
    "__model": {
      value: ctx.selected,
      set: $eventValue => {
        ctx.selected = $eventValue;
      },
      number: false
    },
    "__inputType": "checkbox",
    "data-m-696e672e767565": ""
  }, false)), list(ctx.columns, column => element("td", {
    "key": column.key,
    "data-m-696e672e767565": ""
  }, false, column.money ? element(React.Fragment, {}, false, text(row[column.key] === null ? '—' : ctx.money(row[column.key]))) : column.key === 'settlement_status' ? element(React.Fragment, {}, false, text(ctx.statuses[row.settlement_status])) : column.key === 'iban' ? element(React.Fragment, {}, false, text(row.iban_ambiguous ? 'چند شبای متفاوت' : row.iban || 'ثبت نشده')) : element(React.Fragment, {}, false, text(row[column.key] || '—')))))), !ctx.rows.length ? element("tr", {
    "data-m-696e672e767565": ""
  }, false, element("td", {
    "colSpan": ctx.columns.length + 1,
    "data-m-696e672e767565": ""
  }, false, "مشاوری یافت نشد.")) : null)))) : null, ctx.history || ctx.historyError ? element("section", {
    "className": "mt-4",
    "data-m-696e672e767565": ""
  }, false, element("h2", {
    "className": "h5",
    "data-m-696e672e767565": ""
  }, false, "اسناد پرداخت و برگشت"), ctx.historyError ? element("p", {
    "role": "alert",
    "className": "text-danger",
    "data-m-696e672e767565": ""
  }, false, text(ctx.historyError)) : null, list(ctx.history ? ctx.history.results : [], batch => element("div", {
    "key": batch.id,
    "className": "border rounded p-3 mb-2",
    "data-m-696e672e767565": ""
  }, false, element("div", {
    "data-m-696e672e767565": ""
  }, false, "سند گروه ", text(batch.id), " — مرجع ", text(batch.bank_reference), " — مدیر ", text(batch.confirmed_by), " — زمان واریز ", text(ctx.formatDate(batch.paid_at))), list(batch.payments, payment => element("div", {
    "key": payment.id,
    "data-m-696e672e767565": ""
  }, false, "سند ", text(payment.id), " — مشاور ", text(payment.user_id), " — ", text(ctx.money(payment.amount_toman)), " تومان — ", text(payment.reverses ? 'برگشت سند ' + payment.reverses : 'پرداخت'), !payment.reverses ? element("button", {
    "className": "btn btn-sm btn-outline-danger mr-2",
    "disabled": ctx.settlementBusy || !!ctx.pendingConfirmation,
    "data-m-696e672e767565": "",
    "onClick": () => {
      ctx.openReversal(payment);
    }
  }, false, "ثبت سند برگشت") : null)))), ctx.history && ctx.history.previous ? element("button", {
    "className": "btn btn-light",
    "data-m-696e672e767565": "",
    "onClick": () => {
      ctx.loadHistory(ctx.historyPage - 1);
    }
  }, false, "صفحه قبل") : null, ctx.history && ctx.history.next ? element("button", {
    "className": "btn btn-light",
    "data-m-696e672e767565": "",
    "onClick": () => {
      ctx.loadHistory(ctx.historyPage + 1);
    }
  }, false, "صفحه بعد") : null, ctx.reversal ? element("form", {
    "className": "border p-3 mt-3",
    "data-m-696e672e767565": "",
    "onSubmit": $event => {
      $event.preventDefault();
      ctx.submitReversal?.($event);
    }
  }, false, element("h3", {
    "className": "h6",
    "data-m-696e672e767565": ""
  }, false, "برگشت کامل سند ", text(ctx.reversal.payment.id)), element("label", {
    "htmlFor": "reversal-reason",
    "data-m-696e672e767565": ""
  }, false, "دلیل اصلاح"), element("input", {
    "id": "reversal-reason",
    "className": "form-control",
    "required": true,
    "maxLength": "500",
    "disabled": ctx.settlementBusy || !!ctx.reversal.pendingPayload,
    "__model": {
      value: ctx.reversal.reason,
      set: $eventValue => {
        ctx.reversal.reason = $eventValue;
      },
      number: false
    },
    "__inputType": "text",
    "data-m-696e672e767565": ""
  }, false), element("label", {
    "htmlFor": "reversal-reference",
    "data-m-696e672e767565": ""
  }, false, "مرجع یکتای سند برگشت"), element("input", {
    "id": "reversal-reference",
    "className": "form-control",
    "required": true,
    "disabled": ctx.settlementBusy || !!ctx.reversal.pendingPayload,
    "__model": {
      value: ctx.reversal.bank_reference,
      set: $eventValue => {
        ctx.reversal.bank_reference = $eventValue;
      },
      number: false
    },
    "__inputType": "text",
    "data-m-696e672e767565": ""
  }, false), element("label", {
    "htmlFor": "reversal-date",
    "data-m-696e672e767565": ""
  }, false, "تاریخ و ساعت واقعی رویداد به وقت دستگاه"), element("input", {
    "id": "reversal-date",
    "className": "form-control",
    "type": "datetime-local",
    "required": true,
    "disabled": ctx.settlementBusy || !!ctx.reversal.pendingPayload,
    "__model": {
      value: ctx.reversal.paid_at,
      set: $eventValue => {
        ctx.reversal.paid_at = $eventValue;
      },
      number: false
    },
    "__inputType": "datetime-local",
    "data-m-696e672e767565": ""
  }, false), element("label", {
    "data-m-696e672e767565": ""
  }, false, element("input", {
    "type": "checkbox",
    "disabled": ctx.settlementBusy || !!ctx.reversal.pendingPayload,
    "__model": {
      value: ctx.reversal.confirmed,
      set: $eventValue => {
        ctx.reversal.confirmed = $eventValue;
      },
      number: false
    },
    "__inputType": "checkbox",
    "data-m-696e672e767565": ""
  }, false), " بازگرداندن مبلغ این سند به مانده مشاور را تأیید می‌کنم."), element("div", {
    "data-m-696e672e767565": ""
  }, false, element("button", {
    "className": "btn btn-danger",
    "disabled": ctx.settlementBusy || !ctx.reversal.confirmed,
    "data-m-696e672e767565": ""
  }, false, "ثبت سند برگشت مستقل"))) : null) : null)), props, options);
}
