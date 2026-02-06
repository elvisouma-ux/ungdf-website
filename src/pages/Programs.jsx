import React from 'react';
import { Target, Users, Zap, Globe, Heart, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Programs = () => {
  const programs = [
    {
      id: 'crisis-response',
      title: 'Crisis Response & Recovery',
      icon: Target,
      description: 'Rapid deployment of enterprise support in emergency situations, helping communities rebuild through entrepreneurship.',
      longDescription: 'Our Crisis Response & Recovery program represents the core of UNSEAF\'s mission to bridge humanitarian response with sustainable development. When disasters strike, conflicts erupt, or communities face sudden economic disruption, traditional humanitarian aid provides essential immediate relief. However, the transition from emergency response to long-term recovery often leaves a critical gap where communities struggle to rebuild their economic foundations. This is where UNSEAF steps in with our specialized approach to crisis-responsive enterprise development.',
      keyFeatures: [
        'Rapid Assessment and Deployment within 72 hours of crisis onset',
        'Emergency Business Continuity Support for existing enterprises',
        'Crisis-Adapted Training Programs for new entrepreneurs',
        'Flexible Funding Mechanisms designed for unstable environments',
        'Psychosocial Support integrated with business development',
        'Community-Based Recovery Planning with local stakeholders'
      ],
      impact: {
        countries: '25+',
        entrepreneurs: '3,500+',
        funding: '$25M+',
        partnerships: 'UNHCR, OCHA, WFP'
      },
      caseStudy: {
        title: 'Afghanistan Women Entrepreneurs Recovery Program',
        location: 'Kabul, Afghanistan',
        description: 'Following the humanitarian crisis in Afghanistan, UNSEAF partnered with UNHCR to establish the Integrated Services and Facilities Centre, providing women entrepreneurs with safe spaces, training, and micro-financing opportunities.',
        results: [
          '500+ women entrepreneurs supported',
          '200+ businesses launched or restored',
          '1,200+ jobs created',
          '85% business survival rate after 12 months'
        ]
      }
    },
    {
      id: 'womens-empowerment',
      title: 'Women\'s Economic Empowerment',
      icon: Users,
      description: 'Gender-focused enterprise development initiatives that create lasting economic opportunities for women worldwide.',
      longDescription: 'Women\'s Economic Empowerment stands as one of UNSEAF\'s flagship programs, recognizing that sustainable development cannot be achieved without addressing the systemic barriers that prevent women from fully participating in economic life. Our approach goes beyond traditional microfinance or skills training to address the complex web of social, cultural, economic, and legal factors that limit women\'s entrepreneurial potential. We work with communities to transform not just individual women\'s economic prospects, but the broader ecosystem that supports women\'s economic participation.',
      keyFeatures: [
        'Gender-Responsive Business Development Services',
        'Women-Only Safe Spaces for training and networking',
        'Childcare and Family Support Services',
        'Legal Literacy and Rights Awareness Programs',
        'Market Access and Value Chain Integration',
        'Leadership Development and Mentorship Networks'
      ],
      impact: {
        countries: '30+',
        entrepreneurs: '4,200+',
        funding: '$18M+',
        partnerships: 'UNICEF, UNFPA, UN Women'
      },
      caseStudy: {
        title: 'Ghana Digital Skills and Startup Acceleration',
        location: 'Accra, Ghana',
        description: 'In partnership with UNICEF Ghana, UNSEAF launched a comprehensive program addressing the digital skills gap among young women entrepreneurs, providing technology training, startup incubation, and market access support.',
        results: [
          '800+ young women trained in digital skills',
          '150+ tech startups launched',
          '2,000+ indirect jobs created',
          '60% increase in women-led tech businesses'
        ]
      }
    },
    {
      id: 'youth-innovation',
      title: 'Youth Innovation & Technology',
      icon: Zap,
      description: 'Supporting young entrepreneurs in developing digital and technical skills for tomorrow\'s economy.',
      longDescription: 'The Youth Innovation & Technology program recognizes that young people are not just the leaders of tomorrow, but the innovators of today. In an increasingly digital world, young entrepreneurs in developing countries often face a double challenge: limited access to technology and training, combined with economic systems that haven\'t yet adapted to digital opportunities. Our program addresses these challenges by providing comprehensive support that combines technical skills development with entrepreneurship training, mentorship, and access to markets and funding.',
      keyFeatures: [
        'Digital Literacy and Advanced Technical Training',
        'Innovation Labs and Maker Spaces',
        'Startup Incubation and Acceleration Programs',
        'Mentorship Networks with Global Tech Leaders',
        'Access to International Markets and Investors',
        'Intellectual Property and Legal Support'
      ],
      impact: {
        countries: '20+',
        entrepreneurs: '2,800+',
        funding: '$22M+',
        partnerships: 'UNICEF, UNESCO, ITU'
      },
      caseStudy: {
        title: 'UNICEF Venture Fund Technology Partnership',
        location: 'Global Initiative',
        description: 'UNSEAF partners with UNICEF\'s Venture Fund to identify and support frontier technologies that can benefit children and young people, with a focus on health, education, and economic opportunities.',
        results: [
          '50+ technology startups supported',
          '15+ breakthrough innovations scaled',
          '500,000+ young people reached',
          '$12M+ in follow-on funding secured'
        ]
      }
    },
    {
      id: 'partnership-development',
      title: 'Partnership Development',
      icon: Globe,
      description: 'Building strategic alliances with UN agencies, governments, and private sector partners to maximize impact.',
      longDescription: 'Partnership Development is the strategic foundation that enables all of UNSEAF\'s other programs to achieve scale and sustainability. We recognize that the complex challenges facing crisis-affected and vulnerable communities cannot be solved by any single organization, no matter how well-intentioned or well-resourced. Our approach to partnership development goes beyond traditional donor-recipient relationships to create genuine collaborative frameworks where each partner contributes their unique strengths and expertise toward shared objectives.',
      keyFeatures: [
        'Strategic Partnership Design and Management',
        'Multi-Stakeholder Platform Development',
        'Capacity Building for Partner Organizations',
        'Joint Program Development and Implementation',
        'Knowledge Sharing and Best Practice Exchange',
        'Impact Measurement and Reporting Systems'
      ],
      impact: {
        countries: '50+',
        entrepreneurs: '10,000+',
        funding: '$90M+',
        partnerships: 'UN System, Development Banks, Private Sector'
      },
      caseStudy: {
        title: 'CAF-UNDP-UNFPA Blended Finance Partnership',
        location: 'Latin America and Caribbean',
        description: 'UNSEAF facilitated a groundbreaking $90 million blended finance partnership between the Development Bank of Latin America and the Caribbean (CAF), UNDP, and UNFPA, creating innovative financing mechanisms for sustainable development.',
        results: [
          '$90M+ in blended finance mobilized',
          '15+ countries participating',
          '5,000+ enterprises supported',
          'New financing models replicated globally'
        ]
      }
    },
    {
      id: 'blended-finance',
      title: 'Blended Finance & Innovation',
      icon: TrendingUp,
      description: 'Pioneering innovative financing mechanisms that combine public, private, and philanthropic capital for maximum impact.',
      longDescription: 'Blended Finance & Innovation represents UNSEAF\'s cutting-edge approach to addressing the persistent funding gaps that limit the scale and sustainability of development programs. Traditional development financing often struggles to bridge the gap between grant funding, which can support early-stage and high-risk activities, and commercial financing, which requires proven business models and established returns. Our blended finance approach strategically combines different types of capital to create financing solutions that are both impactful and sustainable.',
      keyFeatures: [
        'Innovative Financial Instrument Design',
        'Risk Assessment and Mitigation Strategies',
        'Impact Investment Facilitation',
        'Guarantee and Insurance Mechanisms',
        'Results-Based Financing Programs',
        'Capital Market Development Support'
      ],
      impact: {
        countries: '35+',
        entrepreneurs: '6,500+',
        funding: '$120M+',
        partnerships: 'Development Banks, Impact Investors, Foundations'
      },
      caseStudy: {
        title: 'Uzbekistan Business Development Bank Partnership',
        location: 'Uzbekistan',
        description: 'UNSEAF facilitated a comprehensive partnership between UNDP and Uzbekistan\'s Business Development Bank, creating new financing mechanisms for small and medium enterprises in the country.',
        results: [
          '2,000+ SMEs supported',
          '$15M+ in financing facilitated',
          '8,000+ jobs created',
          'New financial products developed'
        ]
      }
    },
    {
      id: 'capacity-building',
      title: 'Capacity Building & Training',
      icon: Heart,
      description: 'Comprehensive training and capacity building programs that create lasting institutional change.',
      longDescription: 'Capacity Building & Training forms the educational backbone of all UNSEAF programs, recognizing that sustainable development requires not just financial resources or technical solutions, but fundamental improvements in human and institutional capacity. Our approach to capacity building goes beyond traditional training workshops to create comprehensive learning ecosystems that support continuous improvement and adaptation. We work at multiple levels, from individual entrepreneurs to community organizations to government institutions, ensuring that capacity building efforts create lasting change.',
      keyFeatures: [
        'Comprehensive Entrepreneurship Curricula',
        'Train-the-Trainer Programs for Local Capacity',
        'Digital Learning Platforms and Resources',
        'Peer-to-Peer Learning Networks',
        'Institutional Development Support',
        'Monitoring and Evaluation Training'
      ],
      impact: {
        countries: '40+',
        entrepreneurs: '8,000+',
        funding: '$30M+',
        partnerships: 'UNESCO, ILO, Local Universities'
      },
      caseStudy: {
        title: 'Albania Youth Guarantee Program',
        location: 'Albania',
        description: 'In partnership with UNDP and UNICEF, UNSEAF developed a comprehensive youth employment program that combines skills training, entrepreneurship development, and job placement services.',
        results: [
          '1,500+ young people trained',
          '400+ businesses launched',
          '75% employment rate post-training',
          'Program model adopted nationally'
        ]
      }
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="unseaf-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Programs</h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto opacity-90">
              Comprehensive enterprise acceleration programs designed to create lasting impact 
              in crisis-affected and vulnerable communities worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="unseaf-section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Six Core Program Areas</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Each program is designed to address specific challenges while working synergistically 
              to create comprehensive support for sustainable enterprise development.
            </p>
          </div>
          
          <div className="space-y-16">
            {programs.map((program, index) => {
              const Icon = program.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div key={program.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                  {/* Content */}
                  <div className={!isEven ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center mb-4">
                      <Icon className="w-8 h-8 text-blue-600 mr-3" />
                      <h3 className="text-2xl font-bold text-gray-900">{program.title}</h3>
                    </div>
                    <p className="text-lg text-gray-700 mb-6">{program.longDescription}</p>
                    
                    {/* Impact Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{program.impact.countries}</div>
                        <div className="text-sm text-gray-600">Countries</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{program.impact.entrepreneurs}</div>
                        <div className="text-sm text-gray-600">Entrepreneurs</div>
                      </div>
                    </div>
                    
                    <Button asChild className="unseaf-btn">
                      <Link to="/grants">
                        Learn More <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                  
                  {/* Visual */}
                  <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-8 text-white">
                      <Icon className="w-16 h-16 mb-6" />
                      <h4 className="text-xl font-semibold mb-4">Key Features</h4>
                      <ul className="space-y-2">
                        {program.keyFeatures.slice(0, 4).map((feature, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="unseaf-section unseaf-bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Ready to Get Involved?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Whether you're an entrepreneur seeking support, a partner organization, or an investor 
            interested in sustainable development, we have programs designed to create impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="unseaf-btn text-lg px-8 py-4">
              <Link to="/grants">Apply for Support</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="unseaf-btn-outline text-lg px-8 py-4">
              <Link to="/contact">Partner With Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;

