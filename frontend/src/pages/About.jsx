import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Eye,
  Handshake,
  History,
  Target,
  Users,
  Wrench,
} from 'lucide-react'

import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import ContactCTA from '../components/home/ContactCTA'
import controlPanelImg from '../assets/images/control-panel.jpg'
import shopFloorImg from '../assets/images/shop-floor-lighting.jpg'
import stadiumImg from '../assets/images/project-stadium.jpg'

const ESTABLISHED = 1998
const YEARS = new Date().getFullYear() - ESTABLISHED

const GLANCE = [
  {
    icon: History,
    title: `Established ${ESTABLISHED}`,
    text: 'Formerly known as Prashant Power Engineering, serving Pune since 1998.',
  },
  {
    icon: BadgeCheck,
    title: 'Licensed Contractor',
    text: 'Government licensed electrical contractor – M.C. 18778.',
  },
  {
    icon: Award,
    title: 'Government Projects',
    text: 'Government contractor license for turnkey projects since 2006.',
  },
  {
    icon: Users,
    title: '40+ Clients',
    text: 'Industries, townships and civic bodies across Pune and Maharashtra.',
  },
]

const VALUES = [
  {
    icon: BadgeCheck,
    title: 'Quality First',
    text: 'Good quality materials, latest technology and strict quality checks on every panel and project.',
  },
  {
    icon: Handshake,
    title: 'Single-point Accountability',
    text: 'From design and supply to installation and commissioning – one partner for the entire job.',
  },
  {
    icon: Wrench,
    title: 'Reliable Service',
    text: 'Trouble-free operation, low maintenance and responsive after-sales support.',
  },
  {
    icon: Users,
    title: 'Long-term Partnerships',
    text: 'Many of our customers have relied on us for continuous service for years.',
  },
]

const TEAM = [
  {
    name: 'Mr. A. A. Jagtap',
    role: 'Proprietor',
    qualification: 'Electrical I.T.I. & Electrical Supervisor',
    text: 'Specialised in control panels, genset commissioning and the design and development of electro-mechanical test rigs and genset control systems.',
  },
  {
    name: 'Mr. Prashant A. Jagtap',
    role: 'Technical Executive',
    qualification: 'B.E. Electrical',
    text: 'Handles panel engineering, genset commissioning, power project management, customer support and project execution.',
  },
  {
    name: 'Mr. Amol A. Jagtap',
    role: 'Commercial Manager',
    qualification: 'B.Com.',
    text: 'Leads commercial management, marketing and customer relationships for the company.',
  },
]

const WORKS = [
  'Manufacturing of all types of electrical control panels',
  'Street light poles supply & assembly',
  'High mast poles supply & assembly',
  'Electrical consulting & turnkey project execution',
  'Supply of transformers',
  'Generator AMF & synchronizing panels',
  'HT & LT structure repair and maintenance',
  'Power supply & battery charger sets',
]

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Powering Pune Since"
        highlight={ESTABLISHED}
        subtitle="A trusted name in LT & HT electrical turnkey jobs, control panel manufacturing and lighting solutions – built on quality, experience and long-term relationships."
        image={shopFloorImg}
      />

      {/* Our story */}
      <section className="overflow-hidden bg-white py-10 md:py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle
              eyebrow="Our Story"
              title="A Complete Electrical"
              highlight="Solution Partner"
            />
            <div className="mt-5 space-y-4 leading-relaxed text-navy/70">
              <p>
                <strong className="text-navy">OM Ekdantay Electricals</strong> is one of the leading
                companies in Pune for all LT &amp; HT electrical turnkey jobs. Established in{' '}
                {ESTABLISHED} as Prashant Power Engineering, the firm has grown into a complete
                electrical contracting and control panel manufacturing company.
              </p>
              <p>
                From our base in Chinchwad, we design, manufacture, install and commission control
                panels, substations, street lighting and high mast systems. We are a government
                licensed electrical contractor (M.C. 18778) and have held a government contractor
                license for turnkey projects since 2006.
              </p>
              <p>
                Industries, townships and civic bodies across Pune rely on us for safe, reliable and
                cost-effective electrical solutions – delivered by a team that has worked together
                for decades.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
              >
                View Our Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border-2 border-navy px-5 py-2 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -left-4 -top-4 -z-0 h-28 w-28 bg-[radial-gradient(#f98a04_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-40" />
            <div className="relative grid grid-cols-5 gap-4">
              <div className="col-span-3 overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={shopFloorImg}
                  alt="Electrical shop-floor lighting installation"
                  className="h-full min-h-[320px] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="col-span-2 flex flex-col gap-4 pt-12">
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={controlPanelImg}
                    alt="Control panel manufactured by OM Ekdantay Electricals"
                    className="aspect-[3/4] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-2xl bg-navy p-5 text-white shadow-xl">
                  <Award className="h-8 w-8 text-brand-orange" />
                  <p className="mt-3 text-3xl font-extrabold">{YEARS}+</p>
                  <p className="text-sm text-white/70">Years of trusted service</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 left-6 rounded-xl bg-brand-orange px-5 py-3 font-semibold text-white shadow-lg shadow-brand-orange/30">
              Since {ESTABLISHED} · Chinchwad, Pune
            </div>
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section className="bg-section py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="At a Glance"
            title="Experience You Can"
            highlight="Build On"
            align="center"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GLANCE.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group rounded-xl bg-white p-5 shadow-sm ring-1 ring-navy/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange transition group-hover:bg-brand-orange group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 font-bold text-navy">{title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-navy/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision, mission, values */}
      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl bg-navy p-6 text-white shadow-xl md:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-2xl font-extrabold">Our Vision</h2>
              <p className="mt-3 leading-relaxed text-white/75">
                To be Pune&apos;s most trusted electrical turnkey partner – known for safe execution,
                quality workmanship and long-term customer relationships.
              </p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange text-white">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-2xl font-extrabold">Our Mission</h2>
                <p className="mt-3 leading-relaxed text-white/75">
                  To deliver reliable LT &amp; HT electrical solutions through in-house manufacturing,
                  disciplined project execution and responsive after-sales service.
                </p>
              </div>
            </div>

            <div>
              <SectionTitle eyebrow="Our Values" title="What We" highlight="Stand For" />
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {VALUES.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="group flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange transition group-hover:bg-brand-orange group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-navy/65">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-section py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="Technical Capability"
            title="The People Behind"
            highlight="Every Project"
            align="center"
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-navy/65 md:text-base">
            Our team combines hands-on field experience with electrical engineering and commercial
            management – so projects move smoothly from the first drawing to final commissioning.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-navy/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-brand-orange">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-bold text-navy">{member.name}</h3>
                <p className="text-sm font-semibold text-brand-orange">{member.role}</p>
                <p className="mt-1 text-[13px] font-medium text-navy/60">{member.qualification}</p>
                <p className="mt-3 text-sm leading-relaxed text-navy/65">{member.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Works we undertake */}
      <section className="relative isolate overflow-hidden bg-navy py-10 text-white md:py-14">
        <img
          src={stadiumImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy via-navy/95 to-navy-dark" />
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="Works We Undertake"
            title="One Partner for"
            highlight="Complete Electrical Work"
            light
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {WORKS.map((work) => (
              <div
                key={work}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-white/75 backdrop-blur-sm"
              >
                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                {work}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}

export default About
