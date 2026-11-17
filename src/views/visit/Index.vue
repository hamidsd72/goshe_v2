<template>
  <div class="visit container pt-4 text-right text-dark" dir="rtl">
    <div v-if="error" class="alert alert-danger" role="alert">{{ error }}</div>
    <div v-if="success" class="alert alert-success" role="status">رزرو قطعی ثبت شد و مبلغ در اعتبار رزرو نگهداری شد.</div>
    <form class="bg-white border rounded p-3" @submit.prevent="getVisit">
      <h4>رزرو نوبت مشاوره</h4>
      <p>رزرو از فردا تا ۱۴ روز آینده، بر اساس ساعت کاری مشاور و به وقت تهران است. در زمان رزرو با هر دو شماره تماس گرفته می‌شود.</p>
      <label for="reservation-duration">مدت مشاوره</label>
      <select id="reservation-duration" v-model.number="duration" class="form-control mb-3" :disabled="submitting" @change="loadSlots">
        <option v-for="minutes in [10, 30, 60]" :key="minutes" :value="minutes">{{ minutes }} دقیقه</option>
      </select>
      <label for="reservation-number">شماره تماس شما</label>
      <select id="reservation-number" v-model="callNumber" class="form-control mb-3" :disabled="submitting">
        <option v-for="number in phoneNumbers" :key="number" :value="number">{{ number }}</option>
      </select>
      <p>شماره مشاور: <span dir="ltr">{{ consultantNumber }}</span></p>
      <p>مبلغ: {{ toman(amountRial) }} تومان — این مبلغ هنگام ثبت از کیف پول کسر می‌شود.</p>
      <label for="reservation-date">روز مشاوره</label>
      <select id="reservation-date" v-model="day" class="form-control mb-3" :disabled="loading || submitting" @change="visitTime = ''">
        <option value="">روز را انتخاب کنید</option>
        <option v-for="date in days" :key="date" :value="date">{{ dateLabel(date + 'T12:00:00+03:30') }}</option>
      </select>
      <label for="reservation-time">ساعت آزاد</label>
      <select id="reservation-time" v-model="visitTime" class="form-control mb-3" :disabled="loading || submitting || !day">
        <option value="">ساعت را انتخاب کنید</option>
        <option v-for="slot in daySlots" :key="slot.start" :value="slot.start">{{ timeLabel(slot.start) }} تا {{ timeLabel(slot.end) }}</option>
      </select>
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
      consultantNumber: '', amountRial: 0, loading: false, submitting: false, error: '', success: false,
      key: requestKey(), slotRequest: 0 }
  },
  computed: {
    days() { return [...new Set(this.slots.map(s => s.start.slice(0, 10)))] },
    daySlots() { return this.slots.filter(s => s.start.slice(0, 10) === this.day) }
  },
  watch: {
    visitTime() { this.key = requestKey() },
    callNumber() { this.key = requestKey() },
    duration() { this.key = requestKey() }
  },
  async mounted() {
    try {
      const { data: user } = await axios.get('/api/auth/users/me/')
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
        this.consultantNumber = data.consultant_number
      } catch (e) { if (request === this.slotRequest) this.error = errorMessage(e) }
      finally { if (request === this.slotRequest) this.loading = false }
    },
    async getVisit() {
      if (this.submitting || !this.visitTime || !this.callNumber) return
      this.submitting = true; this.error = ''; this.success = false
      try {
        await axios.post('user-register-shift-using-author/', {
          AuthorId: Number(this.$route.params.id), number: this.callNumber,
          visitTime: this.visitTime, duration: this.duration, request_key: this.key,
          quoted_amount_rial: this.amountRial
        })
        this.success = true; this.key = requestKey()
        await this.loadSlots()
      } catch (e) {
        this.error = errorMessage(e)
        if (e.response && e.response.status === 409) await this.loadSlots()
      } finally { this.submitting = false }
    }
  }
}
</script>


