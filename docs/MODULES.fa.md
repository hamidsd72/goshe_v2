# فهرست صفحات، مسیرها و متدها

این مرجع با `node scripts/document-modules.mjs` از کد React و فهرست مهاجرت ساخته می‌شود. نام‌ها مطابق کد هستند.

## مسیرها

| مسیر | صفحه | دسترسی | نام مستعار |
| --- | --- | --- | --- |
| `/` | `Home` | عمومی | — |
| `/questions` | `Questions` | عمومی | — |
| `/provision` | `Provision` | عمومی | — |
| `/ticket` | `ticket` | ورود لازم است | — |
| `/callback/:id` | `paymentcallback` | عمومی | — |
| `/payment/result` | `PaystarResult` | عمومی | — |
| `/category` | `Category` | عمومی | — |
| `/showcategury/:slug` | `ShowCategury` | عمومی | — |
| `/profile/:id/:fullname` | `Profile` | عمومی | — |
| `/consolation-profile/:category/:id/:fullname` | `ConsolationProfile` | عمومی | — |
| `/about` | `About` | عمومی | — |
| `/login` | `Login` | کاربر واردشده به داشبورد می‌رود | — |
| `/register` | `Register` | کاربر واردشده به داشبورد می‌رود | — |
| `/logout` | `Logout` | ورود لازم است | — |
| `/dashboard` | `Dashboard` | ورود لازم است | — |
| `/uptoauthor` | `Author` | ورود لازم است | — |
| `/complete-profile` | `CompleteConsultantProfile` | ورود لازم است | — |
| `/connection` | `Connection` | ورود لازم است | — |
| `/callLog` | `CallLog` | ورود لازم است | — |
| `/revenue` | `Revenue` | ورود لازم است | — |
| `/showconnection/:id/:requestUser` | `ShowConnection` | ورود لازم است | — |
| `/notification` | `Notification` | ورود لازم است | — |
| `/transaction` | `Transaction` | ورود لازم است | — |
| `/transaction/create/` | `TransactionCreate` | ورود لازم است | — |
| `/create-article/` | `CreatePost` | ورود لازم است | — |
| `/exam/:id` | `ExamIndex` | ورود لازم است | — |
| `/exam/create` | `ExamCreate` | ورود لازم است | — |
| `/exam/:id/:slug` | `ExamShow` | ورود لازم است | — |
| `/exam/visit/:id/:slug` | `VisitExam` | ورود لازم است | — |
| `/users/exam/visit/:id/:slug/:userId` | `UsersExam` | ورود لازم است | — |
| `/my-reservations` | `MyReservations` | ورود لازم است | — |
| `/visits/:id/:fullname` | `VisitIndex` | ورود لازم است | — |
| `/visits/show/:id` | `VisitShow` | ورود لازم است | — |
| `/admin` | `Index` | ورود لازم است | — |
| `/admin/accounting` | `AdminAccounting` | ورود لازم است | `/revenue/admin/accounting` |
| `/admin/user-author/:id` | `AuthorDetail` | ورود لازم است | — |
| `/admin/user/:id` | `UserDetail` | ورود لازم است | — |
| `/home` | `LegacyHome` | عمومی | — |
| `/blog` | `Blog` | عمومی | — |
| `/blog/:id/:slug` | `ShowBlog` | عمومی | — |

## ماژول‌های منتقل‌شده

### App.jsx

مبدأ `App.vue` و [پیاده‌سازی React](../src/App.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `alert_pwa_toggle()`
- Watchers — `$route`
- Props و اجزای فرزند — `Navbar`

### components/Categury.jsx

مبدأ `components/Categury.vue` و [پیاده‌سازی React](../src/components/Categury.jsx).

- Props و اجزای فرزند — `id`، `title`، `slug`، `baner`

### components/ConsultantRegistrationTerms.jsx

مبدأ `components/ConsultantRegistrationTerms.vue` و [پیاده‌سازی React](../src/components/ConsultantRegistrationTerms.jsx).

محتوای ثابت یا نمایش ساده.

### components/HeadMessage.jsx

مبدأ `components/HeadMessage.vue` و [پیاده‌سازی React](../src/components/HeadMessage.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `time(item)`، `findAuthor(id, first_name, last_name)`، `call(userId, mobile)`، `num2fa(element)`
- Props و اجزای فرزند — `item`، `author`
- درخواست‌های Axios — `GET createauthor/?userId=${id}`، `POST call_create/`، `GET /api/auth/users/me/`، `POST newestFromUserMessage/`، `GET numbers/`

### components/HelloWorld.jsx

مبدأ `components/HelloWorld.vue` و [پیاده‌سازی React](../src/components/HelloWorld.jsx).

محتوای ثابت یا نمایش ساده.

### components/HomeSlider.jsx

مبدأ `components/HomeSlider.vue` و [پیاده‌سازی React](../src/components/HomeSlider.jsx).

- Props و اجزای فرزند — `img`

### components/Logs.jsx

مبدأ `components/Logs.vue` و [پیاده‌سازی React](../src/components/Logs.jsx).

- Props و اجزای فرزند — `logs`

### components/Messsage.jsx

مبدأ `components/Messsage.vue` و [پیاده‌سازی React](../src/components/Messsage.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `processFile(event)`، `sendMsg()`
- Props و اجزای فرزند — `me`، `items`، `sendbtn`، `amount`، `next`، `previous`
- درخواست‌های Axios — `POST completedMessage/`، `GET /api/auth/users/me/`، `GET amount-user/${response.data.id}/`، `POST /send_massege/`

### components/Navbar.jsx

مبدأ `components/Navbar.vue` و [پیاده‌سازی React](../src/components/Navbar.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `formatMoney(number)`، `toggleMenu()`، `openNavRight()`، `miniNav()`، `num2fa(element)`

### components/NumberModal.jsx

مبدأ `components/NumberModal.vue` و [پیاده‌سازی React](../src/components/NumberModal.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`
- متدها — `submit()`
- Props و اجزای فرزند — `userId`
- درخواست‌های Axios — `POST numbers/`

### components/Post.jsx

مبدأ `components/Post.vue` و [پیاده‌سازی React](../src/components/Post.jsx).

- Props و اجزای فرزند — `item`، `category`

### components/Profile.jsx

مبدأ `components/Profile.vue` و [پیاده‌سازی React](../src/components/Profile.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`
- متدها — `pay()`، `paymentCreate(order_id)`، `setPay(time)`، `studentUpdate()`، `doLogin()`، `createCode()`، `resendCreateCode()`، `callCreateCode()`، `doFollow()`، `categoryInline(cat)`، `doComment()`، `checkTime()`، `call()`، `num2fa(element)`
- مقادیر محاسبه‌شده — `geterStarsAndComments`
- Props و اجزای فرزند — `item`، `category`، `comment`، `itemNotFounf`، `allow`، `follow`، `numbers`، `meUnmber`، `auth_user`، `amount`، `activeCallLog`، `Star`
- درخواست‌های Axios — `GET /api/auth/users/me/`، `POST /transaction/`، `POST /gateway/paystar/create/link/`، `POST get-code/`، `POST /api/auth/token/login/`، `POST /create-code/`، `POST /api/auth/users/`، `POST /call-create-code/`، `POST /createfollower/`، `POST /comment/`، `POST call_create/`

### components/ShowCategory.jsx

مبدأ `components/ShowCategory.vue` و [پیاده‌سازی React](../src/components/ShowCategory.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `checkTime()`، `num2fa(element)`
- Props و اجزای فرزند — `item`، `category`، `Star`
- درخواست‌های Axios — `POST countcomment/`

### components/Star.jsx

مبدأ `components/Star.vue` و [پیاده‌سازی React](../src/components/Star.jsx).

محتوای ثابت یا نمایش ساده.

### components/Tafahom.jsx

مبدأ `components/Tafahom.vue` و [پیاده‌سازی React](../src/components/Tafahom.jsx).

محتوای ثابت یا نمایش ساده.

### views/About.jsx

مبدأ `views/About.vue` و [پیاده‌سازی React](../src/views/About.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `mounted`

### views/App.jsx

مبدأ `views/App.vue` و [پیاده‌سازی React](../src/views/App.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- Watchers — `$route`
- Props و اجزای فرزند — `Navbar`

### views/Callback.jsx

مبدأ `views/Callback.vue` و [پیاده‌سازی React](../src/views/Callback.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `mounted`
- درخواست‌های Axios — `POST payment_verify/`

### views/Categury.jsx

مبدأ `views/Categury.vue` و [پیاده‌سازی React](../src/views/Categury.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `loadCategories()`، `findAuthorByFamily()`، `fullBox()`
- Props و اجزای فرزند — `Categury`
- درخواست‌های Axios — `GET category/`، `POST find_author_by_last_name_list/`

### views/Home.jsx

مبدأ `views/Home.vue` و [پیاده‌سازی React](../src/views/Home.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `categoreis(category)`، `findAuthorByFamily()`
- درخواست‌های Axios — `POST find_author_by_last_name_list/`، `GET category/?category=1`، `GET category/?category=2`، `GET letest-blog/?letest=1`

### views/PaystarResult.jsx

مبدأ `views/PaystarResult.vue` و [پیاده‌سازی React](../src/views/PaystarResult.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `verifyPayment()`
- مقادیر محاسبه‌شده — `amountToman`
- درخواست‌های Axios — `POST /gateway/paystar/confirm/`

### views/Provision.jsx

مبدأ `views/Provision.vue` و [پیاده‌سازی React](../src/views/Provision.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `mounted`

### views/Pwa.jsx

مبدأ `views/Pwa.vue` و [پیاده‌سازی React](../src/views/Pwa.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `understand()`

### views/Questions.jsx

مبدأ `views/Questions.vue` و [پیاده‌سازی React](../src/views/Questions.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`

### views/ShowCategury.jsx

مبدأ `views/ShowCategury.vue` و [پیاده‌سازی React](../src/views/ShowCategury.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `refreshCategory(type)`، `switchPage(link)`، `checkStatus()`، `openNavRight()`، `closeNavRight()`، `cat()`، `findAuthorByFamily()`
- Props و اجزای فرزند — `ShowCategory`
- درخواست‌های Axios — `GET author/?services=1&status=1&category=${this.$route.params.slug}`، `GET author/?services=1&status=1&visit_type=${type}&category=${this.$route.params.slug}`، `GET ${link}`، `POST find_author_by_last_name_list/`، `GET category/`

### views/Ticket.jsx

مبدأ `views/Ticket.vue` و [پیاده‌سازی React](../src/views/Ticket.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `processFile(event)`، `send()`
- درخواست‌های Axios — `GET api/auth/users/me/`، `GET ticket/?userId=${response.data.id}`، `POST ticket/`

### views/admin/Accounting.jsx

مبدأ `views/admin/Accounting.vue` و [پیاده‌سازی React](../src/views/admin/Accounting.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `remainingPayable(row)`، `sortColumn(key)`، `sortValue(row, column)`، `loadDetailedReport()`، `exportReport(fileType)`، `formatDate(value)`، `loadHistory(page=1)`، `previewSettlement()`، `confirmSettlement()`، `openReversal(payment)`، `submitReversal()`، `previewBank()`، `downloadBank()`، `money(value)`، `selectAll(checked)`، `load(initial=false)`
- مقادیر محاسبه‌شده — `rows`، `sortedRows`، `selectedTotal`
- Watchers — `selected`
- درخواست‌های Axios — `GET admin-accounting/reports/`، `GET admin-accounting/reports/export/`، `GET admin-accounting/settlements/`، `POST admin-accounting/settlements/preview/`، `POST admin-accounting/settlements/confirm/`، `POST admin-accounting/settlements/${this.reversal.payment.id}/reverse/`، `POST admin-accounting/bank/preview/`، `POST admin-accounting/bank/download/`، `GET admin-accounting/report/`

### views/admin/AuthorDetail.jsx

مبدأ `views/admin/AuthorDetail.vue` و [پیاده‌سازی React](../src/views/admin/AuthorDetail.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `categoreis(category)`، `update()`، `sendMsg(bodyId)`، `sendPayback()`، `formatMoney(number)`
- درخواست‌های Axios — `GET /api/auth/users/me/`، `GET /amount-user/${response.data.id}/`، `GET adminuserauthor/${this.$route.params.id}/`، `GET AdminShowUserCall/?userId=${response.data.userId.id}`، `GET AdminShowUserMessage/?userId=${response.data.userId.id}`، `POST admincallAndMessageLog/`، `GET /category/`، `PATCH adminauthor/${this.item.id}/`، `POST SendAdminMsgToUser/`، `POST admin-transaction/`

### views/admin/Index.jsx

مبدأ `views/admin/Index.vue` و [پیاده‌سازی React](../src/views/admin/Index.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `findAuthor()`، `lastDays(days)`، `sections(section)`، `answer(item)`، `processFile(event)`، `sendMsg()`، `completedMsg()`، `authSwitchPage(link)`، `tickSwitchPage(link)`، `msgSwitchPage(link)`، `categoreis(category)`، `call(number)`، `toAuthor(userId)`
- Props و اجزای فرزند — `Logs`
- درخواست‌های Axios — `GET /api/auth/users/me/`، `GET amount-user/${response.data.id}/`، `POST adminFindAuthorByUsername/`، `GET admin-view-ticket/?lastday=${days}`، `GET adminuserauthor/?lastday=${days}`، `GET message/?lastday=${days}`، `GET admin-view-ticket/`، `GET adminuserauthor/?status=0`، `GET category/`، `GET message/?lastday=7`، `POST admincallAndMessageLog/`، `POST admin-view-ticket/`، `GET my-user/${this.userId.userId}/`، `POST SendAdminMsgToUser/`، `POST admin-ticket/`، `GET ${link}`، `POST /adminCallCreate/`، `GET userauthor/?userId=${userId}`

### views/admin/UserDetail.jsx

مبدأ `views/admin/UserDetail.vue` و [پیاده‌سازی React](../src/views/admin/UserDetail.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `call(number)`، `doEdit()`
- درخواست‌های Axios — `GET admin-user/${this.$route.params.id}/`، `GET /api/auth/users/me/`، `POST /adminCallCreate/`، `PATCH admin-user/${this.$route.params.id}/`

### views/auth/Login.jsx

مبدأ `views/auth/Login.vue` و [پیاده‌سازی React](../src/views/auth/Login.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `alert_msg_toggle()`، `studentUpdate()`، `doLogin()`، `createCode()`، `resendCreateCode()`، `callCreateCode()`
- درخواست‌های Axios — `POST /get-code/`، `POST /api/auth/token/login/`، `POST /create-code/`، `POST /api/auth/users/`، `POST /call-create-code/`

### views/auth/Logout.jsx

مبدأ `views/auth/Logout.vue` و [پیاده‌سازی React](../src/views/auth/Logout.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `doLogout()`
- درخواست‌های Axios — `POST /api/auth/token/logout/`

### views/auth/Register.jsx

مبدأ `views/auth/Register.vue` و [پیاده‌سازی React](../src/views/auth/Register.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `studentUpdate()`، `doAuthor()`، `createCode()`، `callCreateCode()`، `resendCreateCode()`
- درخواست‌های Axios — `POST /get-code/`، `POST /api/auth/token/login/`، `POST /api/auth/users/`، `POST /create-code/`، `POST /call-create-code/`

### views/authors/Author.jsx

مبدأ `views/authors/Author.vue` و [پیاده‌سازی React](../src/views/authors/Author.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `updateShaba(event)`، `validateShaba()`، `setAvatar(event)`، `previousStep()`، `is_valid_user()`، `validateInformation()`، `is_valid_a()`، `doAuthor()`، `loadForm()`
- Props و اجزای فرزند — `ConsultantRegistrationTerms`
- درخواست‌های Axios — `PATCH /my-user/${this.user.id}/`، `GET /api/auth/users/me/`، `POST /createauthor/`، `GET /my-user/${currentUser.data.id}/`، `GET /userauthor/?userId=${currentUser.data.id}`، `GET /category/`

### views/authors/CompleteProfile.jsx

مبدأ `views/authors/CompleteProfile.vue` و [پیاده‌سازی React](../src/views/authors/CompleteProfile.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `loadProfile()`، `selectDocument(event)`، `submit()`
- Props و اجزای فرزند — `DatePicker`
- درخواست‌های Axios — `GET /api/auth/users/me/`، `GET /my-user/${current.data.id}/`، `GET /userauthor/?userId=${current.data.id}`، `POST document/`، `PATCH /my-user/${this.user.id}/`

### views/exam/Create.jsx

مبدأ `views/exam/Create.vue` و [پیاده‌سازی React](../src/views/exam/Create.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `createExam()`
- درخواست‌های Axios — `GET /api/auth/users/me/`، `GET /userauthor/?userId=${response.data.id}`، `POST /exam/`

### views/exam/Index.jsx

مبدأ `views/exam/Index.vue` و [پیاده‌سازی React](../src/views/exam/Index.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `showCountUsersExam(id)`، `goToUsersExam(examId, slug, userId)`
- درخواست‌های Axios — `GET /api/auth/users/me/`، `GET /userauthor/?userId=${response.data.id}`، `GET /users/exam/?authorId=${response.data.results[0].id}`، `GET exam/?authorId=${this.$route.params.id}`

### views/exam/Show.jsx

مبدأ `views/exam/Show.vue` و [پیاده‌سازی React](../src/views/exam/Show.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `categoreis(category)`، `multyAnswer()`، `processFile(event)`، `createExam()`
- درخواست‌های Axios — `GET question/?examId=${this.$route.params.id}`، `GET api/auth/users/me/`، `POST /question/`

### views/exam/UsersExam.jsx

مبدأ `views/exam/UsersExam.vue` و [پیاده‌سازی React](../src/views/exam/UsersExam.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `sendAnswer()`، `num2fa(element)`
- درخواست‌های Axios — `GET /api/auth/users/me/`، `GET /userauthor/?userId=${response.data.id}`، `GET question/?examId=${this.$route.params.id}`، `GET exam/?slug=${this.$route.params.slug}`، `POST answer/question/visit/exam/new`، `POST /author/answer/to/visit/new/`

### views/exam/Visit.jsx

مبدأ `views/exam/Visit.vue` و [پیاده‌سازی React](../src/views/exam/Visit.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `sendAnswer(id)`، `payJoinedExam()`، `joinToExam()`، `setTextAnswer(id)`، `setAnswer(id, answer, className)`، `num2fa(element)`
- درخواست‌های Axios — `GET question/?examId=${this.$route.params.id}`، `GET visit/exam/?examId=${this.$route.params.id}`، `GET exam/?slug=${this.$route.params.slug}`، `POST answer/question/visit/exam`، `POST /answer/visit/new/`، `POST /payment-exam/`، `GET /api/auth/users/me/`، `POST /create/visit/exam/`

### views/posts/Add.jsx

مبدأ `views/posts/Add.vue` و [پیاده‌سازی React](../src/views/posts/Add.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `date`
- متدها — `doAdd()`
- درخواست‌های Axios — `POST /item/`

### views/posts/Blog.jsx

مبدأ `views/posts/Blog.vue` و [پیاده‌سازی React](../src/views/posts/Blog.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `categoreis(category)`
- Props و اجزای فرزند — `Posts`
- درخواست‌های Axios — `GET /blog/`، `GET /category/`

### views/posts/CreatePost.jsx

مبدأ `views/posts/CreatePost.vue` و [پیاده‌سازی React](../src/views/posts/CreatePost.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `mounted`، `date`
- متدها — `processFile(event)`، `sendMsg()`
- درخواست‌های Axios — `GET api/auth/users/me/`، `GET createauthor/?userId=${response.data.id}`، `POST post/`

### views/posts/ShowBlog.jsx

مبدأ `views/posts/ShowBlog.vue` و [پیاده‌سازی React](../src/views/posts/ShowBlog.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `categoreis(category)`
- Props و اجزای فرزند — `Star`
- درخواست‌های Axios — `GET blog/${this.$route.params.id}/`، `GET letest-blog/?category=${response.data.category[0]}`، `GET /category/`

### views/users/CallLog.jsx

مبدأ `views/users/CallLog.vue` و [پیاده‌سازی React](../src/views/users/CallLog.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `add_to_blacklist(id)`، `in_blacklist(id)`، `setStatus(status)`
- درخواست‌های Axios — `GET /api/auth/users/me/`، `GET callLog-v2/`

### views/users/Connection.jsx

مبدأ `views/users/Connection.vue` و [پیاده‌سازی React](../src/views/users/Connection.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `author(items, userId)`، `switchPage(link)`
- Props و اجزای فرزند — `HeadMessage`
- درخواست‌های Axios — `GET api/auth/users/me/`، `GET follower/?userId=${response.data.id}`، `POST find_author_list/`، `GET link`

### views/users/Dashboard.jsx

مبدأ `views/users/Dashboard.vue` و [پیاده‌سازی React](../src/views/users/Dashboard.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `toggleServices()`، `doEdit()`، `setAvatar(event)`، `formatMoney(number)`، `refreshNumbers()`، `num2fa(element)`
- Props و اجزای فرزند — `DatePicker`، `NumberModal`
- درخواست‌های Axios — `GET /api/auth/users/me/`، `GET numbers/`، `GET messageNotSee/`، `GET /amount-user/${response.data.id}/`، `GET /my-user/${response.data.id}/`، `GET /userauthor/?userId=${response.data.id}`، `GET /category/`، `PATCH /createauthor/${this.user.id}/`، `PATCH /my-user/${this.user.id}/`

### views/users/Notification.jsx

مبدأ `views/users/Notification.vue` و [پیاده‌سازی React](../src/views/users/Notification.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- درخواست‌های Axios — `GET notify/?userId=${JSON.parse(localStorage.getItem("userId"))}`

### views/users/Profile.jsx

مبدأ `views/users/Profile.vue` و [پیاده‌سازی React](../src/views/users/Profile.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- Props و اجزای فرزند — `Profiles`
- درخواست‌های Axios — `GET /category/`، `GET author/${this.$route.params.id}/`، `GET ActiveCallLog/?authorId=${this.$route.params.id}`، `GET /comment/?authorId=${response.data.userId.id}`، `GET /api/auth/users/me/`، `GET /createfollower/?userId=${response.data.id}&followId=${userId}`، `GET /comment/?userId=${response.data.id}&?authorId=${userId}`، `GET numbers/`، `GET amount-user/${response.data.id}/`

### views/users/Revenue.jsx

مبدأ `views/users/Revenue.vue` و [پیاده‌سازی React](../src/views/users/Revenue.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `send()`، `formatMoney(number)`
- درخواست‌های Axios — `GET callAndMessageLog/`، `GET /api/auth/users/me/`، `GET /userauthor/?userId=${response.data.id}`، `POST ticket/`

### views/users/ShowConnection.jsx

مبدأ `views/users/ShowConnection.vue` و [پیاده‌سازی React](../src/views/users/ShowConnection.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `created`، `mounted`
- متدها — `switchPage(link)`، `studentUpdate()`، `processFile(event)`، `sendMsg()`
- درخواست‌های Axios — `GET userauthor/?userId=${this.$route.params.id}`، `GET api/auth/users/me/`، `GET amount-user/${response.data.id}/`، `POST completedMessage/`، `GET ${link}`، `GET message/?userId=${response.data.id}&followId=${this.$route.params.id}`، `POST send_massege/`، `POST notification-for-users`

### views/users/Transaction.jsx

مبدأ `views/users/Transaction.vue` و [پیاده‌سازی React](../src/views/users/Transaction.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `formatMoney(number)`، `gatway(link)`
- درخواست‌های Axios — `GET /transaction/?userId=${JSON.parse(localStorage.getItem("userId"))}`

### views/users/TransactionCreate.jsx

مبدأ `views/users/TransactionCreate.vue` و [پیاده‌سازی React](../src/views/users/TransactionCreate.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `Transaction()`، `formatMoney(number)`، `paymentCreate(order_id)`
- درخواست‌های Axios — `GET /api/auth/users/me/`، `POST transaction/`، `POST /gateway/paystar/create/link/`

### views/visit/Index.jsx

مبدأ `views/visit/Index.vue` و [پیاده‌سازی React](../src/views/visit/Index.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `dateLabel()`، `timeLabel()`، `toman()`، `loadSlots()`، `selectionKey()`، `payReservation()`، `getVisit(allowPayment=true)`
- مقادیر محاسبه‌شده — `days`، `daySlots`
- درخواست‌های Axios — `GET /api/auth/users/me/`، `GET url`، `GET author-shift-list/?authorId='+this.$route.params.id+'&duration='+this.duration`، `POST transaction/`، `POST /gateway/paystar/create/link/`، `POST user-register-shift-using-author/`

### views/visit/MyReservations.jsx

مبدأ `views/visit/MyReservations.vue` و [پیاده‌سازی React](../src/views/visit/MyReservations.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `dateLabel()`، `timeLabel()`، `toman()`، `consultantName(item)`، `load(more=false)`
- درخواست‌های Axios — `GET more?this.next:'user-register-shift-using-author/`

### views/visit/Show.jsx

مبدأ `views/visit/Show.vue` و [پیاده‌سازی React](../src/views/visit/Show.jsx).

- چرخهٔ عمر و دادهٔ اولیه — `data`، `mounted`
- متدها — `dateLabel()`، `timeLabel()`، `toman()`، `customerName(item)`، `load(more=false)`، `cancelVisit()`
- درخواست‌های Axios — `GET more?this.next:'author-shift/`، `POST author-shift/'+this.selected.id+'/cancel/`
