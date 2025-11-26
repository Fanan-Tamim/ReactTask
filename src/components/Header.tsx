import logo from "../assets/logo-b.png";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div
        className="flex items-center justify-between px-12 py-0 max-w-7xl mx-auto"
        dir="rtl"
      >
        {/* Logo */}
        <div>
          <img src={logo} alt="logo" className="w-50 h-30 object-contain" />
        </div>

        {/* Navigation Bar*/}
        <nav className="flex-1">
          <ul className="flex justify-center gap-8 text-lg font-semibold text-blue-800">
            <li className="cursor-pointer hover:text-orange-300">الرئيسية</li>
            <li className="cursor-pointer hover:text-orange-300">من نحن</li>
            <li className="cursor-pointer hover:text-orange-300">منتجاتنا</li>
            <li className="cursor-pointer hover:text-orange-300">الأخبار</li>
            <li className="cursor-pointer hover:text-orange-300">اتصل بنا</li>
          </ul>
        </nav>

        {/* Language & Icons */}
        <div className="flex items-center gap-4">
          <a href="#" className="text-blue-800 hover:text-blue-600 text-2xl">
            <i className="fa-brands fa-facebook"></i>
          </a>

          <a href="#" className="text-blue-800 hover:text-pink-600 text-2xl">
            <i className="fa-brands fa-instagram"></i>
          </a>

          <span className="text-xl font-semibold text-blue-800 hover:text-blue-600 cursor-pointer">
            English
          </span>
        </div>
      </div>
    </header>
  );
}
