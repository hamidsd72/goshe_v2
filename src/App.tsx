import { Component, type ReactNode } from 'react'
import LegacyApp from './App.jsx'
export default class App extends Component<{ children?: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed) return <div dir="rtl" className="container py-5" role="alert">
      <h1 className="h4">نمایش صفحه با خطا مواجه شد</h1>
      <button className="btn btn-info" onClick={() => window.location.reload()}>تلاش مجدد</button>
    </div>
    return <LegacyApp />
  }
}
