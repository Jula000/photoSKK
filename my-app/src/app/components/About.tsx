import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl mb-8">About Kate</h2>
            <div className="space-y-6 leading-relaxed">
              <p>
                I’m a photographer who believes every moment has a story worth
                remembering. My work is inspired by the simple truth that life
                is full of fleeting, beautiful moments—moments that matter,
                moments that deserve to be held onto. Because your laughter,
                your love, your milestones—they won’t stay this way forever.
              </p>
              <p>
                Because the little things, the firsts, the quiet seconds—they’re
                worth keeping. My goal is to make sure your moments aren’t just
                lived, but remembered, long after the day has passed. I approach
                each session with care, connection, and authenticity, capturing
                your story as it unfolds naturally. Whether it’s a wedding, a
                family milestone, or a personal portrait, I aim to create images
                that feel real, intimate, and uniquely you.
              </p>
              <p>
                When I'm not behind the camera, you'll find me exploring new
                hiking trails, experimenting with film photography, or spending
                time with my rescue dog, Milo. I believe that life's most
                beautiful moments happen when we're being authentically
                ourselves.
              </p>
            </div>
            <div className="mt-8">
              <h3 className="text-xl mb-4">Awards & Recognition</h3>
              <ul className="space-y-2">
                <li>• Wedding Photography Excellence Award 2023</li>
                <li>• Featured in California Bride Magazine</li>
                <li>• Top 50 Portrait Photographers, West Coast</li>
              </ul>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1631882453346-e819e1b5f9bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoZXIlMjBwb3J0cmFpdCUyMHdvbWFufGVufDF8fHx8MTc1NTU3Mjk2Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Elena Rodriguez - Photographer"
                className="w-full h-96 lg:h-[500px] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
