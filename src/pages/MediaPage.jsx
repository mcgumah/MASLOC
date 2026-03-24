import React, { useState } from "react";

const newsItems = [
  {
    date: "March 15, 2025",
    category: "News",
    title: "NEIP Launches New Agri-Business Support Program Across All 16 Regions",
    excerpt:
      "The National Entrepreneurship & Innovation Programme has announced the expansion of its agri-business support initiative, targeting over 10,000 farmers and agri-preneurs nationwide.",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878063/IMG_0221-Edit_umwq3r.jpg",
  },
  {
    date: "February 28, 2025",
    category: "Event",
    title: "NEIP CEO Addresses Youth Entrepreneurs at National Business Summit",
    excerpt:
      "Mr. Eric Adjei delivered a keynote address at the 2025 National Business Summit, highlighting NEIP's commitment to creating 500,000 jobs through entrepreneurship by 2030.",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878007/_ENN6413_ggetvk.jpg",
  },
  {
    date: "January 20, 2025",
    category: "Press Release",
    title: "NEIP Disburses GH₵50 Million in Seed Funding to 2,000 Startups",
    excerpt:
      "In a major milestone, NEIP has disbursed GH₵50 million in seed capital to 2,000 startups across Ghana as part of its Startup Seed Fund program.",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760837292/about_pi0k6e.jpg",
  },
  {
    date: "December 10, 2024",
    category: "News",
    title: "NEIP Partners with International Organizations to Boost Tech Startups",
    excerpt:
      "A new partnership with international development organizations will provide Ghanaian tech startups with access to global markets, mentorship, and additional funding opportunities.",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878063/IMG_0221-Edit_umwq3r.jpg",
  },
  {
    date: "November 5, 2024",
    category: "Event",
    title: "NEIP Hosts Annual Entrepreneurship Awards Ceremony",
    excerpt:
      "The annual NEIP Entrepreneurship Awards celebrated outstanding entrepreneurs across 10 categories, recognizing innovation, job creation, and social impact.",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760837292/about_pi0k6e.jpg",
  },
  {
    date: "October 18, 2024",
    category: "Press Release",
    title: "New Cohort of 500 Entrepreneurs Graduates from NEIP Incubation Program",
    excerpt:
      "NEIP celebrated the graduation of its latest incubation cohort, with 500 entrepreneurs completing the 6-month program and launching their businesses.",
    image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878063/IMG_0221-Edit_umwq3r.jpg",
  },
];

const galleryImages = [
  "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878063/IMG_0221-Edit_umwq3r.jpg",
  "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878007/_ENN6413_ggetvk.jpg",
  "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760837292/about_pi0k6e.jpg",
  "https://res.cloudinary.com/dtngyvgnk/image/upload/v1761046204/IMG_9903_oje5nt.jpg",
  "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878023/KEN-28_tvj2e2.jpg",
  "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878049/KEN-83_l2gauh.jpg",
];

const categories = ["All", "News", "Event", "Press Release"];

const categoryColors = {
  News: "bg-blue-100 text-blue-700",
  Event: "bg-green-100 text-green-700",
  "Press Release": "bg-purple-100 text-purple-700",
};

export default function MediaPage() {
  const [activeTab, setActiveTab] = useState("News & Updates");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? newsItems
      : newsItems.filter((n) => n.category === activeCategory);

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Media Center</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Stay up to date with the latest news, events, and press releases from NEIP.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex gap-8">
            {["News & Updates", "Gallery"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-yellow-400 text-yellow-500"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeTab === "News & Updates" && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-yellow-400 text-black"
                      : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((item, i) => (
                <article
                  key={i}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          categoryColors[item.category]
                        }`}
                      >
                        {item.category}
                      </span>
                      <span className="text-xs text-gray-400">{item.date}</span>
                    </div>
                    <h3 className="text-base font-bold text-gray-800 mb-3 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === "Gallery" && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {galleryImages.map((src, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-xl aspect-square bg-gray-200"
                >
                  <img
                    src={src}
                    alt={`Gallery ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
