// src/pages/AboutPage.jsx
import React from "react";

const AboutPage = () => {
  return (
    <div className="font-poppins text-gray-800 antialiased">
      {/* About Hero Section with New Background */}
      <section className="relative text-white py-20 pt-32">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878063/IMG_0221-Edit_umwq3r.jpg')"
          }}
        ></div>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About NEIP</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Learn about our mission, vision, and commitment to empowering Ghanaian entrepreneurs
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-yellow-50 rounded-lg p-8 border-l-4 border-yellow-400">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To provide an integrated national support system for start-ups and small businesses, 
                delivering business development services, startup incubators, and funding to enable 
                young businesses to grow and become successful, thereby creating jobs and wealth.
              </p>
            </div>
            
            <div className="bg-yellow-50 rounded-lg p-8 border-l-4 border-yellow-400">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To become the leading flagship initiative for entrepreneurship development in Ghana, 
                fostering a vibrant entrepreneurial ecosystem that drives sustainable economic growth, 
                innovation, and job creation across all sectors of the economy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our History</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-400 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm mt-1">1</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Establishment</h3>
                    <p className="text-gray-600">
                      NEIP was established in 2017 as a flagship initiative of the Government of Ghana 
                      under the Ministry of Business Development.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-400 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm mt-1">2</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Initial Focus</h3>
                    <p className="text-gray-600">
                      Started with a focus on providing business incubation, funding, and capacity building 
                      for youth-led startups and small businesses.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-400 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm mt-1">3</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Growth & Expansion</h3>
                    <p className="text-gray-600">
                      Expanded to include various specialized programs targeting different sectors including 
                      agriculture, technology, creative arts, and vocational skills.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-400 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm mt-1">4</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Current Reach</h3>
                    <p className="text-gray-600">
                      Today, NEIP has supported over 120,000 beneficiaries and continues to be at the 
                      forefront of entrepreneurship development in Ghana.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://res.cloudinary.com/dtngyvgnk/image/upload/v1760837292/about_pi0k6e.jpg" 
                alt="NEIP History" 
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values - With Icons */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide our operations and interactions with entrepreneurs and stakeholders
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                ),
                title: "Innovation",
                description: "We embrace creative thinking and innovative approaches to solving entrepreneurial challenges."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Integrity",
                description: "We operate with honesty, transparency, and ethical standards in all our dealings."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
                title: "Sustainability",
                description: "We focus on creating lasting impact and sustainable business growth for our beneficiaries."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Excellence",
                description: "We strive for the highest standards in service delivery and program implementation."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
                title: "Inclusivity",
                description: "We ensure equal opportunities for all entrepreneurs regardless of background or location."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                ),
                title: "Adaptability",
                description: "We continuously evolve to meet the changing needs of the entrepreneurial ecosystem."
              }
            ].map((value, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow border border-gray-200">
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Redesigned Team Leadership Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Leadership Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the dedicated team driving NEIP's mission to empower Ghanaian entrepreneurs
            </p>
          </div>
          
          {/* CEO */}
          <div className="mb-16">
            <div className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-200 mb-8">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-1/3 relative overflow-hidden group">
                  <img 
                    src="https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878007/_ENN6413_ggetvk.jpg" 
                    alt="Eric Adjei, Esq."
                    className="w-full h-80 lg:h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="lg:w-2/3 p-8">
                  <h3 className="text-3xl font-bold text-gray-800 mb-2">Eric Adjei, Esq.</h3>
                  <p className="text-yellow-500 font-semibold text-xl mb-6">Chief Executive Officer</p>
                  <p className="text-gray-600 text-base leading-relaxed">
                    Mr. Eric Adjei is a seasoned entrepreneur, Lawyer, business leader, and youth development professional with over a decade of experience in both public and private sectors. His expertise spans project management, strategic leadership, business development, and innovation.

                    Throughout his career, Mr. Adjei has played pivotal roles in shaping businesses and empowering young entrepreneurs. He has served on the boards of financial institutions, successfully led an agricultural enterprise as CEO, and managed youth development projects and marketing initiatives.

                    A strong advocate for entrepreneurship and innovation, he is dedicated to creating sustainable employment opportunities for the youth. His deep understanding of local government, corporate governance, and strategic partnerships enables him to drive impactful change in the business ecosystem.

                    Mr. Adjei's academic background in law, marketing, business development, and strategic management provides him with a well-rounded perspective in fostering economic growth and innovation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Deputy CEO */}
          <div className="mb-16">
            <div className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-200 mb-8">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-1/3 relative overflow-hidden group">
                  <img 
                    src="https://res.cloudinary.com/dtngyvgnk/image/upload/v1761046204/IMG_9903_oje5nt.jpg" 
                    alt="Joan Selasie Ahiawordor Esq."
                    className="w-full h-80 lg:h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="lg:w-2/3 p-8">
                  <h3 className="text-3xl font-bold text-gray-800 mb-2">Joan Selasie Ahiawordor Esq.</h3>
                  <p className="text-yellow-500 font-semibold text-xl mb-6">Deputy CEO</p>
                  <p className="text-gray-600 text-base leading-relaxed">
                    Joan Selasie Ahiawordor is a Private Legal Practitioner and an Associate at Legal Anchor. Called to the Bar in 2021, she holds a Bachelor of Laws (LL.B) and a Bachelor of Arts (B.A.) in Political Science from the University of Ghana, Legon. She has also undertaken leadership training, including a certificate course in Women in Politics and Leadership from the Friedrich Ebert Stiftung in Ghana.

                    With expertise in commercial litigation, labour law, family law, land litigation, debt recovery, conveyancing, and immigration services for expatriates in Ghana, Joan is known for her critical thinking, keen attention to detail, and adherence to high ethical and professional standards.

                    Beyond her legal practice, Joan is also an entrepreneur. She holds a Diploma in Spa Therapy from FC Beauty College and certifications in Cosmetics Formulation from Nature's Genesis Cosmetics Science Institute and Annur Beauty Academy, Nigeria. She is the founder of Joan Skin, a skincare brand dedicated to formulating products tailored for melanin-rich skin.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Directors - Compact Cards in One Row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
            {[
              {
                name: "Baabonyiri Adafula, Esq.",
                position: "Head of Internal Auditor",
                image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878023/KEN-28_tvj2e2.jpg"
              },
              {
                name: "Raymond Bidema, Esq.",
                position: "Director, Legal and Corporate Affair",
                // IMAGE SIZE REDUCED - RAYMOND
                image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760958609/raymond_bidema_yv94s4.jpg"
              },
              {
                name: "Ohene Vincent Ntow",
                position: "Director, Business Support",
                // IMAGE SIZE REDUCED - OHENE
                image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1761048643/KEN-44_rcyfjw.jpg"
              },
              {
                name: "Dr. Andrew Agyemang",
                position: "Director, Finance",
                image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878049/KEN-83_l2gauh.jpg"
              },
              {
                name: "Baba Gariba Kankani",
                position: "Director, Monitoring & Evaluation",
                // IMAGE SIZE REDUCED - BABA
                image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1760878052/KEN-86_zoakkb.jpg"
              },
              {
                name: "Casper Sunday Kampoli",
                position: "Director, Research & Innovation",
                image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1761046205/IMG_9895_ivy99j.jpg"
              },
              {
                name: "Abigail Anno",
                position: "Director, Human Resource",
                image: "https://res.cloudinary.com/dtngyvgnk/image/upload/v1761046205/KEN-143_llbfb8.jpg"
              }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 group flex flex-col h-full">
                <div className="relative overflow-hidden flex-grow">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 text-center flex flex-col justify-start">
                  <h3 className="text-sm font-medium text-gray-800 mb-1 leading-tight">{member.name}</h3>
                  <p className="text-gray-500 text-xs">{member.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Redesigned Impact Statistics Section */}
      <section className="py-16 bg-grey">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray mb-4">Our Impact</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Transforming lives and businesses across Ghana through entrepreneurship support
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-gray-900 rounded-lg border border-gray-800 hover:border-gray-600 transition-colors">
              <div className="text-3xl font-bold text-white mb-2">120,000+</div>
              <div className="text-gray-400 text-sm">Beneficiaries Supported</div>
            </div>
            <div className="text-center p-6 bg-gray-900 rounded-lg border border-gray-800 hover:border-gray-600 transition-colors">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-gray-400 text-sm">Trained Mentors</div>
            </div>
            <div className="text-center p-6 bg-gray-900 rounded-lg border border-gray-800 hover:border-gray-600 transition-colors">
              <div className="text-3xl font-bold text-white mb-2">20+</div>
              <div className="text-gray-400 text-sm">Active Programs</div>
            </div>
            <div className="text-center p-6 bg-gray-900 rounded-lg border border-gray-800 hover:border-gray-600 transition-colors">
              <div className="text-3xl font-bold text-white mb-2">16</div>
              <div className="text-gray-400 text-sm">Regions Covered</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;