<template>
  <div class="visit container pt-4 text-right text-dark" dir="rtl">
    <div v-if="error" class="alert alert-danger" role="alert">{{ error }}</div>
    <div v-if="success" class="alert alert-success" role="status">رزرو قطعی ثبت شد و مبلغ در اعتبار رزرو نگهداری شد.</div>
    <form class="bg-white border rounded p-3" @submit.prevent="getVisit(true)">
      <h4>رزرو نوبت مشاوره</h4>
      <p>رزرو از فردا تا ۱۴ روز آینده، بر اساس ساعت کاری مشاور و به وقت تهران است. در زمان رزرو با هر دو شماره تماس گرفته می‌شود.</p>
      <div class="row">
      <div class="col-lg-6">
      <label for="reservation-duration">مدت مشاوره</label>
      <select id="reservation-duration" v-model.number="duration" class="form-control mb-3" :disabled="submitting" @change="loadSlots">
        <option v-for="minutes in [10, 30, 60]" :key="minutes" :value="minutes">{{ minutes }} دقیقه</option>
      </select>
      </div>
      <div class="col-lg-6">
      <label for="reservation-number">شماره تماس شما</label>
      <select id="reservation-number" v-model="callNumber" class="form-control mb-3" :disabled="submitting">
        <option v-for="number in phoneNumbers" :key="number" :value="number">{{ number }}</option>
      </select>
      </div>
      <div class="col-lg-6">
      <label for="reservation-date">روز مشاوره</label>
      <select id="reservation-date" v-model="day" class="form-control mb-3" :disabled="loading || submitting" @change="visitTime = ''">
        <option value="">روز را انتخاب کنید</option>
        <option v-for="date in days" :key="date" :value="date">{{ dateLabel(date + 'T12:00:00+03:30') }}</option>
      </select>
      </div>
      <div class="col-lg-6">
      <label for="reservation-time">ساعت آزاد</label>
      <select id="reservation-time" v-model="visitTime" class="form-control mb-3" :disabled="loading || submitting || !day">
        <option value="">ساعت را انتخاب کنید</option>
        <option v-for="slot in daySlots" :key="slot.start" :value="slot.start">{{ timeLabel(slot.start) }} تا {{ timeLabel(slot.end) }}</option>
      </select>
      </div>
      </div>
      <p>مبلغ: {{ toman(amountRial) }} تومان. در صورت کمبود موجودی، مبلغ کامل از طریق درگاه پرداخت می‌شود. نوبت پس از پرداخت و بررسی مجدد زمان آزاد ثبت می‌شود.</p>
      <p v-if="loading">در حال دریافت زمان‌های آزاد…</p>
      <p v-else-if="!slots.length">برای این مدت، نوبت آزادی در ۱۴ روز آینده وجود ندارد.</p>
      <p>در صورت لغو توسط مشاور، مبلغ کامل به کیف پول برمی‌گردد. اعتبار استفاده‌نشده تماس نیز پس از دریافت نتیجه تماس بازگردانده می‌شود.</p>
      <button class="btn btn-success" :disabled="submitting || loading || !visitTime || !callNumber">{{ submitting ? 'در حال ثبت…' : 'ثبت قطعی و کسر از کیف پول' }}</button>
    </form>
  </div>
</template>
<script>
import axios from 'axios'
const { dateLabel, timeLabel, toman, errorMessage, requestKey } = require('@/utils/reservations.cjs')
export default {
  name: 'visitIndex',
  data() {
    return { duration: 10, phoneNumbers: [], slots: [], day: '', visitTime: '', callNumber: '',
      userId: null, amountRial: 0, loading: false, submitting: false, error: '', success: false,
      key: requestKey(), slotRequest: 0, selection: '', paymentOrder: null }
  },
  computed: {
    days() { return [...new Set(this.slots.map(s => s.start.slice(0, 10)))] },
    daySlots() { return this.slots.filter(s => s.start.slice(0, 10) === this.day) }
  },
  async mounted() {
    try {
      const { data: user } = await axios.get('/api/auth/users/me/')
      this.userId = user.id
      this.callNumber = user.username
      const numbers = [user.username]
      let url = 'numbers/'
      while (url) {
        const { data } = await axios.get(url)
        numbers.push(...(Array.isArray(data) ? data : data.results || []).map(n => n.number))
        url = data.next || null
      }
      this.phoneNumbers = [...new Set(numbers)]
      await this.loadSlots()
      const resume = this.$route.query && this.$route.query.reservation_payment
      if (resume) {
        const raw = sessionStorage.getItem('reservation:' + resume)
        const draft = raw && JSON.parse(raw)
        const verified = sessionStorage.getItem('reservation-verified:' + resume)
        if (draft && draft.key === resume && draft.userId === this.userId &&
            draft.authorId === Number(this.$route.params.id) && verified === String(draft.orderId)) {
          this.duration = draft.duration; this.callNumber = draft.number
          await this.loadSlots()
          this.amountRial = draft.amount
          this.day = draft.start.slice(0, 10); this.visitTime = draft.start
          this.key = draft.key; this.selection = this.selectionKey()
          // POST rechecks time/price under locks, and recognizes an already saved UUID on retry.
          await this.getVisit(false)
        }
      }
    } catch (e) { this.error = errorMessage(e) }
    finally { this.$store.state.runAnimation = false }
  },
  methods: {
    dateLabel, timeLabel, toman,
    async loadSlots() {
      const request = ++this.slotRequest
      this.loading = true; this.slots = []; this.day = ''; this.visitTime = ''
      try {
        const { data } = await axios.get('author-shift-list/?authorId=' + this.$route.params.id + '&duration=' + this.duration)
        if (request !== this.slotRequest) return
        this.slots = data.slots || []; this.amountRial = data.amount_rial
      } catch (e) { if (request === this.slotRequest) this.error = errorMessage(e) }
      finally { if (request === this.slotRequest) this.loading = false }
    },
    selectionKey() {
      return JSON.stringify([this.$route.params.id, this.duration, this.callNumber, this.visitTime, this.amountRial])
    },
    async payReservation() {
      // Persist before leaving the SPA; never reserve or spend the old balance first.
      const returnPath = this.$route.path + '?reservation_payment=' + this.key
      const draft = { key: this.key, userId: this.userId, authorId: Number(this.$route.params.id),
        number: this.callNumber, duration: this.duration, start: this.visitTime, amount: this.amountRial, orderId: this.paymentOrder }
      sessionStorage.setItem('reservation:' + this.key, JSON.stringify(draft))
      if (!this.paymentOrder) {
        const { data } = await axios.post('transaction/', {
          userId: this.userId, amount: this.amountRial, authorLink: returnPath
        })
        this.paymentOrder = data.id
        draft.orderId = this.paymentOrder
        sessionStorage.setItem('reservation:' + this.key, JSON.stringify(draft))
      }
      const { data } = await axios.post('/gateway/paystar/create/link/', { order_id: this.paymentOrder })
      const link = new URL(data.link)
      if (link.protocol !== 'https:' || link.hostname !== 'core.paystar.ir') throw new Error('Invalid payment URL')
      window.location.assign(link.href)
    },
    async getVisit(allowPayment = true) {
      if (this.submitting || !this.visitTime || !this.callNumber) return
      if (this.selection !== this.selectionKey()) {
        this.selection = this.selectionKey(); this.key = requestKey(); this.paymentOrder = null
      }
      this.submitting = true; this.error = ''; this.success = false
      try {
        await axios.post('user-register-shift-using-author/', {
          AuthorId: Number(this.$route.params.id), number: this.callNumber,
          visitTime: this.visitTime, duration: this.duration, request_key: this.key,
          quoted_amount_rial: this.amountRial
        })
        if (typeof sessionStorage !== 'undefined') {
          try {
            sessionStorage.removeItem('reservation:' + this.key)
            sessionStorage.removeItem('reservation-verified:' + this.key)
          } catch (storageError) {
            // The server already saved the booking; cleanup cannot change its result.
          }
        }
        this.success = true; this.key = requestKey()
        await this.loadSlots()
      } catch (e) {
        if (e.response && e.response.data && e.response.data.code === 'insufficient_funds' && allowPayment === true) {
          try { await this.payReservation() } catch (paymentError) { this.error = errorMessage(paymentError) }
        } else {
          const definitive = e.response && e.response.status >= 400 && e.response.status < 500
          this.error = allowPayment === false
            ? (definitive ? 'پرداخت به کیف پول افزوده شد؛ رزرو ثبت نشد. '
              : 'پرداخت تأیید شده؛ نتیجه ثبت رزرو مشخص نیست. برای بررسی دوباره تلاش کنید. ') + errorMessage(e)
            : errorMessage(e)
        }
        if (e.response && e.response.status === 409) await this.loadSlots()
      } finally { this.submitting = false }
    }
  }
}
</script>


