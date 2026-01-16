import { Calendar, MapPin, Clock } from "lucide-react";
import independenceImg from "@assets/14.jpeg";

// Events data
const events = [
  {
    id: 1,
    title: "Annual Sports Day 2025",
    date: "Feb 15, 2025",
    time: "9:00 AM",
    location: "School Ground",
    description: "A day filled with energy and enthusiasm as students compete in various track and field events.",
    image: "https://images.unsplash.com/photo-1576267423048-15c0040fec78?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Science Exhibition",
    date: "Mar 10, 2025",
    time: "10:00 AM",
    location: "School Hall",
    description: "Showcasing the innovative projects and scientific models created by our brilliant students.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Art & Craft Workshop",
    date: "Mar 25, 2025",
    time: "11:00 AM",
    location: "Art Room",
    description: "A creative workshop designed to bring out the artistic talents of young learners.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2071&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Independence Day Celebration",
    date: "Aug 15, 2025",
    time: "8:00 AM",
    location: "Main Assembly Area",
    description: "Flag hoisting ceremony followed by cultural performances by students.",
    image: independenceImg,
  }
];

export default function Events() {
  return (
    <div className="min-h-screen bg-white pb-24">
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4">Events & Activities</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Life at Sharon Mission School is vibrant and full of learning opportunities beyond the classroom.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-slate-100 group">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg font-bold text-slate-900 shadow-sm">
                  {event.date.split(',')[0]}
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold font-display text-slate-900 mb-4">{event.title}</h3>
                
                <div className="flex flex-col space-y-3 mb-6">
                  <div className="flex items-center text-slate-600 text-sm">
                    <Calendar className="w-4 h-4 mr-3 text-primary" />
                    {event.date}
                  </div>
                  <div className="flex items-center text-slate-600 text-sm">
                    <Clock className="w-4 h-4 mr-3 text-primary" />
                    {event.time}
                  </div>
                  <div className="flex items-center text-slate-600 text-sm">
                    <MapPin className="w-4 h-4 mr-3 text-primary" />
                    {event.location}
                  </div>
                </div>

                <p className="text-slate-600 leading-relaxed mb-6">
                  {event.description}
                </p>

                <button className="text-primary font-semibold hover:text-green-700 text-sm uppercase tracking-wide">
                  View Details &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
