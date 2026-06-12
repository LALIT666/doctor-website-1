import { Link } from 'react-router-dom';
import {
  Stethoscope,
  HeartPulse,
  Activity,
  Pill,
  Brain,
  Baby,
  Bone,
  Syringe,
  ShieldCheck,
  Eye,
  Droplets,
  Salad,
  ArrowRight,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CTABanner from '../components/CTABanner';

const HERO_IMG = 'https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const LAB_IMG = 'https://images.pexels.com/photos/6627687/pexels-photo-6627687.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';

const services = [
  { icon: Stethoscope, title: 'Allgemeinmedizin', description: 'Umfassende Gesundheitschecks, Routineuntersuchungen und individuelle Gesundheitspläne, die auf Ihre Bedürfnisse zugeschnitten sind.', color: 'bg-primary-100 text-primary-600' },
  { icon: HeartPulse, title: 'Kardiologische Vorsorge', description: 'Herz-Kreislauf-Untersuchungen inkl. Blutdrucküberwachung, EKG, Cholesterin-Management und kardiovaskuläre Risikobewertung.', color: 'bg-red-100 text-red-600' },
  { icon: Activity, title: 'Chronische Erkrankungen', description: 'Langfristige Betreuung bei Diabetes, Bluthochdruck, Schilddrüsenerkrankungen und anderen chronischen Leiden.', color: 'bg-blue-100 text-blue-600' },
  { icon: Brain, title: 'Psychische Gesundheit', description: 'Integrierte psychische Gesundheitsversorgung inkl. Stressbewältigung, Angst- und Depressions-Screening.', color: 'bg-purple-100 text-purple-600' },
  { icon: Syringe, title: 'Präventionsmedizin', description: 'Impfungen, Krebsvorsorge, Gesundheits-Risikobewertungen und Lebensstilberatung.', color: 'bg-amber-100 text-amber-600' },
  { icon: Pill, title: 'Medikamentenmanagement', description: 'Fachkundige Überprüfung und Optimierung Ihrer Medikation zur Gewährleistung von Sicherheit und Wirksamkeit.', color: 'bg-emerald-100 text-emerald-600' },
  { icon: Baby, title: 'Frauengesundheit', description: 'Spezialisierte Versorgung inkl. Vorsorgeuntersuchungen, hormoneller Gesundheit und Menopause-Management.', color: 'bg-pink-100 text-pink-600' },
  { icon: Bone, title: 'Muskuloskelettale Medizin', description: 'Diagnose und Behandlung von Gelenkschmerzen, Arthritis, Sportverletzungen und Osteoporose.', color: 'bg-teal-100 text-teal-600' },
  { icon: Droplets, title: 'Labordiagnostik', description: 'Umfangreiche Blutuntersuchungen, Urinanalysen und weitere Laborleistungen mit schneller Befundübermittlung.', color: 'bg-cyan-100 text-cyan-600' },
  { icon: Eye, title: 'Ultraschalldiagnostik', description: 'Moderne Ultraschalluntersuchungen zur bildgebenden Diagnostik von Bauchorganen, Schilddrüse und Gefäßen.', color: 'bg-indigo-100 text-indigo-600' },
  { icon: ShieldCheck, title: 'Gesundheitscheck-up', description: 'Gründliche Vorsorgeuntersuchung (Check-up 35+) mit individueller Beratung und persönlichem Gesundheitsplan.', color: 'bg-orange-100 text-orange-600' },
  { icon: Salad, title: 'Ernährungsberatung', description: 'Individuelle Ernährungspläne und Beratung bei Übergewicht, Diabetes und ernährungsbedingten Erkrankungen.', color: 'bg-lime-100 text-lime-600' },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Unsere Leistungen"
        subtitle="Umfassende medizinische Versorgung für alle Aspekte Ihrer Gesundheit."
        breadcrumb="Leistungen"
      />

      {/* Image banner */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img src={HERO_IMG} alt="Medizinische Versorgung" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/70 to-transparent flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-white/80 text-lg max-w-md">
              Von der Vorsorge bis zur spezialisierten Behandlung – wir bieten
              Ihnen ein umfassendes Leistungsspektrum unter einem Dach.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="bg-gray-50 rounded-2xl p-7 hover:bg-white hover:shadow-lg transition-all duration-300 group border border-gray-100 hover:border-primary-200 hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          {/* Lab image + CTA */}
          <div className="mt-20 grid lg:grid-cols-2 gap-10 items-center">
            <div className="rounded-3xl overflow-hidden shadow-lg hover-zoom">
              <img src={LAB_IMG} alt="Labordiagnostik" className="w-full h-[340px] object-cover transition-transform duration-700" />
            </div>
            <div className="bg-primary-50 rounded-3xl p-10">
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-3">
                Haben Sie Fragen zu unseren Leistungen?
              </h3>
              <p className="text-gray-500 mb-6">
                Kontaktieren Sie uns gerne – wir beraten Sie ausführlich zu
                allen Behandlungsmöglichkeiten und erstellen Ihren individuellen Therapieplan.
              </p>
              <Link
                to="/kontakt"
                className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-7 py-3.5 rounded-full font-medium transition-colors group"
              >
                Jetzt Termin vereinbaren
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
