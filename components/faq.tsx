import { ChevronDown } from 'lucide-react'

const questions = [
  {
    q: 'Já estou curado do câncer há anos. Ainda tenho direito?',
    a: 'Pode ter. Pela Súmula 627 do STJ, o contribuinte faz jus à isenção mesmo que não apresente sintomas atuais ou recidiva da doença. A cura, a remissão ou a cirurgia realizada no passado, por si só, não afastam o direito, que deve ser verificado na análise dos documentos.',
  },
  {
    q: 'Não vem descontando IR no meu INSS, mas pago na declaração anual. Posso pedir?',
    a: 'Sim, pode ser analisado. Quando a aposentadoria é somada a outras rendas (aluguéis, previdência privada, outro benefício), o imposto costuma aparecer apenas no ajuste anual. Os valores pagos na declaração sobre os proventos isentáveis podem ser objeto de restituição dos últimos 5 anos.',
  },
  {
    q: 'Preciso de perícia do INSS ou laudo do SUS para começar a análise?',
    a: 'Não. Pela Súmula 598 do STJ, na via judicial é desnecessária a apresentação de laudo médico oficial quando há outros elementos que comprovem a doença. Exames, biópsias, prontuários e relatórios particulares permitem a análise inicial.',
  },
  {
    q: 'O benefício vale para previdência privada (PREVI, FUNCEF, PETROS)?',
    a: 'Sim. O entendimento consolidado dos tribunais estende a isenção aos benefícios de previdência complementar, inclusive planos fechados como PREVI, FUNCEF e PETROS, desde que preenchidos os requisitos legais.',
  },
  {
    q: 'Quanto tempo leva para analisar meus documentos?',
    a: 'A análise documental inicial costuma ser feita em poucos dias úteis após o envio dos 3 documentos. O tempo de eventual procedimento administrativo ou judicial varia conforme cada caso e não pode ser garantido.',
  },
]

export function Faq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className="bg-background">
      <div className="mx-auto flex max-w-4xl flex-col gap-10 px-5 py-16 md:px-8 md:py-24">
        <h2 id="duvidas-titulo" className="text-balance font-serif text-3xl font-bold md:text-5xl">
          Perguntas frequentes
        </h2>
        <div className="flex flex-col gap-4">
          {questions.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border-2 border-border bg-card open:border-primary"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-6 py-5 text-left text-lg font-semibold md:text-xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown
                  className="size-6 shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-6 pb-6 text-lg leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
