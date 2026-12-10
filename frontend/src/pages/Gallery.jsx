import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'

import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import ContactCTA from '../components/home/ContactCTA'
import heroImg from '../assets/images/project-high-mast-install.jpg'
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery'

function Gallery() {
  const [active, setActive] = useState('All')
  const [selectedIndex, setSelectedIndex] = useState(null)

  const items =
    active === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === active)

  const selected = selectedIndex !== null ? items[selectedIndex] : null

  useEffect(() => {
    if (selectedIndex === null) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedIndex(null)
      if (event.key === 'ArrowRight') {
        setSelectedIndex((idx) => (idx + 1) % items.length)
      }
      if (event.key === 'ArrowLeft') {
        setSelectedIndex((idx) => (idx - 1 + items.length) % items.length)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, items.length])

  const changeCategory = (category) => {
    setSelectedIndex(null)
    setActive(category)
  }

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Project"
        highlight="Gallery"
        subtitle="Explore our control panel manufacturing, DG set commissioning, street lighting, high mast installations and turnkey HT/LT work across Maharashtra."
        image={heroImg}
      />

      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="Our Work"
            title="Projects Across"
            highlight="Maharashtra"
            subtitle="Browse site installations, fabricated panels, lighting infrastructure and electrical equipment."
          />

          <div className="mt-6 flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => changeCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active === category
                    ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30'
                    : 'bg-section text-navy/70 hover:bg-brand-orange/10 hover:text-brand-orange'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <button
                key={item.file}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group relative block overflow-hidden rounded-xl text-left focus:outline-none focus:ring-2 focus:ring-brand-orange"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-64"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent opacity-85 transition group-hover:opacity-100" />

                <span className="absolute right-3 top-3 flex h-9 w-9 -translate-y-2 items-center justify-center rounded-full bg-white text-navy opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:bg-brand-orange group-hover:text-white group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="inline-block rounded bg-brand-orange px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                    {item.tag}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-brand-orange"
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  setSelectedIndex((idx) => (idx - 1 + items.length) % items.length)
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-brand-orange sm:left-6"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  setSelectedIndex((idx) => (idx + 1) % items.length)
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-brand-orange sm:right-6"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl bg-navy shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[75vh] w-full object-contain bg-black/40"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-orange">
                  {selected.tag}
                </p>
                <h3 className="text-base font-bold">{selected.title}</h3>
              </div>
              <span className="text-xs text-white/60">
                {selectedIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}

      <ContactCTA />
    </>
  )
}

export default Gallery
