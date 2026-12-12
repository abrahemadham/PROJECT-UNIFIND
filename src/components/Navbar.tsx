
const Navbar = () => {
  return (
    <header className="sticky top-0 z-30 bg-forest text-white border-b-2 border-gold shadow-sm">

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
             <div className="w-11 h-11 rounded-full bg-white 
             flex items-center justify-center overflow-hidden">
                <img
                 src="/logo.png"
                 alt="UNIFIND Logo"
                 className="w-full h-full object-contain"
                 />
             </div>

          <span className="font-bold text-xl tracking-tight">
            UNIFIND
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">

          <a href="/" className="hover:text-lime transition-colors">
            Home
          </a>

          <a href="/browse" className="hover:text-lime transition-colors">
            Browse Items
          </a>

          <a href="/report-lost" className="text-lime border-b-2 border-lime py-1">
            Report Item
          </a>

          <a href="/profile" className="hover:text-lime transition-colors">
            My Profile
          </a>

        </nav>

        {/* Login Button */}
        <a
          href="/login"
          className="hidden sm:inline-flex bg-lime text-forest font-semibold px-4 py-2 rounded-md hover:brightness-95 transition"
        >
          Login / Sign Up
        </a>

      </div>
    </header>
  );
};

export default Navbar;
