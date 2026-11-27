<template>
    <div class="Author col-lg-6 mx-auto mt-lg-5 m-3 pt-3 pb-3 p-lg-5 bg-white rounded text-dark">

        <h3 class="mb-5">تکمیل اطلاعات کاربری</h3>
        <div v-if="loadError.length" class="text-danger mb-3" role="alert">
            <div v-for="error in loadError" :key="error">{{ error }}</div>
            <button type="button" class="btn btn-info mt-2" :disabled="loading" @click="loadForm">تلاش مجدد</button>
        </div>
        <div class="row text-right" v-if="!first">
            <div v-if="!this.user.avatar" class="col-lg btn btn-block btn-file mb-4" style="color: #3c0b64">
                <img :src="require('@/assets/edit.png')" class="my-img img-radius" alt="User-Profile-Image">
                <br>
                تصویر آواتار
                <input type="file" accept="image/*" @change="setAvatar($event)" >
            </div>

            <div class="col-lg-8">
                <div class="form-group">
                    <label for="last_name">نام خانوادگی کاربر</label>
                    <input id="last_name" type="text" class="form-control" :maxlength="limits.nameMax" v-model="this.user.last_name">
                </div>
                <div class="form-group">
                    <label for="first_name">نام کاربر</label>
                    <input id="first_name" type="text" class="form-control" :maxlength="limits.nameMax" v-model="this.user.first_name">
                </div>
                <div class="form-group">
                    <label for="codeMelly">کدملی کاربر</label>
                    <input id="codeMelly" type="text" inputmode="numeric" class="form-control name text-left" v-model="this.user.codeMelly">
                </div>
            </div>

            <div v-if="error_user.length > 0" class="text-center text-danger col-12 mt-2"><div v-for="error in error_user" :key="error.id">{{error}}</div></div>
            <div class="col-12"><button @click="is_valid_user" :disabled="anime || loading || !user.id" class="btn btn-info mt-3">مرحله بعدی</button></div>
        </div>
        <div class="row" v-if="first && !second"> 
            <div class="form-group col-lg-6">
                <label for="category">دسته ی فعالیت</label>
                <select id="category" multiple class="form-control" v-model="category">
                    <option v-for="c in cat" :value="c.id" :key="c.id">{{c.title}}</option>
                </select>
            </div>
            <div class="form-group col-lg-6">
                <label for="uid">کد پروانه کسب <small class="text-">(میتونی بعدا وارد کنی)</small></label>
                <input id="uid" type="text" inputmode="numeric" class="form-control name" placeholder="کد صنفی مشاور" v-model="uid" >
                <div class="mt-4">
                    <label for="shaba">شماره شبا <small>(میتونی بعدا وارد کنی)</small></label>
                    <input id="shaba" type="text" class="form-control text-left" dir="ltr" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="IR760140040004110176408212" :value="shaba" @input="updateShaba" :aria-invalid="!!shabaError" aria-describedby="shaba-help shaba-error">
                    <small id="shaba-help" class="form-text text-muted">شماره شبا شامل IR و ۲۴ رقم است. ارقام فارسی به لاتین تبدیل می‌شوند.</small>
                    <div id="shaba-error" v-if="shabaError" class="text-danger" role="alert">{{ shabaError }}</div>
                </div>
            </div>
            <div class="form-group col-lg-6">
                <label for="certificate">مدرک تحصیلی</label>
                <input id="certificate" type="text" class="form-control" :maxlength="limits.certificateMax" placeholder="مقطع تحصیلی + رشته تحصیلی" v-model="certificate">
            </div>
            <div class="form-group col-lg-6">
                <label for="visit_type">نوع ویزیت</label>
                <select id="visit_type" class="form-control" v-model="visit_type" >
                    <option value="m">فقط پیام</option>
                    <option value="c">فقط تماس</option>
                    <option value="b">هردو حالت</option>
                </select>
            </div>
            <div class="form-group col name" v-if="visit_type!='m'">
                <label for="call_price">نرخ تماس</label>
                <input id="call_price" type="text" inputmode="numeric" class="form-control" placeholder="حداقل ۲۰۰۰ تومان" v-model="call_price">
                <small class="text-muted">مبلغ به تومان؛ ارقام فارسی و لاتین پذیرفته می‌شوند.</small>
            </div>
            <div class="form-group col name" v-if="visit_type!='c'">
                <label for="msg_price">نرخ پیام</label>
                <input id="msg_price" type="text" inputmode="numeric" class="form-control" placeholder="حداقل ۵۰ تومان" v-model="msg_price">
                <small class="text-muted">مبلغ به تومان؛ ارقام فارسی و لاتین پذیرفته می‌شوند.</small>
            </div>
            <div class="form-group col-12">
                <label for="older">بایوگرافی کوتاه</label>
                <textarea id="older" class="form-control" name="older" rows="3" :maxlength="limits.biographyMax" v-model="older" ></textarea>
            </div>
            <div v-if="error_a.length > 0" class="text-center text-danger col-12 mt-2"><div v-for="error in error_a" :key="error.id">{{error}}</div></div>
            <div class="col-12">
                <div class="row">
                    <div class="col-auto"><button @click="previousStep" :disabled="anime" class="btn btn-info mt-3">مرحله قبلی</button></div>
                    <div class="col-auto"><button @click="is_valid_a" :disabled="anime || loading" class="btn btn-info mt-3 ">مرحله بعدی</button></div>
                </div>
            </div>
        </div>
        <div class="row" v-if="first && second">
        
            <div class="col-12 h4">تنظیم ساعت کاری روزهای هفته<hr></div>
            <div class="col-12 text-right">

                <div class="mb-2">
                    <h5>شنبه ها</h5>
                    <label>از ساعت <input type="time" class="mr-2 ml-2 redu20 border border-info text-dark" name="onedayfirst" v-model="onedayfirst"></label>
                    <label>تا ساعت <input type="time" class="mr-2 mb-2 redu20 border border-info text-dark" name="onedaylast" v-model="onedaylast"></label>
                    <hr>
                </div>

                <div class="mb-2">
                    <h5>یکشنبه ها</h5>
                    <label>از ساعت <input type="time" class="mr-2 ml-2 redu20 border border-info text-dark" name="twodayfirst" v-model="twodayfirst"></label>
                    <label>تا ساعت <input type="time" class="mr-2 mb-2 redu20 border border-info text-dark" name="twodaylast" v-model="twodaylast"></label>
                    <hr>
                </div>

                <div class="mb-2">
                    <h5>دوشنبه ها</h5>
                    <label>از ساعت <input type="time" class="mr-2 ml-2 redu20 border border-info text-dark" name="treedayfirst" v-model="treedayfirst"></label>
                    <label>تا ساعت <input type="time" class="mr-2 mb-2 redu20 border border-info text-dark" name="treedaylast" v-model="treedaylast"></label>
                    <hr>
                </div>

                <div class="mb-2">
                    <h5>سه شنبه ها</h5>
                    <label>از ساعت <input type="time" class="mr-2 ml-2 redu20 border border-info text-dark" name="fourdayfirst" v-model="fourdayfirst"></label>
                    <label>تا ساعت <input type="time" class="mr-2 mb-2 redu20 border border-info text-dark" name="fourdaylast" v-model="fourdaylast"></label>
                    <hr>
                </div>

                <div class="mb-2">
                    <h5>چهارشنبه ها</h5>
                    <label>از ساعت <input type="time" class="mr-2 ml-2 redu20 border border-info text-dark" name="fivedayfirst" v-model="fivedayfirst"></label>
                    <label>تا ساعت <input type="time" class="mr-2 mb-2 redu20 border border-info text-dark" name="fivedaylast" v-model="fivedaylast"></label>
                    <hr>
                </div>

                <div class="mb-2">
                    <h5>پنج شنبه ها</h5>
                    <label>از ساعت <input type="time" class="mr-2 ml-2 redu20 border border-info text-dark" name="sixdayfirst" v-model="sixdayfirst"></label>
                    <label>تا ساعت <input type="time" class="mr-2 mb-2 redu20 border border-info text-dark" name="sixdaylast" v-model="sixdaylast"></label>
                    <hr>
                </div>

                <div class="mb-2">
                    <h4>جمعه ها</h4>
                    <label>از ساعت <input type="time" class="mr-2 ml-2 redu20 border border-info text-dark" name="sevendayfirst" v-model="sevendayfirst"></label>
                    <label>تا ساعت <input type="time" class="mr-2 mb-2 redu20 border border-info text-dark" name="sevendaylast" v-model="sevendaylast"></label>
                    <hr>
                </div>
            </div>

            <div class="col-12 text-right border rounded p-3 mt-3" dir="rtl">
                <button type="button" class="btn btn-link p-0 mb-3" data-toggle="modal" data-target="#consultant-registration-terms" aria-haspopup="dialog">
                    قوانین و مقررات ثبت نام مشاور
                </button>
                <div class="d-flex align-items-start">
                    <input id="consultant-terms-accepted" type="checkbox" class="mt-1 ml-2" v-model="acceptedTerms" @change="termsError = ''" :aria-invalid="!!termsError" aria-describedby="consultant-terms-error">
                    <label for="consultant-terms-accepted" class="mb-0">با ثبت نام در پلتفرم تمامی قوانین و مقررات را قبول دارم.</label>
                </div>
                <div id="consultant-terms-error" v-if="termsError" class="text-danger mt-2" role="alert">{{ termsError }}</div>
            </div>
            <div v-if="submitErrors.length" class="col-12 text-danger mt-3" role="alert">
                <div v-for="error in submitErrors" :key="error">{{ error }}</div>
            </div>
            <div class="col-auto"><button @click="previousStep" :disabled="anime" class="btn btn-info mt-3">مرحله قبلی</button></div>
            <div class="col-auto"><button @click="doAuthor()" :disabled="!acceptedTerms || anime || loading" class="btn btn-info mt-3">{{ anime ? 'در حال ارسال…' : 'ثبت درخواست' }}</button></div>
        </div>

        <ConsultantRegistrationTerms />
    </div>
</template>

<script>
import axios from 'axios'
import ConsultantRegistrationTerms from '@/components/ConsultantRegistrationTerms.vue'
const {
    AUTHOR_LIMITS, normalizeIranIban, validateAuthorUser, validateAuthorShaba,
    validateAuthorInformation, validateAuthorHours, validateAuthorTerms, authorApiErrors,
} = require('../../utils/Author_validations.js')
export default {
    name: 'AuthorPage',
    components: { ConsultantRegistrationTerms },
    data() {    
        return {
            anime: false,
            loading: true,
            limits: AUTHOR_LIMITS,
            loadError: [],
            submitErrors: [],
            first: false,
            second: false,
            error_a: [],
            error_user: [],
            cat: [],

            user: {},
            avatar: '',

            uid: null,
            shaba: null,
            shabaError: '',
            acceptedTerms: false,
            termsError: '',
            visit_type: 'b',
            call_price: 0,
            msg_price: 0,
            older: "",
            certificate: null,
            category: [],

            onedayfirst: '08:00',
            onedaylast: '08:01',
            twodayfirst: '08:00',
            twodaylast: '08:01',
            treedayfirst: '08:00',
            treedaylast: '08:01',
            fourdayfirst: '08:00',
            fourdaylast: '08:01',
            fivedayfirst: '08:00',
            fivedaylast: '08:01',
            sixdayfirst: '08:00',
            sixdaylast: '08:01',
            sevendayfirst: '08:00',
            sevendaylast: '08:01',
        }
    },
    methods: {
        updateShaba(event) {
            this.shaba = normalizeIranIban(event.target.value)
            event.target.value = this.shaba
            this.shabaError = ''
        },
        validateShaba() {
            const result = validateAuthorShaba(this.shaba)
            this.shaba = result.value
            this.shabaError = result.error
            return !result.error
        },
        setAvatar(event) {
            const file = event.target.files[0]
            if (file) this.avatar = file
        },
        previousStep() {
            if (this.anime) return
            this.submitErrors = []
            if (this.second) this.second = false
            else this.first = false
        },
        async is_valid_user() {
            if (this.anime || this.loading || !this.user.id) return
            const result = validateAuthorUser(this.user, this.avatar)
            this.error_user = result.errors
            if (result.errors.length) return
            Object.assign(this.user, result.values)
            this.anime = true
            try {
                const fd = new FormData()
                Object.entries(result.values).forEach(([key, value]) => fd.append(key, value))
                if (this.avatar) fd.append('avatar', this.avatar, this.avatar.name)
                const response = await axios.patch(`/my-user/${this.user.id}/`, fd)
                Object.assign(this.user, response.data)
                this.first = true
            } catch (error) {
                this.error_user = authorApiErrors(error)
            } finally {
                this.anime = false
            }
        },
        validateInformation() {
            const result = validateAuthorInformation(this)
            this.error_a = result.errors
            this.shabaError = result.shabaError
            if (result.errors.length || result.shabaError) return null
            Object.assign(this, result.values)
            return result.values
        },
        is_valid_a() {
            if (this.anime || this.loading) return
            if (this.validateInformation()) this.second = true
        },
        async doAuthor() {
            if (this.anime || this.loading) return
            this.submitErrors = []
            this.termsError = validateAuthorTerms(this.acceptedTerms)
            if (this.termsError) return
            const information = this.validateInformation()
            if (!information) {
                this.second = false
                return
            }
            const hours = validateAuthorHours(this)
            this.submitErrors = hours.errors
            if (hours.errors.length) return
            this.anime = true
            try {
                const user = await axios.get('/api/auth/users/me/')
                await axios.post('/createauthor/', {
                    ...information, ...hours.values, userId: user.data.id,
                })
                alert('ثبت نام مشاور با موفقیت انجام شد در انتظار تایید ناظر')
                this.$router.push('/dashboard')
            } catch (error) {
                this.submitErrors = authorApiErrors(error)
            } finally {
                this.anime = false
            }
        },
        async loadForm() {
            this.loading = true
            this.loadError = []
            try {
                const currentUser = await axios.get('/api/auth/users/me/')
                const [profile, author, categories] = await Promise.all([
                    axios.get(`/my-user/${currentUser.data.id}/`),
                    axios.get(`/userauthor/?userId=${currentUser.data.id}`),
                    axios.get('/category/'),
                ])
                this.user = profile.data
                const authors = Array.isArray(author.data) ? author.data : author.data.results
                if (authors && authors.length) {
                    this.$router.push('/dashboard')
                    return
                }
                this.cat = Array.isArray(categories.data) ? categories.data : categories.data.results
                this.cat = this.cat || []
                this.first = validateAuthorUser(this.user, this.avatar).errors.length === 0
            } catch (error) {
                this.loadError = authorApiErrors(error)
                if (error.response && error.response.status === 401) {
                    this.$store.commit('logout')
                    this.$router.push('/login')
                }
            } finally {
                this.loading = false
                this.$store.state.runAnimation = false
            }
        },
    },
    mounted() {
        this.loadForm()
    }
}
</script>

<style scope>
    input {
        text-align: right;
    }
    select {
        text-align: right;
    }
    textarea {
        text-align: right;
    }
</style>

