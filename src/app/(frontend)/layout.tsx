import { IBM_Plex_Mono } from 'next/font/google'
import React from 'react'
import { headers } from 'next/headers'
import Script from 'next/script'
import './styles.css'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { GoogleAnalytics } from '@next/third-parties/google'
import { SITE_DATA } from './data'
import LangSync from './components/LangSync'
import { isEnglishPath } from './i18n'

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL(SITE_DATA.url),
  description:
    'Designer & Developer based in Warsaw. I design and build websites, end to end: design, code, CMS, and deployment.',
  title: 'Oskar Straszyński, Ezytra',
}

export const viewport = {
  themeColor: '#0b0b0c',
}

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

// Umami (self-hosted): page analytics + session recorder. Production only,
// so local development never shows up in the stats or recordings.
const UMAMI_HOST = 'https://umami.bigbrotech.pl'
const UMAMI_WEBSITE_ID = 'f388c3d6-09af-46b0-97dd-f2abe297cf42'
const UMAMI_ENABLED = process.env.NODE_ENV === 'production'

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  const pathname = (await headers()).get('x-pathname') ?? ''
  const lang = isEnglishPath(pathname) ? 'en' : 'pl'

  return (
    <html lang={lang} className={ibmPlexMono.variable}>
      <body>
        <LangSync />
        <main>{children}</main>
        <Analytics />
        <SpeedInsights />
        {GA_MEASUREMENT_ID && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}
        {UMAMI_ENABLED && (
          <>
            <Script
              src={`${UMAMI_HOST}/script.js`}
              data-website-id={UMAMI_WEBSITE_ID}
              strategy="afterInteractive"
            />
            <Script
              src={`${UMAMI_HOST}/recorder.js`}
              data-website-id={UMAMI_WEBSITE_ID}
              strategy="afterInteractive"
            />
          </>
        )}
      </body>
    </html>
  )
}
