import { Calendar, MapPin, ArrowRight } from 'lucide-react';

export function Events() {
  const upcomingEvents = [
    {
      title: 'Community Food Drive',
      date: 'November 15, 2025',
      location: 'Tunis Central Market',
      description: 'Join us for our monthly food collection drive. We need volunteers to help collect and sort donated food items.',
      type: 'upcoming',
    },
    {
      title: 'Nutrition Workshop',
      date: 'November 22, 2025',
      location: 'Sfax Community Center',
      description: 'Free workshop on healthy eating and meal planning for families on a budget.',
      type: 'upcoming',
    },
    {
      title: 'Farm-to-Table Initiative Launch',
      date: 'December 5, 2025',
      location: 'Sousse Agricultural Cooperative',
      description: 'Launch event for our new program connecting local farmers with community kitchens.',
      type: 'upcoming',
    },
  ];

  const pastEvents = [
    {
      title: 'Annual Fundraising Gala',
      date: 'October 10, 2025',
      location: 'Carthage Convention Center',
      description: 'Successful fundraising event that raised over 250,000 TND for hunger relief programs.',
      type: 'past',
    },
    {
      title: 'School Meal Program Kickoff',
      date: 'September 5, 2025',
      location: 'Multiple schools across Tunisia',
      description: 'Launched our school meal program serving nutritious breakfasts to 5,000 children.',
      type: 'past',
    },
  ];

  return (
    <section id="events" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4 text-green-700">Events</h2>
          <p className="text-xl text-gray-600">Join us in making a difference</p>
        </div>

        {/* Upcoming Events */}
        <div className="mb-16">
          <h3 className="text-3xl mb-8 text-gray-800">Upcoming Events</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <div
                key={event.title}
                className="bg-gradient-to-br from-yellow-50 to-green-50 rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-yellow-200 flex flex-col"
              >
                <div className="flex items-start gap-2 mb-3">
                  <Calendar className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  <span className="text-green-700">{event.date}</span>
                </div>
                <h4 className="text-gray-900 mb-3">{event.title}</h4>
                <div className="flex items-start gap-2 mb-3">
                  <MapPin className="text-gray-500 flex-shrink-0 mt-1" size={16} />
                  <span className="text-gray-600">{event.location}</span>
                </div>
                <p className="text-gray-600 mb-4 flex-grow">{event.description}</p>
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 w-full">
                  Apply Now
                  <ArrowRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Past Events */}
        <div>
          <h3 className="text-3xl mb-8 text-gray-800">Past Events</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pastEvents.map((event) => (
              <div
                key={event.title}
                className="bg-gray-50 rounded-xl p-6 shadow-md border border-gray-200"
              >
                <div className="flex items-start gap-2 mb-3">
                  <Calendar className="text-gray-500 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-600">{event.date}</span>
                </div>
                <h4 className="text-gray-900 mb-3">{event.title}</h4>
                <div className="flex items-start gap-2 mb-3">
                  <MapPin className="text-gray-500 flex-shrink-0 mt-1" size={16} />
                  <span className="text-gray-600">{event.location}</span>
                </div>
                <p className="text-gray-600">{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
