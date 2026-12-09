import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, CheckCircle2, Layers, ShieldCheck } from 'lucide-react'

import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import ContactCTA from '../components/home/ContactCTA'
import controlPanelImg from '../assets/images/control-panel.jpg'
import { PRODUCTS, PRODUCT_STRENGTH } from '../data/products'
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
  const { items: allProducts } = useContentList('/products', PRODUCTS)

  const categories = [
    'All',
    ...Array.from(new Set(allProducts.map((product) => product.category).filter(Boolean))),
  ]
  const products =
    active === 'All'
      ? allProducts
      : allProducts.filter((product) => product.category === active)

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
              subtitle="Every product is selected or manufactured for reliable operation in demanding site conditions."
            />
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark md:self-auto"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Category filters */}
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${active === category
                    ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30'
                    : 'bg-section text-navy/70 hover:bg-brand-orange/10 hover:text-brand-orange'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.title}
                className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-navy/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-navy/25" />
                  <span className="absolute left-3 top-3 rounded bg-brand-orange px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                    {product.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-bold leading-snug text-navy">{product.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-navy/65">
                    {product.description}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-[13px] text-navy/70">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange"
                  >
                    Enquire Now
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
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
              to="/services/control-panel-manufacturing"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-md border-2 border-white/40 px-5 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-navy md:self-auto"
            >
              Panel Manufacturing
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
