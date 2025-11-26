import about1 from "../assets/about-us1.jpg";
import about2 from "../assets/about-us2.png";
import about3 from "../assets/about-us3.png";
import about4 from "../assets/about-us4.png";

const cards = [
  { image: about1, title: "قصتنا" },
  { image: about2, title: "الموزعين" },
  { image: about3, title: "الصحة والجودة" },
  { image: about4, title: "الشهادات" },
];

export default function AboutUs() {
  return (
    <section className="py-16 bg-amber-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <h2 className="text-4xl text-blue-800 mb-10 text-center">
          من نحن
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 text-center">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
