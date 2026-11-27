<template>
    <div class="container py-4 text-right" dir="rtl">
        <div class="col-lg-8 mx-auto bg-white border rounded p-4">
            <h1 class="h4 mb-3">تکمیل مشخصات مشاور</h1>
            <p>برای ورود به داشبورد، مشخصات زیر را تکمیل و یک تصویر مدرک ارسال کنید.</p>

            <div v-if="errors.length" class="alert alert-danger" role="alert">
                <div v-for="error in errors" :key="error">{{ error }}</div>
            </div>
            <p v-if="loading">در حال دریافت اطلاعات…</p>
            <button v-if="loadFailed" type="button" class="btn btn-info" @click="loadProfile">تلاش مجدد</button>

            <form v-if="ready" @submit.prevent="submit" novalidate>
                <fieldset :disabled="saving">
                    <div class="row">
                        <div v-for="field in fields" :key="field.key" :class="field.key === 'address' ? 'col-12' : 'col-md-6'" class="form-group">
                            <label :for="'profile-' + field.key">{{ field.label }}</label>
                            <date-picker v-if="field.key === 'birthDay'" v-model="user.birthDay" input-id="profile-birthDay" format="jYYYY/jMM/jDD" />
                            <textarea v-else-if="field.key === 'address'" :id="'profile-' + field.key" v-model="user[field.key]" class="form-control" rows="3" :maxlength="field.max" required></textarea>
                            <input v-else :id="'profile-' + field.key" v-model="user[field.key]" type="text" class="form-control" :inputmode="field.key === 'codeMelly' ? 'numeric' : 'text'" :maxlength="field.max" required>
                        </div>
                    </div>

                    <div v-if="!documentSent" class="border rounded p-3 mb-3">
                        <p>ارسال یک مدرک کافی است؛ یکی از موارد زیر را انتخاب کنید.</p>
                        <label for="profile-document-title">نوع مدرک</label>
                        <select id="profile-document-title" v-model="documentTitle" class="form-control mb-3">
                            <option value="">انتخاب کنید</option>
                            <option v-for="title in documentTitles" :key="title" :value="title">{{ title }}</option>
                        </select>
                        <label for="profile-document-file">تصویر مدرک</label>
                        <input id="profile-document-file" type="file" class="form-control-file" accept="image/*" @change="selectDocument">
                    </div>
                    <p v-else class="text-success" role="status">مدرک شما ارسال شد؛ نیازی به ارسال مجدد در این فرم نیست.</p>

                    <button type="submit" class="btn btn-info">{{ saving ? 'در حال ارسال…' : 'ثبت اطلاعات و ورود به داشبورد' }}</button>
                </fieldset>
            </form>
        </div>
    </div>
</template>

<script>
import axios from 'axios'
import DatePicker from 'vue3-persian-datetime-picker'
const { PROFILE_FIELDS, DOCUMENT_TITLES, missingProfileFields, validateProfileCompletion } = require('@/utils/consultantProfile.cjs')
const { authorApiErrors } = require('@/utils/Author_validations.js')

export default {
    name: 'CompleteConsultantProfile',
    components: { DatePicker },
    data() {
        return {
            user: {}, fields: PROFILE_FIELDS, documentTitles: DOCUMENT_TITLES,
            documentTitle: '', documentFile: null, documentSent: false,
            loading: true, ready: false, loadFailed: false, saving: false, errors: [],
        }
    },
    mounted() {
        this.loadProfile()
    },
    methods: {
        async loadProfile() {
            this.loading = true
            this.loadFailed = false
            this.errors = []
            try {
                const current = await axios.get('/api/auth/users/me/')
                const [profile, author] = await Promise.all([
                    axios.get(`/my-user/${current.data.id}/`),
                    axios.get(`/userauthor/?userId=${current.data.id}`),
                ])
                const authors = Array.isArray(author.data) ? author.data : author.data.results
                if (!authors || !authors.length || !missingProfileFields(profile.data).length) {
                    this.$router.replace('/dashboard')
                    return
                }
                this.user = profile.data
                this.ready = true
            } catch (error) {
                this.errors = authorApiErrors(error)
                this.loadFailed = true
            } finally {
                this.loading = false
                this.$store.state.runAnimation = false
            }
        },
        selectDocument(event) {
            this.documentFile = event.target.files[0] || null
        },
        async submit() {
            if (!this.ready || this.loading || this.saving) return
            const result = validateProfileCompletion(this.user)
            this.errors = result.errors
            if (!this.documentSent) {
                if (!DOCUMENT_TITLES.includes(this.documentTitle)) this.errors.push('نوع مدرک را انتخاب کنید.')
                if (!this.documentFile || !/^image\//.test(this.documentFile.type)) this.errors.push('یک تصویر مدرک انتخاب کنید.')
            }
            if (this.errors.length) return
            this.saving = true
            try {
                // Upload first. If saving the profile fails, a retry skips this upload.
                if (!this.documentSent) {
                    const body = new FormData()
                    body.append('userId', this.user.id)
                    body.append('title', this.documentTitle)
                    body.append('baner', this.documentFile, this.documentFile.name)
                    await axios.post('document/', body)
                    this.documentSent = true
                }
                const response = await axios.patch(`/my-user/${this.user.id}/`, result.values)
                if (!response.data || missingProfileFields(response.data).length) {
                    this.errors = ['اطلاعات کامل ذخیره نشد. موارد خواسته‌شده را بررسی و دوباره ارسال کنید.']
                    return
                }
                this.user = response.data
                this.$router.replace('/dashboard')
            } catch (error) {
                this.errors = authorApiErrors(error)
            } finally {
                this.saving = false
            }
        },
    },
}
</script>
