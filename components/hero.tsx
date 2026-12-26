import { Calculator, Scale } from 'lucide-react'
import { buildWhatsAppLink } from '@/lib/site-config'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export function Hero() {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 border-b border-primary-foreground/15 px-5 py-5 md:px-8">
        <div className="flex flex-col">
          <span className="font-serif text-2xl font-bold tracking-wide">ASR CLB</span>
          <span className="text-sm italic text-primary-foreground/80 md:text-base">
            Orientação Tributária Previdenciária
          </span>
        </div>
        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul className="flex gap-6 text-base">
            <li><a className="underline-offset-4 hover:underline" href="#pontos">Seus direitos</a></li>
            <li><a className="underline-offset-4 hover:underline" href="#simulador">Simulador</a></li>
            <li><a className="underline-offset-4 hover:underline" href="#doencas">Doenças</a></li>
            <li><a className="underline-offset-4 hover:underline" href="#duvidas">Dúvidas</a></li>
          </ul>
        </nav>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 md:px-8 md:py-24">
        <p className="flex items-center gap-2 text-base font-medium text-primary-foreground/85">
          <Scale className="size-5" aria-hidden="true" />
          Lei nº 7.713/88 — Art. 6º, inciso XIV
        </p>
        <h1 className="max-w-4xl text-balance font-serif text-4xl font-bold leading-tight md:text-6xl">
          Aposentados e Pensionistas: Entenda o Direito à Isenção de Imposto de Renda e Restituição
          de até 5 Anos
        </h1>
        <p className="max-w-3xl text-pretty text-xl leading-relaxed text-primary-foreground/90 md:text-2xl">
          Previsão legal da Lei nº 7.713/88 para casos de doenças graves — inclusive diagnósticos
          antigos, da infância ou sem desconto mensal direto no extrato do INSS.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href={buildWhatsAppLink(
              'Olá, li as informações do site sobre isenção de IR de aposentados e gostaria de fazer uma análise documental inicial.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-action px-6 py-4 text-lg font-semibold text-action-foreground transition-colors hover:bg-action/90"
          >
            <WhatsAppIcon className="size-6" />
            Fazer Análise Documental Inicial (WhatsApp)
          </a>
          <a
            href="#simulador"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg border-2 border-primary-foreground px-6 py-4 text-lg font-semibold transition-colors hover:bg-primary-foreground hover:text-primary"
          >
            <Calculator className="size-6" aria-hidden="true" />
            Simular Estimativa
          </a>
        </div>
      </div>
    </header>
  )
}
