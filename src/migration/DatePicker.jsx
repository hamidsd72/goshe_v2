import React from 'react'
import calendarPickerModule from 'react-multi-date-picker'
import persian from 'react-date-object/calendars/persian'
import persianFa from 'react-date-object/locales/persian_fa'
import { normalizeDigits } from '@/utils/authOtp.js'

// CommonJS interop can expose the package exports object instead of the component.
const CalendarPicker = calendarPickerModule.default ?? calendarPickerModule

export default function DatePicker({modelValue, onModelChange, type, 'input-id': inputId}) {
  if (type === 'time') return <input type="time" className="form-control" value={modelValue || ''} onChange={event => onModelChange(event.target.value)} />
  return <CalendarPicker value={modelValue || ''} calendar={persian} locale={persianFa} format="YYYY/MM/DD"
    inputClass="form-control" id={inputId} onChange={date => onModelChange(date ? normalizeDigits(date.format('YYYY/MM/DD')) : '')} />
}
