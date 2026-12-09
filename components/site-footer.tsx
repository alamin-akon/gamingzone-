import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function SiteFooter() {
  return <footer className="border-t bg-card px-4 pt-16 text-foreground md:pt-20"><div className="mx-auto flex max-w-7xl flex-col gap-10">
    <div className="flex flex-col justify-between gap-12 lg:flex-row"><div className="flex max-w-xl flex-col items-start gap-6"><h2 className="font-display text-balance text-4xl font-bold uppercase leading-tight md:text-6xl">Ready for your<br />next level<span className="text-primary">.</span></h2><Link href="/contact" className="inline-flex items-center gap-3 rounded-lg border bg-secondary px-4 py-3 text-sm font-semibold hover:text-primary">Get in touch <span className="rounded-md bg-primary p-1 text-primary-foreground"><ArrowUpRight className="size-4" /></span></Link></div>
      <div className="grid grid-cols-2 gap-x-12 gap-y-8 sm:gap-x-20"><FooterColumn title="Explore" links={[["All products", "/collections"], ["Custom builds", "/#builds"], ["Configure", "/#configure"]]} /><FooterColumn title="Company" links={[["About", "/about"], ["Contact", "/contact"]]} /><FooterColumn title="Your setup" links={[["Wishlist", "/wishlist"], ["Compare", "/compare"], ["Cart", "/cart"]]} /><FooterColumn title="Helpful links" links={[["Store policies", "/policy"], ["Account", "/login"]]} /></div>
    </div>
    <div className="flex flex-wrap justify-between gap-4 border-t pt-5 text-sm text-muted-foreground"><p>© 2026 VOLTCORE Hardware</p><p>Built for the game.</p><Link href="/policy" className="hover:text-primary">Store policies</Link></div>
    <div className="relative flex min-h-36 items-end overflow-hidden bg-secondary px-3 sm:min-h-56 md:min-h-72" style={{ backgroundImage: 'linear-gradient(90deg, rgba(10,12,8,.18), rgba(10,12,8,.55)), url(/images/gpu.png)', backgroundSize: 'cover', backgroundPosition: 'center 48%' }}><span aria-hidden="true" className="translate-y-4 font-display text-[20vw] font-bold leading-none tracking-tighter text-foreground/90 sm:translate-y-6 lg:text-[15rem]">VOLTCORE</span></div>
  </div></footer>
}
function FooterColumn({ title, links }: { title: string; links: string[][] }) { return <div className="flex flex-col gap-3"><h3 className="text-sm font-semibold">{title}</h3><div className="flex flex-col gap-2">{links.map(([label, href]) => <Link key={href} href={href} className="text-sm text-muted-foreground hover:text-primary">{label}</Link>)}</div></div> }
