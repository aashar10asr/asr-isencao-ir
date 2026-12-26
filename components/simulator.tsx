'use client'

import { useId, useState } from 'react'
import { Info } from 'lucide-react'
import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/site-config'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

const benefitTypes = [
  'Aposentadoria INSS',
  'Servidor Público',
  'Pensão',
  'Militar Reformado',
  'Previdência Privada',
]

const diagnosisOptions = [
  { label: 'Menos de 1 ano', months: 12 },
  { label: '1 a 2 anos', months: 24 },
  { label: '2 a 3 anos', months: 36 },
  { label: '3 a 4 anos', months: 48 },
  { label: '5 anos ou mais — inclusive infância', months: 60 },
]

const documentOptions = ['Sim, tenho', 'Consigo recuperar']

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

const fieldClass =
  'min-h-14 w-full rounded-lg border-2 border-input bg-background px-4 text-lg text-foreground focus-visible:border-ring'

export function Simulator() {
  const id = useId()
  const [benefit, setBenefit] = useState(benefitTypes[0])
  const [valueType, setValueType] = useState<'mensal' | 'anual'>('mensal')
  const [amount, setAmount] = useState('')
  const [diagnosis, setDiagnosis] = useState(diagnosisOptions[4].label)
  const [documents, setDocuments] = useState(documentOptions[0])

  const parsedAmount = Number(amount.replace(/\./g, '').replace(',', '.'))
  const validAmount = Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : 0
  const monthlyValue = valueType === 'mensal' ? validAmount : validAmount / 12
  const months = diagnosisOptions.find((option) => option.label === diagnosis)?.months ?? 60
  const estimate = monthlyValue * months

  const whatsappMessage = [
    DEFAULT_WHATSAPP_MESSAGE,
    '',
    `• Tipo de benefício: ${benefit}`,
    `• IR informado (${valueType}): ${currency.format(validAmount)}`,
    `• Diagnóstico: ${diagnosis}`,
    `• Documento médico: ${documents}`,
    `• Estimativa bruta informativa: ${currency.format(estimate)} (${months} meses)`,
  ].join('\n')

  return (
    <section id="simulador" aria-labelledby="simulador-titulo" className="bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:px-8 md:py-24">
        <div className="flex max-w-3xl flex-col gap-4">
          <h2 id="simulador-titulo" className="text-balance font-serif text-3xl font-bold md:text-5xl">
            Simulador estimativo simples
          </h2>
          <p className="flex items-start gap-3 rounded-lg border-2 border-border bg-background p-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            <Info className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            <em>
              Cálculo meramente estimativo e informativo, sem garantia de resultado. O valor real
              depende da análise documental.
            </em>
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <form
            className="flex flex-col gap-6 rounded-xl bg-background p-6 md:p-8 lg:col-span-3"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="flex flex-col gap-2">
              <label htmlFor={`${id}-benefit`} className="text-lg font-semibold">
                Tipo de benefício
              </label>
              <select
                id={`${id}-benefit`}
                className={fieldClass}
                value={benefit}
                onChange={(event) => setBenefit(event.target.value)}
              >
                {benefitTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </div>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-2 text-lg font-semibold leading-snug">
                Imposto de Renda pago por mês (no extrato) OU valor aproximado pago na declaração
                anual (R$)
              </legend>
              <div className="flex flex-col gap-3 sm:flex-row">
                {(['mensal', 'anual'] as const).map((type) => (
                  <label
                    key={type}
                    className="flex min-h-12 flex-1 cursor-pointer items-center gap-3 rounded-lg border-2 border-input px-4 text-lg has-[:checked]:border-action has-[:checked]:bg-secondary"
                  >
                    <input
                      type="radio"
                      name={`${id}-value-type`}
                      value={type}
                      checked={valueType === type}
                      onChange={() => setValueType(type)}
                      className="size-5 accent-[var(--action)]"
                    />
                    {type === 'mensal' ? 'Valor por mês (extrato)' : 'Valor na declaração anual'}
                  </label>
                ))}
              </div>
              <label htmlFor={`${id}-amount`} className="sr-only">
                Valor em reais
              </label>
              <div className="relative">
                <span
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-muted-foreground"
                  aria-hidden="true"
                >
                  R$
                </span>
                <input
                  id={`${id}-amount`}
                  type="text"
                  inputMode="decimal"
                  placeholder={valueType === 'mensal' ? 'Ex.: 450,00' : 'Ex.: 5.400,00'}
                  className={`${fieldClass} pl-12`}
                  value={amount}
                  onChange={(event) => setAmount(event.target.value.replace(/[^\d.,]/g, ''))}
                />
              </div>
            </fieldset>

            <div className="flex flex-col gap-2">
              <label htmlFor={`${id}-diagnosis`} className="text-lg font-semibold">
                Quando foi o diagnóstico?
              </label>
              <select
                id={`${id}-diagnosis`}
                className={fieldClass}
                value={diagnosis}
                onChange={(event) => setDiagnosis(event.target.value)}
              >
                {diagnosisOptions.map((option) => (
                  <option key={option.label}>{option.label}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor={`${id}-documents`} className="text-lg font-semibold">
                Tem algum documento médico (exame, biópsia ou laudo)?
              </label>
              <select
                id={`${id}-documents`}
                className={fieldClass}
                value={documents}
                onChange={(event) => setDocuments(event.target.value)}
              >
                {documentOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          </form>

          <div
            className="flex flex-col gap-6 rounded-xl bg-primary p-6 text-primary-foreground md:p-8 lg:col-span-2"
            aria-live="polite"
          >
            <h3 className="font-serif text-2xl font-bold">Resultado estimativo</h3>
            <dl className="flex flex-col gap-4 text-lg">
              <div className="flex justify-between gap-4 border-b border-primary-foreground/20 pb-3">
                <dt className="text-primary-foreground/80">Valor mensal considerado</dt>
                <dd className="font-semibold">{currency.format(monthlyValue)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-primary-foreground/20 pb-3">
                <dt className="text-primary-foreground/80">Meses considerados</dt>
                <dd className="font-semibold">até {months}</dd>
              </div>
            </dl>
            <div className="flex flex-col gap-1">
              <p className="text-lg text-primary-foreground/80">Estimativa bruta (até 60 meses)</p>
              <p className="font-serif text-4xl font-bold md:text-5xl">{currency.format(estimate)}</p>
            </div>
            <p className="text-base leading-relaxed text-primary-foreground/80">
              Valores sem correção. Na restituição, pode haver atualização pela taxa Selic. A
              estimativa não representa promessa ou garantia de resultado.
            </p>
            <a
              href={buildWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-action px-6 py-4 text-center text-lg font-semibold text-action-foreground transition-colors hover:bg-action/90"
            >
              <WhatsAppIcon className="size-6 shrink-0" />
              Enviar simulação pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
