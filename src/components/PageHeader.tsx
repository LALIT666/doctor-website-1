interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export default function PageHeader({ title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-72 h-72 bg-accent-400 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-60 h-60 bg-primary-400 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-primary-300 text-sm font-medium uppercase tracking-widest mb-3">
          Startseite / {breadcrumb}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
          {title}
        </h1>
        <p className="text-white/60 max-w-xl mx-auto text-lg">{subtitle}</p>
        <div className="w-16 h-1 bg-accent-400 mx-auto mt-8 rounded-full" />
      </div>
    </section>
  );
}
