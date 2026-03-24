import React, { useState } from "react";

const categories = ["All", "Events", "Interviews", "Training", "Success Stories"];

const videos = [
  {
    id: "dQw4w9WgXcQ",
    title: "NEIP Annual Entrepreneurship Summit 2024 Highlights",
    category: "Events",
    duration: "12:34",
    date: "March 2025",
    description:
      "Highlights from the 2024 NEIP Annual Entrepreneurship Summit featuring keynote addresses, panel discussions, and award presentations.",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "CEO Eric Adjei on NEIP's Vision for 2025",
    category: "Interviews",
    duration: "8:20",
    date: "February 2025",
    description:
      "NEIP CEO Mr. Eric Adjei shares the organisation's strategic priorities and goals for 2025 and beyond.",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "How to Write a Winning Business Plan – NEIP Training Series",
    category: "Training",
    duration: "22:15",
    date: "January 2025",
    description:
      "A step-by-step guide to writing a compelling business plan, presented by NEIP's business development experts.",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "From Zero to GH₵1M: Kofi's Agri-Business Journey",
    category: "Success Stories",
    duration: "15:47",
    date: "December 2024",
    description:
      "Kofi Mensah shares how NEIP's agri-business program helped him grow his farm from a small plot to a thriving enterprise.",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "NEIP Regional Outreach – Northern Region",
    category: "Events",
    duration: "9:05",
    date: "November 2024",
    description:
      "Coverage of NEIP's outreach program in the Northern Region, connecting entrepreneurs with funding and mentorship opportunities.",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "Digital Marketing for Small Businesses – NEIP Training",
    category: "Training",
    duration: "18:30",
    date: "October 2024",
    description:
      "Learn how to leverage social media and digital tools to grow your business, presented by NEIP's digital marketing trainers.",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "Deputy CEO Joan Ahiawordor on Women in Entrepreneurship",
    category: "Interviews",
    duration: "11:22",
    date: "September 2024",
    description:
      "Deputy CEO Joan Selasie Ahiawordor discusses NEIP's initiatives to support women entrepreneurs across Ghana.",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "Ama's Fashion Brand: A NEIP Success Story",
    category: "Success Stories",
    duration: "13:10",
    date: "August 2024",
    description:
      "Ama Owusu shares how NEIP's incubation program and seed funding helped her launch a nationally recognised fashion brand.",
  },
];

const categoryColors = {
  Events: "bg-blue-100 text-blue-700",
  Interviews: "bg-purple-100 text-purple-700",
  Training: "bg-green-100 text-green-700",
  "Success Stories": "bg-yellow-100 text-yellow-700",
};

export default function NEIPTVPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [featuredVideo, setFeaturedVideo] = useState(videos[0]);
  const [playing, setPlaying] = useState(false);

  const filtered =
    activeCategory === "All"
      ? videos
      : videos.filter((v) => v.category === activeCategory);

  const handleSelect = (video) => {
    setFeaturedVideo(video);
    setPlaying(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="font-poppins text-gray-800 antialiased">
      {/* Hero */}
      <section className="relative text-white py-20 pt-32 bg-gray-900">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black" />
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">NEIP TV</h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Watch events, interviews, training sessions, and success stories from Ghana's
            entrepreneurship community.
          </p>
        </div>
      </section>

      {/* Featured Video */}
      <section className="bg-gray-900 pb-12">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Player */}
            <div className="lg:col-span-2">
              <div className="relative bg-black rounded-2xl overflow-hidden aspect-video">
                {playing ? (
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${featuredVideo.id}?autoplay=1`}
                    title={featuredVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <img
                      src={`https://img.youtube.com/vi/${featuredVideo.id}/maxresdefault.jpg`}
                      alt={featuredVideo.title}
                      className="w-full h-full object-cover opacity-70"
                    />
                    <button
                      onClick={() => setPlaying(true)}
                      className="absolute inset-0 flex items-center justify-center group"
                      aria-label="Play video"
                    >
                      <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                        <svg className="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </button>
                    <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {featuredVideo.duration}
                    </div>
                  </>
                )}
              </div>
              <div className="mt-4">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[featuredVideo.category]}`}>
                  {featuredVideo.category}
                </span>
                <h2 className="text-xl font-bold text-white mt-2 mb-1">{featuredVideo.title}</h2>
                <p className="text-gray-400 text-sm">{featuredVideo.date} · {featuredVideo.duration}</p>
                <p className="text-gray-300 text-sm mt-3 leading-relaxed">{featuredVideo.description}</p>
              </div>
            </div>

            {/* Up Next */}
            <div>
              <h3 className="text-white font-semibold mb-4">Up Next</h3>
              <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                {videos
                  .filter((v) => v.title !== featuredVideo.title)
                  .slice(0, 6)
                  .map((video, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelect(video)}
                      className="w-full flex gap-3 text-left hover:bg-white/5 rounded-xl p-2 transition-colors group"
                    >
                      <div className="relative w-28 h-16 rounded-lg overflow-hidden shrink-0 bg-gray-700">
                        <img
                          src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                          alt={video.title}
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                        <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
                          {video.duration}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-xs font-medium leading-snug line-clamp-2">
                          {video.title}
                        </p>
                        <p className="text-gray-500 text-xs mt-1">{video.date}</p>
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Videos */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-2xl font-bold text-gray-800">All Videos</h2>
            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-yellow-400 text-black"
                      : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((video, i) => (
              <button
                key={i}
                onClick={() => handleSelect(video)}
                className="text-left bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 group"
              >
                <div className="relative aspect-video bg-gray-200 overflow-hidden">
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${categoryColors[video.category]}`}>
                    {video.category}
                  </span>
                  <h3 className="text-sm font-semibold text-gray-800 mt-2 leading-snug line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="text-gray-400 text-xs mt-1">{video.date}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
