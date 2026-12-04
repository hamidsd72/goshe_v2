# راهنمای فنی فرانت React گوش‌شنوا

## تصمیم‌ها و ترتیب کار

1. پروژهٔ مستقل `goshe_v2_newFront` کنار فرانت Vue و بک‌اند Django ساخته شد. React و React DOM با TypeScript و Vite نصب شدند. مخزن محلی ابتدا با شاخهٔ `feature/react-bootstrap` ایجاد شد و انتقال روی `feature/full-react-migration` ادامه یافت.
2. برای اجرای موازی، Vite روی `5173` با `strictPort` تنظیم شد. هر فرانت ورودی مستقل دارد و در این مرحله Feature Flag میان دو برنامه لازم نیست. پراکسی توسعه پیشوند `/api-backend/` را حذف می‌کند و پیش‌فرض به `127.0.0.1:8000` می‌فرستد. `GOSHE_API_PROXY_TARGET` مقصد را هنگام اجرای Vite تنظیم می‌کند. `VITE_API_BASE_URL` تنظیم عمومی اختیاری مرورگر است.
3. ابزار `scripts/migrate.mjs` ساختار SFC را با کامپایلر Vue می‌خواند، قالب و عبارت‌ها را به درخت React تبدیل می‌کند، متدها را منتقل می‌کند و CSS، تصاویر، قلم فارسی، مسیرها و ابزارهای اعتبارسنجی را کپی یا تبدیل می‌کند. کامپایلرهای Vue هنگام اجرای فرانت وارد برنامه نمی‌شوند. اجرای دوبارهٔ ابزار روی صفحات دست‌ویرایش‌شده تغییرات آن‌ها را بازنویسی می‌کند.
4. ۴۱ فایل صفحه، ۱۴ کامپوننت مشترک و پوستهٔ اصلی منتقل شدند. مسیرهای فعال، نام مستعار حسابداری، مسیرهای دارای پارامتر، کنترل ورود و مسیر نصب PWA حفظ شدند. مسیرهای `/home`، `/blog` و `/blog/:id/:slug` برای نمایش صفحات قبلاً غیرفعال اضافه شدند. پیش‌نویس `posts/Add` و پوستهٔ تکراری `views/App` مسیر فعال ندارند. فهرست کامل در [مرجع ماژول‌ها](MODULES.fa.md) و نگاشت مبدأ به مقصد در [فهرست مهاجرت](../migration-inventory.json) ثبت شده است.
5. در تبدیل، دسترسی به فایل‌های استاتیک، انتشار رویداد از فرزند، وراثت کلاس‌ها، فیلدهای عددی، انتخاب چندگانه، آیکن‌ها و پاک‌سازی تایمرها پیاده‌سازی شدند. تقویم شمسی با `react-multi-date-picker` و `react-date-object` و ورودی ساعت با کنترل بومی مرورگر جایگزین شد.
6. برای اعتبارسنجی، Vitest، jsdom و React Testing Library اضافه شدند. تست‌ها از پاسخ‌های شبیه‌سازی‌شده استفاده می‌کنند. تنظیمات TypeScript، مسیر مستعار `@` و lint برای ماژول‌های JSX مرحلهٔ انتقال تنظیم شدند. نتیجهٔ اجرای build، lint، تست‌ها و بررسی HTTP در [مستند مهاجرت](../MIGRATION.md) آمده است.
7. Bootstrap از نسخهٔ ۴ به `5.3.9` ارتقا یافت. مبدل `migrateBootstrapProps` و استایل سازگاری برای صفحات قدیمی اضافه شدند و jQuery و Popover حفظ شدند. نسخه‌های مستقیم و وضعیت وابستگی‌های میراثی در [مستند وابستگی‌ها](DEPENDENCIES.fa.md) ثبت شده‌اند.

## نقطهٔ ورود، مسیریابی و وضعیت

- `main.tsx` استایل و JavaScript بوت‌استرپ، jQuery و استایل آیکن‌ها را بارگذاری می‌کند. `installApiTransport` روی Axios نصب می‌شود، `configureRouter` مسیرها را ثبت می‌کند و `createRoot` برنامه را در `#root` نمایش می‌دهد. `index.html` زبان فارسی و جهت راست‌به‌چپ را تعیین می‌کند.
- `App.tsx` با `getDerivedStateFromError` و `render` خطای نمایش را به پیام فارسی با دکمهٔ بارگذاری مجدد تبدیل می‌کند. `App.jsx` پوستهٔ منتقل‌شده، سربرگ، محتوای مسیر، نشانگر بارگذاری، فوتر و رفتار نصب PWA را دارد. `StrictMode` فعلاً فعال نشده است چون بعضی عملیات هنگام ورود به صفحه، مانند خوانده‌شدن پیام، درخواست نوشتن می‌فرستند.
- `router.js` در `matchRoute` مسیر ثابت را قبل از مسیر پارامتری بررسی و پارامترها را decode می‌کند. `guardedPath` دسترسی و تغییر مسیر ورود را تعیین می‌کند. `refreshRoute` مسیر، query، hash و snapshot را از History API به‌روزرسانی می‌کند. `routeHref` مسیر نام‌دار می‌سازد. `push`، `replace`، `go` و `back` عملیات ناوبری‌اند. `subscribe` و `snapshot` برای اتصال React و رویدادهای `popstate` و `storage` برای همگام‌سازی استفاده می‌شوند. مقصدهای خارج از مبدأ در مسیریاب داخلی پذیرفته نمی‌شوند.
- `store.js` وضعیت ورود، نصب PWA، شناسه و مشخصات کاربر، مبلغ کیف پول، فیلتر و نشانگر بارگذاری را نگه می‌دارد. `commit('onStarted')` وضعیت اولیه را از `localStorage` می‌گیرد. `commit('login')` توکن و هدر Axios را تنظیم می‌کند. `commit('logout')` آن‌ها را پاک می‌کند. `dispatch('onStart')` نشست را با `/api/auth/users/me/` بررسی می‌کند و درخواست هم‌زمان تکراری را ادغام می‌کند. `reactive` در `reactive.js` تغییر اشیای تو‌در‌تو و آرایه‌ها را با `Proxy` به مشترک‌ها اعلام می‌کند.

## هوک‌ها و رابط انتقال

| هوک یا رابط | محل و کارکرد |
| --- | --- |
| `useSyncExternalStore` | در `usePage` برای وضعیت عمومی و مسیر، در `RouterLink` برای حالت فعال لینک و در `RouterView` برای انتخاب صفحه. |
| `useReducer` | در `usePage` برای اجرای مجدد رندر پس از تغییر دادهٔ محلی که با `Proxy` گزارش شده است. |
| `useRef` | در `usePage` برای نگه‌داشتن نمونهٔ پایدار صفحه، ارجاع‌های DOM و snapshot قبلی مسیر. |
| `useEffect` | در `usePage` برای اجرای `created` و `mounted`، اجرای cleanup و `beforeUnmount` / `unmounted` در خروج، و اجرای watcher مسیر در اثر جداگانه. |
| `usePage(options, props)` | `data`، `methods`، `computed`، `watch` و propهای قدیمی را به توابع React متصل می‌کند. متدها به نمونهٔ صفحه bind می‌شوند و تغییرهای محلی در microtask دسته‌بندی می‌شوند. |
| `$store`، `$route`، `$router` | دسترسی به وضعیت سراسری، اطلاعات مسیر و عملیات History. |
| `$refs`، `$emit`، `$nextTick` | نگهداری ارجاع DOM، فراخوانی callbackهایی مانند `onCreated` و زمان‌بندی callback در microtask. `$nextTick` تضمین پایان commit در React را نمی‌دهد. |
| `$timeout`، `$interval` | ثبت تایمرهای هر صفحه و لغو آن‌ها در خروج. |

`runtime.jsx` شامل `asset` برای URL دارایی، `classes` و `style` برای تبدیل کلاس و استایل، `text` و `list` برای نمایش مقادیر و فهرست، `element` برای ساخت عنصر و تبدیل مدل فرم، `resolve` برای یافتن کامپوننت، `inheritAttrs` برای انتقال ویژگی‌ها، و `RouterLink` و `RouterView` برای صفحه و ناوبری است. `DatePicker.jsx` مقدار تغییر را از طریق `onModelChange` برمی‌گرداند. آیکن‌ها در `app/icons.js` ثبت و از طریق `findIconDefinition` برای رندر SVG پیدا می‌شوند.

## قراردادهای API و ابزارها

| فایل | توابع و وظیفه |
| --- | --- |
| `apiTransport.js` | `installApiTransport` برای interceptorها، `normalizeApiUrl` برای محدودکردن مقصد به بک‌اند تنظیم‌شده، `validateApiResponse` برای رد پاسخ HTML نامعتبر و `paginatedResults` برای خواندن صفحه‌بندی DRF. |
| `mediaUrl.js` | `mediaUrl` و `normalizeMediaFields` برای اصلاح مسیرهای مدیا، از جمله در پاسخ‌های تو‌در‌تو. |
| `authOtp.js` | `normalizeDigits`، `normalizeMobileInput`، `isValidIranMobile` و `isValidOtp` برای قالب شماره و کد ورود. |
| `paymentCallback.js` | `callbackPayload` برای بررسی فیلدهای برگشت درگاه و `safeReturnPath` برای اعتبارسنجی مسیر بازگشت. |
| `reservations.js` | `labels`، `dateLabel`، `timeLabel`، `toman`، `errorMessage` و `requestKey` برای وضعیت، زمان تهران، مبلغ، خطا و شناسهٔ درخواست. فرم رزرو شمارهٔ حساب کاربر را از API خود کاربر می‌گیرد. |
| `iranIban.js` | `normalizeIranIban` و `isValidIranIban` برای قالب و checksum شبا. |
| `consultantProfile.js` | `PROFILE_FIELDS`، `DOCUMENT_TITLES`، `missingProfileFields` و `validateProfileCompletion` برای تکمیل پروفایل و مدارک. |
| `Author_validations.js` | `AUTHOR_LIMITS`، `AUTHOR_DAYS`، اعتبارسنج‌های `validateAuthorUser`، `validateAuthorShaba`، `validateAuthorInformation`، `validateAuthorHours`، `validateAuthorTerms` و `authorApiErrors`. |

نام مسیرها، متدهای صفحه، مقادیر محاسبه‌شده، watcherها و propهای هر ماژول در [مرجع ماژول‌ها](MODULES.fa.md) آمده‌اند. رفتار گزارش‌های حسابداری، رزرو، پرداخت، پیام‌رسانی، ورود، آزمون، کیف پول و تیکت در فایل‌های تست و مستند مهاجرت قابل پیگیری است. تست پذیرش مرورگر و اتصال به بک‌اند و درگاه آزمایشی همچنان برای جایگزینی نسخه Vue لازم است.
