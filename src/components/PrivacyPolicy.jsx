const logLines = [
  { text: '[SYSTEM]: Initializing secure handshake...', cyan: true },
  { text: '[INFO]: No personal data hooks detected.', cyan: false },
  { text: '[INFO]: End-to-end encryption active on Telegram redirect.', cyan: false },
  { text: '[INFO]: Cookie policy: 0% tracking enabled.', cyan: false },
  { text: '[SYSTEM]: Connection secure. Privacy protocol 1.0 active.', cyan: true },
]

export default function PrivacyPolicy() {
  return (
    <section className="py-24 px-6 md:px-20 bg-surface-container-low">
      <div className="grid md:grid-cols-2 gap-16 items-start max-w-7xl mx-auto">
        <div>
          <span className="text-primary-fixed font-black uppercase tracking-[0.3em] text-xs block mb-4">Integrity First</span>
          <h2 className="text-4xl font-space-grotesk font-bold text-white mb-8 border-b-2 border-primary-container inline-block pb-2">
            Privacy Policy
          </h2>
          <div className="space-y-6 text-zinc-400 leading-relaxed font-light text-lg">
            <p>আমাদের ওয়েবসাইট আপনার কোনো ব্যক্তিগত তথ্য সংগ্রহ করে না। এই পেজ শুধুমাত্র আপনাকে আমাদের অফিসিয়াল Telegram চ্যানেলে রিডাইরেক্ট করার জন্য তৈরি।</p>
            <p>আমরা কোনো লগইন, পেমেন্ট, বা রেজিস্ট্রেশনের তথ্য গ্রহণ করি না। আপনার গোপনীয়তা আমাদের কাছে গুরুত্বপূর্ণ। আমরা কোনো cookies বা tracking tools ব্যবহার করি না।</p>
            <p>কোনো প্রশ্ন থাকলে সরাসরি আমাদের Telegram চ্যানেলে যোগাযোগ করতে পারেন। আমাদের লক্ষ্য স্বচ্ছতা এবং গ্রাহক সন্তুষ্টি।</p>
          </div>
        </div>
        <div className="bg-surface-container-high p-10 border border-outline-variant/10">
          <h3 className="font-space-grotesk font-bold text-xl mb-6 text-white uppercase tracking-tighter">System Security Log</h3>
          <div className="font-mono text-sm text-zinc-500 space-y-2">
            {logLines.map((line, i) => (
              <p key={i} className={line.cyan ? 'text-cyan-400/60' : ''}>{line.text}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
