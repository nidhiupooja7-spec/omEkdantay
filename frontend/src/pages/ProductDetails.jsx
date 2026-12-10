import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  Factory,
  Home,
  Package,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react'

import SectionTitle from '../components/common/SectionTitle'
import ShowcaseImage from '../components/common/ShowcaseImage'
import ContactCTA from '../components/home/ContactCTA'
import { PRODUCTS, getProductSlug, slugifyProduct } from '../data/products'
import { useContentList } from '../hooks/useContent'
import NotFound from './NotFound'

const QUALITY_ASSURANCE =
  'Every unit from OM Ekdantay Electricals is fabricated using quality-approved raw materials and switchgear components, tested on load and safety parameters prior to dispatch, and engineered for long service life, minimal maintenance, and reliable field performance.'

const SECTORS = [
  {
    icon: Factory,
    title: 'Industrial Manufacturing',
    text: 'Factories, assembly lines, process plants, and workshops needing dependable power control and motor protection.',
  },
  {
    icon: Building2,
    title: 'Commercial & Townships',
    text: 'IT parks, hospitals, residential complexes, and commercial buildings requiring safe LT distribution and backup switching.',
  },
  {
    icon: Zap,
    title: 'Highways & Utilities',
    text: 'NHAI corridors, toll plazas, municipal street lighting, and MSEB-compliant substations built for outdoor durability.',
  },
]

const PRODUCT_SPECS = [
  { parameter: 'Rated Voltage', value: '415V LT / up to 11kV HT', notes: 'As per application & load' },
  { parameter: 'Enclosure', value: 'IP42 / IP54 / IP65 CRCA / GI', notes: 'Powder-coated / galvanized weather-proof' },
  { parameter: 'Busbar System', value: 'EC Grade Copper / Aluminum', notes: 'Sized for fault level & thermal stability' },
  { parameter: 'Standards', value: 'IS / IEC Compliant', notes: 'Factory tested prior to dispatch' },
  { parameter: 'Configuration', value: 'Standard & Custom Built', notes: 'Tailored to site drawings & BOQ' },
  { parameter: 'Support', value: '12 Months + AMC Options', notes: 'Commissioning & maintenance support' },
]

function ProductDetails() {
  const { slug } = useParams()
  const { items: allProducts, loading } = useContentList('/products', PRODUCTS)

  const product = allProducts.find(
    (item) =>
      getProductSlug(item) === slug ||
      slugifyProduct(item.title) === slug ||
      item._id === slug,
  )

  if (!product && !loading) return <NotFound />
  if (!product) return null

  const currentIndex = allProducts.findIndex((item) => getProductSlug(item) === getProductSlug(product))
  const sameCategory = allProducts.filter(
    (item) => item.category === product.category && getProductSlug(item) !== getProductSlug(product),
  )
  const fallbackRelated = allProducts.filter(
    (item) => getProductSlug(item) !== getProductSlug(product),
  )
  const relatedProducts = (sameCategory.length >= 3 ? sameCategory : [...sameCategory, ...fallbackRelated])
    .filter((item, idx, arr) => arr.findIndex((x) => x.title === item.title) === idx)
    .slice(0, 3)

  return (
    <>
      {/* Clean Navy Hero */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:24px_24px] opacity-50" />
        <div className="absolute -right-28 -top-28 -z-10 h-80 w-80 rounded-full bg-brand-orange/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 -z-10 h-64 w-64 rounded-full bg-brand-orange/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/60">
            <Link to="/" className="inline-flex items-center gap-1 transition hover:text-brand-orange">
              <Home className="h-3.5 w-3.5" />
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/products" className="transition hover:text-brand-orange">
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white/95">{product.title}</span>
          </nav>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-orange/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">
            <Package className="h-3.5 w-3.5" />
            {product.category}
          </div>

          <h1 className="mt-3 max-w-3xl text-2xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem]">
            {product.title}
          </h1>

          {product.description && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
              {product.description}
            </p>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+919890949777"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-brand-orange hover:text-brand-orange"
            >
              <Phone className="h-4 w-4 text-brand-orange" />
              +91 98909 49777
            </a>
          </div>
        </div>
      </section>

      {/* Product Overview & Sharp Showcase Split */}
      <section className="bg-section py-10 md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ShowcaseImage
              src={product.image}
              alt={product.title}
              className="rounded-2xl border border-navy/10 shadow-xl shadow-navy/10"
            >
              <span className="absolute left-3 top-3 rounded-md bg-brand-orange px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow">
                {product.category}
              </span>
            </ShowcaseImage>

            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-navy/5">
                <Award className="mx-auto h-5 w-5 text-brand-orange" />
                <p className="mt-1.5 text-xs font-bold text-navy">In-House</p>
                <p className="text-[11px] text-navy/55">Fabricated</p>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-navy/5">
                <ShieldCheck className="mx-auto h-5 w-5 text-brand-orange" />
                <p className="mt-1.5 text-xs font-bold text-navy">IS / IEC</p>
                <p className="text-[11px] text-navy/55">Factory Tested</p>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-navy/5">
                <CheckCircle2 className="mx-auto h-5 w-5 text-brand-orange" />
                <p className="mt-1.5 text-xs font-bold text-navy">Custom</p>
                <p className="text-[11px] text-navy/55">As Per BOQ</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange sm:text-sm">
              <span className="h-0.5 w-7 bg-brand-orange" />
              Product Overview
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
              {product.title}
            </h2>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-navy/75 sm:text-[15px]">
              <p>{product.description}</p>
              <p>{QUALITY_ASSURANCE}</p>
            </div>

            {product.features?.length > 0 && (
              <div className="mt-7">
                <h3 className="text-base font-extrabold text-navy sm:text-lg">Key Features</h3>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {product.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 text-[13px] font-medium text-navy/80 shadow-sm ring-1 ring-navy/5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-navy/10 bg-white p-5">
              <div>
                <h3 className="font-bold text-navy">Need custom sizing or specifications?</h3>
                <p className="mt-0.5 text-xs text-navy/60 sm:text-sm">
                  Share your load details and site drawings for a tailored quotation.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-orange/25 transition hover:bg-brand-orange-dark"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Applications / Sectors */}
      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="Applications"
            title="Built for"
            highlight="Demanding Sites"
            align="center"
            subtitle="Designed for long-term reliability across industrial, commercial, and infrastructure installations."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {SECTORS.map((item) => {
              const CardIcon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-navy/10 bg-section/60 p-6 transition hover:-translate-y-1 hover:border-brand-orange/40 hover:bg-white hover:shadow-lg hover:shadow-navy/5"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
                    <CardIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/65">{item.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="bg-section py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="Technical"
            title="Standard"
            highlight="Build Specifications"
            align="center"
            subtitle="Available in standard and custom configurations as per client and site requirements."
          />

          <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/10">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-navy text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Parameter</th>
                    <th className="px-5 py-3.5 font-semibold">Specification</th>
                    <th className="px-5 py-3.5 font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/10">
                  {PRODUCT_SPECS.map((row) => (
                    <tr key={row.parameter} className="transition hover:bg-section/60">
                      <td className="px-5 py-3.5 font-semibold text-navy">{row.parameter}</td>
                      <td className="px-5 py-3.5 font-medium text-brand-orange">{row.value}</td>
                      <td className="px-5 py-3.5 text-navy/65">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products + Directory */}
      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          {relatedProducts.length > 0 && (
            <>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <SectionTitle
                  eyebrow="Explore More"
                  title="Related"
                  highlight="Products"
                />
                <Link
                  to="/products"
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-md border border-navy/15 px-4 py-2 text-sm font-semibold text-navy transition hover:border-brand-orange hover:text-brand-orange md:self-auto"
                >
                  View All Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-7 grid gap-5 md:grid-cols-3">
                {relatedProducts.map((rel) => (
                  <Link
                    key={rel._id || rel.title}
                    to={`/products/${getProductSlug(rel)}`}
                    className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/10 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10"
                  >
                    <div className="p-3 pb-0">
                      <ShowcaseImage
                        src={rel.image}
                        alt={rel.title}
                        containerClass="h-44"
                        className="rounded-xl border border-navy/5"
                        hoverZoom
                      >
                        <span className="absolute left-2.5 top-2.5 rounded bg-brand-orange px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                          {rel.category}
                        </span>
                      </ShowcaseImage>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-bold text-navy group-hover:text-brand-orange">
                        {rel.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-navy/65">
                        {rel.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange">
                        View Details
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}

          {/* Quick Directory */}
          <div className="mt-12 rounded-2xl bg-section p-6 ring-1 ring-navy/5">
            <h3 className="text-base font-extrabold text-navy">Browse All Products</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {allProducts.map((item, idx) => (
                <Link
                  key={item._id || item.title}
                  to={`/products/${getProductSlug(item)}`}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    idx === currentIndex
                      ? 'bg-brand-orange text-white shadow-sm shadow-brand-orange/30'
                      : 'bg-white text-navy/75 ring-1 ring-navy/10 hover:bg-brand-orange/10 hover:text-brand-orange'
                  }`}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}

export default ProductDetails
