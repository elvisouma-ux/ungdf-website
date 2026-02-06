import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'partnership', label: 'Partnership Opportunities' },
    { value: 'grants', label: 'Grant Applications' },
    { value: 'media', label: 'Media & Press' },
    { value: 'careers', label: 'Career Opportunities' }
  ];

  const officeHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM CET' },
    { day: 'Saturday', hours: '10:00 AM - 2:00 PM CET' },
    { day: 'Sunday', hours: 'Closed' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="unseaf-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto opacity-90">
              Ready to make an impact? Get in touch with our team to explore partnership 
              opportunities, apply for grants, or learn more about our programs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="unseaf-section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Get in Touch</h2>
              
              {/* Office Address */}
              <div className="mb-8">
                <div className="flex items-start space-x-4 mb-4">
                  <MapPin className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Geneva Headquarters</h3>
                    <p className="text-gray-700">
                      UNSEAF – United Nations Sustainable Enterprise Accelerator Fund<br />
                      Chemin Camille‑Vidart 12<br />
                      1209 Geneva, Switzerland<br />
                      (Petit‑Saconnex)
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a href="mailto:info@unseaf.org" className="text-blue-600 hover:text-blue-800">
                      info@unseaf.org
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-700">+41 22 XXX XXXX</p>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="mb-8">
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Office Hours</h3>
                    <div className="space-y-2">
                      {officeHours.map((schedule, index) => (
                        <div key={index} className="flex justify-between">
                          <span className="text-gray-700">{schedule.day}</span>
                          <span className="text-gray-900 font-medium">{schedule.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Contact Options */}
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Contact</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-gray-900">Partnership Inquiries</p>
                    <a href="mailto:partnerships@unseaf.org" className="text-blue-600 hover:text-blue-800">
                      partnerships@unseaf.org
                    </a>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Grant Applications</p>
                    <a href="mailto:grants@unseaf.org" className="text-blue-600 hover:text-blue-800">
                      grants@unseaf.org
                    </a>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Media & Press</p>
                    <a href="mailto:media@unseaf.org" className="text-blue-600 hover:text-blue-800">
                      media@unseaf.org
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-gray-50 p-8 rounded-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
                
                {isSubmitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <p className="text-green-800">Thank you! Your message has been sent successfully.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="unseaf-form-input w-full"
                        placeholder="Your full name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="unseaf-form-input w-full"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="organization" className="block text-sm font-medium text-gray-700 mb-2">
                      Organization
                    </label>
                    <input
                      type="text"
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      className="unseaf-form-input w-full"
                      placeholder="Your organization name"
                    />
                  </div>

                  <div>
                    <label htmlFor="inquiryType" className="block text-sm font-medium text-gray-700 mb-2">
                      Inquiry Type *
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      required
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="unseaf-form-input w-full"
                    >
                      {inquiryTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="unseaf-form-input w-full"
                      placeholder="Brief subject of your inquiry"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="unseaf-form-input w-full resize-none"
                      placeholder="Please provide details about your inquiry..."
                    />
                  </div>

                  <Button type="submit" className="unseaf-btn w-full">
                    <Send className="mr-2 w-4 h-4" />
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="unseaf-section unseaf-bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit Our Geneva Office</h2>
            <p className="text-xl text-gray-600">
              Located in the heart of Geneva's international district, close to major UN agencies and diplomatic missions.
            </p>
          </div>
          
          {/* Placeholder for map - in a real implementation, you'd use Google Maps or similar */}
          <div className="bg-gray-300 h-96 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">Interactive Map</p>
              <p className="text-gray-500">Chemin Camille‑Vidart 12, 1209 Geneva, Switzerland</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="unseaf-section bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions about UNSEAF and our programs.
            </p>
          </div>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                How can I apply for UNSEAF grants?
              </h3>
              <p className="text-gray-700">
                Grant applications are processed through our online portal. Visit our Grants & Impact page 
                to learn about eligibility criteria and application procedures for different grant programs.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                What types of partnerships does UNSEAF seek?
              </h3>
              <p className="text-gray-700">
                We partner with UN agencies, development banks, governments, NGOs, and private sector 
                organizations that share our commitment to sustainable enterprise development in 
                crisis-affected and vulnerable communities.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Does UNSEAF work in all countries?
              </h3>
              <p className="text-gray-700">
                UNSEAF currently operates in 50+ countries, primarily focusing on crisis-affected and 
                vulnerable communities. Our geographic focus is determined by partnership opportunities 
                and community needs.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                How long does the application review process take?
              </h3>
              <p className="text-gray-700">
                Initial application reviews typically take 2-3 weeks. The complete process, including 
                due diligence and approval, can take 6-12 weeks depending on the complexity and size 
                of the proposed initiative.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

