import { buildWhatsAppLink } from '@/lib/site-config'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

const steps = [
  {
    title: 'Declaração de Imposto de Renda',
    text: 'Última Declaração de Imposto de Renda (DIRPF) ou Informe de Rendimentos.',
  },
  {
    title: 'Extrato do benefício',
    text: 'Último extrato de pagamento do benefício (HISCRE ou contracheque).',
  },
  {
    title: 'Documento médico',
    text: 'Qualquer exame, biópsia, prontuário ou laudo médico (atual ou antigo).',
  },
]

export function DocumentSteps() {
  return (
    <section aria-labelledby="documentos-titulo" className="bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:px-8 md:py-24">
        <div className="flex max-w-3xl flex-col gap-4">
          <h2 id="documentos-titulo" className="text-balance font-serif text-3xl font-bold md:text-5xl">
            Como funciona a análise inicial
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            Apenas 3 documentos são suficientes para começar.
          </p>
        </div>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-4 rounded-xl bg-background p-7">
              <span
                className="flex size-14 items-center justify-center rounded-full bg-primary font-serif text-2xl font-bold text-primary-foreground"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="font-serif text-2xl font-bold leading-snug">
                <span className="sr-only">Passo {index + 1}: </span>
                {step.title}
              </h3>
              <p className="text-lg leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <a
          href={buildWhatsAppLink(
            'Olá, tenho os documentos para a análise inicial sobre isenção de IR de aposentados e gostaria de verificar a viabilidade documental.',
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-14 items-center justify-center gap-3 self-start rounded-lg bg-action px-6 py-4 text-lg font-semibold text-action-foreground transition-colors hover:bg-action/90"
        >
          <WhatsAppIcon className="size-6" />
          Enviar documentos para análise
        </a>
      </div>
    </section>
  )
}
