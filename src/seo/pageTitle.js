import { useEffect } from 'react'

const brand = 'گوش‌شنوا'
const clean = value => typeof value === 'string' ? value.trim() : ''

export function categoryTitle(categories, slug) {
  const category = Array.isArray(categories) && categories.find(item => item?.slug === slug)
  const name = clean(category?.title)
  return name ? `${name} - ${brand}` : brand
}

export function consultantTitle(user) {
  const name = [user?.first_name, user?.last_name].map(clean).filter(Boolean).join(' ')
  return name ? `${name} - مشاور ${brand}` : brand
}

export function usePageTitle(title) {
  useEffect(() => {
    const previous = document.title
    document.title = title
    return () => { document.title = previous }
  }, [title])
}
