import { MapPin, Phone } from 'lucide-react'
import { buildWhatsAppLink, SITE_INFO } from '@/lib/site-config'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="flex flex-col gap-2">
            <span className="font-serif text-2xl font-bold tracking-wide">ASR CLB</span>
            <p className="text-lg">
              <strong>{SITE_INFO.lawyerName}</strong> | {SITE_INFO.oab}
            </p>
            <p className="text-base text-primary-foreground/80">
              Operação: {SITE_INFO.operation}
            </p>
          </div>
          <address className="flex flex-col gap-3 text-lg not-italic">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 underline-offset-4 hover:underline"
            >
              <Phone className="size-5" aria-hidden="true" />
              Telefone/WhatsApp: {SITE_INFO.phone}
            </a>
            <span className="flex items-center gap-3">
              <MapPin className="size-5" aria-hidden="true" />
              {SITE_INFO.city}
            </span>
          </address>
        </div>
        <p className="border-t border-primary-foreground/20 pt-6 text-base leading-relaxed text-primary-foreground/85">
          Este site possui caráter exclusivamente informativo e educacional, não constituindo
          promessa de resultado, garantia de êxito ou captação mercantilista de clientela, nos
          termos do Provimento 205/2021 da OAB.
        </p>
      </div>
    </footer>
  )
}
