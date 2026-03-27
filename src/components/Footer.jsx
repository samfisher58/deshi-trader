const navLinks = ['TERMINAL', 'SECURITY', 'API', 'INSTITUTIONAL']

export default function Footer() {
  return (
    <footer className="bg-zinc-950 w-full py-12 px-6 flex justify-center items-center gap-8">
      <div className="flex gap-2 items-center">
        <span className="text-cyan-400 font-black text-xl font-space-grotesk tracking-tighter uppercase">DESHI TRADER</span>
        <span className="text-xs tracking-widest uppercase text-zinc-600">© 2024 DESHI TRADER.</span>
      </div>
      
    </footer>
  )
}
