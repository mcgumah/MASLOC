import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  const stats = [
    { value: "120,000+", label: "Beneficiaries Supported" },
    { value: "500+", label: "Trained Mentors" },
    { value: "20+", label: "Active Programs" },
    { value: "16", label: "Regions Covered" },
  ];

  const programs = [
    {
      title: "Business Incubation",
      description:
        "Structured support for early-stage startups including workspace, mentorship, and access to networks.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      title: "Startup Funding",
      description:
        "Access to seed capital and grants to help entrepreneurs launch and scale their businesses.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Capacity Building",
      description:
        "Training programs and workshops to equip entrepreneurs with the skills needed to succeed.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      title: "Market Access",
      description:
        "Connecting entrepreneurs to local and international markets to grow their customer base.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="font-poppins text-gray-800 antialiased">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878063/IMG_0221-Edit_umwq3r.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10 py-32">
          <div className="max-w-3xl">
            <span className="inline-block bg-yellow-400 text-black text-sm font-semibold px-4 py-1 rounded-full mb-6">
              Ghana's Premier Entrepreneurship Initiative
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Empowering Ghana's Next Generation of{" "}
              <span className="text-yellow-400">Entrepreneurs</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed">
              NEIP provides business development services, startup incubation, and funding
              to help young businesses grow, create jobs, and build wealth across Ghana.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/programs"
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-3 rounded-lg transition-colors"
              >
                Explore Programs
              </Link>
              <Link
                to="/about"
                className="border border-white hover:bg-white hover:text-black text-white font-semibold px-8 py-3 rounded-lg transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-yellow-400 py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl font-bold text-black mb-1">{stat.value}</div>
                <div className="text-black/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-yellow-500 font-semibold text-sm uppercase tracking-wider">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6">
                A National Platform for Entrepreneurship Development
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Established in 2017 as a flagship initiative of the Government of Ghana, NEIP
                delivers an integrated national support system for startups and small businesses —
                from incubation and funding to mentorship and market access.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                We operate across all 16 regions of Ghana, ensuring every aspiring entrepreneur
                has access to the tools and support they need to succeed.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                About NEIP
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://res.cloudinary.com/dtngyvgnk/image/upload/v1760837292/about_pi0k6e.jpg"
                alt="NEIP in action"
                className="rounded-2xl shadow-xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-yellow-400 rounded-xl p-5 shadow-lg hidden md:block">
                <div className="text-2xl font-bold text-black">2017</div>
                <div className="text-black/70 text-sm">Year Founded</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-14">
            <span className="text-yellow-500 font-semibold text-sm uppercase tracking-wider">
              What We Offer
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-4">
              Our Core Programs
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive support designed to take entrepreneurs from idea to impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((program, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="w-14 h-14 bg-yellow-400 rounded-xl flex items-center justify-center text-white mb-5">
                  {program.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{program.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 border-2 border-gray-900 hover:bg-gray-900 hover:text-white text-gray-900 font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              View All Programs
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Grow Your Business?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10">
            Join thousands of Ghanaian entrepreneurs who have transformed their ideas into
            thriving businesses with NEIP's support.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/programs"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Apply Now
            </Link>
            <Link
              to="/contact"
              className="border border-white hover:bg-white hover:text-black text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
