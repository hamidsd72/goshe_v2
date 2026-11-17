# gosheshenava_front

## شماره‌های جایگزین کاربران

مودال `numberModal` در `/dashboard` شماره‌های جایگزینِ دریافت تماس مشاوره را ثبت می‌کند؛ این شماره‌ها حساب یا روش ورود جدید نیستند. انتخاب شماره در پروفایل مشاور، سربرگ گفتگو و فرم رزرو نوبت استفاده می‌شود. شماره اصلی حساب همچنان `User.username` است.

ثبت شماره با `POST numbers/` و خواندن فهرست با `GET numbers/` انجام می‌شود. در تماس فوری، شماره انتخابی با کلید موجود `userNember` به `call_create/` فرستاده می‌شود. وجود شماره در فهرست حساب به معنی تأیید مالکیت سیم‌کارت با OTP نیست.

مستند کامل مدل، API، مسیر مصرف در فرانت و ریسک‌ها در مخزن بک‌اند، فایل `docs/user-phone-numbers.md` قرار دارد.

## مستندات رزرو نوبت و آزمون

صفحه‌های `src/views/exam/Visit.vue` و `UsersExam.vue` مربوط به شرکت در آزمون و پاسخ مشاور هستند؛ صفحه‌های `src/views/visit/Index.vue` و `Show.vue` ثبت و تأیید نوبت را مدیریت می‌کنند. این دو جریان از مدل‌ها و وضعیت‌های مستقل استفاده می‌کنند.

مستند کامل وضعیت فعلی، APIها، تفاوت شناسه‌ها، پرداخت، پیامک و موارد لازم برای اصلاح در مخزن بک‌اند، فایل `docs/appointments-and-exams.md` قرار دارد. این بررسی صرفاً مستنداتی است و منطق اجرایی را تغییر نمی‌دهد.

## رزرو قطعی تماس مشاوره

صفحه‌های `views/visit/Index.vue` و `Show.vue` اکنون انتخاب زمان آزاد از فردا، مدت ۱۰/۳۰/۶۰ دقیقه، نگهداری اعتبار رزرو و لغو توسط مشاور را مدیریت می‌کنند. تأیید جداگانه قبلی مشاور حذف شده است. مستند اجرایی جدید، APIها، متغیرهای .env بک‌اند، migration و worker در مخزن بک‌اند، فایل `docs/reserved-consultations.md` است. گزارش رزرو/آزمون بالاتر توصیف تاریخی پیش از این تغییر است؛ بخش exam تغییر نکرده است.

## Project setup
```
yarn install
```

### Compiles and hot-reloads for development
```
yarn serve
```

### Compiles and minifies for production
```
yarn build
```

### Lints and fixes files
```
yarn lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
