import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react'

import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import ContactCTA from '../components/home/ContactCTA'
import panelsImg from '../assets/images/hero-panels.jpg'
import { SERVICES } from '../data/services'
import { useContentList } from '../hooks/useContent'

const PROCESS = [
  {
    title: 'Consultation & Site Study',
    text: "We understand the load, layout, site conditions and the client's operating requirements.",
  },
  {
    title: 'Design & Engineering',
    text: 'Panel drawings, bill of quantities and a clear execution plan are prepared for approval.',
  },
  {
    title: 'In-house Manufacturing',
    text: 'Panels are fabricated, wired and factory tested at our own Chinchwad facility.',
  },
  {
    title: 'Supply & Installation',
    text: 'Materials are delivered and erection, cabling and fitment are executed by our team.',
  },
  {
    title: 'Testing & Commissioning',
    text: 'Safety, performance and load conditions are verified before the system is handed over.',
  },
  {
    title: 'After-sales Support',
    text: 'AMC, repairs and responsive service keep your electrical systems running reliably.',
  },
]

function ServiceCard({ service }) {
  const Icon = service.icon

  return (
    <Link
      to={`/services/${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-navy/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-navy/30" />
        <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange text-white shadow-md transition group-hover:bg-navy">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-bold leading-snug text-navy">{service.title}</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-navy/65">{service.short}</p>

        <ul className="mt-3 space-y-1.5">
          {service.offerings.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2 text-[13px] text-navy/70">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
              {item}
            </li>
          ))}
        </ul>

        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange">
          Read More
          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
        </span>
      </div>

      <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand-orange transition-all duration-500 group-hover:w-full" />
    </Link>
  )
}

function Services() {
  const { items: services } = useContentList('/services', SERVICES)

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete Electrical Solutions"
        highlight="Under One Roof"
        subtitle="LT & HT turnkey jobs, control panel manufacturing, substations, street lighting and high mast systems – executed by one accountable team."
        image={panelsImg}
      />

      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              eyebrow="What We Do"
              title="Engineering, Manufacturing"
              highlight="& Installation"
              subtitle="From a single control panel to a complete plant electrification project, our services cover the full electrical lifecycle."
            />
            <a
              href="tel:+919890949777"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark md:self-auto"
            >
              <Phone className="h-4 w-4" />
              Call +91 98909 49777
            </a>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative isolate overflow-hidden bg-navy py-10 text-white md:py-14">
        <div className="absolute -left-32 top-1/4 -z-10 h-72 w-72 rounded-full bg-brand-orange/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="How We Work"
            title="A Disciplined"
            highlight="Project Process"
            light
            subtitle="Clear stages, defined responsibilities and quality checks at every step – so projects finish safely and on time."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((step, index) => (
              <div
                key={step.title}
                className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-brand-orange/50 hover:bg-white/10"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange text-base font-extrabold text-white">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-bold">{step.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-white/65">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}

export default Services
