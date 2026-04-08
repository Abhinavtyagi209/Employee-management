import { Mail, Phone, MapPin, ChevronRight, X } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
import xIcon from "../assets/x.svg";
import instaIcon from "../assets/instagram.svg";
import linkedinIcon from "../assets/linkedin.svg";
import fbIcon from "../assets/facebook.svg";


const Footer = () => {
  return (
    <footer className="bg-linear-to-tl from-slate-900 via-indego-800 to-slate-900 text-gray-400">

      {/* Main Footer Area */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Brand & Description */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">
            StackCart‑EP
          </h2>
          <p className="text-sm leading-relaxed">
            Empowering teams with intuitive employee management tools designed to
            streamline workflows, enhance collaboration, and elevate your HR
            operations.
          </p>
        </div>

        {/* Explore Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Explore</h3>
          <div className="w-10 h-0.5 bg-indigo-400 mb-4"></div>

          <ul className="space-y-3 text-sm">
            {[
              { label: "Home", to: "/" },
              { label: "Services", to: "/services" },
              { label: "Learn", to: "/learn" },
              { label: "Contact", to: "/contact" },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  onClick={
                    item.label === "Home"
                      ? () => window.scrollTo({ top: 0, behavior: "smooth" })
                      : undefined
                  }
                  className="
                    group flex items-center gap-2
                    text-gray-400 hover:text-white
                    transition-colors duration-300
                  "
                >
                  <ChevronRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform duration-300" />

                  <span className="relative pb-1">
                    {item.label}
                    <span
                      className="
                      absolute left-0 bottom-0 h-0.5 w-0 bg-indigo-400
                      transition-all duration-300 group-hover:w-full
                    "
                    ></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal & Resources */}
        <div>
          <h3 className="text-white font-semibold mb-3">Legal & Resources</h3>
          <div className="w-10 h-0.5 bg-indigo-400 mb-4"></div>

          <ul className="space-y-3 text-sm">
            {[
              { label: "Privacy Policy", to: "/privacy-policy" },
              { label: "Terms & Conditions", to: "/terms-conditions" },
              { label: "Refund Policy", to: "/refund-policy" },
              { label: "Contact Us", to: "/contact-us" },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="
                    group flex items-center gap-2
                    text-gray-400 hover:text-white
                    transition-colors duration-300
                  "
                >
                  <ChevronRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform duration-300" />
                  <span className="relative pb-1">
                    {item.label}
                    <span className="
                      absolute left-0 bottom-0 h-0.5 w-0 bg-indigo-400
                      transition-all duration-300 group-hover:w-full
                    "></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Support */}
        <div>
          <h3 className="text-white font-semibold mb-3">Contact & Support</h3>
          <div className="w-10 h-0.5 bg-indigo-400 mb-4"></div>

          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-indigo-400" />
              <a href="mailto:support@stackcart.in" className="hover:text-white transition-colors">
                support@stackcart.in
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-indigo-400" />
              <a href="tel:+919289916169" className="hover:text-white transition-colors">
                +91 92899 16169
              </a>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-indigo-400" />
              <span>Delhi, India</span>
            </div>
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center gap-4 mt-6">
            <a
              href="https://x.com/StackCart11"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition"
            >
              <img src={xIcon} alt="X" className="w-5 h-5 opacity-70 hover:opacity-100" />
            </a>

            <a
              href="https://www.instagram.com/stackcart11/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition"
            >
              <img src={instaIcon} alt="Instagram" className="w-5 h-5 opacity-70 hover:opacity-100" />
            </a>

            <a
              href="https://www.linkedin.com/company/stackcart-in/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition"
            >
              <img src={linkedinIcon} alt="LinkedIn" className="w-5 h-5 opacity-70 hover:opacity-100" />
            </a>

            <a
              href="https://www.facebook.com/p/StackCart-61572672278830/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition"
            >
              <img src={fbIcon} alt="Facebook" className="w-5 h-5 opacity-70 hover:opacity-100" />
            </a>
          </div>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} StackCart. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;
