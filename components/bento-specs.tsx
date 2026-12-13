import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'

export function BentoSpecs() {
  return (
    <Reveal id="specs" className="px-4 py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-primary">Architecture</p>
            <h2 className="font-display text-2xl font-bold uppercase text-balance sm:text-4xl md:text-5xl">Another Masterpiece</h2>
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Third-gen RT cores, fourth-gen Tensor cores and a vapor chamber that keeps it whisper quiet under load.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-4 md:grid-rows-2">
          <article
            data-reveal
            className="relative flex min-h-80 flex-col justify-between overflow-hidden rounded-3xl border bg-card p-6 md:col-span-2 md:row-span-2"
          >
            <div className="relative z-10 flex flex-col gap-1">
              <p className="text-primary">GeForce</p>
              <h3 className="font-display text-4xl font-bold md:text-5xl">RTX 4080 Super</h3>
            </div>
            <div data-parallax className="absolute inset-x-0 bottom-0 top-1/4">
              <Image src="/images/gpu.png" alt="RTX 4080 Super graphics card with twin fans" fill className="object-contain" />
            </div>
            <a
              href="#products"
              className="relative z-10 w-fit rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground"
            >
              Shop Now
            </a>
          </article>

          <SpecCard title="Fraction of the Power Consumption" label="Average Gaming" value="0.76" />
          <SpecCard title="Standard Memory Configuration" label="Memory Specs" value="24 GB GDDR6X" />

          <article
            data-reveal
            className="relative flex min-h-56 flex-col justify-end overflow-hidden rounded-3xl border bg-card p-6 md:col-span-2"
          >
            <Image
              src="/images/pc-tower.png"
              alt=""
              fill
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" aria-hidden="true" />
            <p className="relative font-display text-2xl font-semibold md:text-3xl text-balance">
              Brings an enormous leap in performance
            </p>
          </article>
        </div>
      </div>
    </Reveal>
  )
}

function SpecCard({ title, label, value }: { title: string; label: string; value: string }) {
  return (
    <article data-reveal className="flex min-h-56 flex-col justify-between gap-6 rounded-3xl border bg-card p-6">
      <h3 className="text-lg font-medium leading-snug text-balance">{title}</h3>
      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          {label}
          <span className="flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary">
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </span>
        </p>
        <p className="font-display text-3xl font-bold text-primary">{value}</p>
      </div>
    </article>
  )
}
