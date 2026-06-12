import { Link } from 'react-router-dom';
import {
  Wifi,
  Accessibility,
  Clock,
  MonitorSmartphone,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CTABanner from '../components/CTABanner';

const OFFICE_IMG = 'https://images.pexels.com/photos/7108399/pexels-photo-7108399.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const TEAM_IMG = 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const LAB_IMG = 'https://images.pexels.com/photos/6627687/pexels-photo-6627687.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const WAITING_IMG = 'https://images.pexels.com/photos/7789610/pexels-photo-7789610.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const CHECKUP_IMG = 'https://images.pexels.com/photos/7659573/pexels-photo-7659573.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const SAMPLE_IMG = 'https://images.pexels.com/photos/6629398/pexels-photo-6629398.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';

const team = [
  { name: 'Dr. med. Sarah Müller', role: 'Fachärztin für Innere Medizin', initials: 'SM', color: 'bg-primary-100 text-primary-700' },
  { name: 'Anna Berger', role: 'Medizinische Fachangestellte', initials: 'AB', color: 'bg-accent-100 text-accent-700' },
  { name: 'Julia Hartmann', role: 'Medizinische Fachangestellte', initials: 'JH', color: 'bg-blue-100 text-blue-700' },
  { name: 'Markus Klein', role: 'Praxismanagement', initials: 'MK', color: 'bg-emerald-100 text-emerald-700' },
];

const features = [
  { icon: MonitorSmartphone, title: 'Modernste Technik', desc: 'Digitale Patientenakte, moderne Ultraschall- und EKG-Geräte.' },
  { icon: Wifi, title: 'Online-Terminbuchung', desc: 'Bequem von zu Hause Ihren Wunschtermin online buchen.' },
  { icon: Accessibility, title: 'Barrierefreier Zugang', desc: 'Unsere Praxis ist vollständig barrierefrei zugänglich.' },
  { icon: Clock, title: 'Kurze Wartezeiten', desc: 'Dank effizientem Terminmanagement minimale Wartezeiten.' },
  { icon: ShieldCheck, title: 'Höchste Hygiene', desc: 'Strenge Hygienestandards für Ihre Sicherheit.' },
  { icon: Sparkles, title: 'Wohlfühlatmosphäre', desc: 'Helle, freundliche Räume für eine angenehme Atmosphäre.' },
];

const galleryImages = [
  { src: OFFICE_IMG, alt: 'Behandlungsraum' },
  { src: WAITING_IMG, alt: 'Empfangsbereich' },
  { src: LAB_IMG, alt: 'Laborbereich' },
  { src: CHECKUP_IMG, alt: 'Untersuchung' },
  { src: SAMPLE_IMG, alt: 'Laboranalyse' },
  { src: TEAM_IMG, alt: 'Unser Team' },
];

export default function PraxisPage() {
  return (
    <>
      <PageHeader
        title="Unsere Praxis"
        subtitle="Moderne Räumlichkeiten, erfahrenes Team und eine warme Atmosphäre."
        breadcrumb="Unsere Praxis"
      />

      {/* Intro */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">Willkommen</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">
                Eine Praxis, die sich wie zu Hause anfühlt
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Unsere Praxis in Berlin-Mitte verbindet modernste medizinische Ausstattung
                mit einer warmen, einladenden Atmosphäre. Wir möchten, dass Sie sich bei
                uns wohl und gut aufgehoben fühlen – vom ersten Moment an.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Die hellen, freundlichen Räumlichkeiten wurden 2023 komplett renoviert und
                mit den neuesten diagnostischen Geräten ausgestattet. Barrierefreier Zugang,
                kostenloses WLAN und eine gemütliche Wartezone sorgen dafür, dass Ihr
                Besuch so angenehm wie möglich verläuft.
              </p>
              <Link
                to="/kontakt"
                className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-7 py-3.5 rounded-full font-medium transition-colors group"
              >
                Jetzt besuchen
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Image grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-md hover-zoom">
                  <img src={OFFICE_IMG} alt="Behandlungsraum" className="w-full h-52 object-cover transition-transform duration-700" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-md hover-zoom">
                  <img src={LAB_IMG} alt="Labor" className="w-full h-36 object-cover transition-transform duration-700" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-md hover-zoom">
                  <img src={WAITING_IMG} alt="Wartezimmer" className="w-full h-36 object-cover transition-transform duration-700" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-md hover-zoom">
                  <img src={CHECKUP_IMG} alt="Untersuchung" className="w-full h-52 object-cover transition-transform duration-700" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">Ausstattung</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
              Was unsere Praxis auszeichnet
            </h2>
            <div className="w-16 h-1 bg-accent-400 mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all group">
                <div className="w-12 h-12 rounded-xl bg-primary-100 group-hover:bg-primary-200 flex items-center justify-center mb-4 transition-colors">
                  <f.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="rounded-3xl overflow-hidden shadow-lg hover-zoom order-2 lg:order-1">
              <img src={TEAM_IMG} alt="Unser Team" className="w-full h-[420px] object-cover transition-transform duration-700" />
            </div>

            {/* Content */}
            <div className="space-y-6 order-1 lg:order-2">
              <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">Unser Team</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">
                Engagierte Fachkräfte an Ihrer Seite
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Unser erfahrenes Team aus qualifizierten medizinischen Fachkräften
                arbeitet Hand in Hand, um Ihnen die bestmögliche Versorgung zu bieten.
                Freundlichkeit, Kompetenz und Teamgeist zeichnen uns aus.
              </p>

              <div className="space-y-4 pt-2">
                {team.map((t) => (
                  <div key={t.name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className={`w-12 h-12 rounded-full ${t.color} flex items-center justify-center font-semibold text-sm shrink-0`}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{t.name}</p>
                      <p className="text-gray-500 text-sm">{t.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">Galerie</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-3">Rundgang durch unsere Praxis</h2>
            <div className="w-16 h-1 bg-accent-400 mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <div key={i} className={`rounded-2xl overflow-hidden shadow-md hover-zoom group cursor-pointer ${i === 0 || i === 5 ? 'md:row-span-2' : ''}`}>
                <div className="relative h-full">
                  <img src={img.src} alt={img.alt} className={`w-full object-cover transition-transform duration-700 ${i === 0 || i === 5 ? 'h-full min-h-[300px]' : 'h-56'}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <span className="text-white font-medium">{img.alt}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
