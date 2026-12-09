'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { useCart } from './cart-context'
import { Reveal } from './reveal'

const categories = ['All', 'GPUs', 'PCs', 'Peripherals', 'Monitors'] as const
type Category = (typeof categories)[number]

const products: {
  id: string
  name: string
  category: Exclude<Category, 'All'>
  price: number
  rating: number
  reviews: number
  blurb: string
  image: string
}[] = [
  { id: 'rtx-4090', name: 'GeForce RTX 4090', category: 'GPUs', price: 1599, rating: 5, reviews: 412, blurb: '24GB GDDR6X, DLSS 3', image: '/images/gpu.png' },
  { id: 'zenith-x1', name: 'Zenith X1 Tower', category: 'PCs', price: 4500, rating: 5, reviews: 128, blurb: 'i9-14900K, RTX 4090, 64GB', image: '/images/pc-tower.png' },
  { id: 'vision-34', name: 'Vision 34" Ultrawide', category: 'Monitors', price: 899, rating: 4, reviews: 86, blurb: '240Hz OLED, 0.03ms', image: '/images/monitor.png' },
  { id: 'mx-pro', name: 'MX Pro Keyboard', category: 'Peripherals', price: 129, rating: 5, reviews: 305, blurb: 'Hot-swap, 8K polling', image: '/images/keyboard.png' },
  { id: 'viper-elite', name: 'Viper Elite Mouse', category: 'Peripherals', price: 89, rating: 4, reviews: 214, blurb: '54g, 30K DPI sensor', image: '/images/mouse.png' },
  { id: 'sound-x1', name: 'Sound X1 Headset', category: 'Peripherals', price: 149, rating: 4, reviews: 178, blurb: 'Spatial audio, 70h battery', image: '/images/headset.png' },
]

export function Products() {
  const [active, setActive] = useState<Category>('All')
  const grid = useRef<HTMLDivElement>(null)
  const visible = active === 'All' ? products : products.filter((p) => p.category === active)

  useGSAP(
    () => {
      gsap.fromTo(
        '[data-card]',
        { opacity: 0, y: 30, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' },
      )
    },
    { scope: grid, dependencies: [active] },
  )

  return (
    <Reveal id="products" className="px-4 py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-4xl font-bold uppercase md:text-5xl">
            Featured <span className="text-primary">Products</span>
          </h2>
          <div role="tablist" aria-label="Filter products" className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  active === cat ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div ref={grid} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </Reveal>
  )
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  const { addToCart, toggleWishlist, wishlist } = useCart()
  const [added, setAdded] = useState(false)
  const liked = wishlist.has(product.id)

  return (
    <article data-card className="group flex flex-col overflow-hidden rounded-3xl border bg-card">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={liked}
          aria-label={liked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-background/70 backdrop-blur transition-colors hover:bg-background"
        >
          <Heart className={`size-5 ${liked ? 'fill-primary text-primary' : ''}`} aria-hidden="true" />
        </button>
        <span className="absolute left-3 top-3 rounded-full bg-background/70 px-3 py-1 text-xs uppercase tracking-wider backdrop-blur">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-xl font-semibold">{product.name}</h3>
            <p className="text-sm text-muted-foreground">{product.blurb}</p>
          </div>
          <p className="font-display text-xl font-bold text-primary">${product.price.toLocaleString()}</p>
        </div>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <span className="sr-only">Rated {product.rating} out of 5</span>
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              className={`size-3.5 ${i < product.rating ? 'fill-primary text-primary' : 'text-muted-foreground/40'}`}
              aria-hidden="true"
            />
          ))}
          <span className="ml-1">({product.reviews})</span>
        </div>
        <button
          type="button"
          onClick={() => {
            addToCart(product.id)
            setAdded(true)
            setTimeout(() => setAdded(false), 1400)
          }}
          className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-primary py-3 font-semibold text-primary-foreground transition-transform active:scale-95"
        >
          {added ? 'Added!' : 'Add to Cart'}
          <ShoppingBag className="size-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
