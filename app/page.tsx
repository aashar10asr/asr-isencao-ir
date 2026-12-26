import { Hero } from '@/components/hero'
import { KeyPoints } from '@/components/key-points'
import { Simulator } from '@/components/simulator'
import { Diseases } from '@/components/diseases'
import { DocumentSteps } from '@/components/document-steps'
import { Faq } from '@/components/faq'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <Hero />
      <main>
        <KeyPoints />
        <Simulator />
        <Diseases />
        <DocumentSteps />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
