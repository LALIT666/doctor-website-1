import { Link } from 'react-router-dom';
import { Star, Quote, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Martina Schneider',
    role: 'Patientin seit 2019',
    text: 'Dr. Müller ist die aufmerksamste und fürsorglichste Ärztin, die ich je hatte. Sie nimmt sich Zeit zum Zuhören und erklärt alles verständlich.',
    rating: 5,
    initials: 'MS',
    color: 'bg-primary-100 text-primary-700',
  },
  {
    name: 'Thomas Weber',
    role: 'Patient seit 2020',
    text: 'Nach jahrelangem Kampf mit meinem Diabetes hat Dr. Müller einen Plan erstellt, der endlich funktioniert. Meine Werte waren nie besser!',
    rating: 5,
    initials: 'TW',
    color: 'bg-accent-100 text-accent-700',
  },
  {
    name: 'Claudia Fischer',
    role: 'Patientin seit 2018',
    text: 'Das gesamte Erlebnis in der Praxis ist wunderbar. Dr. Müller hat bei einer Routineuntersuchung ein Gesundheitsproblem frühzeitig erkannt.',
    rating: 5,
    initials: 'CF',
    color: 'bg-blue-100 text-blue-700',
  },
];

export default function TestimonialsPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">
            Bewertungen
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
            Was unsere Patienten sagen
          </h2>
          <div className="w-16 h-1 bg-accent-400 mx-auto mt-6 rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-gray-50 rounded-2xl p-8 relative group hover:bg-primary-50 transition-colors border border-gray-100"
            >
              <Quote className="w-10 h-10 text-primary-200 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent-400" fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                „{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-full ${t.color} flex items-center justify-center font-semibold text-sm`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Link */}
        <div className="text-center mt-12">
          <Link
            to="/bewertungen"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium group"
          >
            Alle Bewertungen lesen
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
