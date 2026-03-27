import { useState } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  Star,
  Wrench,
  Paintbrush,
  Plug,
  DoorOpen,
  Hammer,
  ShieldCheck,
  Award,
  Menu,
  X,
  CheckCircle,
  Users,
  Timer,
} from 'lucide-react'

const PHONE = '(502) 533-7737'
const PHONE_HREF = 'tel:+15025337737'
const EMAIL = 'cnoon.dbn@gmail.com'
const LOCATION = 'Louisville, KY'

const services = [
  {
    icon: Wrench,
    title: 'General Repairs',
    description:
      'Faucet fixes, fixture swaps, and all household repairs handled quickly and done right — often before lunch.',
  },
  {
    icon: Paintbrush,
    title: 'Painting & Drywall',
    description:
      'Interior and exterior painting, drywall repair, and texture matching with a clean, professional finish.',
  },
  {
    icon: Plug,
    title: 'Electrical & Plumbing',
    description:
      'Light fixtures, outlets, faucets, and minor electrical and plumbing work with 25 years of tool expertise.',
  },
  {
    icon: DoorOpen,
    title: 'Doors & Windows',
    description:
      'Door installation, lock changes, window repairs, and weatherstripping to keep your home secure and efficient.',
  },
  {
    icon: Hammer,
    title: 'Carpentry & Assembly',
    description:
      'Shelving, deck repairs, fence work, furniture assembly, and custom woodworking projects large and small.',
  },
  {
    icon: ShieldCheck,
    title: 'Home Maintenance',
    description:
      'Seasonal checkups, gutter cleaning, caulking, pressure washing, and preventive care to protect your home.',
  },
]

const testimonials = [
  {
    name: 'Patricia M.',
    location: 'Okolona, Louisville',
    text: 'Jim and his boys showed up at 8am and had everything done by 11:30. Three rooms painted, two faucets replaced, and a screen door fixed. They really do get it done by noon!',
    rating: 5,
  },
  {
    name: 'Tom W.',
    location: 'Shively, Louisville',
    text: 'You can tell Jim spent 25 years working with tools. The quality of work is outstanding. His sons are just as skilled and professional. This family knows what they\'re doing.',
    rating: 5,
  },
  {
    name: 'Diane L.',
    location: 'Valley Station',
    text: 'Best handyman service in Louisville, period. Fair pricing, honest communication, and they actually answer the phone. I\'ve recommended them to everyone on my street.',
    rating: 5,
  },
]

const faqs = [
  {
    q: 'Will you really be done by noon?',
    a: 'For most standard repairs and maintenance jobs, yes! We start early and work efficiently. Larger projects may take longer, but we always give you an honest timeline upfront. Our name reflects our commitment to fast, no-nonsense service.',
  },
  {
    q: 'What is your background and experience?',
    a: 'Owner Jim Noon spent 25 years as a Snap-On tools franchise owner before founding Done By Noon in 2018. He works alongside his sons Craig and Adam. Together, they bring decades of hands-on tool and repair expertise to every job.',
  },
  {
    q: 'Do you offer free estimates?',
    a: 'Yes! We provide free, no-obligation estimates for all projects. Call us or fill out the contact form and we\'ll schedule a convenient time to look at your project.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We serve the Louisville metro area and surrounding communities including Okolona, Shively, Valley Station, Fairdale, Pleasure Ridge Park, and more. Call us to check availability in your area.',
  },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
              <Timer className="w-6 h-6 text-white" />
            </div>
            <div className="leading-tight">
              <span className="font-extrabold text-slate-900 text-lg tracking-tight">
                Done By Noon
              </span>
              <span className="block text-xs text-slate-600 font-medium -mt-0.5">
                Handyman Services
              </span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {['Services', 'About', 'Testimonials', 'FAQ', 'Contact'].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-600 hover:text-orange-600 transition-colors"
                >
                  {item}
                </a>
              )
            )}
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 bg-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-700 transition-colors shadow-md shadow-orange-600/25"
            >
              <Phone className="w-4 h-4" />
              {PHONE}
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-gray-600"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            {['Services', 'About', 'Testimonials', 'FAQ', 'Contact'].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block text-gray-700 font-medium py-2 hover:text-orange-600"
                >
                  {item}
                </a>
              )
            )}
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center gap-2 bg-orange-600 text-white px-5 py-3 rounded-full font-semibold mt-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section className="relative pt-20 md:pt-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%23f97316%22%20fill-opacity%3D%220.15%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M0%2038.59l2.83-2.83%201.41%201.41L1.41%2040H0v-1.41zM0%201.4l2.83%202.83%201.41-1.41L1.41%200H0v1.41zM38.59%2040l-2.83-2.83%201.41-1.41L40%2038.59V40h-1.41zM40%201.41l-2.83%202.83-1.41-1.41L38.59%200H40v1.41zM20%2018.6l2.83-2.83%201.41%201.41L21.41%2020l2.83%202.83-1.41%201.41L20%2021.41l-2.83%202.83-1.41-1.41L18.59%2020l-2.83-2.83%201.41-1.41L20%2018.59z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 px-4 py-1.5 rounded-full text-sm font-medium border border-orange-500/30 mb-6">
              <Timer className="w-4 h-4" />
              Fast &amp; Reliable &bull; Family Business
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.08] tracking-tight animate-fade-in-up animation-delay-100">
            Your To-Do List,{' '}
            <span className="text-orange-400">Done By Noon.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-xl leading-relaxed animate-fade-in-up animation-delay-200">
            Family-run handyman service with 25+ years of tool expertise.
            Fast, honest, and reliable — that&apos;s the Noon family promise.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-300">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-orange-500 transition-colors shadow-xl shadow-orange-600/30"
            >
              <Phone className="w-5 h-5" />
              Get Free Estimate
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Our Services
              <ChevronDown className="w-5 h-5" />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 text-slate-400 text-sm animate-fade-in-up animation-delay-400">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-orange-400" />
              <span>25+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>Family Operated</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>Free Estimates</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Fast, Professional Handyman Work
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            From quick fixes to bigger projects, Jim, Craig, and Adam bring
            decades of hands-on expertise to every job.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group relative bg-gray-50 rounded-2xl p-8 hover:bg-orange-50 transition-colors duration-300 border border-gray-100 hover:border-orange-200 animate-fade-in-up animation-delay-${(i + 1) * 100}`}
            >
              <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-100 transition-colors">
                <service.icon className="w-7 h-7 text-orange-700 group-hover:text-orange-800 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              25 Years of Tool Expertise, Now Working for You
            </h2>
            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              Done By Noon Handyman Services LLC was founded in 2018 by Jim Noon,
              a former Snap-On Tools franchise owner with 25 years of experience.
              After decades of providing professional-grade tools to mechanics and
              tradespeople across Louisville, Jim now brings that same expertise
              directly to your home.
            </p>
            <p className="mt-4 text-gray-600 text-lg leading-relaxed">
              Today, Jim works alongside his sons Craig and Adam, making Done By
              Noon a true family business. When you call us, you get a team that
              takes personal pride in every repair, every installation, and every
              satisfied customer.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { value: '25+', label: 'Years Exp.' },
                { value: '3', label: 'Family Members' },
                { value: '100%', label: 'Guaranteed' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl sm:text-4xl font-extrabold text-orange-700">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-gray-500 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-orange-200 via-amber-200 to-orange-300 rounded-3xl overflow-hidden shadow-2xl shadow-orange-200/50">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-orange-800/60">
                  <Hammer className="w-20 h-20 mx-auto mb-4" />
                  <p className="text-lg font-semibold">Done By Noon</p>
                  <p className="text-sm mt-1">Est. 2018 &bull; Louisville, KY</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-orange-700" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Jim, Craig &amp; Adam</div>
                  <div className="text-sm text-gray-500">Family Team</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">
            Reviews
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            What Louisville Homeowners Say
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Our reputation is built on fast, quality work and treating every
            customer like family.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`bg-gray-50 rounded-2xl p-8 border border-gray-100 animate-scale-in animation-delay-${(i + 1) * 100}`}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-5 h-5 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="border-t border-gray-200 pt-4">
                <div className="font-semibold text-gray-900">{t.name}</div>
                <div className="text-sm text-gray-500">{t.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Common Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-gray-900 pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900 text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">
              Contact Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
              Let&apos;s Knock Out Your To-Do List
            </h2>
            <p className="mt-4 text-slate-300 text-lg leading-relaxed">
              Call us today for a free estimate. Jim, Craig, or Adam will
              assess your project and get it done fast — with the quality
              craftsmanship your home deserves.
            </p>

            <div className="mt-10 space-y-6">
              <a href={PHONE_HREF} className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center group-hover:bg-orange-600 transition-colors">
                  <Phone className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Call Us</div>
                  <div className="font-semibold text-lg">{PHONE}</div>
                </div>
              </a>

              <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center group-hover:bg-orange-600 transition-colors">
                  <Mail className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Email Us</div>
                  <div className="font-semibold text-lg break-all">{EMAIL}</div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Location</div>
                  <div className="font-semibold text-lg">{LOCATION}</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Hours</div>
                  <div className="font-semibold">Mon–Fri: 7am – 5pm</div>
                  <div className="text-sm text-slate-500">Sat: 8am – 12pm</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <h3 className="text-xl font-bold mb-6">Request a Free Estimate</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                window.location.href = PHONE_HREF
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="name" className="block text-sm text-slate-300 mb-1.5">Full Name</label>
                <input id="name" type="text" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-orange-400 transition-colors" placeholder="John Smith" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm text-slate-300 mb-1.5">Phone Number</label>
                <input id="phone" type="tel" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-orange-400 transition-colors" placeholder="(502) 555-0123" />
              </div>
              <div>
                <label htmlFor="service" className="block text-sm text-slate-300 mb-1.5">Service Needed</label>
                <select id="service" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-orange-400 transition-colors">
                  <option value="" className="text-gray-900">Select a service</option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title} className="text-gray-900">{s.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-slate-300 mb-1.5">Describe Your Project</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-orange-400 transition-colors resize-none" placeholder="Tell us what needs fixing..." />
              </div>
              <button type="submit" className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-500 transition-colors shadow-lg shadow-orange-600/30">
                Get My Free Estimate
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
          25 Years of Expertise. Family Values. Done By Noon.
        </h2>
        <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
          Stop putting off those home repairs. Let Jim, Craig, and Adam
          knock out your to-do list — fast, affordable, and done right.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-orange-700 transition-colors shadow-lg shadow-orange-600/25"
          >
            <Phone className="w-5 h-5" />
            {PHONE}
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center justify-center gap-2 border-2 border-slate-800 text-slate-800 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-50 transition-colors"
          >
            <Mail className="w-5 h-5" />
            Email Us
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-slate-950 text-slate-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
              <Timer className="w-4 h-4 text-orange-400" />
            </div>
            <span className="font-bold text-slate-200">
              Done By Noon Handyman Services LLC
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {['Services', 'About', 'Testimonials', 'FAQ', 'Contact'].map(
              (item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-orange-400 transition-colors">{item}</a>
              )
            )}
          </div>
          <div className="text-sm">&copy; {year} Done By Noon Handyman Services LLC</div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <CTA />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}
