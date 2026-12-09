import { useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react'
import toast from 'react-hot-toast'

import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import facadeImg from '../assets/images/project-facade-lighting.jpg'
import { SERVICES } from '../data/services'
import { useContactSettings, useContentList } from '../hooks/useContent'
import { api, apiErrorMessage } from '../services/api'

const CONTACT = {
  companyName: 'OM Ekdantay Electricals',
  phone: '9890949777',
  phones: ['+91 98909 49777', '+91 91305 00032'],
  email: 'info@omekdantay.com',
  emails: ['info@omekdantay.com', 'omekdantay@gmail.com'],
  address:
    'Morya Apartment, Shop No. 2, S.No. 156, P.No. 60, Bijalinagar, Chinchwad, Pune – 411033',
  principalContact: 'Amol Ashok Jagtap',
  whatsapp: '919890949777',
  workingHours: 'Monday – Saturday, 9:30 AM – 7:00 PM',
  indiamart: 'https://www.indiamart.com/omekdantay-electricals/',
  mapEmbed:
    'https://www.google.com/maps?q=Morya%20Apartment%2C%20Bijali%20Nagar%2C%20Chinchwad%2C%20Pune%20411033&output=embed',
}

const EMPTY_FORM = { name: '', phone: '', email: '', service: '', message: '', website: '' }

const inputClass =
  'w-full rounded-md border border-navy/15 bg-white px-3 py-2.5 text-sm text-navy placeholder:text-navy/40 transition focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20'

const telHref = (value = '') => `tel:${String(value).replace(/[^\d+]/g, '')}`

function Contact() {
  const settings = useContactSettings(CONTACT)
  const { items: services } = useContentList('/services', SERVICES)

  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const phones = settings.phones?.length ? settings.phones : CONTACT.phones
  const emails = settings.emails?.length ? settings.emails : CONTACT.emails
  const whatsappNumber = String(settings.whatsapp || phones[0] || CONTACT.whatsapp).replace(/\D/g, '')

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const enquiryText = `Hello ${settings.companyName || CONTACT.companyName},

Name: ${form.name}
Phone: ${form.phone}${form.email ? `\nEmail: ${form.email}` : ''}${
    form.service ? `\nService: ${form.service}` : ''
  }

Requirement: ${form.message}`

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiryText)}`
  const mailLink = `mailto:${emails[0]}?subject=${encodeURIComponent(
    `Website enquiry from ${form.name || 'a visitor'}`,
  )}&body=${encodeURIComponent(enquiryText)}`

  const validate = () => {
    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.phone.trim()) nextErrors.phone = 'Please enter your phone number.'
    else if (!/^[0-9+\s-]{10,15}$/.test(form.phone.trim()))
      nextErrors.phone = 'Please enter a valid phone number.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      nextErrors.email = 'Please enter a valid email address.'
    if (!form.message.trim()) nextErrors.message = 'Please tell us about your requirement.'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    try {
      await api.post('/contact', {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        service: form.service,
        message: form.message.trim(),
        website: form.website,
      })
      setSent(true)
      toast.success('Enquiry sent! Our team will contact you shortly.')
    } catch (error) {
      toast.error(apiErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  const resetForm = () => {
    setForm(EMPTY_FORM)
    setErrors({})
    setSent(false)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Discuss Your"
        highlight="Electrical Requirement"
        subtitle="Tell us about your project, panel requirement or service need. Our team will get back with the right solution."
        image={facadeImg}
      />

      <section className="bg-section py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Contact information */}
            <div className="lg:col-span-2">
              <SectionTitle eyebrow="Get in Touch" title="We're Here to" highlight="Help" />

              <div className="mt-6 space-y-4">
                <div className="flex gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-navy/5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">Office</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy/65">
                      {settings.address || CONTACT.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-navy/5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">Phone</h3>
                    <div className="mt-1 flex flex-col text-sm text-navy/65">
                      {phones.map((phone) => (
                        <a
                          key={phone}
                          href={telHref(phone)}
                          className="transition hover:text-brand-orange"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-navy/5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">Email</h3>
                    <div className="mt-1 flex flex-col break-all text-sm text-navy/65">
                      {emails.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="transition hover:text-brand-orange"
                        >
                          {email}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-navy/5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange">
                    <User className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">Principal Contact</h3>
                    <p className="mt-1 text-sm text-navy/65">
                      {settings.principalContact || CONTACT.principalContact}
                    </p>
                    {settings.workingHours && (
                      <p className="mt-1 text-xs text-navy/45">{settings.workingHours}</p>
                    )}
                  </div>
                </div>
              </div>

              <a
                href={settings.indiamart || CONTACT.indiamart}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange"
              >
                View IndiaMART Catalog
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Enquiry form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl bg-white p-5 shadow-xl shadow-navy/5 ring-1 ring-navy/5 md:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-orange text-white">
                    <Send className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold text-navy">Send an Enquiry</h2>
                    <p className="text-sm text-navy/60">Share your requirement with our team.</p>
                  </div>
                </div>

                {sent ? (
                  <div className="mt-6">
                    <div className="rounded-xl border border-brand-orange/30 bg-brand-orange/5 p-5">
                      <p className="flex items-center gap-2 font-bold text-navy">
                        <CheckCircle2 className="h-5 w-5 text-brand-orange" />
                        Thank you, {form.name}!
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-navy/70">
                        Your enquiry has been received. Our team will contact you shortly. If you
                        prefer, you can also send the same details directly on WhatsApp or email.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange-dark"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Send on WhatsApp
                        </a>
                        <a
                          href={mailLink}
                          className="inline-flex items-center gap-2 rounded-md border-2 border-navy px-4 py-2 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
                        >
                          <Mail className="h-4 w-4" />
                          Send by Email
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-4 text-sm font-semibold text-brand-orange transition hover:text-brand-orange-dark"
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : (
                  <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
                    <input
                      type="text"
                      tabIndex="-1"
                      autoComplete="off"
                      value={form.website}
                      onChange={update('website')}
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="text-sm font-semibold text-navy">
                          Full Name <span className="text-brand-orange">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={form.name}
                          onChange={update('name')}
                          placeholder="Your name"
                          className={`mt-1.5 ${inputClass}`}
                        />
                        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="phone" className="text-sm font-semibold text-navy">
                          Phone Number <span className="text-brand-orange">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={update('phone')}
                          placeholder="+91 00000 00000"
                          className={`mt-1.5 ${inputClass}`}
                        />
                        {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="text-sm font-semibold text-navy">
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={update('email')}
                          placeholder="you@company.com"
                          className={`mt-1.5 ${inputClass}`}
                        />
                        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="service" className="text-sm font-semibold text-navy">
                          Service / Product
                        </label>
                        <select
                          id="service"
                          value={form.service}
                          onChange={update('service')}
                          className={`mt-1.5 ${inputClass}`}
                        >
                          <option value="">Select a service</option>
                          {services.map((service) => (
                            <option key={service.slug} value={service.title}>
                              {service.title}
                            </option>
                          ))}
                          <option value="Other product / requirement">Other product / requirement</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="text-sm font-semibold text-navy">
                        Your Requirement <span className="text-brand-orange">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows="4"
                        value={form.message}
                        onChange={update('message')}
                        placeholder="Tell us about the site, load, panel type or project scope."
                        className={`mt-1.5 ${inputClass}`}
                      />
                      {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark disabled:opacity-70"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Send Enquiry
                          </>
                        )}
                      </button>
                      <p className="flex items-center gap-1.5 text-xs text-navy/50">
                        <BadgeCheck className="h-4 w-4 text-brand-orange" />
                        No spam. Your details are used only to respond to your enquiry.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="Find Us"
            title="Visit Our"
            highlight="Chinchwad Office"
            subtitle="Our office and manufacturing facility are located in Bijalinagar, Chinchwad – close to the Pimpri-Chinchwad industrial belt."
          />
          <div className="mt-6 overflow-hidden rounded-xl shadow-lg ring-1 ring-navy/5">
            <iframe
              title="OM Ekdantay Electricals location on Google Maps"
              src={settings.mapEmbed || CONTACT.mapEmbed}
              className="h-72 w-full border-0 md:h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Quick contact band */}
      <section className="bg-white pb-10 md:pb-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="relative isolate overflow-hidden rounded-2xl bg-navy px-6 py-8 text-white shadow-xl md:px-10">
            <div className="absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-brand-orange/15" />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-2xl font-extrabold leading-tight sm:text-3xl">
                  <Building2 className="h-7 w-7 text-brand-orange" />
                  Prefer to talk directly?
                </h2>
                <p className="mt-2 text-white/75">
                  Call us or send a WhatsApp message – we are happy to discuss your requirement.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:shrink-0">
                <a
                  href={telHref(phones[0])}
                  className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-5 py-3 font-semibold text-white transition hover:bg-brand-orange-dark"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    `Hello ${settings.companyName || CONTACT.companyName}, I have an enquiry.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border-2 border-white/40 px-5 py-2.5 font-semibold text-white transition hover:border-white hover:bg-white hover:text-navy"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${emails[0]}`}
                  className="inline-flex items-center gap-2 rounded-md border-2 border-white/40 px-5 py-2.5 font-semibold text-white transition hover:border-white hover:bg-white hover:text-navy"
                >
                  <Mail className="h-4 w-4" />
                  Email Us
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
