export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-xl flex justify-between items-center px-6 py-4 bg-gradient-to-b from-black/80 to-transparent shadow-[0_0_30px_rgba(0,255,255,0.1)]">
      <div className="flex items-center gap-3">
        <img src="/logo.jpeg" alt="Deshi Trader Logo" className="w-9 h-9 object-cover rounded-full" />
        <span className="text-2xl font-bold tracking-tighter text-cyan-400 font-space-grotesk uppercase">DESHI TRADER</span>
      </div>
      
    </header>
  )
}
