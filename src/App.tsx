import { LanguageProvider } from '@/i18n/LanguageContext'
import { QrModalProvider } from '@/components/QrModal'
import { DecorBackground } from '@/components/DecorBackground'
import { Header } from '@/sections/Header'
import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'
import { Process } from '@/sections/Process'
import { Cars } from '@/sections/Cars'
import { Parts } from '@/sections/Parts'
import { News } from '@/sections/News'
import { ToolsTeaser } from '@/sections/ToolsTeaser'
import { Contact } from '@/sections/Contact'
import { Footer } from '@/sections/Footer'

function App() {
  return (
    <LanguageProvider>
      <QrModalProvider>
        <div className="relative min-h-screen bg-transparent text-slate-100 antialiased">
          <DecorBackground />
          <div className="relative z-10">
            <Header />
            <main>
              <Hero />
              <About />
              <Process />
              <Cars />
              <Parts />
              <ToolsTeaser />
              <News />
              <Contact />
            </main>
            <Footer />
          </div>
        </div>
      </QrModalProvider>
    </LanguageProvider>
  )
}

export default App
