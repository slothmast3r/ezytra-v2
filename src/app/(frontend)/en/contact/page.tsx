import ContactPage from '../../components/pages/ContactPage'

export const metadata = {
  title: 'Contact — Ezytra',
  description:
    'Tell me about your project. I reply within one business day.',
  alternates: {
    canonical: '/en/contact',
    languages: { en: '/en/contact', pl: '/kontakt', 'x-default': '/en/contact' },
  },
}

export default function Page() {
  return <ContactPage locale="en" />
}
