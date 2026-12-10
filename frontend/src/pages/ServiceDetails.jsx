import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  Factory,
  Home,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react'

import SectionTitle from '../components/common/SectionTitle'
import ShowcaseImage from '../components/common/ShowcaseImage'
import ContactCTA from '../components/home/ContactCTA'
import { SERVICES, getService } from '../data/services'
import { useContentItem, useContentList } from '../hooks/useContent'
import NotFound from './NotFound'

const USE_CASES = [
  {
    icon: Factory,
    title: 'Industrial Plants',
    text: 'Manufacturing units, assembly lines, and processing plants requiring reliable motor control and power distribution.',
  },
  {
    icon: Building2,
    title: 'Commercial Buildings',
    text: 'LT switch boards, distribution panels, and power factor correction for malls, hospitals, and office complexes.',
  },
  {
    icon: Zap,
    title: 'Infrastructure & Highways',
    text: 'NHAI-compliant feeder pillars, switching stations, and HT/LT control panels for highway electrification projects.',
  },
]

const SPECIFICATIONS = [
  { parameter: 'Voltage Rating', standard: '415V / 11kV AC', notes: 'As per application' },
  { parameter: 'Enclosure', standard: 'IP42 / IP54 / IP65', notes: 'Mild steel powder-coated, CRCA' },
  { parameter: 'Busbar', standard: 'EC Grade Copper / Aluminum', notes: 'Rated for fault level' },
  { parameter: 'Insulation', standard: 'Class B / Class F', notes: 'As per component rating' },
  { parameter: 'Standards', standard: 'IS / IEC', notes: 'MSEB approved where applicable' },
  { parameter: 'Warranty', standard: '12 months', notes: 'Extendable AMC available' },
]

function ServiceShowcaseImage({ src, alt, Icon, heightClass = 'aspect-[4/3]' }) {
  return (
    <ShowcaseImage
      src={src}
      alt={alt}
      containerClass={heightClass}
      className="rounded-2xl border border-navy/10 shadow-xl shadow-navy/10"
    >
      {Icon && (
        <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange text-white shadow-lg shadow-brand-orange/30">
          <Icon className="h-5 w-5" />
        </span>
      )}
    </ShowcaseImage>
  )
}

function ServiceDetails() {
  const { slug } = useParams()
  const { item: service } = useContentItem('/services', slug, getService(slug))
  const { items: allServices } = useContentList('/services', SERVICES)

  if (!service) return <NotFound />

  const Icon = service.icon || Zap
  const paragraphs = String(service.description || '')
    .split(/\n\s*\n/)
    .map((text) => text.trim())
    .filter(Boolean)

  const currentIndex = allServices.findIndex((item) => item.slug === service.slug)
  const relatedServices =
    allServices.length <= 1
      ? []
      : [
          ...allServices.slice(currentIndex + 1),
          ...allServices.slice(0, Math.max(0, currentIndex)),
        ].slice(0, 3)

  return (
    <>
      {/* Clean Navy Hero without stretched blurry background */}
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
            <Link to="/services" className="transition hover:text-brand-orange">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white/95">{service.title}</span>
          </nav>

          <p className="mt-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange sm:text-sm">
            <span className="h-0.5 w-8 bg-brand-orange" />
            Our Services
          </p>

          <h1 className="mt-3 max-w-3xl text-2xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem]">
            {service.title}
          </h1>

          {service.short && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
              {service.short}
            </p>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
            >
              Get a Quote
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

      {/* Overview & Sharp Image Split */}
      <section className="bg-section py-10 md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange sm:text-sm">
              <span className="h-0.5 w-7 bg-brand-orange" />
              Overview
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
              {service.title}
            </h2>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-navy/75 sm:text-[15px]">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {service.offerings?.length > 0 && (
              <div className="mt-7">
                <h3 className="text-base font-extrabold text-navy sm:text-lg">Applications</h3>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {service.offerings.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 text-[13px] font-medium text-navy/80 shadow-sm ring-1 ring-navy/5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <ServiceShowcaseImage src={service.image} alt={service.title} Icon={Icon} />

            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-navy/5">
                <Award className="mx-auto h-5 w-5 text-brand-orange" />
                <p className="mt-1.5 text-xs font-bold text-navy">30+ Years</p>
                <p className="text-[11px] text-navy/55">Expertise</p>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-navy/5">
                <ShieldCheck className="mx-auto h-5 w-5 text-brand-orange" />
                <p className="mt-1.5 text-xs font-bold text-navy">M.C. 18778</p>
                <p className="text-[11px] text-navy/55">Govt. Licensed</p>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-navy/5">
                <CheckCircle2 className="mx-auto h-5 w-5 text-brand-orange" />
                <p className="mt-1.5 text-xs font-bold text-navy">IS / IEC</p>
                <p className="text-[11px] text-navy/55">Quality Tested</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="Use Cases"
            title="Where It"
            highlight="Performs Best"
            align="center"
            subtitle="Engineered to meet industrial, commercial, and government infrastructure demands across Maharashtra."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {USE_CASES.map((item) => {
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
            highlight="Specifications"
            align="center"
            subtitle="Custom configurations and ratings are available as per project drawings and load requirements."
          />

          <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/10">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-navy text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Parameter</th>
                    <th className="px-5 py-3.5 font-semibold">Standard</th>
                    <th className="px-5 py-3.5 font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/10">
                  {SPECIFICATIONS.map((row) => (
                    <tr key={row.parameter} className="transition hover:bg-section/60">
                      <td className="px-5 py-3.5 font-semibold text-navy">{row.parameter}</td>
                      <td className="px-5 py-3.5 font-medium text-brand-orange">{row.standard}</td>
                      <td className="px-5 py-3.5 text-navy/65">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services + Quick Service Directory */}
      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          {relatedServices.length > 0 && (
            <>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <SectionTitle
                  eyebrow="Explore More"
                  title="Related"
                  highlight="Services"
                />
                <Link
                  to="/services"
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-md border border-navy/15 px-4 py-2 text-sm font-semibold text-navy transition hover:border-brand-orange hover:text-brand-orange md:self-auto"
                >
                  View All Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-7 grid gap-5 md:grid-cols-3">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/services/${rel.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/10 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10"
                  >
                    <div className="p-3 pb-0">
                      <ServiceShowcaseImage
                        src={rel.image}
                        alt={rel.title}
                        heightClass="h-44"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-bold text-navy group-hover:text-brand-orange">
                        {rel.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-navy/65">
                        {rel.short}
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

          {/* Compact All Services Quick Links */}
          <div className="mt-12 rounded-2xl bg-section p-6 ring-1 ring-navy/5">
            <h3 className="text-base font-extrabold text-navy">Browse All Services</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {allServices.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    item.slug === service.slug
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

export default ServiceDetails
