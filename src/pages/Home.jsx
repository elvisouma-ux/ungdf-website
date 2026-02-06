import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Globe, TrendingUp, Heart, Target, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Home = () => {
  const stats = [
    { number: '50+', label: 'Countries Served', icon: Globe },
    { number: '10,000+', label: 'Entrepreneurs Supported', icon: Users },
    { number: '$90M+', label: 'Funding Mobilized', icon: TrendingUp },
    { number: '25+', label: 'UN Partnerships', icon: Heart },
  ];

  const programs = [
    {
      title: 'Crisis Response & Recovery',
      description: 'Rapid deployment of enterprise support in emergency situations, helping communities rebuild through entrepreneurship.',
      icon: Target,
      image: '/assets/officials/guterres_kazakhstan_launch.jpg'
    },
    {
      title: 'Women\'s Economic Empowerment',
      description: 'Gender-focused enterprise development initiatives that create lasting economic opportunities for women worldwide.',
      icon: Users,
      image: '/assets/officials/maternal_health_partnership.jpg'
    },
    {
      title: 'Youth Innovation',
      description: 'Supporting young entrepreneurs in developing digital and technical skills for tomorrow\'s economy.',
      icon: Zap,
      image: '/assets/officials/unicef_ghana_startup_lab.jpg'
    },
  ];

  const recentNews = [
    {
      title: 'Innovative Financing for Sustainable Development: Blended Finance Success',
      excerpt: 'UNSEAF celebrates the groundbreaking $90 million partnership between CAF, UNDP, and UNFPA...',
      date: 'May 15, 2025',
      slug: 'blended-finance-success'
    },
    {
      title: 'Connecting the Unconnected: Supporting Landlocked Developing Countries',
      excerpt: 'UNSEAF proudly supports UNDP\'s comprehensive initiative to boost micro, small, and medium enterprises...',
      date: 'April 8, 2025',
      slug: 'landlocked-countries-initiative'
    },
    {
      title: 'Technology for Good: Investing in Emerging Markets Innovation',
      excerpt: 'UNSEAF proudly partners with UNICEF\'s Venture Fund in identifying and supporting technologies...',
      date: 'November 30, 2024',
      slug: 'technology-for-good'
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="unseaf-hero min-h-screen flex items-center justify-center text-white relative">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="unseaf-hero-title mb-6 fade-in">
            Accelerating Sustainable Enterprises for Global Impact
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto fade-in opacity-90">
            Bridging humanitarian response with long-term enterprise acceleration through
            strategic partnerships with UN agencies and innovative financing mechanisms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in">
            <Button asChild size="lg" className="unseaf-btn text-lg px-8 py-4">
              <Link to="/programs">
                Explore Our Programs <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="unseaf-btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-blue-600">
              <Link to="/about">Learn About UNSEAF</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="unseaf-section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="unseaf-section-title mb-4">Our Global Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Through strategic partnerships and innovative approaches, we're creating lasting change
              in communities worldwide.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="impact-stat unseaf-card bg-white rounded-lg shadow-lg">
                  <Icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <span className="impact-number">{stat.number}</span>
                  <span className="impact-label">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="unseaf-section unseaf-bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="unseaf-section-title mb-4">Our Core Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We focus on three key areas that create maximum impact for entrepreneurs
              in crisis-affected and vulnerable communities.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <div key={index} className="unseaf-card bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                    <Icon className="w-16 h-16 text-white" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-gray-900">{program.title}</h3>
                    <p className="text-gray-600 mb-4">{program.description}</p>
                    <Button asChild variant="outline" className="unseaf-btn-outline">
                      <Link to="/programs">Learn More</Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent News */}
      <section className="unseaf-section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="unseaf-section-title mb-4">Latest News</h2>
              <p className="text-xl text-gray-600">
                Stay updated with our latest partnerships, initiatives, and impact stories.
              </p>
            </div>
            <Button asChild variant="outline" className="unseaf-btn-outline hidden md:block">
              <Link to="/blog">View All News</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentNews.map((article, index) => (
              <article key={index} className="blog-card bg-white">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-600"></div>
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{article.date}</div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>
                  <Button asChild variant="ghost" className="p-0 h-auto text-blue-600 hover:text-blue-800">
                    <Link to={`/blog/${article.slug}`}>
                      Read More <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Button asChild variant="outline" className="unseaf-btn-outline">
              <Link to="/blog">View All News</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="unseaf-section unseaf-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make an Impact?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Whether you're an entrepreneur seeking support, a partner organization,
            or an investor interested in sustainable development, we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4">
              <Link to="/grants">Apply for Grants</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4">
              <Link to="/contact">Partner With Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

