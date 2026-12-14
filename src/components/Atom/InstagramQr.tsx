import Image from 'next/image'

import { Locale, t } from '@/lib/translations'

import { ExternalLink } from './ExternalLink'

export function InstagramQr({ locale }: { locale: Locale }) {
  return (
    <ExternalLink
      href="https://www.instagram.com/coffeerro"
      className="mx-auto flex w-fit flex-col items-center gap-1 text-sm text-gray underline"
    >
      <Image
        src="/images/qr-instagram.png"
        alt="Instagram QR code"
        width={200}
        height={245}
      />
      {t(locale, 'posts.visitInstagram')} ↗
    </ExternalLink>
  )
}
