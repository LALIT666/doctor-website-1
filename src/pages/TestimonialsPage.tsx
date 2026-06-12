import { Star, Quote } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CTABanner from '../components/CTABanner';

const HAPPY_IMG = 'https://images.pexels.com/photos/6285382/pexels-photo-6285382.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';

const testimonials = [
  { name: 'Martina Schneider', role: 'Patientin seit 2019', text: 'Dr. Müller ist die aufmerksamste und fürsorglichste Ärztin, die ich je hatte. Sie nimmt sich wirklich Zeit zum Zuhören und erklärt alles so, dass man sich informiert und befähigt fühlt, eigene Gesundheitsentscheidungen zu treffen.', rating: 5, initials: 'MS', color: 'bg-primary-100 text-primary-700' },
  { name: 'Thomas Weber', role: 'Patient seit 2020', text: 'Nach jahrelangem Kampf mit meinem Diabetes hat Dr. Müller einen umfassenden Therapieplan erstellt, der endlich funktioniert. Meine HbA1c-Werte waren nie besser. Ich bin so dankbar für ihre Expertise und Geduld.', rating: 5, initials: 'TW', color: 'bg-accent-100 text-accent-700' },
  { name: 'Claudia Fischer', role: 'Patientin seit 2018', text: 'Das gesamte Erlebnis in Dr. Müllers Praxis ist wunderbar – vom freundlichen Personal bis zu den modernen Räumlichkeiten. Dr. Müller hat bei einer Routineuntersuchung ein Gesundheitsproblem frühzeitig erkannt.', rating: 5, initials: 'CF', color: 'bg-blue-100 text-blue-700' },
  { name: 'Stefan Braun', role: 'Patient seit 2021', text: 'Ich hatte immer Angst vor Arztbesuchen, aber Dr. Müller hat das komplett verändert. Sie schafft eine angenehme Atmosphäre und erklärt jeden Schritt. Endlich habe ich eine Ärztin, der ich voll vertraue.', rating: 5, initials: 'SB', color: 'bg-emerald-100 text-emerald-700' },
  { name: 'Anna Hoffmann', role: 'Patientin seit 2017', text: 'Die Ernährungsberatung bei Dr. Müller war lebensverändernd. In Kombination mit der medizinischen Betreuung konnte ich mein Gewicht erfolgreich reduzieren und fühle mich so fit wie seit Jahren nicht mehr.', rating: 5, initials: 'AH', color: 'bg-pink-100 text-pink-700' },
  { name: 'Michael Krüger', role: 'Patient seit 2022', text: 'Nach einem Umzug nach Berlin war ich auf der Suche nach einem guten Internisten. Dr. Müller wurde mir mehrfach empfohlen – und die Empfehlungen waren absolut berechtigt. Moderne Diagnostik und kurze Wartezeiten.', rating: 5, initials: 'MK', color: 'bg-amber-100 text-amber-700' },
  { name: 'Petra Richter', role: 'Patientin seit 2019', text: 'Dr. Müller hat mir geholfen, meine chronischen Kopfschmerzen in den Griff zu bekommen. Sie hat nicht nur die Symptome behandelt, sondern die Ursache gesucht und gefunden.', rating: 5, initials: 'PR', color: 'bg-purple-100 text-purple-700' },
  { name: 'Klaus Zimmermann', role: 'Patient seit 2020', text: 'Als Herzpatient bin ich besonders froh, in Dr. Müllers erfahrenen Händen zu sein. Die kardiologische Vorsorge ist erstklassig, und sie nimmt sich bei jedem Termin ausreichend Zeit.', rating: 5, initials: 'KZ', color: 'bg-teal-100 text-teal-700' },
  { name: 'Lisa Meier', role: 'Patientin seit 2023', text: 'Selbst als neue Patientin wurde ich sofort herzlich aufgenommen. Das Praxisteam ist unglaublich freundlich und die Online-Terminbuchung macht alles so einfach. Dr. Müller ist eine großartige Ärztin.', rating: 5, initials: 'LM', color: 'bg-red-100 text-red-700' },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        title="Patientenbewertungen"
        subtitle="Echte Erfahrungen unserer Patientinnen und Patienten."
        breadcrumb="Bewertungen"
      />

      {/* Banner image */}
      <section className="relative h-64 md:h-72 overflow-hidden">
        <img src={HAPPY_IMG} alt="Zufriedene Patienten" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/70 to-transparent flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-white text-xl md:text-2xl font-serif font-semibold max-w-lg">
              „Das Vertrauen unserer Patienten ist unsere größte Auszeichnung."
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Rating */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-accent-50 border border-accent-200 rounded-2xl px-8 py-5">
              <span className="text-5xl font-bold text-gray-900">4,9</span>
              <div className="text-left">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-500 text-sm mt-1">Basierend auf über 250 Bewertungen</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-gray-50 rounded-2xl p-8 relative group hover:bg-primary-50 transition-colors border border-gray-100">
                <Quote className="w-10 h-10 text-primary-200 mb-4" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 text-sm">„{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-full ${t.color} flex items-center justify-center font-semibold text-sm`}>{t.initials}</div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-gray-400 text-xs">{t.role}</p>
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
