import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

/**
 * Inner-page banner – same navy/orange theme and type scale as the home hero.
 */
function PageHero({ eyebrow, title, highlight, subtitle, image }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/95 to-navy/80" />
      <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-orange/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/60">
          <Link to="/" className="inline-flex items-center gap-1 transition hover:text-brand-orange">
            <Home className="h-3.5 w-3.5" />
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-white/90">{eyebrow || title}</span>
        </nav>

        <p className="mt-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
          <span className="h-0.5 w-8 bg-brand-orange" />
          {eyebrow}
        </p>

        <h1 className="mt-3 max-w-3xl text-2xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem]">
          {title} {highlight && <span className="text-brand-orange">{highlight}</span>}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}

export default PageHero
