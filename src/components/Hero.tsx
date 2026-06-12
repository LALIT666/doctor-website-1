import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Clock, Heart } from 'lucide-react';

const DOCTOR_IMG = 'https://images.pexels.com/photos/29995617/pexels-photo-29995617.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800';
const CONSULT_IMG = 'https://images.pexels.com/photos/7659573/pexels-photo-7659573.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-accent-400 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-primary-400 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm text-white/80">
              <Award className="w-4 h-4 text-accent-400" />
              Fachärztin für Innere Medizin
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
              Ihre Gesundheit,{' '}
              <span className="text-accent-400">unsere Priorität</span>
            </h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-xl">
              Dr. Sarah Müller bietet einfühlsame, individuelle Gesundheitsversorgung
              mit über 15 Jahren Erfahrung. Von der Vorsorge bis zur Behandlung
              chronischer Erkrankungen – wir begleiten Sie auf jedem Schritt.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/kontakt"
                className="group inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-7 py-3.5 rounded-full font-medium transition-all"
              >
                Termin vereinbaren
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/leistungen"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-7 py-3.5 rounded-full font-medium transition-all"
              >
                Unsere Leistungen
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-accent-400">
                  <Clock className="w-4 h-4" />
                  <span className="text-2xl font-bold text-white">15+</span>
                </div>
                <p className="text-sm text-white/50">Jahre Erfahrung</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-accent-400">
                  <Users className="w-4 h-4" />
                  <span className="text-2xl font-bold text-white">10.000+</span>
                </div>
                <p className="text-sm text-white/50">Patienten behandelt</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-accent-400">
                  <Award className="w-4 h-4" />
                  <span className="text-2xl font-bold text-white">4,9</span>
                </div>
                <p className="text-sm text-white/50">Patientenbewertung</p>
              </div>
            </div>
          </div>

          {/* Doctor Image Collage */}
          <div className="hidden lg:flex justify-end">
            <div className="relative">
              {/* Main image */}
              <div className="w-[420px] h-[520px] rounded-3xl overflow-hidden shadow-2xl hover-zoom">
                <img src={DOCTOR_IMG} alt="Dr. Sarah Müller" className="w-full h-full object-cover transition-transform duration-700" />
              </div>

              {/* Small floating image */}
              <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-4 border-white/20 animate-float">
                <img src={CONSULT_IMG} alt="Untersuchung" className="w-full h-full object-cover" />
              </div>

              {/* Floating card bottom */}
              <div className="absolute -bottom-6 -left-10 bg-white rounded-2xl p-5 shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Zertifizierte Exzellenz</p>
                    <p className="text-xs text-gray-500">Deutsche Ges. für Innere Medizin</p>
                  </div>
                </div>
              </div>

              {/* Floating heart badge top right */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-accent-500 rounded-2xl flex items-center justify-center shadow-lg animate-float" style={{ animationDelay: '2s' }}>
                <Heart className="w-7 h-7 text-white" fill="white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
