import {
  GraduationCap,
  Stethoscope,
  HeartPulse,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CTABanner from '../components/CTABanner';

const DOCTOR_IMG = 'https://images.pexels.com/photos/29995617/pexels-photo-29995617.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800';
const CONSULT_IMG = 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const TEAM_IMG = 'https://images.pexels.com/photos/6129502/pexels-photo-6129502.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const CHECKUP_IMG = 'https://images.pexels.com/photos/14558557/pexels-photo-14558557.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';

const highlights = [
  { icon: GraduationCap, title: 'Charité Berlin', desc: 'Studium der Humanmedizin' },
  { icon: Stethoscope, title: 'Universitätsklinikum', desc: 'Facharztausbildung Innere Medizin' },
  { icon: HeartPulse, title: 'Patientenorientiert', desc: 'Ganzheitlicher Behandlungsansatz' },
  { icon: ShieldCheck, title: 'Zertifiziert', desc: 'Deutsche Gesellschaft für Innere Medizin' },
];

const timeline = [
  { year: '2005', title: 'Approbation als Ärztin', desc: 'Abschluss des Medizinstudiums an der Charité Berlin mit Auszeichnung.' },
  { year: '2010', title: 'Facharztanerkennung', desc: 'Abschluss der Facharztweiterbildung für Innere Medizin am Universitätsklinikum.' },
  { year: '2012', title: 'Praxisgründung', desc: 'Eröffnung der eigenen Praxis für Innere Medizin in Berlin-Mitte.' },
  { year: '2018', title: 'Erweiterung der Praxis', desc: 'Ausbau des Leistungsspektrums und Modernisierung der Praxisräume.' },
  { year: '2023', title: 'Auszeichnung', desc: 'Ausgezeichnet als eine der besten Internistinnen Berlins.' },
];

const values = [
  { title: 'Empathie', desc: 'Jeder Patient wird mit Respekt, Mitgefühl und Verständnis behandelt.' },
  { title: 'Kompetenz', desc: 'Stets auf dem neuesten Stand der medizinischen Forschung und Praxis.' },
  { title: 'Transparenz', desc: 'Offene Kommunikation über Diagnosen, Therapien und Behandlungsmöglichkeiten.' },
  { title: 'Prävention', desc: 'Vorsorge ist die beste Medizin – wir handeln proaktiv für Ihre Gesundheit.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Über Mich"
        subtitle="Lernen Sie Dr. Sarah Müller und ihre Philosophie kennen."
        breadcrumb="Über Mich"
      />

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image collage */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-lg hover-zoom">
                <img src={DOCTOR_IMG} alt="Dr. Sarah Müller" className="w-full h-[500px] object-cover object-top transition-transform duration-700" />
              </div>
              {/* Small overlay image */}
              <div className="absolute -bottom-8 -right-6 w-40 h-40 rounded-2xl overflow-hidden shadow-xl border-4 border-white animate-float hidden md:block">
                <img src={CHECKUP_IMG} alt="Untersuchung" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-100 rounded-2xl -z-10" />
            </div>

            {/* Content */}
            <div className="space-y-6">
              <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">Herzlich Willkommen</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">Dr. med. Sarah Müller</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Als Fachärztin für Innere Medizin habe ich meine Karriere der
                erstklassigen Patientenversorgung gewidmet. Mit über 15 Jahren
                Berufserfahrung verbinde ich evidenzbasierte Medizin mit
                aufrichtigem Mitgefühl.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Nach meinem Studium an der Charité Berlin und der
                Facharztausbildung am Universitätsklinikum habe ich meine
                Praxis mit einer einfachen Philosophie gegründet: Jeden
                Patienten wie ein Familienmitglied behandeln.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                {highlights.map((item) => (
                  <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors group">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 group-hover:bg-primary-200 flex items-center justify-center shrink-0 transition-colors">
                      <item.icon className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{item.title}</h4>
                      <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image banner */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img src={TEAM_IMG} alt="Medizinisches Team" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/80 to-primary-900/40 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white max-w-lg">
              Medizin ist für uns mehr als ein Beruf – es ist Berufung.
            </h2>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">Werdegang</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-3">Mein beruflicher Weg</h2>
            <div className="w-16 h-1 bg-accent-400 mx-auto mt-6 rounded-full" />
          </div>

          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-primary-200 hidden sm:block" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-xs shrink-0 relative z-10">
                    {item.year}
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg">{item.title}</h3>
                    <p className="text-gray-500 mt-1 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">Philosophie</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">Unsere Werte & Philosophie</h2>
              <p className="text-gray-600 leading-relaxed">
                Mein Ziel ist es, eine vertrauensvolle Arzt-Patienten-Beziehung
                aufzubauen. Ich glaube daran, dass gute Medizin mehr ist als
                nur Symptombehandlung – es geht um den ganzen Menschen.
              </p>
              <div className="space-y-4 pt-2">
                {values.map((v) => (
                  <div key={v.title} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{v.title}</h4>
                      <p className="text-gray-500 text-sm">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg hover-zoom">
              <img src={CONSULT_IMG} alt="Arzt-Patienten-Gespräch" className="w-full h-[420px] object-cover transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
