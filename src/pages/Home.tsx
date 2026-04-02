import { Cloud, Users, Award, Briefcase, TrendingUp, CheckCircle, ChevronDown, ChevronUp, Rocket, BookOpen, Target, Zap, BarChart3, GraduationCap, Code, Database } from 'lucide-react';
import { useState } from 'react';
import { PageType } from '../types';

interface HomeProps {
  onNavigate: (page: PageType) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const stats = [
    { icon: Users, label: 'Students Trained', value: '1100+', color: 'from-blue-500 to-cyan-500' },
    { icon: Briefcase, label: 'Placement Rate', value: '92%', color: 'from-cyan-500 to-blue-500' },
    { icon: Award, label: 'Avg. Package', value: '₹12 LPA', color: 'from-blue-600 to-cyan-600' },
    { icon: GraduationCap, label: 'Success Rate', value: '95%', color: 'from-cyan-600 to-blue-600' }
  ];

  const benefits = [
    {
      icon: Cloud,
      title: 'Industry-Ready Skills',
      description: 'Master Azure, Databricks, Python & SQL with real-world applications',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: 'Expert Mentorship',
      description: '15+ years of industry experience guiding your learning journey',
      gradient: 'from-cyan-500 to-blue-500'
    },
    {
      icon: Briefcase,
      title: 'Hands-On Projects',
      description: 'Build production-grade projects that stand out in interviews',
      gradient: 'from-blue-600 to-cyan-600'
    },
    {
      icon: Award,
      title: 'Placement Support',
      description: 'Resume building, interview prep, and job assistance included',
      gradient: 'from-cyan-600 to-blue-600'
    }
  ];

  const courses = [
    {
      icon: Cloud,
      iconColor: 'text-blue-600',
      bgGradient: 'from-blue-50 via-cyan-50 to-blue-100',
      title: 'Azure Cloud Engineering',
      topics: ['Azure Data Factory', 'Azure Synapse', 'Data Lake Storage', 'Azure DevOps'],
      borderColor: 'border-blue-300'
    },
    {
      icon: Zap,
      iconColor: 'text-cyan-600',
      bgGradient: 'from-cyan-50 via-blue-50 to-cyan-100',
      title: 'Databricks & PySpark',
      topics: ['Delta Lake', 'Data Processing', 'Performance Optimization', 'Real-time Analytics'],
      borderColor: 'border-cyan-300'
    },
    {
      icon: Code,
      iconColor: 'text-blue-700',
      bgGradient: 'from-blue-100 via-cyan-50 to-blue-50',
      title: 'Python for Data',
      topics: ['Pandas', 'Data Manipulation', 'API Integration', 'Automation Scripts'],
      borderColor: 'border-blue-400'
    },
    {
      icon: Database,
      iconColor: 'text-cyan-700',
      bgGradient: 'from-cyan-100 via-blue-50 to-cyan-50',
      title: 'SQL & Database',
      topics: ['Complex Queries', 'Optimization', 'Stored Procedures', 'Data Modeling'],
      borderColor: 'border-cyan-400'
    }
  ];

  const targetAudience = [
    {
      icon: Briefcase,
      title: 'Working Professionals',
      description: 'Looking to switch to high-paying cloud & data roles',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Target,
      title: 'Non-IT Background',
      description: 'Start your tech career with comprehensive training',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      icon: GraduationCap,
      title: 'Fresh Graduates',
      description: 'Launch your career with in-demand skills',
      gradient: 'from-blue-600 to-cyan-600'
    }
  ];

  const placementFeatures = [
    'Resume building & optimization',
    'Mock interviews with real scenarios',
    'Job referrals to our network',
    'LinkedIn profile enhancement',
    'Lifelong career guidance',
    'Interview preparation workshops'
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Data Engineer at TCS',
      text: 'Switched from manual testing to data engineering. The hands-on approach and placement support were excellent!',
      rating: 5,
      avatar: 'PS'
    },
    {
      name: 'Rajesh Kumar',
      role: 'Azure Data Engineer',
      text: 'Best investment in my career. From zero coding to landing a cloud role in 6 months!',
      rating: 5,
      avatar: 'RK'
    },
    {
      name: 'Anitha Reddy',
      role: 'Junior Data Analyst',
      text: 'The trainer\'s real-world experience made complex topics easy to understand. Highly recommended!',
      rating: 5,
      avatar: 'AR'
    }
  ];

  const faqs = [
    {
      question: 'Do I need coding experience to join?',
      answer: 'No prior coding experience is required. We start from basics and gradually build your skills with hands-on practice.'
    },
    {
      question: 'What is the course duration?',
      answer: 'The complete program is 4-6 months with flexible weekend and weekday batches available.'
    },
    {
      question: 'Will I get placement assistance?',
      answer: 'Yes! We provide comprehensive placement support including resume building, mock interviews, and job referrals.'
    },
    {
      question: 'Are classes online or offline?',
      answer: 'We offer both online live classes and in-person training at our Hyderabad, Bangalore, and Nellore centers.'
    },
    {
      question: 'What tools will I learn?',
      answer: 'You\'ll master Azure Cloud, Databricks, PySpark, Python, SQL, and other industry-standard tools used by top companies.'
    }
  ];

  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Hi, I want to enroll in the course', '_blank');
  };

  const handleCall = () => {
    window.location.href = 'tel:+919876543210';
  };

  return (
    <div className="min-h-screen font-sans" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Hero Section with Animated Gradients */}
      <section className="relative bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-700 overflow-hidden min-h-[90vh] flex items-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-blue-400/30 to-cyan-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-blue-300/20 to-cyan-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/20 backdrop-blur-lg rounded-full mb-8 border border-white/40 shadow-xl hover:bg-white/30 transition-all duration-300">
              <Rocket size={20} className="text-white" />
              <span className="text-white font-semibold">1100+ Professionals Trained</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 animate-fade-in">
              Become a
              <br />
              <span className="bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent">
                Job-Ready Azure Data Engineer
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed">
              Learn real-time Azure Data Engineering with hands-on projects, industry scenarios, and interview-focused guidance.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={() => onNavigate('course')}
                className="group px-10 py-5 bg-white text-blue-600 rounded-2xl font-bold text-lg transition-all shadow-2xl hover:shadow-white/20 hover:scale-105 hover:bg-white/95"
              >
                Explore Course
                <span className="inline-block ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <button
                onClick={handleCall}
                className="px-10 py-5 bg-white/10 hover:bg-white/20 text-white border-2 border-white/50 rounded-2xl font-semibold text-lg transition-all backdrop-blur-lg shadow-xl"
              >
                Contact Us
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/30 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-xl">
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-3 mx-auto shadow-lg`}>
                    <stat.icon className="text-white" size={24} />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-white/80 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Madhu Cloud Academy?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We don't just teach - we transform careers with practical, industry-relevant training
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className={`w-16 h-16 bg-gradient-to-br ${benefit.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Modules Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-cyan-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Course Highlights
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive training covering all essential cloud and data engineering skills
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {courses.map((course, index) => (
              <div key={index} className={`group bg-gradient-to-br ${course.bgGradient} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 ${course.borderColor}`}>
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg mr-4 group-hover:scale-110 transition-transform duration-300">
                    <course.icon className={course.iconColor} size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{course.title}</h3>
                </div>
                <ul className="space-y-3">
                  {course.topics.map((topic, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                        <CheckCircle size={16} className="text-white" />
                      </div>
                      <span className="text-gray-700 font-medium">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => onNavigate('course')}
              className="px-10 py-5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-2xl font-bold text-lg transition-all shadow-xl hover:scale-105"
            >
              View Full Curriculum
            </button>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Who Is This For?
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Our training is designed for ambitious individuals ready to level up
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {targetAudience.map((audience, index) => (
              <div key={index} className="group bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/30 hover:bg-white/20 transition-all duration-300 hover:scale-105 text-center shadow-2xl">
                <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${audience.gradient} rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                  <audience.icon size={36} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{audience.title}</h3>
                <p className="text-white/90 text-lg leading-relaxed">{audience.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Placement Support Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-700 rounded-[2.5rem] p-12 md:p-16 text-white shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl"></div>

            <div className="relative grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  100% Placement Support
                </h2>
                <p className="text-xl text-white/90 mb-8">
                  We're committed to your success beyond just learning
                </p>
                <ul className="space-y-4">
                  {placementFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center">
                        <CheckCircle size={20} className="text-white" />
                      </div>
                      <span className="text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 border border-white/30 shadow-2xl">
                <div className="text-center mb-8">
                  <div className="text-7xl font-extrabold mb-2 bg-gradient-to-r from-white to-cyan-100 bg-clip-text text-transparent">500+</div>
                  <div className="text-xl text-white/90 font-semibold">Students Placed</div>
                </div>
                <div className="border-t border-white/30 pt-8">
                  <div className="text-6xl font-extrabold mb-2 bg-gradient-to-r from-white to-cyan-100 bg-clip-text text-transparent text-center">₹8-15 LPA</div>
                  <div className="text-lg text-white/90 text-center">Average Package Range</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from our students who transformed their careers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 shadow-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent font-semibold">{testimonial.role}</div>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our program
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 transition-colors"
                >
                  <span className="font-bold text-gray-900 text-lg pr-4">{faq.question}</span>
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${openFaq === index ? 'bg-gradient-to-br from-blue-500 to-cyan-500' : 'bg-gray-200'}`}>
                    {openFaq === index ? (
                      <ChevronUp className="text-white" size={20} />
                    ) : (
                      <ChevronDown className="text-gray-600" size={20} />
                    )}
                  </div>
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6 bg-gradient-to-r from-blue-50/50 to-cyan-50/50">
                    <p className="text-gray-700 leading-relaxed text-lg">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-300 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/20 backdrop-blur-lg rounded-full mb-8 border border-white/40">
            <Rocket size={20} className="text-white" />
            <span className="text-white font-semibold">Limited Seats Available</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-12 leading-relaxed max-w-3xl mx-auto">
            Join hundreds of successful students who landed their dream jobs in cloud and data engineering
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={handleWhatsApp}
              className="group px-12 py-6 bg-white text-blue-600 rounded-2xl font-bold text-lg transition-all shadow-2xl hover:shadow-white/30 hover:scale-105"
            >
              Start Your Journey - WhatsApp
              <span className="inline-block ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button
              onClick={handleCall}
              className="px-12 py-6 bg-white/10 hover:bg-white/20 text-white border-2 border-white/50 rounded-2xl font-bold text-lg transition-all backdrop-blur-lg shadow-xl hover:scale-105"
            >
              Free Counseling Call
            </button>
          </div>

          <p className="mt-8 text-white/80 text-sm">
            No credit card required • Free demo session • Flexible payment options
          </p>
        </div>
      </section>
    </div>
  );
}
