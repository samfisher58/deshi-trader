const tickers = [
  { label: 'BTC/USD', value: '+4.21%', positive: true },
  { label: 'ETH/USD', value: '+2.85%', positive: true },
  { label: 'XAU/USD', value: '-0.45%', positive: false },
  { label: 'SOL/USD', value: '+12.1%', positive: true },
  { label: 'DESHI/SIGNAL', value: '92% ACCURACY', positive: true },
]

export default function TickerTape() {
  // Duplicate for seamless loop
  const items = [...tickers, ...tickers]

  return (
    <div className="w-full bg-surface-container-high py-4 overflow-hidden border-y border-outline-variant/10">
      <div className="animate-marquee whitespace-nowrap gap-12">
        {items.map((t, i) => (
          <span key={i} className="inline-flex gap-4 items-center mr-12">
            <span className={t.positive ? 'text-tertiary' : 'text-error'}>{t.label}</span>
            <span className="font-bold">{t.value}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
