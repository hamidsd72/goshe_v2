<template>
  <div class="container py-4 text-right text-dark" dir="rtl">
    <section class="bg-white border rounded p-3" aria-labelledby="my-reservations-title">
      <div class="d-flex flex-wrap align-items-center justify-content-between mb-3">
        <h1 id="my-reservations-title" class="h4 mb-2">نوبت‌های رزروشده من</h1>
        <router-link to="/dashboard" class="btn btn-outline-secondary mb-2">بازگشت به داشبورد</router-link>
      </div>
      <p class="text-muted">نوبت‌های شما به وقت تهران نمایش داده می‌شوند. این صفحه فقط برای مشاهده است.</p>
      <div v-if="error" class="alert alert-danger" role="alert">
        {{ error }}
        <button type="button" class="btn btn-outline-danger mr-2" :disabled="loading" @click="load(items.length > 0)">تلاش مجدد</button>
      </div>
      <p v-if="loading" role="status">در حال دریافت نوبت‌ها…</p>
      <p v-if="!loading && !error && !items.length" class="text-muted">هنوز نوبتی رزرو نکرده‌اید.</p>
      <div class="row">
        <div v-for="item in items" :key="item.id" class="col-12 col-lg-6 mb-3">
          <article class="card h-100">
            <div class="card-header d-flex flex-wrap justify-content-between">
              <h2 class="h6 mb-1">{{ consultantName(item) }}</h2>
              <span class="badge badge-light">{{ labels[item.status] || 'وضعیت نامشخص' }}</span>
            </div>
            <dl class="card-body mb-0">
              <dt>تاریخ و ساعت مشاوره</dt>
              <dd>{{ dateLabel(item.visitTime) }}، ساعت {{ timeLabel(item.visitTime) }}</dd>
              <dt>مدت مشاوره</dt>
              <dd>{{ item.duration }} دقیقه</dd>
              <dt>مبلغ رزرو</dt>
              <dd>{{ toman(item.amount_rial) }} تومان</dd>
              <template v-if="item.refunded_rial > 0">
                <dt>مبلغ برگشتی به کیف پول</dt>
                <dd>{{ toman(item.refunded_rial) }} تومان</dd>
              </template>
              <dt>شماره پیگیری رزرو</dt>
              <dd class="mb-0">{{ item.id }}</dd>
            </dl>
          </article>
        </div>
      </div>
      <button v-if="next" type="button" class="btn btn-outline-primary" :disabled="loading" @click="load(true)">نمایش بیشتر</button>
    </section>
  </div>
</template>

<script>
import axios from 'axios'
const { labels, dateLabel, timeLabel, toman, errorMessage } = require('@/utils/reservations.cjs')

export default {
  name: 'MyReservations',
  data() {
    return { items: [], next: null, loading: false, error: '', labels }
  },
  async mounted() {
    try { await this.load() }
    finally { this.$store.state.runAnimation = false }
  },
  methods: {
    dateLabel, timeLabel, toman,
    consultantName(item) {
      return [item.consultant_first_name, item.consultant_last_name].filter(Boolean).join(' ').trim() || 'نام مشاور ثبت نشده'
    },
    async load(more = false) {
      if (this.loading || (more && !this.next)) return
      this.loading = true
      this.error = ''
      try {
        const { data } = await axios.get(more ? this.next : 'user-register-shift-using-author/')
        const rows = Array.isArray(data) ? data : data && data.results
        if (!Array.isArray(rows)) throw new Error('Invalid reservation list')
        this.items = more ? this.items.concat(rows) : rows
        this.next = typeof data.next === 'string' ? data.next : null
      } catch (error) {
        this.error = errorMessage(error)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>
