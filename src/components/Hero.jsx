export default function Hero() {
  return (
    <section className="relative min-h-[707px] flex items-center px-6 md:px-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
        <img
          alt="abstract financial data chart with glowing blue lines on a dark background"
          className="w-full h-full object-cover opacity-40"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMGfcRMfuezycETQFA1Moe3zG5RmEjGMfiXAobmtMM8l-_2HPCrIszz0XNcKby_WN_2g6vpDxJnCGwZNTSjBNkv1CgkQ1fMuyZtCQtKqMsLvl9_fSERhLzp7TBWzTfBW_2LR6GLyaeLB3CibXckpLBneuGYjiDWSGo0-StRiDW_ctqoTordoakQaii4vEqAtvaXAXqMiHVoLNeFE4YbY824iywtyaMRdXRGFvj2YmWX4_dmbxnRJw47Rhc7gB-aTJxd-XrldVVxOo"
        />
      </div>
      <div className="relative z-20 max-w-4xl">
        <div className="inline-block bg-primary-container/10 border-l-4 border-primary-container px-4 py-1 mb-8">
          <span className="text-primary font-bold tracking-widest text-xs uppercase">Precision Trading Terminal</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-space-grotesk font-bold leading-tight mb-8 text-white">
          আপনি কি ট্রেড করে অনেক লস করেছেন? <br />
          <span className="text-cyan-400">চিন্তার কিছু নেই!</span>
        </h1>
        <p className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed mb-10 border-l border-zinc-800 pl-8">
          আমাদের সঠিক গাইডলাইন এবং সঠিক হাই অ্যাকুরেসি এন্ট্রি পয়েন্ট আপনাকে লস রিকোভার করে প্রফিটে ফিরতে সাহায্য করবে এবং আমরা সিগন্যাল এর পাশাপাশি ফ্রি ক্লাসের মাধ্যমে ট্রেডিং শেখার ও নতুন নতুন স্ট্র্যাটেজি তৈরি করতে সাহায্য করি।
        </p>
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="bg-surface-container-high p-6 border-t-2 border-primary-container cyan-glow flex flex-col gap-2">
            <span className="text-primary text-xs font-black uppercase tracking-widest">Public Group Accuracy</span>
            <p className="text-lg font-bold text-white">৮৫% - ৯০% উইন রেট</p>
            <p className="text-zinc-500 text-sm">প্রতিদিন হাই অ্যাকুরেসি নন এমটিজি সিগন্যাল</p>
          </div>
        </div>
      </div>
    </section>
  )
}
