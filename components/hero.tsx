'use client'

import dynamic from 'next/dynamic'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

const GpuScene = dynamic(() => import('./gpu-scene'), { ssr: false })

gsap.registerPlugin(useGSAP)

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
        tl.from('[data-hero-line]', { yPercent: 110, duration: 1.1, stagger: 0.12 })
          .from('[data-hero-fade]', { opacity: 0, y: 24, duration: 0.8, stagger: 0.1 }, '-=0.6')
          .from('[data-hero-canvas]', { opacity: 0, scale: 0.9, duration: 1.4 }, 0.2)
          .from('[data-hero-stat]', { opacity: 0, y: 40, duration: 0.8, stagger: 0.12 }, '-=0.8')
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="top" className="relative overflow-hidden px-4 pb-16 pt-28 md:pt-32">
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-6 lg:grid-cols-12">
        <div className="relative flex flex-col justify-between gap-10 rounded-3xl border bg-card p-6 md:p-10 lg:col-span-12 lg:min-h-[640px]">
          <div className="relative z-10 flex flex-col gap-4 lg:max-w-xl">
            <p data-hero-fade className="flex items-center gap-2 text-sm text-primary">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              New release — Ada Lovelace architecture
            </p>
            <h1 className="font-display text-6xl font-bold uppercase leading-none tracking-tight md:text-8xl">
              <span className="block overflow-hidden">
                <span data-hero-line className="block text-3xl font-medium normal-case text-muted-foreground md:text-5xl">
                  GeForce
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-hero-line className="block">
                  RTX 4090
                </span>
              </span>
            </h1>
            <p data-hero-fade className="max-w-md leading-relaxed text-muted-foreground text-pretty">
              Brings an enormous leap in performance, efficiency and AI-powered graphics. Drag your cursor to inspect every
              detail.
            </p>
            <div data-hero-fade className="flex flex-wrap gap-3">
              <a
                href="#products"
                className="rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Shop Now
              </a>
              <a
                href="#configure"
                className="rounded-xl border px-6 py-3 font-semibold transition-colors hover:bg-secondary"
              >
                Build your PC
              </a>
            </div>
          </div>

          <div data-hero-canvas className="h-80 w-full md:h-[28rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-2/3">
            <GpuScene />
          </div>

          <div className="pointer-events-none relative z-10 flex flex-col gap-4 *:pointer-events-auto md:flex-row md:items-end md:justify-between">
            <a
              href="#specs"
              data-hero-fade
              className="flex size-20 flex-col items-center justify-center gap-1 rounded-full border text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Scroll
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <div className="grid grid-cols-2 gap-3 md:w-96">
              <Stat label="Average Gaming" sub="Fraction of the power consumption" value="0.76" />
              <Stat label="DLSS 3" sub="Max FPS, max quality" value="102" highlight />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ label, sub, value, highlight }: { label: string; sub: string; value: string; highlight?: boolean }) {
  return (
    <div
      data-hero-stat
      className={`flex flex-col gap-4 rounded-2xl p-4 backdrop-blur ${
        highlight ? 'bg-primary text-primary-foreground' : 'border bg-secondary/80'
      }`}
    >
      <p className={`text-xs leading-relaxed ${highlight ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>{sub}</p>
      <div className="flex items-center gap-1 text-xs font-medium">
        {label}
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </div>
      <p className="font-display text-4xl font-bold leading-none">{value}</p>
    </div>
  )
}
