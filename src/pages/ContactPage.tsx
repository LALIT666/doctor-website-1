import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  Car,
  TrainFront,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <PageHeader
        title="Kontakt & Termin"
        subtitle="Vereinbaren Sie Ihren Termin oder kontaktieren Sie uns bei Fragen."
        breadcrumb="Kontakt"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-gray-50 rounded-2xl p-7 border border-gray-100">
                <h3 className="font-semibold text-gray-900 text-lg mb-6">
                  Kontaktinformationen
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Adresse</p>
                      <p className="text-gray-500 text-sm">
                        Friedrichstraße 123
                        <br />
                        10117 Berlin
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Telefon</p>
                      <p className="text-gray-500 text-sm">030 1234 5678</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">E-Mail</p>
                      <p className="text-gray-500 text-sm">info@dr-mueller-praxis.de</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Sprechzeiten</p>
                      <div className="text-gray-500 text-sm space-y-0.5">
                        <p>Mo – Fr: 08:00 – 18:00 Uhr</p>
                        <p>Samstag: 09:00 – 14:00 Uhr</p>
                        <p>Sonntag: Geschlossen</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Anfahrt */}
              <div className="bg-gray-50 rounded-2xl p-7 border border-gray-100">
                <h3 className="font-semibold text-gray-900 text-lg mb-4">
                  Anfahrt
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <TrainFront className="w-5 h-5 text-primary-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Öffentliche Verkehrsmittel</p>
                      <p className="text-gray-500 text-sm">
                        U-Bahn: Friedrichstraße (U6) – 2 Min. Fußweg
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Car className="w-5 h-5 text-primary-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Mit dem Auto</p>
                      <p className="text-gray-500 text-sm">
                        Parkhaus Friedrichstraße direkt gegenüber
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-56">
                <iframe
                  title="Praxis-Standort"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2427.9230345437347!2d13.386509!3d52.520007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a851c655f20989%3A0x26bbfb4e84674c63!2sFriedrichstra%C3%9Fe%2C+Berlin!5e0!3m2!1sde!2sde!4v1630100000000!5m2!1sde!2sde"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h3 className="font-semibold text-gray-900 text-lg mb-2">
                  Termin anfragen
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                  Füllen Sie das Formular aus und wir melden uns innerhalb von
                  24 Stunden bei Ihnen.
                </p>

                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <CheckCircle className="w-16 h-16 text-primary-500 mb-4" />
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">
                      Anfrage gesendet!
                    </h4>
                    <p className="text-gray-500">
                      Wir kontaktieren Sie innerhalb von 24 Stunden zur
                      Terminbestätigung.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Vorname *
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-colors"
                          placeholder="Max"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Nachname *
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-colors"
                          placeholder="Mustermann"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          E-Mail *
                        </label>
                        <input
                          type="email"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-colors"
                          placeholder="max@beispiel.de"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Telefon *
                        </label>
                        <input
                          type="tel"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-colors"
                          placeholder="030 1234 5678"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Wunschtermin
                        </label>
                        <input
                          type="date"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Gewünschte Leistung
                        </label>
                        <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-colors text-gray-700">
                          <option>Allgemeine Untersuchung</option>
                          <option>Kardiologische Vorsorge</option>
                          <option>Chronische Erkrankungen</option>
                          <option>Psychische Gesundheit</option>
                          <option>Präventionsmedizin</option>
                          <option>Frauengesundheit</option>
                          <option>Labordiagnostik</option>
                          <option>Ernährungsberatung</option>
                          <option>Sonstiges</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Versicherungsart
                      </label>
                      <div className="flex gap-6">
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                          <input
                            type="radio"
                            name="insurance"
                            defaultChecked
                            className="accent-primary-600"
                          />
                          Gesetzlich versichert
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                          <input
                            type="radio"
                            name="insurance"
                            className="accent-primary-600"
                          />
                          Privat versichert
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                          <input
                            type="radio"
                            name="insurance"
                            className="accent-primary-600"
                          />
                          Selbstzahler
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Nachricht
                      </label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-colors resize-none"
                        placeholder="Bitte beschreiben Sie Ihre Beschwerden oder den Grund Ihres Besuchs..."
                      />
                    </div>

                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        required
                        className="mt-1 accent-primary-600"
                      />
                      <span className="text-xs text-gray-500">
                        Ich stimme der Verarbeitung meiner personenbezogenen Daten
                        gemäß der{' '}
                        <a href="#" className="text-primary-600 underline">
                          Datenschutzerklärung
                        </a>{' '}
                        zu. *
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3.5 rounded-full font-medium transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Anfrage senden
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">
              Kassenärztliche Zulassung
            </h3>
            <p className="text-gray-500 leading-relaxed">
              Unsere Praxis ist für gesetzlich und privat versicherte Patienten
              zugelassen. Wir behandeln auch Selbstzahler und Patienten mit
              Berufsgenossenschaftlichen Überweisungen. Bitte bringen Sie Ihre
              Versichertenkarte zum Termin mit.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
