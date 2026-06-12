import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Apple,
  Brain,
  Sun,
  Droplets,
  ShieldCheck,
  ArrowRight,
  Clock,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CTABanner from '../components/CTABanner';

const WELLNESS_IMG = 'https://images.pexels.com/photos/8436684/pexels-photo-8436684.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const STETHOSCOPE_IMG = 'https://images.pexels.com/photos/12585206/pexels-photo-12585206.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const CHECKUP_IMG = 'https://images.pexels.com/photos/14558560/pexels-photo-14558560.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const LAB_IMG = 'https://images.pexels.com/photos/8533143/pexels-photo-8533143.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';

const articles = [
  {
    title: 'Herzgesundheit: 7 Tipps für ein starkes Herz',
    excerpt: 'Erfahren Sie, wie Sie mit einfachen Maßnahmen Ihr Herz-Kreislauf-System stärken und das Risiko für Herzerkrankungen senken können.',
    category: 'Kardiologie',
    readTime: '5 Min.',
    image: STETHOSCOPE_IMG,
    icon: HeartPulse,
    color: 'bg-red-100 text-red-600',
  },
  {
    title: 'Gesunde Ernährung im Alltag',
    excerpt: 'Praktische Tipps für eine ausgewogene Ernährung, die sich leicht in Ihren Alltag integrieren lässt – ohne Verzicht.',
    category: 'Ernährung',
    readTime: '4 Min.',
    image: WELLNESS_IMG,
    icon: Apple,
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Stress erkennen und bewältigen',
    excerpt: 'Chronischer Stress macht krank. Lernen Sie die Warnsignale kennen und entdecken Sie wirksame Strategien zur Stressbewältigung.',
    category: 'Psychische Gesundheit',
    readTime: '6 Min.',
    image: CHECKUP_IMG,
    icon: Brain,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Vorsorgeuntersuchungen: Wann und warum?',
    excerpt: 'Ein Überblick über die wichtigsten Vorsorgeuntersuchungen nach Alter und Geschlecht – und warum sie Leben retten können.',
    category: 'Prävention',
    readTime: '7 Min.',
    image: LAB_IMG,
    icon: ShieldCheck,
    color: 'bg-blue-100 text-blue-600',
  },
];

const tips = [
  {
    icon: Droplets,
    title: 'Ausreichend trinken',
    desc: 'Mindestens 1,5–2 Liter Wasser pro Tag trinken. Ihr Körper braucht Flüssigkeit für alle Stoffwechselprozesse.',
  },
  {
    icon: Sun,
    title: 'Bewegung an der frischen Luft',
    desc: '30 Minuten moderate Bewegung täglich senken das Risiko für Herzkrankheiten, Diabetes und Depression deutlich.',
  },
  {
    icon: Brain,
    title: 'Mentale Pausen einlegen',
    desc: 'Regelmäßige Ruhephasen und Achtsamkeitsübungen stärken die psychische Widerstandsfähigkeit.',
  },
  {
    icon: Apple,
    title: '5 Portionen Obst & Gemüse',
    desc: 'Die Deutsche Gesellschaft für Ernährung empfiehlt täglich 5 Portionen Obst und Gemüse für eine optimale Versorgung.',
  },
  {
    icon: ShieldCheck,
    title: 'Impfschutz prüfen',
    desc: 'Überprüfen Sie regelmäßig Ihren Impfstatus. Viele Impfungen müssen aufgefrischt werden.',
  },
  {
    icon: HeartPulse,
    title: 'Blutdruck regelmäßig messen',
    desc: 'Bluthochdruck verläuft oft symptomlos. Regelmäßige Kontrolle kann schwere Folgeerkrankungen verhindern.',
  },
];

const faqs = [
  { q: 'Wie oft sollte ich zur Vorsorgeuntersuchung gehen?', a: 'Ab 35 Jahren empfehlen wir einen Check-up alle drei Jahre, bei Vorerkrankungen häufiger. Sprechen Sie uns an – wir beraten Sie individuell.' },
  { q: 'Brauche ich eine Überweisung?', a: 'Nein, für den Besuch unserer internistischen Praxis benötigen Sie keine Überweisung. Sie können direkt einen Termin vereinbaren.' },
  { q: 'Wie bereite ich mich auf eine Blutuntersuchung vor?', a: 'Bitte kommen Sie nüchtern (letzte Mahlzeit am Vorabend). Wasser und ungesüßter Tee sind erlaubt. Ihre Medikamente nehmen Sie bitte wie gewohnt ein, sofern nicht anders besprochen.' },
  { q: 'Welche Versicherungen akzeptieren Sie?', a: 'Wir behandeln gesetzlich und privat versicherte Patienten sowie Selbstzahler. Bringen Sie bitte Ihre Versichertenkarte zum Termin mit.' },
  { q: 'Bieten Sie auch Videosprechstunden an?', a: 'Ja, für geeignete Anliegen bieten wir Videosprechstunden an. Bitte sprechen Sie uns bei der Terminvereinbarung darauf an.' },
  { q: 'Was mache ich im Notfall außerhalb der Sprechzeiten?', a: 'Im Notfall rufen Sie bitte den Rettungsdienst unter 112 an. Für dringende, nicht lebensbedrohliche Fälle steht der ärztliche Bereitschaftsdienst unter 116 117 zur Verfügung.' },
];

export default function RatgeberPage() {
  return (
    <>
      <PageHeader
        title="Gesundheitsratgeber"
        subtitle="Wertvolle Tipps und Informationen rund um Ihre Gesundheit."
        breadcrumb="Ratgeber"
      />

      {/* Articles */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">Gesundheitswissen</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-3">Aktuelle Gesundheitsthemen</h2>
            <div className="w-16 h-1 bg-accent-400 mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {articles.map((article) => (
              <div key={article.title} className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all group hover:-translate-y-1 duration-300">
                <div className="overflow-hidden hover-zoom">
                  <img src={article.image} alt={article.title} className="w-full h-56 object-cover transition-transform duration-700" />
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full ${article.color}`}>
                      <article.icon className="w-3.5 h-3.5" />
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-primary-700 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{article.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-primary-600 text-sm font-medium group-hover:gap-2 transition-all cursor-pointer">
                    Weiterlesen <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Tips */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">Tägliche Tipps</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
              Einfache Tipps für jeden Tag
            </h2>
            <p className="text-gray-500 mt-4">Kleine Veränderungen mit großer Wirkung – so bleiben Sie gesund.</p>
            <div className="w-16 h-1 bg-accent-400 mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tips.map((tip) => (
              <div key={tip.title} className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all group">
                <div className="w-12 h-12 rounded-xl bg-primary-100 group-hover:bg-primary-200 flex items-center justify-center mb-4 transition-colors">
                  <tip.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{tip.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">FAQ</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
              Häufig gestellte Fragen
            </h2>
            <div className="w-16 h-1 bg-accent-400 mx-auto mt-6 rounded-full" />
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-semibold text-gray-900 hover:text-primary-700 transition-colors">
                  {faq.q}
                  <span className="text-primary-500 ml-4 shrink-0 transition-transform group-open:rotate-45 text-2xl font-light">+</span>
                </summary>
                <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed -mt-2">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4">Haben Sie weitere Fragen? Wir sind für Sie da!</p>
            <Link
              to="/kontakt"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-7 py-3.5 rounded-full font-medium transition-colors group"
            >
              Kontaktieren Sie uns
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
