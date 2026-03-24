import React, { useState } from "react";
import { Link } from "react-router-dom";

const programs = [
  {
    category: "Incubation",
    title: "Business Incubation Program",
    description:
      "A structured 6–12 month program providing early-stage startups with co-working space, expert mentorship, business development support, and access to investor networks.",
    eligibility: "Registered businesses under 3 years old",
    duration: "6 – 12 months",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878063/IMG_0221-Edit_umwq3r.jpg",
  },
  {
    category: "Funding",
    title: "Startup Seed Fund",
    description:
      "Provides seed capital grants to promising startups to help them move from ideation to market. Funding is disbursed in tranches tied to milestones.",
    eligibility: "Ghanaian-owned startups with viable business plans",
    duration: "One-time grant",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760837292/about_pi0k6e.jpg",
  },
  {
    category: "Training",
    title: "Entrepreneurship Training & Capacity Building",
    description:
      "Practical workshops and training sessions covering business planning, financial management, digital marketing, and leadership skills for entrepreneurs at all stages.",
    eligibility: "Open to all entrepreneurs",
    duration: "3 – 6 months",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878063/IMG_0221-Edit_umwq3r.jpg",
  },
  {
    category: "Market Access",
    title: "Market Linkage Program",
    description:
      "Connects entrepreneurs to local and international buyers, trade fairs, and procurement opportunities to help them scale their customer base and revenue.",
    eligibility: "Businesses with existing products/services",
    duration: "Ongoing",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760837292/about_pi0k6e.jpg",
  },
  {
    category: "Youth",
    title: "Youth Entrepreneurship Program",
    description:
      "Targeted support for young entrepreneurs aged 18–35, combining mentorship, skills training, and micro-grants to help youth-led businesses thrive.",
    eligibility: "Ghanaian youth aged 18–35",
    duration: "6 months",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878063/IMG_0221-Edit_umwq3r.jpg",
  },
  {
    category: "Agriculture",
    title: "Agri-Business Support Program",
    description:
      "Specialized support for agri-preneurs including training in modern farming techniques, value chain development, and access to agri-financing.",
    eligibility: "Farmers and agri-businesses",
    duration: "12 months",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760837292/about_pi0k6e.jpg",
  },
];

const categories = ["All", ...new Set(programs.map((p) => p.category))];

export default function ProgramsPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? programs : programs.filter((p) => p.category === active);

  return (
    <div className="font-poppins text-gray-800 antialiased">
      {/* Hero */}
      <section className="relative text-white py-20 pt-32">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878063/IMG_0221-Edit_umwq3r.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Programs</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Comprehensive support programs designed to help Ghanaian entrepreneurs start,
            grow, and scale their businesses.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex gap-2 overflow-x-auto py-4 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === cat
                    ? "bg-yellow-400 text-black"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((program, i) => (
              <div
                key={i}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-yellow-400 text-black text-xs font-semibold px-3 py-1 rounded-full">
                    {program.category}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-gray-800 mb-3">{program.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-grow">
                    {program.description}
                  </p>
                  <div className="border-t border-gray-100 pt-4 space-y-2 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-yellow-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span>{program.eligibility}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-yellow-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{program.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-yellow-400">
        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
          <h2 className="text-3xl font-bold text-black mb-4">
            Ready to Apply?
          </h2>
          <p className="text-black/70 max-w-xl mx-auto mb-8">
            Take the first step towards growing your business. Get in touch with our team
            to find the right program for you.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-black hover:bg-gray-800 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Contact Us to Apply
          </Link>
        </div>
      </section>
    </div>
  );
}
