
const Footer = () => {
  return (
    <footer className="bg-forest text-white border-t border-navy mt-auto">

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

         {/* Logo and Description */}
        <div className="flex items-center gap-3">

          <img
           src="/logo.png"
           alt="UNIFIND Logo"
           className="w-11 h-11 rounded-full 
           bg-white flex items-center justify-center overflow-hidden "
         />

          <div>
            <h3 className="font-semibold text-lg">
              UNIFIND Campus Lost & Found
            </h3>

            <p className="text-sm text-green-100">
              Built for university students to find and return campus belongings.
            </p>
          </div>

        </div>

        {/* Footer Links */}
        <nav className="flex flex-wrap items-center gap-5 text-sm">

          <a href="/browse" className="hover:text-lime">
            Browse Items
          </a>

          <a href="/report-lost" className="hover:text-lime">
            Report Lost
          </a>

          <a href="/report-found" className="hover:text-lime">
            Report Found
          </a>

          <a href="/profile" className="hover:text-lime">
            My Profile
          </a>

        </nav>

      </div>

    </footer>
  );
};

export default Footer;
