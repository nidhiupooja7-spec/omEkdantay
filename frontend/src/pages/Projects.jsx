import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BadgeCheck, MapPin } from 'lucide-react'

import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import ContactCTA from '../components/home/ContactCTA'
import highwayImg from '../assets/images/project-highway-lighting.jpg'
import { PROJECTS } from '../data/projects'
import { useContentList } from '../hooks/useContent'

const CLIENTS = [
  'Tata Johnson Controls Auto Pvt. Ltd.',
  'John Deere Equipment Pvt. Ltd.',
  'Bosch Chassis Systems India Ltd.',
  'Pimpri Chinchwad Municipal Corporation',
  'Public Works Department',
  'CGEWHO',
  'Demag Cranes & Components',
  'Opal Luxury Time Products',
  'Arvin Meritor India Pvt. Ltd.',
  'Sanghvi Movers Ltd.',
  'Yashwantrao Chavan Memorial Hospital',
  'Sumeet Surface Tech.',
  'Noble Tech Engineering',
  'Vedang Multitech (India) Pvt. Ltd.',
  'Ferro Carb Industries',
  'Zero Defect Auto Products',
  'Tarini Steel',
  'Saikrupa Sakhar Karkhana',
  'Ultra Tech Engineering',
  'Jayhind Auto Mobile',
]

function Projects() {
  const [active, setActive] = useState('All')
  const { items: allProjects } = useContentList('/projects', PROJECTS)

  const categories = [
    'All',
    ...Array.from(new Set(allProjects.map((project) => project.category).filter(Boolean))),
  ]
  const projects =
    active === 'All' ? allProjects : allProjects.filter((project) => project.category === active)

  return (
    <>
      <PageHero
        eyebrow="Our Projects"
        title="Electrical Work That"
        highlight="Speaks for Itself"
        subtitle="From HT substations and plant electrification to highway, stadium and high mast lighting – a look at the kind of work we deliver."
        image={highwayImg}
      />

      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              eyebrow="Project Portfolio"
              title="Featured"
              highlight="Work & Installations"
              subtitle="Browse by category to see our experience across turnkey, panel manufacturing and outdoor lighting projects."
            />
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

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group relative block overflow-hidden rounded-xl"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent opacity-90 transition group-hover:opacity-100" />

                <span className="absolute right-3 top-3 flex h-9 w-9 -translate-y-2 items-center justify-center rounded-full bg-white text-navy opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:bg-brand-orange group-hover:text-white group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="inline-block rounded bg-brand-orange px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                    {project.category}
                  </span>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
                    <MapPin className="h-3.5 w-3.5 text-brand-orange" />
                    {project.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="bg-section py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="Our Clients"
            title="Trusted by Leading"
            highlight="Organisations"
            align="center"
            subtitle="Industries, institutions and civic bodies across Pune and Maharashtra have relied on us for continuous electrical service."
          />

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {CLIENTS.map((client) => (
              <span
                key={client}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-navy/70 shadow-sm ring-1 ring-navy/5 sm:text-sm"
              >
                <BadgeCheck className="h-4 w-4 text-brand-orange" />
                {client}
              </span>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-navy/50">And many more…</p>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}

export default Projects
