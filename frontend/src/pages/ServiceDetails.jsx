import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ChevronRight, Phone } from 'lucide-react'

import PageHero from '../components/common/PageHero'
import ContactCTA from '../components/home/ContactCTA'
import { SERVICES, getService } from '../data/services'
import { useContentItem, useContentList } from '../hooks/useContent'
import NotFound from './NotFound'

function ServiceDetails() {
  const { slug } = useParams()
  const { item: service } = useContentItem('/services', slug, getService(slug))
  const { items: allServices } = useContentList('/services', SERVICES)

  if (!service) return <NotFound />

  const Icon = service.icon

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={service.title}
        subtitle={service.short}
        image={service.image}
      />

      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src={service.image}
                alt={service.title}
                className="h-64 w-full object-cover md:h-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
              <span className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange text-white shadow-lg">
                <Icon className="h-6 w-6" />
              </span>
            </div>

            <h2 className="mt-8 text-2xl font-extrabold text-navy">Overview</h2>
            <p className="mt-3 leading-relaxed text-navy/70">{service.description}</p>

            <h2 className="mt-8 text-2xl font-extrabold text-navy">What We Offer</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.offerings.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-section p-4 text-sm text-navy/75"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 rounded-xl border border-navy/10 p-5">
              <div className="flex-1">
                <h3 className="font-bold text-navy">Need this service for your site?</h3>
                <p className="mt-1 text-sm text-navy/60">
                  Share the load, layout and scope – our team will suggest the right solution.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-xl bg-section p-5">
              <h2 className="text-lg font-extrabold text-navy">All Services</h2>
              <ul className="mt-3 space-y-1">
                {allServices.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/services/${item.slug}`}
                      className={`flex items-center justify-between gap-2 rounded-md px-3 py-2 text-sm transition ${
                        item.slug === service.slug
                          ? 'bg-brand-orange font-semibold text-white'
                          : 'text-navy/70 hover:bg-white hover:text-brand-orange'
                      }`}
                    >
                      {item.title}
                      <ChevronRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-navy p-5 text-white shadow-xl">
              <Phone className="h-7 w-7 text-brand-orange" />
              <h3 className="mt-3 font-bold">Talk to our team</h3>
              <p className="mt-1 text-sm text-white/65">
                Get quick guidance on your electrical requirement.
              </p>
              <a
                href="tel:+919890949777"
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange-dark"
              >
                <Phone className="h-4 w-4" />
                +91 98909 49777
              </a>
            </div>
          </aside>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}

export default ServiceDetails
