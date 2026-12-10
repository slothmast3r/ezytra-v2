import ServicesPage from '../../components/pages/ServicesPage'

export const metadata = {
  title: 'Services — Ezytra',
  description:
    'What I do: website design, development, CMS, and deployment — handled by one person from the first call to launch.',
  // No Polish mirror: the Polish site folds services into /cennik.
  alternates: {
    canonical: '/en/services',
  },
}

export default function Page() {
  return <ServicesPage locale="en" />
}
