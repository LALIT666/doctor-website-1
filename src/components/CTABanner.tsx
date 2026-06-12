import { Link } from 'react-router-dom';
import { Phone, CalendarDays } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-primary-900" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-400 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-300 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <CalendarDays className="w-12 h-12 text-accent-400 mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
          Bereit für den ersten Schritt?
        </h2>
        <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
          Ob Routineuntersuchung oder spezifisches Gesundheitsanliegen –
          Dr. Müller und ihr Team sind für Sie da und bieten die Betreuung,
          die Sie verdienen.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/kontakt"
            className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-8 py-3.5 rounded-full font-medium transition-colors"
          >
            <CalendarDays className="w-4 h-4" />
            Online buchen
          </Link>
          <a
            href="tel:+4930123456789"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-3.5 rounded-full font-medium transition-colors"
          >
            <Phone className="w-4 h-4" />
            Anrufen: 030 1234 5678
          </a>
        </div>
      </div>
    </section>
  );
}
