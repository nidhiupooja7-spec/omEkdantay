import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ChevronRight, MapPin, Phone } from 'lucide-react'

import PageHero from '../components/common/PageHero'
import ContactCTA from '../components/home/ContactCTA'
import { PROJECTS, getProject } from '../data/projects'
import { useContentItem, useContentList } from '../hooks/useContent'
import NotFound from './NotFound'

function ProjectDetails() {
  const { slug } = useParams()
  const { item: project } = useContentItem('/projects', slug, getProject(slug))
  const { items: allProjects } = useContentList('/projects', PROJECTS)

  if (!project) return <NotFound />

  const otherProjects = allProjects.filter((item) => item.slug !== project.slug).slice(0, 6)

  return (
    <>
      <PageHero
        eyebrow="Our Projects"
        title={project.title}
        subtitle={project.summary}
        image={project.image}
      />

      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src={project.image}
                alt={project.title}
                className="h-64 w-full object-cover md:h-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
              <span className="absolute left-4 top-4 rounded bg-brand-orange px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                {project.category}
              </span>
            </div>

            <h2 className="mt-8 text-2xl font-extrabold text-navy">Project Overview</h2>
            <p className="mt-3 leading-relaxed text-navy/70">{project.description}</p>

            <h2 className="mt-8 text-2xl font-extrabold text-navy">Scope of Work</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.scope.map((item) => (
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
                <h3 className="font-bold text-navy">Planning a similar project?</h3>
                <p className="mt-1 text-sm text-navy/60">
                  Talk to our team about the scope, site and timeline for your requirement.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-xl bg-section p-5">
              <h2 className="text-lg font-extrabold text-navy">Project Details</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                  <div>
                    <dt className="text-navy/50">Location</dt>
                    <dd className="font-semibold text-navy">{project.location}</dd>
                  </div>
                </div>
                <div>
                  <dt className="text-navy/50">Category</dt>
                  <dd className="font-semibold text-navy">{project.category}</dd>
                </div>
                <div>
                  <dt className="text-navy/50">Status</dt>
                  <dd className="font-semibold text-navy">Completed</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl bg-section p-5">
              <h2 className="text-lg font-extrabold text-navy">More Projects</h2>
              <ul className="mt-3 space-y-1">
                {otherProjects.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/projects/${item.slug}`}
                      className="flex items-center justify-between gap-2 rounded-md px-3 py-2 text-sm text-navy/70 transition hover:bg-white hover:text-brand-orange"
                    >
                      {item.title}
                      <ChevronRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/projects"
                className="mt-3 inline-flex items-center gap-1.5 px-3 text-xs font-semibold text-brand-orange"
              >
                View all projects
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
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

export default ProjectDetails
