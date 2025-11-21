export default function Footer() {
  return (
    <footer className="bg-[#1E1F24] text-white py-16 font-poppins">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Left Section */}
        <div className="col-span-1">
          <h2 className="text-3xl font-bold italic mb-4">Listify</h2>

          <p className="text-gray-300 leading-7 mb-6">
            At Listify our purpose is to help people find great local businesses
            like dentists, hair stylists and mechanics. Go Explore!
          </p>

          <p className="text-gray-300 mb-2">Proudly Made in Canada & USA</p>

          <p className="text-gray-300">1-877-426-5555</p>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Categories</h3>
          <ul className="space-y-2 text-gray-300">
            <li>Local</li>
            <li>Tips</li>
            <li>Growth</li>
            <li>Sales</li>
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Useful Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li>About US</li>
            <li>Contact</li>
            <li>Our Team</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Company</h3>
          <ul className="space-y-2 text-gray-300">
            <li>Help Center</li>
            <li>About Listify</li>
            <li>Blog</li>
            <li>Careers</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Resources</h3>
          <ul className="space-y-2 text-gray-300">
            <li>Get the Theme</li>
            <li>Terms of Service</li>
            <li>Articles and Tips</li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400 text-sm">
        Copyright Listify © 2025. All Rights Reserved | Developed By{" "}
        <a
          className="underline hover:text-white"
          href="https://astoundify.com/"
          target="_blank"
          rel="noreferrer"
        >
          Astoundify
        </a>
      </div>
    </footer>
  );
}
