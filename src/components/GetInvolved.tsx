import { Users, Heart, Handshake } from 'lucide-react';

export function GetInvolved() {
  const ways = [
    {
      title: 'Volunteer',
      description: 'Join our team of dedicated volunteers and make a direct impact in your community.',
      icon: Users,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
    },
    {
      title: 'Donate',
      description: 'Your financial support helps us expand our reach and feed more families in need.',
      icon: Heart,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
    },
    {
      title: 'Partner with Us',
      description: 'Collaborate with HopeHarvest to amplify our impact through strategic partnerships.',
      icon: Handshake,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
  ];

  return (
    <section id="get-involved" className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4 text-green-700">Get Involved</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            There are many ways you can contribute to our mission of ending hunger in Tunisia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ways.map((way) => {
            const Icon = way.icon;
            return (
              <div
                key={way.title}
                className={`${way.bgColor} rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border ${way.borderColor} flex flex-col items-center text-center`}
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${way.color} rounded-full flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="text-white" size={36} />
                </div>
                <h3 className="text-gray-900 mb-4">{way.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{way.description}</p>
                <button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-3 rounded-full transition-all transform hover:scale-105 shadow-md">
                  Learn More
                </button>
              </div>
            );
          })}
        </div>

        {/* Call to Action Banner */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-12 text-center text-white shadow-xl">
          <h3 className="text-3xl mb-4 text-white">Ready to Make a Difference?</h3>
          <p className="text-xl mb-8 text-white/90">
            Every action counts. Join HopeHarvest today and be part of the solution to end hunger in Tunisia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg">
              Start Volunteering
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full border-2 border-white transition-all backdrop-blur-sm">
              Make a Donation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
