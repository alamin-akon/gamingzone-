import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function SiteFooter() {
  return <footer className="border-t bg-card px-4 pt-16 text-foreground md:pt-20"><div className="mx-auto flex max-w-7xl flex-col gap-10">
    <div className="flex flex-col justify-between gap-12 lg:flex-row"><div className="flex max-w-xl flex-col items-start gap-6"><h2 className="font-display text-balance text-4xl font-bold uppercase leading-tight md:text-6xl">Ready for your<br />next level<span className="text-primary">.</span></h2><Link href="/contact" className="inline-flex items-center gap-3 rounded-lg border bg-secondary px-4 py-3 text-sm font-semibold hover:text-primary">Get in touch <span className="rounded-md bg-primary p-1 text-primary-foreground"><ArrowUpRight className="size-4" /></span></Link></div>
      <div className="grid grid-cols-2 gap-x-12 gap-y-8 sm:gap-x-20"><FooterColumn title="Explore" links={[["All products", "/collections"], ["Custom builds", "/#builds"], ["Configure", "/#configure"]]} /><FooterColumn title="Company" links={[["About", "/about"], ["Contact", "/contact"]]} /><FooterColumn title="Your setup" links={[["Wishlist", "/wishlist"], ["Compare", "/compare"], ["Cart", "/cart"]]} /><FooterColumn title="Helpful links" links={[["Store policies", "/policy"], ["Account", "/login"]]} /></div>
    </div>
    <div className="flex flex-wrap justify-between gap-4 border-t pt-5 text-sm text-muted-foreground"><p>© 2026 VOLTCORE Hardware</p><p>Built for the game.</p><Link href="/policy" className="hover:text-primary">Store policies</Link></div>
    <div className="flex min-h-36 items-end justify-between gap-4 overflow-hidden border-y border-border/70 bg-secondary px-4 py-5 sm:min-h-48 sm:px-8 md:min-h-56"><span aria-hidden="true" className="font-display text-[16vw] font-bold leading-[0.8] tracking-tighter text-foreground sm:text-[13vw] lg:text-[11rem]">VOLTCORE</span><span className="hidden pb-1 text-right text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:block">Hardware for<br />the next level</span></div>
  </div></footer>
}
function FooterColumn({ title, links }: { title: string; links: string[][] }) { return <div className="flex flex-col gap-3"><h3 className="text-sm font-semibold">{title}</h3><div className="flex flex-col gap-2">{links.map(([label, href]) => <Link key={href} href={href} className="text-sm text-muted-foreground hover:text-primary">{label}</Link>)}</div></div> }
