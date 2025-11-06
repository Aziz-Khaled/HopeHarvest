import { User } from 'lucide-react';
import ranaImage from 'figma:asset/803fc5311ec03ddcbd9109e46ae01e376fe61e3c.png';
import mohamedImage from 'figma:asset/28a4c7c087c55a418afaf255b463022ca67d6d47.png';
import jesserImage from 'figma:asset/28f39f1a48e8d317eb3ba703748acd1426c03838.png';
import ahmedImage from 'figma:asset/ca662a1775c0d967a8897a5654e8ea0844d45a9e.png';
import eyaImage from 'figma:asset/1d8ce7ce362b6d8b63098e92ea8b91543db9a9c6.png';
import sarraImage from 'figma:asset/c1beb02d188115bf58cc914a03b926d2191b2531.png';

export function AboutUs() {
  const team = [
    { name: 'Rana Jebali', role: 'President', image: ranaImage },
    { name: 'Mohamed Aziz Khaled', role: 'Vice President', image: mohamedImage },
    { name: 'Jesser Kouki', role: 'Treasurer', image: jesserImage },
    { name: 'Sarra Gharbi', role: 'Outreach Coordinator', image: sarraImage },
    { name: 'Eya Bouraoui', role: 'Project Coordinator', image: eyaImage },
    { name: 'Ahmed Chaari', role: 'Operations Coordinator', image: ahmedImage },
  ];

  return (
    <section id="about-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission Statement */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl mb-6 text-green-700">About HopeHarvest</h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            HopeHarvest is dedicated to fighting hunger and empowering communities across Tunisia. 
            Through sustainable food support initiatives, community partnerships, and innovative programs, 
            we work tirelessly to ensure no one goes to bed hungry. Our mission is to create lasting change 
            by addressing food insecurity at its roots, fostering community resilience, and building a 
            future where every Tunisian has access to nutritious food.
          </p>
        </div>

        {/* Team Section */}
        <div className="mt-16">
          <h3 className="text-3xl text-center mb-12 text-gray-800">Our Leadership Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-green-100"
              >
                <div className="flex flex-col items-center text-center">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-green-600"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mb-4">
                      <User className="text-white" size={32} />
                    </div>
                  )}
                  <h4 className="text-gray-900 mb-2">{member.name}</h4>
                  <p className="text-green-600">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
