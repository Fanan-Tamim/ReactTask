import news1 from "../assets/news1.jpg";
import news2 from "../assets/news2.jpg";
import news3 from "../assets/news3.jpg";

const newsPosts = [
  {
    image: news1,
    title: "صانع بوظة فلسطيني يجتاح الشرق الأوسط",
    date: "December 2015 12",
    author: "نشر بواسطة: جولف نيوز",
  },
  {
    image: news2,
    title: "بوظة الأرز قريبا في سلطنة عمان",
    date: "March 2017 01",
    author: "نشر بواسطة: القدس دوت كوم",
  },
  {
    image: news3,
    title:
      "سلسلة متاجر سبار في عمان تعرض منتجات بوظة الأرز في كافة مواقعها في السلطنة",
    date: "May 2017 02",
    author: "نشر بواسطة: مسقط",
  },
];

export default function News() {
  return (
    <section className="py-16 bg-amber-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <h2 className="text-4xl text-blue-800 mb-10 text-center">الأخبار</h2>

        {/* News Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsPosts.map((post, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover bg-gray-100"
              />
              <div className="p-4 flex flex-col justify-between h-48">
                <h3 className="text-xl text-blue-800 text-center ">
                  {post.title}
                </h3>
                <div className="flex flex-col items-center gap-1 text-blue-800 text-sm mt-12">
                  <span className="flex items-center gap-1">
                    <i className="fa-regular fa-calendar"></i>
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <i className="fa-regular fa-user"></i>
                    {post.author}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
