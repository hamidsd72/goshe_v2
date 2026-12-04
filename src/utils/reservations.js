
const labels = {
  confirmed: 'رزرو قطعی',
  dialing: 'در حال برقراری تماس',
  in_call: 'در حال تماس',
  completed: 'پایان‌یافته',
  cancelled: 'لغوشده توسط مشاور',
  failed: 'تماس برقرار نشد؛ اعتبار برگشت خورد',
  uncertain: 'در انتظار بررسی نتیجه تماس'
};
function dateLabel(value) {
  return new Intl.DateTimeFormat('fa-IR', {
    timeZone: 'Asia/Tehran',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(value));
}
function timeLabel(value) {
  return new Intl.DateTimeFormat('fa-IR', {
    timeZone: 'Asia/Tehran',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date(value));
}
function toman(rial) {
  return (Number(rial || 0) / 10).toLocaleString('fa-IR');
}
function errorMessage(error) {
  const data = error && error.response && error.response.data;
  if (data && typeof data.detail === 'string') return data.detail;
  if (typeof data === 'string' && !data.includes('<')) return data;
  if (Array.isArray(data)) return data.join(' ');
  if (data && typeof data === 'object') return Object.values(data).flat().join(' ');
  return 'ارتباط برقرار نشد؛ دوباره تلاش کنید.';
}
function requestKey() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const n = Math.floor(Math.random() * 16);
    return (c === 'x' ? n : n & 3 | 8).toString(16);
  });
}
export default {
  labels,
  dateLabel,
  timeLabel,
  toman,
  errorMessage,
  requestKey
};
export {labels,dateLabel,timeLabel,toman,errorMessage,requestKey};
