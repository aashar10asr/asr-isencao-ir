import {
  Accessibility,
  Activity,
  Bean,
  Brain,
  Dna,
  EyeOff,
  HeartPulse,
  Microscope,
  ShieldAlert,
  Stethoscope,
  Waves,
  Wind,
  Hand,
} from 'lucide-react'

const diseases = [
  { name: 'Neoplasia Maligna (Câncer)', icon: Microscope },
  { name: 'Cardiopatia Grave', icon: HeartPulse },
  { name: 'Doença de Parkinson', icon: Waves },
  { name: 'Esclerose Múltipla', icon: Activity },
  { name: 'Nefropatia Grave', icon: Bean },
  { name: 'Hepatopatia Grave', icon: Stethoscope },
  { name: 'Paralisia Irreversível', icon: Accessibility },
  { name: 'Cegueira (inclusive monocular)', icon: EyeOff },
  { name: 'Alienação Mental (ex.: Alzheimer)', icon: Brain },
  { name: 'Tuberculose Ativa', icon: Wind },
  { name: 'Hanseníase', icon: Hand },
  { name: 'AIDS', icon: ShieldAlert },
]

export function Diseases() {
  return (
    <section id="doencas" aria-labelledby="doencas-titulo" className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:px-8 md:py-24">
        <div className="flex max-w-3xl flex-col gap-4">
          <h2 id="doencas-titulo" className="text-balance font-serif text-3xl font-bold md:text-5xl">
            Principais doenças previstas na Lei nº 7.713/88
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            Rol do Art. 6º, inciso XIV. Outras condições, como espondiloartrose anquilosante,
            doença de Paget em estados avançados e contaminação por radiação, também constam na lei.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {diseases.map((disease) => (
            <li
              key={disease.name}
              className="flex items-center gap-4 rounded-lg bg-secondary px-5 py-5 text-lg font-medium"
            >
              <disease.icon className="size-7 shrink-0 text-primary" aria-hidden="true" />
              {disease.name}
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-3 text-lg text-muted-foreground">
          <Dna className="size-6 text-primary" aria-hidden="true" />
          Entre outras previstas em lei.
        </p>
      </div>
    </section>
  )
}
