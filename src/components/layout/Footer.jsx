import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Company",
      links: [
        { path: "/about", label: "About" },
        { path: "/programs", label: "Our Programs" },
        { path: "/media", label: "Media" }
      ]
    },
    {
      title: "Support",
      links: [
        { path: "/contact", label: "Contact" },
        { path: "#", label: "Help Center" },
        { path: "#", label: "Privacy Policy" }
      ]
    },
    {
      title: "Connect",
      links: [
        { path: "#", label: "Twitter" },
        { path: "#", label: "Facebook" },
        { path: "#", label: "LinkedIn" }
      ]
    }
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo and Description */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Link to="/">
              <img 
                src="https://res.cloudinary.com/dtngyvgnk/image/upload/v1760846437/NEIP_logoMain_-_white_zfmek1.png" 
                alt="NEIP Logo" 
                className="h-20"
              />
            </Link>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Empowering entrepreneurs with business development services, startup incubators, 
            and funding to drive economic growth in Ghana.
          </p>
        </div>

        {/* Footer Links */}
        {footerSections.map((section) => (
          <div key={section.title}>
            <h6 className="font-semibold text-white mb-3">{section.title}</h6>
            <ul className="text-sm text-gray-400 space-y-2">
              {section.links.map((link) => (
                <li key={link.path}>
                  {link.path.startsWith("/") ? (
                    <Link 
                      to={link.path} 
                      className="hover:text-yellow-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a 
                      href={link.path} 
                      className="hover:text-yellow-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center text-sm text-gray-500">
          © {currentYear} National Entrepreneurship & Innovation Programme (NEIP). All rights reserved.
        </div>
      </div>
    </footer>
  );
}