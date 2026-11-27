<template>
  <div class="visit container pt-4 text-dark text-right" dir="rtl">
    <div v-if="error" class="alert alert-danger" role="alert">{{ error }}</div>
    <div v-if="success" class="alert alert-success" role="status">رزرو لغو شد؛ اعتبار کاربر برگشت خورد و پیامک اطلاع‌رسانی در صف قرار گرفت.</div>
    <section class="bg-white border rounded p-3">
      <h4>تماس‌های رزروشده</h4>
      <p v-if="loading">در حال دریافت…</p>
      <p v-else-if="!items.length">رزروی وجود ندارد.</p>
      <article v-for="item in items" :key="item.id" class="card my-3 p-3">
        <p>نام کاربر: {{ customerName(item) }}</p>
        <p>{{ dateLabel(item.visitTime) }}، ساعت {{ timeLabel(item.visitTime) }} — {{ item.duration }} دقیقه</p>
        <p>{{ labels[item.status] || item.status }} — {{ toman(item.amount_rial) }} تومان</p>
        <button v-if="item.can_cancel" class="btn btn-outline-danger" :disabled="cancelling !== null" @click="selected = item">لغو رزرو و برگشت اعتبار</button>
      </article>
      <button v-if="next" class="btn btn-outline-secondary" :disabled="loading" @click="load(true)">نمایش بیشتر</button>
    </section>
    <div v-if="selected" class="modal d-block" role="dialog" aria-modal="true" aria-labelledby="cancel-reservation-title" style="background:rgba(0,0,0,.5)">
      <div class="modal-dialog"><div class="modal-content p-3">
        <h5 id="cancel-reservation-title">لغو رزرو مشاوره</h5>
        <p>رزرو {{ dateLabel(selected.visitTime) }} ساعت {{ timeLabel(selected.visitTime) }} لغو و مبلغ کامل به کیف پول کاربر برگردانده شود؟</p>
        <button class="btn btn-danger mb-2" :disabled="cancelling !== null" @click="cancelVisit">{{ cancelling !== null ? 'در حال لغو…' : 'تأیید لغو رزرو' }}</button>
        <button class="btn btn-secondary" :disabled="cancelling !== null" @click="selected = null">بازگشت</button>
      </div></div>
    </div>
  </div>
</template>
<script>
import axios from 'axios'
const { labels, dateLabel, timeLabel, toman, errorMessage } = require('@/utils/reservations.cjs')
export default {
  name: 'consultantReservations',
  data() { return { items: [], next: null, loading: false, error: '', success: false, selected: null, cancelling: null, labels } },
  async mounted() {
    await this.load()
    this.$store.state.runAnimation = false
  },
  methods: {
    dateLabel, timeLabel, toman,
    customerName(item) {
      return [item.customer_first_name, item.customer_last_name].filter(Boolean).join(' ').trim() || 'نام کاربر ثبت نشده';
    },
    async load(more = false) {
      this.loading = true
      try {
        const { data } = await axios.get(more ? this.next : 'author-shift/')
        const rows = Array.isArray(data) ? data : data.results || []
        this.items = more ? this.items.concat(rows) : rows
        this.next = data.next || null
      } catch (e) { this.error = errorMessage(e) }
      finally { this.loading = false }
    },
    async cancelVisit() {
      if (!this.selected || this.cancelling !== null) return
      this.cancelling = this.selected.id; this.error = ''; this.success = false
      try {
        await axios.post('author-shift/' + this.selected.id + '/cancel/', {})
        this.selected = null; this.success = true
        await this.load()
      } catch (e) { this.error = errorMessage(e) }
      finally { this.cancelling = null }
    }
  }
}
</script>


