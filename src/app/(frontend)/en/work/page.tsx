export const revalidate = 60

import WorkArchivePage from '../../components/pages/WorkArchivePage'

export const metadata = {
  title: 'Work — Ezytra',
  description:
    'Selected work: websites designed and built from the first conversation to launch.',
  alternates: {
    canonical: '/en/work',
    languages: { en: '/en/work', pl: '/realizacje', 'x-default': '/en/work' },
  },
}

export default function Page() {
  return <WorkArchivePage locale="en" />
}
