import React from 'react';
import { MapPin, Users, Target, Globe, Heart, Zap } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Humanitarian Focus',
      description: 'We prioritize the needs of crisis-affected and vulnerable communities, ensuring our programs address real challenges with compassion and urgency.'
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'Every initiative is designed with clear impact metrics and sustainable outcomes that create lasting change in communities worldwide.'
    },
    {
      icon: Users,
      title: 'Partnership Excellence',
      description: 'We believe in the power of collaboration, working closely with UN agencies, governments, and local organizations to maximize impact.'
    },
    {
      icon: Zap,
      title: 'Innovation Leadership',
      description: 'We pioneer new approaches to development financing, including blended finance mechanisms and technology-driven solutions.'
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description: 'Our work spans continents and cultures, bringing international best practices to local contexts while respecting community needs.'
    },
    {
      icon: Target,
      title: 'Sustainable Impact',
      description: 'We focus on building enterprises that can thrive independently, creating jobs and economic opportunities that last beyond our intervention.'
    }
  ];

  const leadership = [
    {
      name: 'Dr. Sarah Chen',
      position: 'Executive Director',
      bio: 'Former UNDP Regional Director with 15+ years in international development and enterprise acceleration.',
      image: '/assets/leaders/Sara chen.png'
    },
    {
      name: 'Ambassador Michael Okafor',
      position: 'Global Partnerships Lead',
      bio: 'Former UN diplomat specializing in public-private partnerships and multilateral cooperation.',
      image: '/assets/leaders/ambassador.png'
    },
    {
      name: 'Dr. Elena Mwafamba',
      position: 'Head of Programs',
      bio: 'Maintains development expert with 10+ years in post-conflict economic recovery with extensive field experience.',
      image: '/assets/leaders/elena.png'
    },
    {
      name: 'Dr. Ingrid Müller',
      position: 'Chief Innovation Officer',
      bio: 'Architect of community and social development financed by blended finance mechanisms, specializing in impact-driven ESG frameworks and innovative capital allocation.',
      image: '/assets/leaders/Dr Ingrid Muller.png'
    },
    {
      name: 'Carlos Mendez',
      position: 'Director of Operations',
      bio: 'Ensures efficient Latin American development initiatives and operations management driving sustainable impact across refugee and displaced communities.',
      image: '/assets/leaders/Carlos Mendez.png'
    },
    {
      name: 'Aisha Diallo',
      position: 'Regional Coordinator',
      bio: 'Experienced in community mobilization and regional program implementation.',
      image: '/assets/leaders/Aisha Diallo.png'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="unseaf-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About UNSEAF</h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto opacity-90">
              Bridging the gap between humanitarian response and sustainable development
              through enterprise acceleration and strategic partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="unseaf-section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Mission</h2>
              <p className="text-lg text-gray-700 mb-6">
                UNSEAF accelerates sustainable enterprises in crisis-affected and vulnerable communities
                worldwide by bridging humanitarian assistance with long-term economic development. We work
                through strategic partnerships with UN agencies, innovative financing mechanisms, and
                comprehensive support programs that create lasting economic opportunities.
              </p>
              <p className="text-lg text-gray-700">
                Our unique approach combines the urgency of humanitarian response with the sustainability
                of enterprise development, ensuring that communities not only recover from crises but
                emerge stronger and more resilient than before.
              </p>
            </div>
            <div className="bg-blue-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-blue-900">Our Vision</h3>
              <p className="text-lg text-blue-800">
                A world where every crisis-affected community has access to the tools, resources, and
                partnerships needed to build sustainable enterprises that drive economic recovery,
                create jobs, and foster long-term resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="unseaf-section unseaf-bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Story</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg mx-auto text-gray-700">
              <p className="text-xl leading-relaxed mb-6">
                Founded in 2024 in Geneva, Switzerland, UNSEAF emerged from a critical recognition:
                traditional humanitarian aid, while essential for immediate crisis response, often
                falls short of creating the long-term economic foundations that communities need to
                truly recover and thrive.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                Our founders, drawing from decades of experience in international development,
                humanitarian response, and enterprise development, identified a crucial gap in the
                development ecosystem. While humanitarian organizations excel at providing immediate
                relief and development agencies focus on long-term capacity building, few organizations
                specialize in the critical transition period where emergency response evolves into
                sustainable economic development.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                UNSEAF was created to fill this gap, serving as a bridge between humanitarian response
                and sustainable development. We work exclusively in partnership with established UN
                agencies, leveraging their expertise, networks, and credibility while bringing our
                specialized focus on enterprise acceleration and innovative financing.
              </p>
              <p className="text-lg leading-relaxed">
                Since our inception, we have rapidly expanded our partnerships to include UNHCR, UNICEF,
                UNDP, UNFPA, and the Development Bank of Latin America and the Caribbean (CAF), among
                others. Our innovative approach to blended finance has mobilized over $90 million in
                funding, supporting thousands of entrepreneurs across more than 50 countries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="unseaf-section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide every decision we make and every program we implement.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="unseaf-card bg-white p-6 rounded-lg shadow-lg text-center">
                  <Icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-gray-900">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="unseaf-section unseaf-bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our leadership brings together decades of experience in international development,
              humanitarian response, and enterprise acceleration.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <div key={index} className="unseaf-card bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="relative aspect-[4/5] bg-gray-200 overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Dark gradient overlay at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                    <h3 className="text-xl font-bold text-white mb-1">{leader.name}</h3>
                    <p className="text-blue-300 font-medium text-sm">{leader.position}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 text-sm leading-relaxed">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Geneva Headquarters */}
      <section className="unseaf-section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Geneva Headquarters</h2>
              <p className="text-lg text-gray-700 mb-6">
                Our headquarters in Geneva, Switzerland, positions us at the heart of the international
                development community. This strategic location allows us to maintain close relationships
                with UN agencies, international organizations, and diplomatic missions from around the world.
              </p>
              <div className="flex items-start space-x-3 mb-4">
                <MapPin className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">UNSEAF Headquarters</p>
                  <p className="text-gray-700">Chemin Camille‑Vidart 12</p>
                  <p className="text-gray-700">1209 Geneva, Switzerland</p>
                  <p className="text-gray-700">(Petit‑Saconnex)</p>
                </div>
              </div>
              <p className="text-lg text-gray-700">
                Geneva's status as a global hub for humanitarian and development work provides us with
                unparalleled access to expertise, funding opportunities, and partnership networks that
                are essential to our mission.
              </p>
            </div>
            <div className="bg-blue-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-blue-900">Why Geneva?</h3>
              <ul className="space-y-3 text-blue-800">
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Home to 40+ international organizations</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Global center for humanitarian coordination</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Access to multilateral funding mechanisms</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Diplomatic and policy influence</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Neutral ground for international cooperation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

