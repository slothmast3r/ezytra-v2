export const revalidate = 60

import HomePage from '../components/pages/HomePage'

export const metadata = {
  title: 'Oskar Straszyński, Ezytra — Web Design & Development, Warsaw',
  description:
    'Designer & Developer based in Warsaw. I design and build websites, end to end: design, code, CMS, and deployment.',
  alternates: {
    canonical: '/en',
    languages: { en: '/en', pl: '/', 'x-default': '/en' },
  },
}

export default function Page() {
  return <HomePage locale="en" />
}
