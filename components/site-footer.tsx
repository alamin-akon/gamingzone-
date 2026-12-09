'use client'

import { useState } from 'react'
import { Box } from 'lucide-react'
import { Reveal } from './reveal'

export function SiteFooter() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <Reveal as="footer" className="px-4 pb-8 pt-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <div data-reveal className="flex flex-col gap-6 rounded-3xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-12">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-3xl font-bold uppercase md:text-4xl text-balance">Get drops before anyone else</h2>
            <p className="leading-relaxed text-primary-foreground/80">Early access to new releases, restocks and member pricing.</p>
          </div>
          {subscribed ? (
            <p className="font-semibold" role="status">
              You&apos;re on the list.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSubscribed(true)
              }}
              className="flex w-full gap-2 md:w-auto"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@email.com"
                className="w-full min-w-0 rounded-xl bg-primary-foreground px-4 py-3 text-foreground outline-none placeholder:text-muted-foreground md:w-72"
              />
              <button type="submit" className="rounded-xl border border-primary-foreground px-5 py-3 font-semibold">
                Subscribe
              </button>
            </form>
          )}
        </div>

        <div className="flex flex-col justify-between gap-6 border-t pt-8 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-2 text-foreground">
            <Box className="size-5 text-primary" aria-hidden="true" />
            <span className="font-display font-bold tracking-widest">VOLTCORE</span>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-6">
            <a href="#products" className="hover:text-foreground">Shop</a>
            <a href="#builds" className="hover:text-foreground">Builds</a>
            <a href="#configure" className="hover:text-foreground">Configure</a>
            <a href="#top" className="hover:text-foreground">Support</a>
          </nav>
          <p>© 2026 VOLTCORE Hardware</p>
        </div>
      </div>
    </Reveal>
  )
}
