# gosheshenava_front

## شماره‌های جایگزین کاربران

مودال `numberModal` در `/dashboard` شماره‌های جایگزینِ دریافت تماس مشاوره را ثبت می‌کند؛ این شماره‌ها حساب یا روش ورود جدید نیستند. انتخاب شماره در پروفایل مشاور، سربرگ گفتگو و فرم رزرو نوبت استفاده می‌شود. شماره اصلی حساب همچنان `User.username` است.

ثبت شماره با `POST numbers/` و خواندن فهرست با `GET numbers/` انجام می‌شود. در تماس فوری، شماره انتخابی با کلید موجود `userNember` به `call_create/` فرستاده می‌شود. وجود شماره در فهرست حساب به معنی تأیید مالکیت سیم‌کارت با OTP نیست.

مستند کامل مدل، API، مسیر مصرف در فرانت و ریسک‌ها در مخزن بک‌اند، فایل `docs/user-phone-numbers.md` قرار دارد.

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
