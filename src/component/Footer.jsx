import React from "react";
import { assets } from "../assets/assets";
import grassFooter from "../assets/footer.png";


const Footer = () => {
  return (
    <footer
      className="relative mt-20 text-white"
      style={{
    backgroundImage: `url(${grassFooter})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
    >
      {/* Overlay */}
      <div className="bg-gradient-to-t from-green-900/80 via-green-700/70 to-transparent">

        <div className="max-w-7xl mx-auto px-6 py-16">

          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

            {/* Logo */}
            <div className="flex flex-col items-center md:items-start space-y-4">
              <img
                src={assets.logo1}
                alt="Little Stars Learners"
                className="h-16 drop-shadow-lg"
              />
              <h2 className="text-3xl font-extrabold text-yellow-300">
                Little Stars Learners ⭐
              </h2>
              <p className="text-green-100 max-w-xs">
                A joyful place where kids learn, play, and grow happily 🌈
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-2xl font-extrabold text-pink-300 mb-4">
                📞 Contact Us
              </h3>
              <ul className="space-y-2 text-green-100 text-lg">
                <li>📧 littlestars@gmail.com</li>
                <li>📱 +880 15XXXXXXXX</li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-2xl font-extrabold text-blue-300 mb-4">
                🔗 Fun Links
              </h3>
              <ul className="space-y-2 text-green-100 text-lg">
                <li>
                  <a href="/" className="hover:text-yellow-300">
                    🏠 Home
                  </a>
                </li>
                <li>
                  <a href="/department" className="hover:text-yellow-300">
                    🎮 Games
                  </a>
                </li>
                <li>
                  <a href="/notice" className="hover:text-yellow-300">
                    📺 Videos
                  </a>
                </li>
                <li>
                  <a href="/login" className="hover:text-yellow-300">
                    🎒 Student Login
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Divider */}
          <hr className="my-10 border-green-300/50" />

          {/* Bottom */}
          <div className="flex flex-col sm:flex-row items-center justify-between text-green-100 text-sm gap-4">
            <p>
              © {new Date().getFullYear()} Little Stars Learners 🌟  
              All Rights Reserved
            </p>
            <p>
              Made with ❤️ by{" "}
              <a
                href="mailto:bbinoy318@gmail.com"
                className="text-yellow-300 hover:underline"
              >
                Binoy
              </a>
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
