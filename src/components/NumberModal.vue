<template>
  <div class="modal text-dark" id="numberModal" tabindex="-1" role="dialog" aria-labelledby="numberModalTitle">
    <div class="modal-dialog"><div class="modal-content">
      <div class="modal-body">
        <h5 id="numberModalTitle" class="text-right mt-1 m-3">ثبت شماره جدید</h5>
        <label for="numberModalSubject">عنوان برای شماره</label>
        <input id="numberModalSubject" type="text" class="form-control mb-2" :class="{'is-invalid': error}" placeholder="شماره رایتل من" v-model="subject">
        <label for="numberModalNumber">شماره تماس</label>
        <input id="numberModalNumber" type="text" class="form-control mb-1" :class="{'is-invalid': error}" placeholder="9121231234" v-model="number">
        <div class="text-danger" role="alert" v-if="error">{{ error }}</div>
        <small class="text-muted d-block">فرمت شماره 9121231234 و به لاتین باشد</small>
        <small class="text-muted d-block">فرمت شماره تلفن ثابت 2177883322 (کد شهر بدون صفر ابتدا + شماره تلفن) و به لاتین باشد</small>
      </div>
      <div class="modal-footer row">
        <div class="col text-left"><button ref="close" type="button" class="btn btn-danger" data-dismiss="modal">انصراف</button></div>
        <div class="col text-right"><button type="button" @click="submit" :disabled="saving" class="btn text-light" style="background-color: #3c0b64;">ثبت شماره</button></div>
      </div>
    </div></div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'NumberModal',
  props: { userId: { type: [Number, String], required: true } },
  emits: ['created'],
  data() { return { subject: '', number: '', error: '', saving: false } },
  methods: {
    async submit() {
      if (this.saving) return
      if (!this.number || !this.subject) {
        this.error = 'فیلد شماره تماس و عنوان اجباری هست'
        return
      }
      if (!/^[0-9]{10}$/.test(this.number) || this.subject.length < 3) {
        this.error = 'شماره تماس باید ۱۰ رقم لاتین و عنوان حداقل ۳ کاراکتر باشد'
        return
      }
      this.saving = true
      this.error = ''
      try {
        await axios.post('numbers/', { userId: this.userId, number: this.number, subject: this.subject })
        this.$emit('created')
        this.number = ''
        this.subject = ''
        this.$refs.close.click()
      } catch {
        this.error = 'ثبت شماره ناموفق بود. دوباره تلاش کنید.'
      } finally {
        this.saving = false
      }
    }
  }
}
</script>
