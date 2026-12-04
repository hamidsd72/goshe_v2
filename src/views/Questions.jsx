// Migrated from views/Questions.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, classes, inheritAttrs } from '@/migration/runtime.jsx';
const options = {
  name: 'QuestionPage',
  mounted() {
    this.$store.state.filter = false;
    this.$store.state.runAnimation = false;
  },
  data() {
    return {
      table: false
    };
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "questions pt-lg-4 my-3 container"
  }, false, element("h5", {
    "className": "text-right black"
  }, false, element("span", {
    "className": "text-dark"
  }, false, "سوالات متداول"), " کاربران"), element("p", {}, false, "لطفا سوالات زیر را بخوانید و اگر پاسخ خودتان را پیدا نکردید، با ما در ارتباط باشید"), element("div", {
    "className": "my-3"
  }, false, element("button", {
    "className": classes(["btn redu20 mx-2", ctx.table ? 'btn-dark' : 'btn-info']),
    "onClick": () => {
      ctx.table = true;
    }
  }, false, "پرسش های متداول مشاوران"), element("button", {
    "className": classes(["btn redu20 mx-2", ctx.table ? 'btn-info' : 'btn-dark']),
    "onClick": () => {
      ctx.table = false;
    }
  }, false, "پرسش های متداول کاربران")), ctx.table ? element("div", {
    "id": "accordion",
    "className": "text-right"
  }, false, element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "card-link",
    "data-toggle": "collapse",
    "href": "#collapseOne"
  }, false, element("div", {
    "className": "card-header h6"
  }, false, " چطور میتوانم به عنوان پزشک یا مشاور در گوش شنوا مشاوره دهم ")), element("div", {
    "id": "collapseOne",
    "className": "collapse show",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " عضویت شما در گوش شنوا مستلزم تایید صلاحیت و مدارک شماست. در صورتی که عضو سازمان نظام پزشکی و یا سازمان نظام روانشناسی هستید میتوانید از طریق صفحه ثبت نام، اطلاعاتتان را ثبت کنید تا با شما تماس گرفته شود "))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseTwo"
  }, false, element("div", {
    "className": "card-header h6"
  }, false, " آیا شماره تلفن ما در معرض دید کاربر قرار می گیرد ")), element("div", {
    "id": "collapseTwo",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " خیر، گوش شنوا با حفظ حریم شخصی به عنوان واسط بین کاربر و مشاور دهنده تماس ها را برقرار می کند. شماره شما نزد گوش شنوا محفوظ است و مشاور نیز به هیچ عنوان حق دادن شماره شخصی خود را ندارد "))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseThree"
  }, false, element("div", {
    "className": "card-header h6"
  }, false, " آیا امکان این وجود دارد که هر ساعتی که خواستیم در دسترس باشیم ")), element("div", {
    "id": "collapseThree",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " بله. در ابتدای روند عضویت در گوش شنوا روزها و ساعاتی که می توانید پاسخگو و در دسترس باشید را اعلام می کنید "))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseFour"
  }, false, element("div", {
    "className": "card-header h6"
  }, false, " آیا می توانیم در وضعیت اضطراری خود را از دسترس خارج کنیم و یا در دسترس باشیم ")), element("div", {
    "id": "collapseFour",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " بله . تغییر وضعیت شما از حالت آنلاین به آفلاین به سادگی امکان پذیر است "))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseFive"
  }, false, element("div", {
    "className": "card-header h6"
  }, false, " آیا امکان حذف پروفایل پزشک؟ مشاور روانشناس بعد از ثبت نام وجود دارد ")), element("div", {
    "id": "collapseFive",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " بله، در هر زمان که بخواهید می توانید با اعلام به اگوش شنوا پروفایل خود را حذف کنید"))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseSix"
  }, false, element("div", {
    "className": "card-header h6"
  }, false, " آیا عضویت در گوش شنوا برای پزشک/مشاور روانشناس هزینه ای دارد ")), element("div", {
    "id": "collapseSix",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " خیر، عضویت به عنوان پزشک و مشاور روانشناس در این مجموعه رایگان است")))) : element("div", {
    "id": "accordion",
    "className": "text-right"
  }, false, element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "card-link",
    "data-toggle": "collapse",
    "href": "#collapseOne"
  }, false, element("div", {
    "className": "card-header h6"
  }, false, " آیا برای دانلود و نصب گوش شنوا باید هزینه‌ای پرداخت کنم؟ ")), element("div", {
    "id": "collapseOne",
    "className": "collapse show",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " خیر. دانلود، نصب و به روز رسانی گوش شنوا رایگان است ولی برای مشاوره‌ پزشکی و مشاوره روانشناسی باید حق مشاوره را پرداخت کنید "))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseTwo"
  }, false, element("div", {
    "className": "card-header h6"
  }, false, " آیا هزینه برقراری تماس تلفنی هم برای من محسوب می‌شود؟ آیا باید هزینه‌ تماس را روی قبض تلفن خود بپردازم؟ ")), element("div", {
    "id": "collapseTwo",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " خیر. پس از زدن دکمه تماس توسط شما گوش شنوا بلافاصله با تلفن همراهتان تماس می‌گیرد و شما را به مشاور مورد نظر متصل می‌کند. بنابراین، برای مشاوره تلفنی گرفتن، گوش شنوا با شماره تلفن شما تماس می‌گیرد و هزینه تماس‌ برقرار شده توسط گوش شنوا پرداخت می‌شود و کاربران تنها حق مشاوره را می‌پردازند. بنابراین هیچ هزینه ای در قبض تلفن کاربران و مشاوران منظور نمی‌شود "))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseThree"
  }, false, element("div", {
    "className": "card-header h6"
  }, false, " نمی دانم برای مشاوره با چه پزشک / روانشناسی باید صحبت کنم؟ ")), element("div", {
    "id": "collapseThree",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " در صورتی که در انتخاب مشاور خود تردید دارید، می توانید توضیحات پروفایل پزشکان و مشاوران گوش شنوا را مطالعه کنید. نظرات دیگر کاربران می تواند به شما در انتخاب مشاور کمک کند "))), element("div", {
    "className": "card mb-0"
  }, false, element("a", {
    "className": "collapsed card-link",
    "data-toggle": "collapse",
    "href": "#collapseFour"
  }, false, element("div", {
    "className": "card-header h6"
  }, false, " در صورت بروز مشکل در نصب و استفاده از گوش شنوا باید چه کاری انجام بدهم؟ ")), element("div", {
    "id": "collapseFour",
    "className": "collapse",
    "data-parent": "#accordion"
  }, false, element("div", {
    "className": "card-body"
  }, false, " در صورت بروز هرگونه مشکل می‌توانید با شماره تلفن پشتیبانی گوش شنوا 02162999042 تماس بگیرید ")))))), props, options);
}
