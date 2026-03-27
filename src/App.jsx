import Header from './components/Header'
import Hero from './components/Hero'
import TickerTape from './components/TickerTape'
import TelegramCTA from './components/TelegramCTA'
import PrivacyPolicy from './components/PrivacyPolicy'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-surface-container-lowest text-on-surface selection:bg-primary-container selection:text-on-primary-fixed">
      <Header />
      <main className="pt-24">
        <Hero />
        <TickerTape />
        <TelegramCTA />
        <PrivacyPolicy />
      </main>
      <Footer />
    </div>
  )
}
