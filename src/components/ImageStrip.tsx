const images = [
  { src: 'https://images.pexels.com/photos/7108399/pexels-photo-7108399.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600', alt: 'Moderne Praxisräume' },
  { src: 'https://images.pexels.com/photos/7659573/pexels-photo-7659573.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600', alt: 'Blutdruckmessung' },
  { src: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600', alt: 'Unser Team' },
  { src: 'https://images.pexels.com/photos/6627687/pexels-photo-6627687.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600', alt: 'Labordiagnostik' },
];

export default function ImageStrip() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-primary-600 font-medium text-sm uppercase tracking-widest">Einblicke</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
            Ein Blick in unsere Praxis
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div key={i} className="rounded-2xl overflow-hidden shadow-md hover-zoom group cursor-pointer">
              <div className="relative">
                <img src={img.src} alt={img.alt} className="w-full h-48 md:h-56 object-cover transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-sm font-medium">{img.alt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
