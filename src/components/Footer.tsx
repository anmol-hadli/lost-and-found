const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8 mb-6">
          {/* About */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Lost & Found @AIET</h3>
            <p className="text-sm opacity-90">
              Official portal for Alva's Institute of Engineering and Technology, Moodbidri.
              Helping students reunite with their belongings.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="/report-lost" className="hover:underline">Report Lost Item</a></li>
              <li><a href="/report-found" className="hover:underline">Report Found Item</a></li>
              <li><a href="/search" className="hover:underline">Search Items</a></li>
              <li><a href="/about" className="hover:underline">About Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Contact</h3>
            <p className="text-sm opacity-90">
              Alva's Institute of Engineering and Technology<br />
              Shobhavana Campus, Mijar, Moodbidri<br />
              Karnataka - 574225
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-6 text-center text-sm opacity-90">
          <p>© 2025 Alva's Institute of Engineering and Technology | Developed by CSE Department</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
