import Hero from '@/components/Hero'
import LeadForm from '@/components/LeadForm'
import Benefits from '@/components/Benefits'
import ScriptureQuote from '@/components/ScriptureQuote'

export default function Page() {
  return (
    <main className="min-h-screen bg-cream flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-[560px]">
        <header className="text-center mb-10">
          <span className="font-serif text-2xl font-bold text-gold tracking-widest uppercase">
            KingdomWealth
          </span>
        </header>
        <Hero />
        <div className="mt-8">
          <LeadForm />
        </div>
        <Benefits />
        <ScriptureQuote />
      </div>
    </main>
  )
}
