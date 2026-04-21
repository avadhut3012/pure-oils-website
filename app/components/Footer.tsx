export default function Footer() {
  return (
    <footer className="bg-[var(--dark-brown)] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-[var(--golden-amber)] mb-4">Pure Oils</h3>
            <p className="text-sm text-gray-300">
              Premium quality cold press and refined oils for your health and culinary needs.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-[var(--golden-amber)] mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-[var(--golden-amber)] transition-colors">Home</a></li>
              <li><a href="/products" className="hover:text-[var(--golden-amber)] transition-colors">Products</a></li>
              <li><a href="/about" className="hover:text-[var(--golden-amber)] transition-colors">About</a></li>
              <li><a href="/contact" className="hover:text-[var(--golden-amber)] transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-[var(--golden-amber)] mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Email: info@pureoils.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Oil Street, Food City</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Pure Oils. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
