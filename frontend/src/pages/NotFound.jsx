import { Link } from 'react-router-dom'
import { ArrowRight, Home, Phone } from 'lucide-react'

function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-20 text-white md:py-28">
      <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-orange/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 -z-10 h-72 w-72 rounded-full bg-brand-orange/10 blur-3xl" />

      <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
        <p className="text-7xl font-extrabold text-brand-orange sm:text-8xl">404</p>
        <h1 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
          This page could not be found
        </h1>
        <p className="mt-4 leading-relaxed text-white/70">
          The page you are looking for may have moved or does not exist. Use the links below to get
          back to the right place.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-5 py-3 font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md border-2 border-white/40 px-5 py-2.5 font-semibold text-white transition hover:border-white hover:bg-white hover:text-navy"
          >
            Contact Us
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="tel:+919890949777"
            className="inline-flex items-center gap-2 rounded-md border-2 border-white/40 px-5 py-2.5 font-semibold text-white transition hover:border-white hover:bg-white hover:text-navy"
          >
            <Phone className="h-4 w-4" />
            Call Us
          </a>
        </div>
      </div>
    </section>
  )
}

export default NotFound
