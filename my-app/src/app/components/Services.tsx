import { Camera, Heart, Users, MapPin } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Heart,
      title: "Wedding Photography",
      description:
        "Complete wedding day coverage from getting ready to the last dance. Includes engagement session and online gallery.",
      price: "Starting at $2,500",
    },
    {
      icon: Camera,
      title: "Portrait Sessions",
      description:
        "Individual, couple, or family portraits in studio or on location. Perfect for headshots, family memories, or special occasions.",
      price: "Starting at $350",
    },
    {
      icon: Users,
      title: "Event Photography",
      description:
        "Corporate events, parties, and celebrations. Professional documentation of your special moments and gatherings.",
      price: "Starting at $500",
    },
    {
      icon: MapPin,
      title: "Destination Sessions",
      description:
        "Travel photography for weddings, elopements, or portrait sessions. Creating memories in your dream location.",
      price: "Custom pricing",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional photography services tailored to capture your most
            important moments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-4">
                  <Icon className="h-8 w-8 text-gray-700" />
                </div>
                <h3 className="text-xl mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <p className="-medium text-gray-900">{service.price}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Each session includes professional editing, an online gallery, and
            print release.
          </p>
          <a
            href="#contact"
            className="inline-block bg-black text-white px-8 py-3 rounded-sm hover:bg-gray-800 transition-colors"
          >
            Book a Session
          </a>
        </div>
      </div>
    </section>
  );
}
