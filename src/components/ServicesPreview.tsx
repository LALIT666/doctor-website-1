import { Link } from 'react-router-dom';
import { Stethoscope, HeartPulse, Activity, Brain, ArrowRight } from 'lucide-react';

const CHECKUP_IMG = 'https://images.pexels.com/photos/7659573/pexels-photo-7659573.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';

const services = [
  { icon: Stethoscope, title: 'Allgemeinmedizin', description: 'Umfassende Gesundheitschecks, Routineuntersuchungen und individuelle Vorsorgepläne.', color: 'bg-primary-100 text-primary-600' },
  { icon: HeartPulse, title: 'Kardiologische Vorsorge', description: 'Herz-Kreislauf-Untersuchungen inkl. Blutdruck, EKG und Cholesterin-Management.', color: 'bg-red-100 text-red-600' },
  { icon: Activity, title: 'Chronische Erkrankungen', description: 'Langzeitbetreuung bei Diabetes, Bluthochdruck, Schilddrüsenerkrankungen und mehr.', color: 'bg-blue-100 text-blue-600' },
  { icon: Brain, title: 'Psychische Gesundheit', description: 'Integrierte Unterstützung bei Stress, Angst und Depression mit ganzheitlichem Ansatz.', color: 'bg-purple-100 text-purple-600' },
];

export default function ServicesPreview() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">Unsere Leistungen</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-3">Ganzheitliche Versorgung für Ihre Gesundheit</h2>
          <p className="text-gray-500 mt-4 leading-relaxed">Wir bieten ein breites Spektrum medizinischer Leistungen – von der Vorsorge bis zur spezialisierten Behandlung.</p>
          <div className="w-16 h-1 bg-accent-400 mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Image */}
          <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-lg hover-zoom hidden lg:block">
            <img src={CHECKUP_IMG} alt="Gesundheitscheck" className="w-full h-[440px] object-cover transition-transform duration-700" />
          </div>

          {/* Cards */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-6">
            {services.map((service) => (
              <div key={service.title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group border border-gray-100 hover:border-primary-200 hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link to="/leistungen" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium group">
            Alle Leistungen ansehen
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
