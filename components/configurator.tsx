'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Cpu, HardDrive, MemoryStick, MonitorPlay, Plus } from 'lucide-react'
import { useCart } from './cart-context'
import { Reveal } from './reveal'

const BASE_PRICE = 1499

const groups = [
  {
    key: 'cpu',
    label: 'Processor',
    icon: Cpu,
    options: [
      { name: 'Core i7-14700KF', price: 0, fps: 0 },
      { name: 'Core i9-14900F', price: 120, fps: 6 },
      { name: 'Core i9-14900KF', price: 220, fps: 10 },
    ],
  },
  {
    key: 'gpu',
    label: 'Graphics',
    icon: MonitorPlay,
    options: [
      { name: 'RTX 4070 Super', price: 0, fps: 0 },
      { name: 'RTX 4080 Super', price: 450, fps: 28 },
      { name: 'RTX 4090', price: 1100, fps: 52 },
    ],
  },
  {
    key: 'ram',
    label: 'Memory',
    icon: MemoryStick,
    options: [
      { name: '32GB DDR5', price: 0, fps: 0 },
      { name: '64GB DDR5', price: 160, fps: 3 },
    ],
  },
  {
    key: 'ssd',
    label: 'Storage',
    icon: HardDrive,
    options: [
      { name: '1TB NVMe', price: 0, fps: 0 },
      { name: '2TB NVMe', price: 90, fps: 0 },
      { name: '4TB NVMe', price: 240, fps: 0 },
    ],
  },
] as const

export function Configurator() {
  const { addToCart } = useCart()
  const [selection, setSelection] = useState<Record<string, number>>({ cpu: 1, gpu: 1, ram: 0, ssd: 1 })
  const priceRef = useRef<HTMLSpanElement>(null)
  const fpsRef = useRef<HTMLSpanElement>(null)

  const total = groups.reduce((sum, g) => sum + g.options[selection[g.key]].price, BASE_PRICE)
  const fps = groups.reduce((sum, g) => sum + g.options[selection[g.key]].fps, 72)

  useGSAP(
    () => {
      const counter = { price: Number(priceRef.current?.dataset.value ?? total), fps: Number(fpsRef.current?.dataset.value ?? fps) }
      gsap.to(counter, {
        price: total,
        fps,
        duration: 0.6,
        ease: 'power2.out',
        onUpdate: () => {
          if (priceRef.current) priceRef.current.textContent = `$${Math.round(counter.price).toLocaleString()}`
          if (fpsRef.current) fpsRef.current.textContent = String(Math.round(counter.fps))
        },
      })
      if (priceRef.current) priceRef.current.dataset.value = String(total)
      if (fpsRef.current) fpsRef.current.dataset.value = String(fps)
    },
    { dependencies: [total, fps] },
  )

  return (
    <Reveal id="configure" className="px-4 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-5">
        <div data-reveal className="relative flex min-h-96 flex-col justify-between overflow-hidden rounded-3xl border bg-card p-6 lg:col-span-3">
          <div className="relative z-10 flex flex-col gap-2">
            <p className="text-sm text-primary">Build your own PC</p>
            <h2 className="font-display text-5xl font-bold uppercase md:text-6xl">Aurora V1</h2>
          </div>
          <div data-parallax className="absolute inset-0">
            <Image src="/images/pc-tower.png" alt="Custom Aurora V1 gaming PC" fill className="object-contain p-10 lg:p-16" />
          </div>
          <div className="relative z-10 flex items-end justify-between gap-4">
            <div className="rounded-2xl border bg-background/70 p-4 backdrop-blur">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Est. 4K FPS</p>
              <p className="font-display text-4xl font-bold text-primary">
                <span ref={fpsRef}>{fps}</span>
              </p>
            </div>
            <div className="flex flex-col items-end gap-2 text-right">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Ships in 5–7 days</p>
              <p className="font-display text-3xl font-bold">
                <span ref={priceRef} aria-live="polite">
                  ${total.toLocaleString()}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div data-reveal className="flex flex-col gap-5 rounded-3xl border bg-card p-6 lg:col-span-2">
          {groups.map((group) => (
            <fieldset key={group.key} className="flex flex-col gap-2">
              <legend className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                <group.icon className="size-4 text-primary" aria-hidden="true" />
                {group.label}
              </legend>
              <div className="grid gap-2">
                {group.options.map((option, index) => {
                  const checked = selection[group.key] === index
                  return (
                    <label
                      key={option.name}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                        checked ? 'border-primary bg-primary/10' : 'hover:bg-secondary'
                      }`}
                    >
                      <input
                        type="radio"
                        name={group.key}
                        checked={checked}
                        onChange={() => setSelection((s) => ({ ...s, [group.key]: index }))}
                        className="sr-only"
                      />
                      <span>{option.name}</span>
                      <span className="text-muted-foreground">+${option.price}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          ))}
          <button
            type="button"
            onClick={() => addToCart('aurora-v1')}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary py-3.5 font-semibold uppercase tracking-wider text-primary-foreground transition-transform active:scale-95"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add to Cart
          </button>
        </div>
      </div>
    </Reveal>
  )
}
