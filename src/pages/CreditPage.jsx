import React from "react";

const partners = [
  {
    category: "Government Partners",
    items: [
      {
        name: "Ministry of Business Development",
        role: "Supervising Ministry",
        description:
          "The Ministry of Business Development provides policy direction and oversight for NEIP's operations and strategic initiatives.",
        logo: null,
      },
      {
        name: "Ministry of Finance",
        role: "Funding Partner",
        description:
          "Provides budgetary allocations and financial oversight to ensure NEIP's programs are adequately resourced.",
        logo: null,
      },
      {
        name: "National Development Planning Commission",
        role: "Strategic Partner",
        description:
          "Collaborates with NEIP to align entrepreneurship development with Ghana's national development agenda.",
        logo: null,
      },
    ],
  },
  {
    category: "Development Partners",
    items: [
      {
        name: "World Bank Group",
        role: "Technical & Financial Support",
        description:
          "Provides technical assistance and co-financing for NEIP's capacity building and startup funding programs.",
        logo: null,
      },
      {
        name: "African Development Bank (AfDB)",
        role: "Funding Partner",
        description:
          "Supports NEIP's agri-business and youth entrepreneurship programs across Ghana's regions.",
        logo: null,
      },
      {
        name: "GIZ – Deutsche Gesellschaft für Internationale Zusammenarbeit",
        role: "Technical Partner",
        description:
          "Provides technical expertise and capacity building support for NEIP's incubation and training programs.",
        logo: null,
      },
      {
        name: "USAID Ghana",
        role: "Development Partner",
        description:
          "Supports NEIP's market access and women entrepreneurship programs through targeted grants and technical assistance.",
        logo: null,
      },
    ],
  },
  {
    category: "Private Sector Partners",
    items: [
      {
        name: "Ghana Chamber of Commerce and Industry",
        role: "Industry Partner",
        description:
          "Facilitates market linkages and business networking opportunities for NEIP beneficiaries.",
        logo: null,
      },
      {
        name: "Ghana Venture Capital Trust Fund",
        role: "Funding Partner",
        description:
          "Co-invests in high-potential startups emerging from NEIP's incubation programs.",
        logo: null,
      },
      {
        name: "Association of Ghana Industries (AGI)",
        role: "Industry Partner",
        description:
          "Connects NEIP entrepreneurs with established industry players for mentorship and supply chain integration.",
        logo: null,
      },
    ],
  },
];

const acknowledgements = [
  "All NEIP beneficiaries and entrepreneurs who trust us with their business journeys.",
  "The dedicated NEIP staff across all 16 regions of Ghana.",
  "Our network of over 500 trained mentors and business advisors.",
  "Regional Coordinating Councils for their collaboration and support.",
  "All media partners who help amplify the stories of Ghanaian entrepreneurs.",
];

export default function CreditPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Credits & Partners</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            NEIP's work is made possible through the support of our valued government,
            development, and private sector partners.
          </p>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10 space-y-16">
          {partners.map((group) => (
            <div key={group.category}>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-2xl font-bold text-gray-800">{group.category}</h2>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.items.map((partner, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    {/* Logo placeholder */}
                    <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <h3 className="text-base font-bold text-gray-800 mb-1">{partner.name}</h3>
                    <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      {partner.role}
                    </span>
                    <p className="text-gray-600 text-sm leading-relaxed">{partner.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Acknowledgements */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Acknowledgements</h2>
            <p className="text-gray-600 mb-10">
              We extend our heartfelt gratitude to everyone who contributes to NEIP's mission
              of empowering Ghanaian entrepreneurs.
            </p>
            <ul className="space-y-4 text-left">
              {acknowledgements.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Website Credits */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
          <h2 className="text-xl font-bold mb-2">Website</h2>
          <p className="text-gray-400 text-sm">
            Designed and developed for the National Entrepreneurship & Innovation Programme (NEIP).
            Built with React, Vite, and Tailwind CSS.
          </p>
        </div>
      </section>
    </div>
  );
}
