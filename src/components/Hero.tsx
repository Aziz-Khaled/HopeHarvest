import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section id="home" className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1595506417208-6b298a3537b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBmb29kJTIwc3VwcG9ydCUyMHZvbHVudGVlcnN8ZW58MXx8fHwxNzYyMzQzNzA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Community volunteers supporting food distribution"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-green-800/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl mb-6 text-white">
          Hope Grows, Hunger Goes
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/95">
          Empowering communities and fighting hunger across Tunisia.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg">
            Donate Now
          </button>
          <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full border-2 border-white transition-all backdrop-blur-sm">
            Join Us
          </button>
        </div>
      </div>
    </section>
  );
}
