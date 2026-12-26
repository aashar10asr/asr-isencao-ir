import { FileHeart, History, Receipt } from 'lucide-react'

const points = [
  {
    icon: History,
    reference: 'Súmula 627 do STJ',
    title: 'Doença antiga ou na infância',
    text: 'Não é necessário ter sintomas atuais ou doença em atividade. Mesmo após cirurgia, remissão ou cura há décadas, o direito à isenção pode existir.',
  },
  {
    icon: Receipt,
    reference: 'Declaração anual (DIRPF)',
    title: 'Sem desconto no INSS, mas paga no ajuste anual',
    text: 'Mesmo que o extrato do INSS mostre IR zerado, quem soma a aposentadoria com aluguéis, previdência privada (como PREVI, FUNCEF ou PETROS) ou outras rendas e paga imposto na declaração anual pode ter valores a recuperar.',
  },
  {
    icon: FileHeart,
    reference: 'Súmula 598 do STJ',
    title: 'Laudo oficial dispensado na via judicial',
    text: 'Exames, biópsias, prontuários ou relatórios médicos particulares (atuais ou antigos) já permitem a análise técnica inicial.',
  },
]

export function KeyPoints() {
  return (
    <section id="pontos" aria-labelledby="pontos-titulo" className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:px-8 md:py-24">
        <div className="flex max-w-3xl flex-col gap-4">
          <h2 id="pontos-titulo" className="text-balance font-serif text-3xl font-bold md:text-5xl">
            Os 3 pontos que muitos aposentados desconhecem
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            Entendimentos consolidados pelo Superior Tribunal de Justiça que ampliam o alcance da
            isenção prevista em lei.
          </p>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {points.map((point) => (
            <li
              key={point.title}
              className="flex flex-col gap-4 rounded-xl border-2 border-border bg-card p-7"
            >
              <point.icon className="size-10 text-action" aria-hidden="true" />
              <p className="text-base font-semibold uppercase tracking-wide text-action">
                {point.reference}
              </p>
              <h3 className="font-serif text-2xl font-bold leading-snug">{point.title}</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
