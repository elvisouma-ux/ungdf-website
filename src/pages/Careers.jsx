import React from 'react';
import { Briefcase, Users, Target, Globe, Heart, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Careers = () => {
    const whyWorkWithUs = [
        {
            icon: Heart,
            title: 'Sustainable Livelihoods',
            description: 'Contribute to sustainable livelihoods and economic resilience in vulnerable communities'
        },
        {
            icon: Briefcase,
            title: 'Enterprise Development',
            description: 'Engage with enterprise development and employment programs that create real impact'
        },
        {
            icon: Globe,
            title: 'International Partnerships',
            description: 'Collaborate with international development and humanitarian partners worldwide'
        },
        {
            icon: Target,
            title: 'UN-Aligned Operations',
            description: 'Gain exposure to multi-stakeholder, UN-aligned operations and best practices'
        },
        {
            icon: CheckCircle,
            title: 'Measurable Impact',
            description: 'Work on initiatives with measurable community impact and sustainable outcomes'
        }
    ];

    const opportunities = [
        {
            id: 'UNSEAF-YESC-001',
            title: 'Youth Employment & Skills Coordinator',
            location: 'Regional offices or remote',
            contract: 'Fixed term, renewable',
            purpose: 'Support the design and coordination of employment and skills initiatives aimed at improving access to decent work and enterprise opportunities for young people.',
            responsibilities: [
                'Coordinate youth employment and livelihoods activities',
                'Support training, outreach, and participant engagement',
                'Track outcomes related to employment and skills development',
                'Liaise with partners and local stakeholders'
            ],
            eligibility: [
                'Minimum qualification: Diploma in any field',
                'Strong organizational and communication skills',
                'Interest in youth development and sustainable livelihoods'
            ],
            preferred: [
                'Experience with UN agencies, NGOs, or development projects',
                'Volunteering, internships, or community engagement work'
            ]
        },
        {
            id: 'UNSEAF-ESS-002',
            title: 'Enterprise Support Specialist',
            location: 'Field-based or desk-based',
            contract: 'Fixed term',
            purpose: 'Provide practical support to small and medium enterprises operating in fragile or emerging contexts to improve sustainability, compliance, and growth readiness.',
            responsibilities: [
                'Support enterprises with basic business and operational tools',
                'Assist with market access, partnerships, and program readiness',
                'Contribute to monitoring and impact reporting'
            ],
            eligibility: [
                'Minimum qualification: Diploma in any field',
                'Practical understanding of business or enterprise support',
                'Ability to work with diverse community stakeholders'
            ],
            preferred: [
                'Background in SME support, development programs, or accelerators',
                'Exposure to sustainability or impact-driven initiatives'
            ]
        },
        {
            id: 'UNSEAF-CEA-003',
            title: 'Community Engagement Assistant',
            location: 'Local field offices',
            contract: 'Fixed term',
            purpose: 'Support outreach, mobilization, and community-level engagement for employment and enterprise programs.',
            responsibilities: [
                'Community outreach and participant mobilization',
                'Support data collection and basic reporting',
                'Assist with events, workshops, and field activities'
            ],
            eligibility: [
                'Minimum qualification: Diploma in any field',
                'Strong interpersonal skills',
                'Interest in community development and social impact'
            ],
            preferred: []
        }
    ];

    const recruitmentSteps = [
        'Vacancy announcement',
        'Online application submission',
        'Screening and interviews',
        'Final selection and offer'
    ];

    const experienceAreas = [
        'UN, NGO, or development sector experience',
        'Community projects, volunteering, or internships',
        'Exposure to humanitarian, sustainability, governance, or social impact work'
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="unseaf-gradient text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Careers & Employment Opportunities</h1>
                        <p className="text-xl md:text-2xl max-w-4xl mx-auto opacity-90">
                            Work With Us to build sustainable enterprises, livelihoods, and job creation
                            in vulnerable and crisis-affected communities.
                        </p>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="unseaf-section bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <p className="text-lg text-gray-700 leading-relaxed">
                            We support sustainable enterprises, livelihoods, and job creation in vulnerable and crisis-affected
                            communities. Our work sits at the intersection of economic development, humanitarian response, and
                            long-term resilience building, in collaboration with UN bodies, development partners, NGOs, and the
                            private sector.
                        </p>
                        <p className="text-lg text-gray-700 leading-relaxed mt-4">
                            Joining our programs means contributing to initiatives that strengthen local economies, support
                            employment pathways, and build practical capacity across regions.
                        </p>
                    </div>
                </div>
            </section>

            {/* Why Work With Us */}
            <section className="unseaf-section unseaf-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-6 text-gray-900">Why Work With Us</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {whyWorkWithUs.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div key={index} className="unseaf-card bg-white p-6 rounded-lg shadow-lg">
                                    <Icon className="w-12 h-12 text-blue-600 mb-4" />
                                    <h3 className="text-xl font-semibold mb-3 text-gray-900">{item.title}</h3>
                                    <p className="text-gray-600">{item.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Current Opportunities */}
            <section className="unseaf-section bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-6 text-gray-900">Current Opportunities</h2>
                    </div>

                    <div className="space-y-8">
                        {opportunities.map((job, index) => (
                            <div key={index} className="unseaf-card bg-white rounded-lg shadow-lg p-8 border-l-4 border-blue-600">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                            {job.title} <span className="text-blue-600 font-medium ml-2 text-xl">[{job.id}]</span>
                                        </h3>
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                            <div className="flex items-center">
                                                <span className="font-semibold mr-1">Location:</span>
                                                {job.location}
                                            </div>
                                            <div className="flex items-center">
                                                <span className="font-semibold mr-1">Contract:</span>
                                                {job.contract}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <h4 className="font-semibold text-gray-900 mb-2">Role Purpose</h4>
                                    <p className="text-gray-700">{job.purpose}</p>
                                </div>

                                <div className="mb-4">
                                    <h4 className="font-semibold text-gray-900 mb-2">Key Responsibilities</h4>
                                    <ul className="space-y-2">
                                        {job.responsibilities.map((resp, idx) => (
                                            <li key={idx} className="flex items-start space-x-2">
                                                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                                <span className="text-gray-700">{resp}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mb-4">
                                    <h4 className="font-semibold text-gray-900 mb-2">Eligibility</h4>
                                    <ul className="space-y-2">
                                        {job.eligibility.map((item, idx) => (
                                            <li key={idx} className="flex items-start space-x-2">
                                                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                                                <span className="text-gray-700">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {job.preferred.length > 0 && (
                                    <div className="bg-blue-50 p-4 rounded-lg">
                                        <h4 className="font-semibold text-blue-900 mb-2">Preferred (not mandatory)</h4>
                                        <ul className="space-y-1">
                                            {job.preferred.map((item, idx) => (
                                                <li key={idx} className="flex items-start space-x-2">
                                                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                                    <span className="text-blue-800">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                <div className="mt-6 pt-4 border-t border-gray-100">
                                    <p className="text-gray-900 font-medium">
                                        <span className="font-bold text-blue-600">Application:</span> Send your CV and Cover Letter to <a href="mailto:careers@unseaf.org" className="text-blue-600 hover:underline">careers@unseaf.org</a>
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Eligibility Summary */}
            <section className="unseaf-section unseaf-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="unseaf-card bg-white p-8 rounded-lg shadow-lg">
                            <h3 className="text-2xl font-bold mb-6 text-gray-900">Eligibility Summary</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start space-x-2">
                                    <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700"><strong>Minimum requirement:</strong> Diploma in any field (or higher)</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Applicants from all academic and professional backgrounds are welcome</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Selection is based on motivation, transferable skills, and alignment with our mission</span>
                                </li>
                            </ul>
                        </div>

                        <div className="unseaf-card bg-blue-50 p-8 rounded-lg">
                            <h3 className="text-2xl font-bold mb-6 text-blue-900">Experience Considerations</h3>
                            <p className="text-blue-800 mb-4">
                                Mentioning any of the following can strengthen an application but is <strong>not required</strong>:
                            </p>
                            <ul className="space-y-2">
                                {experienceAreas.map((area, index) => (
                                    <li key={index} className="flex items-start space-x-2">
                                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                        <span className="text-blue-800">{area}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-blue-800 mt-4 font-semibold">
                                Applicants without prior development experience are still encouraged to apply.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How We Recruit */}
            <section className="unseaf-section bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-6 text-gray-900">How We Recruit</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Our recruitment process is transparent and merit-based
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto">
                        <div className="space-y-4">
                            {recruitmentSteps.map((step, index) => (
                                <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                                    <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                                        {index + 1}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-lg text-gray-900">{step}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="text-center text-gray-600 mt-8 text-lg">
                            Applications are reviewed holistically. No single background or career path is required.
                        </p>
                    </div>
                </div>
            </section>

            {/* Internships & Equal Opportunity */}
            <section className="unseaf-section unseaf-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold mb-6 text-gray-900">Internships & Early-Career Opportunities</h2>
                            <p className="text-lg text-gray-700 mb-6">
                                We periodically offer internships and short-term roles for individuals seeking exposure to
                                sustainable development, employment programs, and enterprise support initiatives.
                            </p>
                            <p className="text-lg text-gray-700">
                                These opportunities provide valuable hands-on experience and the chance to contribute to
                                meaningful projects that create lasting impact in communities worldwide.
                            </p>
                        </div>

                        <div className="bg-blue-600 text-white p-8 rounded-lg">
                            <h2 className="text-3xl font-bold mb-6">Equal Opportunity Statement</h2>
                            <p className="text-lg mb-4">
                                We are an equal opportunity initiative. We encourage applications from all genders, backgrounds,
                                and regions, with a strong focus on inclusion and community representation.
                            </p>
                            <p className="text-lg">
                                Our commitment is to build diverse teams that reflect the communities we serve and bring
                                varied perspectives to our mission of sustainable enterprise development.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="unseaf-section bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-6 text-gray-900">Ready to Make a Difference?</h2>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                        Join our team and contribute to building sustainable livelihoods and economic resilience
                        in communities that need it most.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" className="unseaf-btn text-lg px-8 py-4">
                            <Link to="/contact">Apply Now</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="unseaf-btn-outline text-lg px-8 py-4">
                            <Link to="/about">Learn More About Us</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Careers;
