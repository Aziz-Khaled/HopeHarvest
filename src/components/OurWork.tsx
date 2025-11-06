import { Package, Sprout, Heart, Handshake } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function OurWork() {
  const programs = [
    {
      title: 'Food Distribution',
      description: 'Direct food aid to families and individuals in need across all regions of Tunisia.',
      icon: Package,
      color: 'from-green-500 to-green-600',
      image: 'https://images.unsplash.com/photo-1752584158885-3fa5bef744a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGlzdHJpYnV0aW9uJTIwY29tbXVuaXR5fGVufDF8fHx8MTc2MjM0MzcwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Community Farming',
      description: 'Sustainable agriculture projects that empower communities to grow their own food.',
      icon: Sprout,
      color: 'from-yellow-500 to-yellow-600',
      image: 'https://images.unsplash.com/photo-1757973779480-539b5f0d3a04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtaW5nJTIwaGFydmVzdCUyMHZlZ2V0YWJsZXN8ZW58MXx8fHwxNzYyMzQzNzA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Nutrition Awareness',
      description: 'Education programs promoting healthy eating habits and nutritional knowledge.',
      icon: Heart,
      color: 'from-red-500 to-pink-600',
      image: 'https://images.unsplash.com/photo-1670164746971-526862906e50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxudXRyaXRpb24lMjBoZWFsdGh5JTIwZm9vZHxlbnwxfHx8fDE3NjIzMDA3NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Partnership Programs',
      description: 'Collaborations with local organizations, businesses, and government agencies.',
      icon: Handshake,
      color: 'from-blue-500 to-blue-600',
      image: 'https://images.unsplash.com/photo-1697665387559-253e7a645e96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBwYXJ0bmVyc2hpcCUyMGhhbmRzfGVufDF8fHx8MTc2MjM0MzcwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  return (
    <section id="our-work" className="py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4 text-green-700">Our Work</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We focus on comprehensive programs that address hunger from multiple angles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <div
                key={program.title}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-60`}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <Icon className="text-gray-800" size={32} />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-gray-900 mb-3">{program.title}</h3>
                  <p className="text-gray-600">{program.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
