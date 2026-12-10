import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Layers,
  Search,
  ShieldCheck,
} from 'lucide-react'

import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import ShowcaseImage from '../components/common/ShowcaseImage'
import ContactCTA from '../components/home/ContactCTA'
import controlPanelImg from '../assets/images/control-panel.jpg'
import { PRODUCTS, PRODUCT_STRENGTH, getProductSlug } from '../data/products'
import { useContentList } from '../hooks/useContent'

const PANEL_BENEFITS = [
  {
    title: 'Good quality materials',
    text: 'Panels are made with quality materials in accordance with industrial standards and the latest technology.',
  },
  {
    title: 'Weather-proof casing',
    text: 'Strong galvanized stainless steel casing that is durable, efficient and highly functional.',
  },
  {
    title: 'Trouble-free operation',
    text: 'Designed for high performance, less maintenance and low power consumption.',
  },
  {
    title: 'Strict quality checks',
    text: 'Stringent checks required by telecom, electrical and electronics industries are followed.',
  },
]

function Products() {
  const [active, setActive] = useState('All')
  const [search, setSearch] = useState('')
  const { items: allProducts } = useContentList('/products', PRODUCTS)

  const categories = useMemo(
    () => [
      'All',
      ...Array.from(new Set(allProducts.map((product) => product.category).filter(Boolean))),
    ],
    [allProducts],
  )

  const counts = useMemo(() => {
    const map = { All: allProducts.length }
    for (const product of allProducts) {
      if (product.category) map[product.category] = (map[product.category] || 0) + 1
    }
    return map
  }, [allProducts])

  const products = useMemo(() => {
    const term = search.trim().toLowerCase()
    return allProducts.filter((product) => {
      const matchesCat = active === 'All' || product.category === active
      const matchesSearch =
        !term ||
        [product.title, product.description, product.category, ...(product.features || [])].some(
          (val) => String(val || '').toLowerCase().includes(term),
        )
      return matchesCat && matchesSearch
    })
  }, [allProducts, active, search])

  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="Control Panels, Poles"
        highlight="& Lighting Solutions"
        subtitle="Manufactured in-house and supplied across Pune – APFC, AMF, PCC, MCC, VFD and synchronizing panels, feeder pillars, street light poles, high masts and more."
        image={controlPanelImg}
      />

      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              eyebrow="Product Range"
              title="Built for Industrial"
              highlight="Performance"
              subtitle="Every product is engineered and tested for reliable operation in demanding site conditions."
            />
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark md:self-auto"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Filters & Search */}
          <div className="mt-7 flex flex-col gap-3 rounded-2xl bg-section/70 p-4 ring-1 ring-navy/5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActive(category)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                    active === category
                      ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30'
                      : 'bg-white text-navy/75 ring-1 ring-navy/10 hover:bg-brand-orange/10 hover:text-brand-orange'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active === category ? 'bg-white/20 text-white' : 'bg-section text-navy/55'
                    }`}
                  >
                    {counts[category] || 0}
                  </span>
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products…"
                className="w-full rounded-full border border-navy/10 bg-white py-2 pl-9 pr-4 text-xs text-navy placeholder:text-navy/40 focus:border-brand-orange focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          {products.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-navy/15 bg-section/50 p-10 text-center">
              <p className="font-semibold text-navy">No matching products found.</p>
              <button
                type="button"
                onClick={() => {
                  setActive('All')
                  setSearch('')
                }}
                className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-brand-orange px-4 py-2 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => {
                const slug = getProductSlug(product)
                const detailsUrl = `/products/${slug}`

                return (
                  <article
                    key={product._id || product.title}
                    className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
                  >
                    <Link to={detailsUrl} className="block p-3 pb-0">
                      <ShowcaseImage
                        src={product.image}
                        alt={product.title}
                        containerClass="h-52"
                        className="rounded-xl border border-navy/5"
                        hoverZoom
                      >
                        <span className="absolute left-3 top-3 rounded-md bg-brand-orange px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm">
                          {product.category}
                        </span>
                      </ShowcaseImage>
                    </Link>

                    <div className="flex flex-1 flex-col p-5">
                      <Link to={detailsUrl}>
                        <h3 className="text-lg font-bold leading-snug text-navy transition group-hover:text-brand-orange">
                          {product.title}
                        </h3>
                      </Link>
                      <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-navy/65">
                        {product.description}
                      </p>

                      {product.features?.length > 0 && (
                        <ul className="mt-4 space-y-1.5 border-t border-navy/5 pt-3.5">
                          {product.features.slice(0, 3).map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-[13px] text-navy/75"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-5 flex items-center justify-between border-t border-navy/5 pt-4">
                        <Link
                          to={detailsUrl}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-navy transition hover:text-brand-orange"
                        >
                          View Details
                          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                        </Link>
                        <Link
                          to="/contact"
                          className="rounded-md bg-brand-orange/10 px-3 py-1.5 text-xs font-semibold text-brand-orange transition hover:bg-brand-orange hover:text-white"
                        >
                          Enquire Now
                        </Link>
                      </div>
                    </div>

                    <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand-orange transition-all duration-500 group-hover:w-full" />
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Product strength */}
      <section className="bg-section py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="Brief Product Strength"
            title="A Wide Range of"
            highlight="Panels & Equipment"
            align="center"
            subtitle="Standard and custom-built products for industries, townships, infrastructure and public lighting."
          />
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {PRODUCT_STRENGTH.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-navy/70 shadow-sm ring-1 ring-navy/5 sm:text-sm"
              >
                <Layers className="h-4 w-4 text-brand-orange" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Why our panels */}
      <section className="relative isolate overflow-hidden bg-navy py-10 text-white md:py-14">
        <div className="absolute -right-32 top-1/4 -z-10 h-72 w-72 rounded-full bg-brand-orange/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              eyebrow="Why Our Panels"
              title="Quality That Shows"
              highlight="on Site"
              light
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-md border-2 border-white/40 px-5 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-navy md:self-auto"
            >
              Explore Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {PANEL_BENEFITS.map((benefit, index) => (
              <div
                key={benefit.title}
                className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-orange text-base font-extrabold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="flex items-center gap-2 font-bold">
                    <ShieldCheck className="h-4 w-4 text-brand-orange" />
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/65">{benefit.text}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 flex items-center gap-2 text-sm text-white/60">
            <BadgeCheck className="h-4 w-4 text-brand-orange" />
            All products are available in standard and custom configurations as per site requirement.
          </p>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}

export default Products
