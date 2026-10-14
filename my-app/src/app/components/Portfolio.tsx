import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function Portfolio() {
  const portfolioItems = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1722872112546-936593441be8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBlbGVnYW50fGVufDF8fHx8MTc1NTU3Mjk2Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Wedding Photography",
      category: "Weddings",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1643968612613-fd411aecd1fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBob3RvZ3JhcGhlciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NTU1NzI5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Portrait Sessions",
      category: "Portraits",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1667318531509-664a14d76535?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBwaG90b2dyYXBoeSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NTU0OTQ0MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Nature & Landscapes",
      category: "Nature",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1721003080968-9923474ad739?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcGhvdG9ncmFwaHklMjBzdHVkaW98ZW58MXx8fHwxNzU1NTcyOTY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Fashion & Editorial",
      category: "Fashion",
    },
  ];

  return (
    <section id="portfolio" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">Portfolio</h2>
          <p className="text-xl max-w-2xl mx-auto text-[var(--textColor2)]">
            A collection of my favorite moments captured through the lens
          </p>
          <p className="text-textColor2 font-semibold text-lg">Текст</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-sm"
            >
              <ImageWithFallback
                src={item.image}
                alt={item.title}
                className="w-full h-80 lg:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-2xl mb-2">{item.title}</h3>
                  <p className="text-sm uppercase tracking-wide">
                    {item.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block bg-black text-white px-8 py-3 rounded-sm hover:bg-gray-800 transition-colors"
          >
            View Full Gallery
          </a>
        </div>
      </div>
    </section>
  );
}
