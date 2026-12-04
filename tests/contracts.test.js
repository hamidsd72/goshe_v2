import { test, expect } from 'vitest'
import { normalizeDigits, normalizeMobileInput, isValidIranMobile, isValidOtp } from '@/utils/authOtp'
import { normalizeApiUrl, validateApiResponse, paginatedResults, installApiTransport } from '@/utils/apiTransport'
import { mediaUrl, normalizeMediaFields } from '@/utils/mediaUrl'
import { callbackPayload, safeReturnPath } from '@/utils/paymentCallback'
import { isValidIranIban, normalizeIranIban } from '@/utils/iranIban'
import { validateProfileCompletion } from '@/utils/consultantProfile'
import { validateAuthorHours, validateAuthorInformation, validateAuthorTerms, authorApiErrors } from '@/utils/Author_validations'
import { user, author } from './fixtures'

test.each(['۰۹۱۲۳۴۵۶۷۸۹','09123456789','۹۱۲۳۴۵۶۷۸۹'])('mobile %s keeps the backend username format', input => {
  expect(normalizeMobileInput(input)).toBe('9123456789')
  expect(isValidIranMobile(input)).toBe(true)
})
test.each(['12345','۱۲۳۴۵','١٢٣٤٥','01234'])('OTP %s accepts numeric five-digit codes', input => expect(isValidOtp(input)).toBe(true))
test.each(['','1234','abcde','1234x'])('OTP %s rejects invalid codes', input => expect(isValidOtp(input)).toBe(false))
test('digit normalization retains leading zeros', () => expect(normalizeDigits('۰۰۱۲٣')).toBe('00123'))
test.each(['category/','/category/','/api-backend/category/'])('API %s receives its base prefix exactly once', url => {
  expect(normalizeApiUrl(url,'/api-backend/','https://doctor.example')).toBe('category/')
})
test('pagination HTTP links are upgraded through the configured HTTPS transport', () => {
  expect(normalizeApiUrl('http://doctor.example/author/?page=2','/api-backend/','https://doctor.example')).toBe('author/?page=2')
})
test.each(['https://evil.example/author/','javascript:alert(1)','//evil.example/api/'])('foreign API URL %s is refused', url => {
  expect(() => normalizeApiUrl(url,'/api-backend/','https://doctor.example')).toThrow()
})
test('HTML API responses and malformed pagination are rejected', () => {
  expect(() => validateApiResponse({status:200,data:'<html>login</html>',headers:{'content-type':'text/html'}})).toThrow()
  expect(() => paginatedResults({status:200,data:{results:'wrong'}})).toThrow()
  expect(validateApiResponse({status:204})).toEqual({status:204})
})
test('Axios interceptors normalize request URLs and response media', () => {
  let request, response
  const client={defaults:{},interceptors:{request:{use:fn=>{request=fn}},response:{use:fn=>{response=fn}}}}
  installApiTransport(client,'/api-backend/','https://doctor.example')
  expect(request({url:'/category/'}).url).toBe('category/')
  const result=response({status:200,data:{avatar:'/files/avatar.png'},headers:{},config:{}})
  expect(result.data.avatar).toBe('https://doctor.example/api-backend/files/avatar.png')
})
test('media paths normalize deeply without rewriting non-media values', () => {
  const data={results:[{userId:{avatar:'/files/a.png',first_name:'نام'}}]}
  normalizeMediaFields(data,'/api-backend/','https://doctor.example')
  expect(data.results[0].userId.avatar).toBe('https://doctor.example/api-backend/files/a.png')
  expect(data.results[0].userId.first_name).toBe('نام')
  expect(mediaUrl('/files/a.png','/api-backend/','https://doctor.example')).toContain('/api-backend/files/')
})
test('payment callback rejects missing and duplicate query values', () => {
  expect(() => callbackPayload({order_id:'42'})).toThrow()
  expect(() => callbackPayload({order_id:['42','43'],status:'1',ref_num:'ref'})).toThrow()
})
test.each(['//evil.example','https://evil.example','/\\evil.example'])('payment return %s falls back to dashboard', value => {
  expect(safeReturnPath(value)).toBe('/dashboard')
})
test('Iran IBAN validates its checksum and normalizes digits', () => {
  expect(normalizeIranIban('ir۸۲۰۵۴۰۱۰۲۶۸۰۰۲۰۸۱۷۹۰۹۰۰۲')).toBe('IR820540102680020817909002')
  expect(isValidIranIban('IR820540102680020817909002')).toBe(true)
  expect(isValidIranIban('IR820540102680020817909003')).toBe(false)
})
test('profile validation retains identity strings and reports missing fields', () => {
  expect(validateProfileCompletion(user).errors).toEqual([])
  expect(validateProfileCompletion({...user,first_name:''}).errors.length).toBeGreaterThan(0)
  expect(validateProfileCompletion({...user,codeMelly:'۰۰۱۲۳۴۵۶۷۸'}).values.codeMelly).toBe('0012345678')
})
test('consultant registration validates prices and explicit terms acceptance', () => {
  const form={...author,category:[1],cat:[{id:1}],older:'توضیحات مشاور '.repeat(8),shaba:'',certificate:'کارشناسی ارشد'}
  expect(validateAuthorInformation(form).errors).toEqual([])
  expect(validateAuthorInformation({...form,call_price:1}).errors.length).toBeGreaterThan(0)
  expect(validateAuthorTerms(false)).toContain('قبول')
  expect(validateAuthorTerms(true)).toBe('')
})
test('consultant hours reject an end time before start time', () => {
  const form=Object.fromEntries(['oneday','twoday','treeday','fourday','fiveday','sixday','sevenday'].flatMap(day=>[[day+'first','08:00'],[day+'last','20:00']]))
  expect(validateAuthorHours(form).errors).toEqual([])
  expect(validateAuthorHours({...form,onedaylast:'07:00'}).errors.length).toBe(1)
})
test('API validation errors never expose raw tokens or HTML', () => {
  expect(authorApiErrors({response:{status:500,data:'<html>token=private</html>'}}).join(' ')).not.toContain('private')
})
