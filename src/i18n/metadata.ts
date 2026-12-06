import type { Metadata } from 'next';
import { getSiteUrl } from '@/config/site-url';
import { messagesMap, defaultMessages, Messages } from './messages';
import { routing } from './routing';

export async function generateLocaleMetadata(
  locale: string,
  namespace: 'Home' = 'Home'
): Promise<Metadata> {
  const messages = (messagesMap[locale] || defaultMessages) as Messages;
  const meta = messages[namespace] || defaultMessages.Home;

  const siteUrl = getSiteUrl();
  const socialImage = siteUrl ? `${siteUrl}/brand/icons/aossie_logo.svg` : undefined;

  return {
    title: meta.metaTitle,
    description: meta.metaDescription,
    icons: {
      icon: '/brand/icons/favicon.ico',
    },
    alternates: siteUrl ? {
      canonical: `${siteUrl}/${locale}`,
      languages: Object.fromEntries(routing.locales.map((language) => [language, `${siteUrl}/${language}`])),
    } : undefined,
    openGraph: {
      title: meta.metaTitle,
      description: meta.metaDescription,
      url: siteUrl ? `${siteUrl}/${locale}` : undefined,
      siteName: 'AOSSIE',
      images: socialImage ? [
        {
          url: socialImage,
          width: 500,
          height: 500,
          alt: 'AOSSIE Logo',
        },
      ] : undefined,
      locale: locale === 'en' ? 'en_US' : 'hi_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.metaTitle,
      description: meta.metaDescription,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}
