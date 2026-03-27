
export default function TelegramCTA() {
  return (
    <section className="py-24 px-6 flex flex-col items-center justify-center text-center bg-surface-container-lowest">
      <div className="glass-card p-12 md:p-20 max-w-5xl w-full border border-outline-variant/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/5 rounded-full blur-[100px]"></div>
        <div className="relative z-10 flex flex-col items-center">
          <div className="flex items-center justify-center gap-6 mb-8">
            <a href="https://t.me/dtbd3" target="_blank" rel="noreferrer" className="w-24 h-24 flex items-center justify-center">
              <img src="/Telegram_logo.svg.png" alt="Telegram" className="w-full h-full object-contain" />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61554436840836#" target="_blank" rel="noreferrer" className="w-24 h-24 flex items-center justify-center">
              <img src="/fb.avif" alt="Facebook" className="w-full h-full rounded-full object-contain" />
            </a>
            <a href="https://www.tiktok.com/@deshitrader3?_r=1&_t=ZS-952lPr0EUnF" target="_blank" rel="noreferrer" className="w-24 h-24 flex items-center justify-center">
              <img src="/tiktok.png" alt="Facebook" className="w-full h-full rounded-full object-contain" />
            </a>
          </div>
          <h2 className="text-3xl md:text-5xl font-space-grotesk font-black uppercase mb-6 tracking-tighter">
            আমাদের Telegram নেটওয়ার্কে যোগ দিন
          </h2>
          <p className="text-zinc-400 max-w-2xl mb-12 text-lg">
            সরাসরি আমাদের প্রফেশনাল ট্রেডারদের থেকে লাইভ সিগন্যাল এবং গাইডলাইন পেতে আজই টেলিগ্রাম চ্যানেলে যুক্ত হন। এটি সম্পূর্ণ ফ্রি এবং আপনার ট্রেডিং ক্যারিয়ার পরিবর্তনের প্রথম ধাপ।
          </p>
          <a
            className="group relative inline-flex items-center gap-4 bg-primary-container text-on-primary-fixed px-10 py-5 font-black text-xl tracking-tighter uppercase transition-all hover:pr-14 hover:shadow-[0_0_60px_rgba(0,255,255,0.4)]"
            href="https://t.me/dtbd3"
            target="_blank"
            rel="noreferrer"
          >
            আমাদের Telegram চ্যানেলে জয়েন করুন
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  )
}
