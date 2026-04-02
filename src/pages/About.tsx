import { Award, Users, TrendingUp, Target, Heart, Lightbulb, CheckCircle } from 'lucide-react';

export default function About() {
  const achievements = [
    { number: '15+', label: 'Years of Industry Experience' },
    { number: '500+', label: 'Students Trained' },
    { number: '50+', label: 'Corporate Projects Led' },
    { number: '100%', label: 'Dedicated to Your Success' }
  ];

  const expertise = [
    'Azure Cloud Architecture & Solutions',
    'Data Engineering at Scale',
    'Databricks & Apache Spark',
    'ETL Pipeline Design & Implementation',
    'Data Warehouse Development',
    'Cloud Migration Strategies',
    'Big Data Processing',
    'Team Leadership & Mentorship'
  ];

  const values = [
    {
      icon: Heart,
      title: 'Student-First Approach',
      description: 'Every student receives personalized attention and support throughout their learning journey.'
    },
    {
      icon: Target,
      title: 'Practical Excellence',
      description: 'Focus on hands-on, real-world skills that matter in actual job roles, not just theory.'
    },
    {
      icon: Lightbulb,
      title: 'Continuous Innovation',
      description: 'Curriculum constantly updated to match the latest industry trends and technologies.'
    },
    {
      icon: Users,
      title: 'Community Building',
      description: 'Creating a network of professionals who support and grow together beyond the classroom.'
    }
  ];

  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Hi, I want to know more about the training approach', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Madhu Cloud Academy
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Transforming careers through expert-led, practical cloud and data engineering training
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-1">
                <div className="bg-white rounded-2xl p-8">
                  <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white text-5xl font-bold mx-auto mb-4">
                        M
                      </div>
                      <div className="text-gray-700 text-xl font-bold">Madhu</div>
                      <div className="text-blue-600 font-semibold">Founder & Lead Trainer</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Meet Your Trainer
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                With over 15 years of hands-on experience in cloud architecture, data engineering, and big data technologies, Madhu has led numerous enterprise-level projects for Fortune 500 companies.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                His expertise spans across Azure Cloud, Databricks, PySpark, and modern data engineering practices. Having worked with diverse teams and complex data challenges, he brings real-world insights that go beyond textbook knowledge.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Passionate about education and career transformation, Madhu founded this academy to bridge the gap between academic learning and industry requirements, helping professionals and graduates achieve their career goals.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-md text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{achievement.number}</div>
                    <div className="text-sm text-gray-600">{achievement.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Areas of Expertise
            </h2>
            <p className="text-lg text-gray-600">
              Deep technical knowledge across the full data engineering stack
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-4">
              {expertise.map((skill, index) => (
                <div key={index} className="flex items-center space-x-3 bg-gray-50 rounded-lg p-4">
                  <CheckCircle size={24} className="text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Mission
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              To empower individuals from all backgrounds with industry-relevant cloud and data engineering skills,
              enabling them to build successful and fulfilling careers in technology.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                    <value.icon size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose Us?
              </h2>
              <p className="text-lg text-gray-600">
                We're different from other training institutes
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Real Industry Experience</h3>
                  <p className="text-gray-600">Learn from someone who has actually built enterprise-scale data solutions, not just taught from books.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Personalized Attention</h3>
                  <p className="text-gray-600">Small batch sizes ensure every student gets individual guidance and support throughout their journey.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Practical Projects</h3>
                  <p className="text-gray-600">Work on real-world scenarios and build a portfolio that impresses employers and showcases your capabilities.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Lifetime Support</h3>
                  <p className="text-gray-600">Our commitment doesn't end with the course. Get ongoing career guidance and technical support whenever you need it.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  5
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Flexible Learning</h3>
                  <p className="text-gray-600">Weekend and weekday batches, plus online and offline options to fit your schedule and learning style.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Transformation?
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Join us and experience the difference that expert guidance and practical training can make in your career
          </p>
          <button
            onClick={handleWhatsApp}
            className="px-10 py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold text-xl transition-all transform hover:scale-105 shadow-xl"
          >
            Connect with Us on WhatsApp
          </button>
        </div>
      </section>
    </div>
  );
}
