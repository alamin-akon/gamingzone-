import Image from 'next/image'
import { Reveal } from './reveal'

const tiers = [
  {
    name: 'Standard',
    was: 2049,
    price: 1799,
    specs: ['Intel Core i9-13900F', 'GeForce RTX 4070 · 12GB', '32GB DDR5 · 1TB SSD'],
    bestFor: ['Competitive esports at 1440p'],
  },
  {
    name: 'Rare',
    was: 2799,
    price: 2499,
    popular: true,
    specs: ['Intel Core i9-14900F', 'GeForce RTX 4080 Super · 16GB', '32GB DDR5 · 2TB SSD'],
    bestFor: ['4K AAA gaming', 'Streaming'],
  },
  {
    name: 'Legendary',
    was: 3699,
    price: 3199,
    specs: ['Intel Core i9-14900KF', 'GeForce RTX 4090 · 24GB', '64GB DDR5 · 4TB SSD'],
    bestFor: ['4K at max settings', 'Streaming', 'Video editing'],
  },
]

export function Builds() {
  return (
    <Reveal id="builds" className="px-4 py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <div data-reveal className="flex flex-col gap-2">
          <p className="text-sm text-primary">Ready solutions</p>
          <h2 className="font-display text-2xl font-bold uppercase text-balance sm:text-4xl md:text-5xl">Our Recommendations</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              data-reveal
              className={`relative flex flex-col gap-6 rounded-3xl border p-6 ${
                tier.popular ? 'border-primary/60 bg-secondary' : 'bg-card'
              }`}
            >
              {tier.popular ? (
                <span className="absolute right-6 top-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase text-primary-foreground">
                  Popular
                </span>
              ) : null}
              <div className="relative h-44">
                <Image src="/images/pc-tower.png" alt={`${tier.name} gaming PC`} fill className="object-contain" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-2xl font-bold uppercase">{tier.name}</h3>
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold">${tier.price.toLocaleString()}</span>
                  <span className="text-sm text-muted-foreground line-through">${tier.was.toLocaleString()}</span>
                </p>
              </div>
              <ul className="flex flex-col divide-y text-sm text-muted-foreground">
                {tier.specs.map((spec) => (
                  <li key={spec} className="py-2.5">
                    {spec}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider">Best for</p>
                <ul className="flex flex-wrap gap-2">
                  {tier.bestFor.map((use) => (
                    <li key={use} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
                      {use}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
