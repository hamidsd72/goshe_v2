# وابستگی‌های npm فرانت React

ممیزی ۱ دسامبر ۲۰۲۶ بر اساس نسخهٔ نصب‌شده در `package-lock.json` و برچسب `latest` رجیستری npm انجام شد. `latest` معیار نسخهٔ پایدار مستقیم است. برای نصب تکرارپذیر از `npm ci` استفاده کنید.

در ممیزی اولیهٔ وابستگی‌های مستقیم فقط `bootstrap` و `jquery` از برچسب `latest` عقب‌تر بودند. jQuery از `3.7.1` به `3.8.0` رسید که آخرین نسخهٔ قابل انتخاب در محدودهٔ سازگاری Bootstrap 4 است. بستهٔ تستی `@testing-library/user-event` حذف شد چون تست‌ها از `fireEvent` و `act` استفاده می‌کنند. npm در زمان نصب هیچ آسیب‌پذیری گزارش نکرد.

## نسخه‌های مستقیم قفل‌شده

| بسته | نسخه | گروه | کاربرد |
| --- | --- | --- | --- |
| `@fortawesome/fontawesome-svg-core` | `7.3.1` | اجرا | تعریف، ثبت یا نمایش آیکن‌ها |
| `@fortawesome/free-brands-svg-icons` | `7.3.1` | اجرا | تعریف، ثبت یا نمایش آیکن‌ها |
| `@fortawesome/free-regular-svg-icons` | `7.3.1` | اجرا | تعریف، ثبت یا نمایش آیکن‌ها |
| `@fortawesome/free-solid-svg-icons` | `7.3.1` | اجرا | تعریف، ثبت یا نمایش آیکن‌ها |
| `@fortawesome/react-fontawesome` | `3.5.0` | اجرا | تعریف، ثبت یا نمایش آیکن‌ها |
| `axios` | `1.21.1` | اجرا | درخواست و interceptorهای API |
| `bootstrap` | `5.3.9` | اجرا | ظاهر و افزونه‌های تعاملی Bootstrap 5 |
| `@popperjs/core` | `2.11.8` | peer اجرایی | جای‌گذاری Dropdown و Popover در Bootstrap 5 |
| `jquery` | `3.8.0` | اجرا | رویدادهای قدیمی و API اختیاری jQuery بوت‌استرپ |
| `popper.js` | `1.16.1` | اجرا | بستهٔ میراثی که موقتاً طبق دامنهٔ این مرحله حفظ شد |
| `react` | `19.3.1` | اجرا | رندر و هوک‌ها |
| `react-date-object` | `2.1.9` | اجرا | تقویم و locale فارسی |
| `react-dom` | `19.3.1` | اجرا | راه‌اندازی React در DOM |
| `react-multi-date-picker` | `4.5.2` | اجرا | انتخاب تاریخ شمسی |
| `@babel/generator` | `8.1.4` | توسعه | خواندن، تبدیل و تولید کد در ابزار مهاجرت و مستندسازی |
| `@babel/parser` | `8.1.3` | توسعه | خواندن، تبدیل و تولید کد در ابزار مهاجرت و مستندسازی |
| `@babel/traverse` | `8.1.4` | توسعه | خواندن، تبدیل و تولید کد در ابزار مهاجرت و مستندسازی |
| `@testing-library/jest-dom` | `8.0.0` | توسعه | تطبیق‌دهنده‌های DOM در تست |
| `@testing-library/react` | `16.3.3` | توسعه | رندر آزمایشی و رویدادهای رابط |
| `@types/jquery` | `4.0.1` | توسعه | تعریف نوع TypeScript |
| `@types/node` | `26.6.11` | توسعه | تعریف نوع TypeScript |
| `@types/react` | `19.3.3` | توسعه | تعریف نوع TypeScript |
| `@types/react-dom` | `19.3.0` | توسعه | تعریف نوع TypeScript |
| `@vitejs/plugin-react` | `6.3.0` | توسعه | تبدیل JSX و Fast Refresh |
| `@vue/compiler-dom` | `3.5.46` | توسعه | خواندن قالب و استایل Vue فقط در ابزار مهاجرت |
| `@vue/compiler-sfc` | `3.5.46` | توسعه | خواندن قالب و استایل Vue فقط در ابزار مهاجرت |
| `jsdom` | `29.1.1` | توسعه | DOM آزمایشی |
| `oxlint` | `1.96.0` | توسعه | بررسی ایستای کد |
| `typescript` | `7.0.2` | توسعه | بررسی گونه‌ها و تنظیمات Vite |
| `vite` | `8.4.0` | توسعه | سرور توسعه، پراکسی و build |
| `vitest` | `5.1.2` | توسعه | اجرای تست |

## انتقال Bootstrap 4 به 5

- **Bootstrap `5.3.9`** جایگزین نسخهٔ `4.6.2` شد. `src/migration/bootstrap5.js` هنگام رندر، ویژگی‌های قدیمی مانند `data-toggle` و `data-dismiss` و کلاس‌های فاصله‌گذاری، تراز و badge را به معادل نسخهٔ ۵ تبدیل می‌کند. فایل `src/styles/bootstrap-legacy.css` الگوهای حذف‌شده‌ای مانند `btn-block`، `close` و کنترل‌های بارگذاری فایل را پوشش می‌دهد. برای حفظ سمت فیزیکی چپ و راست در صفحات منتقل‌شده، کماکان از فایل CSS معمول Bootstrap استفاده می‌شود. [راهنمای رسمی مهاجرت Bootstrap](https://getbootstrap.com/docs/5.3/migration/)
- **jQuery `3.8.0`** موقتاً باقی ماند. `src/app/legacyJquery.js` متغیر سراسری را پیش از ثبت افزونه‌های اختیاری Bootstrap می‌سازد. `src/components/Messsage.jsx` از آن با `data-bs-dismiss` استفاده می‌کند.
- **Popover** با bundle نسخهٔ ۵ در دسترس است و به Popper نسل ۲ متکی است. Bootstrap 5 بستهٔ `@popperjs/core` را به‌عنوان peer ثبت می‌کند. `popper.js@1.16.1` هم در فهرست npm فعلاً باقی مانده و در bundle جدید بارگذاری نمی‌شود. [مستندات Popover](https://getbootstrap.com/docs/5.3/components/popovers/)

هنگام بازطراحی، مصرف‌کننده‌های jQuery و Popover را به کامپوننت‌های React منتقل کنید. پس از انتقال آخرین مصرف‌کننده، بارگذاری `legacyJquery.js`، وابستگی‌های jQuery و `@types/jquery`، و Popper مورد استفادهٔ افزونه‌ها را دوباره بررسی کنید.

## تعریف «به‌روز» در این پروژه

بسته‌های مستقیم از رجیستری و نصب واقعی مقایسه می‌شوند. نسخه‌های غیرمستقیم در lockfile با محدوده‌هایی که بستهٔ والد تعیین می‌کند حل می‌شوند. انتشار یک نسخهٔ جدیدتر از یک بستهٔ فرعی همیشه به معنی مجاز بودن آن در این پروژه نیست. از override برای عبور از محدودیت والد استفاده نشده است. هنگام بازبینی بعدی `npm outdated --all --json` را اجرا کنید و پس از تغییرات، `npm test`، `npm run build` و `npm run lint` را بررسی کنید.

## نتیجهٔ مقایسهٔ وابستگی‌های نصب‌شدهٔ غیرمستقیم

جدول زیر مربوط به ممیزی پیش از انتقال به Bootstrap 5 است و مواردی را نشان می‌دهد که npm برای نسخهٔ نصب‌شدهٔ آن‌ها اختلاف گزارش کرده است. گزینه‌های اختیاری نصب‌نشده و بسته‌های سیستم‌عامل‌های دیگر از این جدول خارج هستند. `wanted` خروجی مقایسهٔ همان رابطه با بستهٔ والد است.

| بسته | والد | نصب‌شده | wanted | latest |
| --- | --- | --- | --- | --- |
| `@adobe/css-tools` | `@testing-library/jest-dom` | `4.5.0` | `4.5.0` | `5.0.0` |
| `@asamuzakjp/css-color` | `jsdom` | `5.1.11` | `5.1.11` | `6.0.7` |
| `@asamuzakjp/dom-selector` | `jsdom` | `7.1.1` | `7.1.1` | `8.3.2` |
| `@asamuzakjp/generational-cache` | `@asamuzakjp/css-color` | `1.0.1` | `1.0.1` | `3.0.1` |
| `@asamuzakjp/generational-cache` | `@asamuzakjp/dom-selector` | `1.0.1` | `1.0.1` | `3.0.1` |
| `@babel/code-frame` | `@testing-library/dom` | `7.29.7` | `7.29.7` | `8.0.6` |
| `@babel/helper-string-parser` | `@babel/types` | `7.29.15` | `7.29.15` | `8.1.3` |
| `@babel/helper-string-parser` | `@babel/types` | `7.29.15` | `7.29.15` | `8.1.3` |
| `@babel/helper-validator-identifier` | `@babel/code-frame` | `7.29.7` | `7.29.7` | `8.0.6` |
| `@babel/helper-validator-identifier` | `@babel/types` | `7.29.7` | `7.29.7` | `8.0.6` |
| `@babel/helper-validator-identifier` | `@babel/types` | `7.29.7` | `7.29.7` | `8.0.6` |
| `@babel/parser` | `@vue/compiler-core` | `7.29.15` | `7.29.15` | `8.1.3` |
| `@babel/parser` | `@vue/compiler-sfc` | `7.29.15` | `7.29.15` | `8.1.3` |
| `@babel/runtime` | `@testing-library/dom` | `7.29.16` | `7.29.16` | `8.1.4` |
| `@babel/runtime` | `@testing-library/react` | `7.29.16` | `7.29.16` | `8.1.4` |
| `@babel/types` | `@babel/parser` | `7.29.15` | `7.29.15` | `8.1.3` |
| `@babel/types` | `@babel/parser` | `7.29.15` | `7.29.15` | `8.1.3` |
| `@jridgewell/gen-mapping` | `@babel/generator` | `0.4.0-beta.0` | `0.4.0-beta.0` | `0.3.13` |
| `@oxc-project/types` | `rolldown` | `0.160.0` | `0.160.0` | `0.161.0` |
| `@types/jsesc` | `@babel/generator` | `2.5.1` | `2.5.1` | `3.0.3` |
| `agent-base` | `https-proxy-agent` | `6.0.2` | `6.0.2` | `9.0.0` |
| `ansi-regex` | `pretty-format` | `5.0.1` | `5.0.1` | `6.6.0` |
| `ansi-styles` | `pretty-format` | `5.2.0` | `5.2.0` | `7.0.0` |
| `aria-query` | `@testing-library/dom` | `5.3.0` | `5.3.0` | `5.3.2` |
| `aria-query` | `@testing-library/jest-dom` | `5.3.0` | `5.3.2` | `5.3.2` |
| `asynckit` | `form-data` | `0.4.0` | `0.4.0` | `0.5.0` |
| `data-urls` | `jsdom` | `7.0.0` | `7.0.0` | `8.0.0` |
| `dom-accessibility-api` | `@testing-library/dom` | `0.5.16` | `0.5.16` | `0.7.1` |
| `dom-accessibility-api` | `@testing-library/jest-dom` | `0.6.3` | `0.6.3` | `0.7.1` |
| `entities` | `@vue/compiler-core` | `7.0.1` | `7.0.1` | `9.0.0` |
| `es-module-lexer` | `vitest` | `2.3.2` | `2.3.2` | `3.0.5` |
| `estree-walker` | `@vue/compiler-core` | `2.0.2` | `2.0.2` | `3.0.3` |
| `estree-walker` | `@vue/compiler-sfc` | `2.0.2` | `2.0.2` | `3.0.3` |
| `html-encoding-sniffer` | `jsdom` | `6.0.0` | `6.0.0` | `7.0.0` |
| `https-proxy-agent` | `axios` | `5.0.1` | `5.0.1` | `9.1.0` |
| `indent-string` | `redent` | `4.0.0` | `4.0.0` | `6.0.0` |
| `jquery` | `bootstrap` | `3.8.0` | `3.8.0` | `4.1.0` |
| `js-tokens` | `@babel/code-frame` | `4.0.0` | `4.0.0` | `10.0.2` |
| `magic-string` | `@vue/compiler-sfc` | `0.30.21` | `0.30.21` | `1.4.5` |
| `mdn-data` | `css-tree` | `2.27.1` | `2.27.1` | `2.38.1` |
| `mime-db` | `mime-types` | `1.52.0` | `1.52.0` | `1.54.0` |
| `mime-types` | `form-data` | `2.1.35` | `2.1.35` | `3.0.2` |
| `nanoid` | `postcss` | `3.3.20` | `3.3.20` | `6.0.2` |
| `pretty-format` | `@testing-library/dom` | `27.5.1` | `27.5.1` | `30.5.1` |
| `react-is` | `pretty-format` | `17.0.2` | `17.0.2` | `19.3.1` |
| `redent` | `@testing-library/jest-dom` | `3.0.0` | `3.0.0` | `4.0.0` |
| `strip-indent` | `redent` | `3.0.0` | `3.0.0` | `4.1.1` |
| `tr46` | `whatwg-url` | `6.0.0` | `6.0.0` | `7.0.0` |
| `undici` | `jsdom` | `7.30.2` | `7.30.2` | `8.14.0` |
| `undici-types` | `@types/node` | `8.9.0` | `8.9.0` | `8.14.0` |
| `whatwg-url` | `data-urls` | `16.0.1` | `16.0.1` | `17.3.0` |
| `whatwg-url` | `jsdom` | `16.0.1` | `16.0.1` | `17.3.0` |
| `why-is-node-running` | `vitest` | `3.2.1` | `3.2.1` | `3.2.3` |

در مورد `aria-query`، بستهٔ `@testing-library/dom@10.4.2` دقیقاً `5.3.0` را می‌خواهد. `jest-dom` در گزارش به‌تنهایی `5.3.2` را می‌پذیرد، اما نصب فعلی نسخهٔ مشترک `5.3.0` دارد و `npm update aria-query` آن را تغییر نداد. ارتقای آن به تغییر وابستگی والد یا جداکردن نسخه‌ها نیاز دارد.

پس از به‌روزرسانی، ۱۲۶ تست و build موفق بودند. lint بدون خطا با ۱۶۲ هشدار باقی‌مانده اجرا شد. build همچنان برای اندازهٔ فایل اولیه هشدار می‌دهد.
