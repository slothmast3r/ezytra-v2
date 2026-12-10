import AboutPage from '../../components/pages/AboutPage'

export const metadata = {
  title: 'About — Ezytra',
  description:
    'Ezytra is one person: a designer and developer from Warsaw who builds the whole website — no team, no handoffs, no agency markup.',
  alternates: {
    canonical: '/en/about',
    languages: { en: '/en/about', pl: '/o-mnie', 'x-default': '/en/about' },
  },
}

export default function Page() {
  return <AboutPage locale="en" />
}
