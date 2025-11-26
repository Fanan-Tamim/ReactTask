import bgImage from "../assets/contact-us.jpg";

export default function ContactUs() {
  return (
    <section className="relative w-full h-[600px] flex items-center justify-center text-center text-white">
      {/* Background Image */}
      <img
        src={bgImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Blue tint */}
      <div className="absolute inset-0 bg-blue-900/80 z-10"></div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl flex flex-col justify-between h-full w-full">
        {/* Section Title */}
        <h2 className="text-3xl mb-12 mt-12">تواصل معنا</h2>

        {/* Contact Info Cards */}
        <div className="flex justify-between w-full max-w-5xl mt-10 mx-auto">
          {/* Phone */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-orange-300 flex items-center justify-center text-white text-lg shadow-lg">
              <i className="fa-solid fa-phone"></i>
            </div>
            <div className="flex items-center gap-2 text-white text-sm">
              <i className="fa-solid fa-phone text-sm"></i>
              <p>+970 9 2322777</p>
            </div>
            <div className="flex items-center gap-2 text-white text-sm">
              <i className="fa-solid fa-fax text-sm"></i>
              <p>+970 9 2326222</p>
            </div>
            <p className="text-xs">
              اطلب الرقم 972 بدلا من 970 عند الاتصال من الدول غير العربية
            </p>
          </div>
          {/* Email */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-orange-300 flex items-center justify-center text-white text-sm shadow-lg">
              <i className="fa-solid fa-envelope"></i>
            </div>
            <p className="text-white text-sm">Info@alarz.ps</p>
          </div>
          {/* Location */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-orange-300 flex items-center justify-center text-white text-lg shadow-lg">
              <i className="fa-solid fa-location-dot"></i>
            </div>
            <p className="text-white text-sm">شركة الآرز للأيس كريم المحدودة</p>
            <p className="text-white text-sm">P.O.Box: 20</p>
            <p className="text-white text-sm">المنطقة الصناعية الشرقية</p>
            <p className="text-white text-sm">نابلس، فلسطين</p>
          </div>
        </div>

        {/* Social Icons Banner */}
        <div className="relative z-20 w-full flex justify-center gap-6 mb-6 bg-white/10 py-4">
          <a
            href="#"
            className="text-orange-300 text-4xl hover:text-orange-400"
          >
            <i className="fa-brands fa-facebook"></i>
          </a>
          <a
            href="#"
            className="text-orange-300 text-4xl hover:text-orange-400"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>
        </div>

        {/* Company Name */}
        <p className="text-white text-sm mb-12">AL ARZ ©</p>
      </div>
    </section>
  );
}
