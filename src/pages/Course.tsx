import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, BookOpen } from 'lucide-react';
import { courseData } from '../data/courseData';

export default function Course() {
  const [openSection, setOpenSection] = useState<number | null>(0);
  const [openModule, setOpenModule] = useState<{ [key: string]: boolean }>({});

  const toggleModule = (sectionIndex: number, moduleIndex: number) => {
    const key = `${sectionIndex}-${moduleIndex}`;
    setOpenModule(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Hi, I want to know more about the course curriculum', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-600 to-blue-700 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Complete Course Curriculum
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Comprehensive Azure Data Engineering training covering Cloud Computing, Databricks, Data Factory, Synapse Analytics, and Microsoft Fabric
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
              <div className="flex items-center space-x-2 bg-white/20 rounded-full px-4 py-2">
                <CheckCircle size={20} />
                <span>5 Major Tracks</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/20 rounded-full px-4 py-2">
                <CheckCircle size={20} />
                <span>Weekend & Weekday Batches</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/20 rounded-full px-4 py-2">
                <CheckCircle size={20} />
                <span>End-to-End Projects</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Curriculum
            </h2>
            <p className="text-lg text-gray-600">
              Click on any section to explore the detailed course content
            </p>
          </div>

          <div className="space-y-6">
            {courseData.map((section, sectionIndex) => (
              <div key={sectionIndex} className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-gray-100">
                <button
                  onClick={() => setOpenSection(openSection === sectionIndex ? null : sectionIndex)}
                  className="w-full px-6 md:px-8 py-6 flex items-center justify-between text-left hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl flex items-center justify-center">
                      <BookOpen size={28} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-xl md:text-2xl">{section.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{section.modules.length} Modules</p>
                    </div>
                  </div>
                  {openSection === sectionIndex ? (
                    <ChevronUp className="text-blue-600 flex-shrink-0" size={28} />
                  ) : (
                    <ChevronDown className="text-gray-400 flex-shrink-0" size={28} />
                  )}
                </button>

                {openSection === sectionIndex && (
                  <div className="px-6 md:px-8 pb-6 bg-gray-50">
                    <div className="space-y-3">
                      {section.modules.map((module, moduleIndex) => (
                        <div key={moduleIndex} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                          <button
                            onClick={() => toggleModule(sectionIndex, moduleIndex)}
                            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                          >
                            <div className="flex items-center space-x-3 flex-1">
                              <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">
                                {moduleIndex + 1}
                              </span>
                              <h4 className="font-semibold text-gray-900 pr-4">{module.title}</h4>
                            </div>
                            {openModule[`${sectionIndex}-${moduleIndex}`] ? (
                              <ChevronUp className="text-blue-600 flex-shrink-0" size={20} />
                            ) : (
                              <ChevronDown className="text-gray-400 flex-shrink-0" size={20} />
                            )}
                          </button>

                          {openModule[`${sectionIndex}-${moduleIndex}`] && module.topics.length > 0 && (
                            <div className="px-5 pb-4 pt-2 bg-gray-50">
                              <ul className="space-y-2">
                                {module.topics.map((topic, topicIndex) => (
                                  <li key={topicIndex} className="flex items-start space-x-2">
                                    <CheckCircle size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                                    <span className="text-gray-700 text-sm leading-relaxed">{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What You'll Master
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cloud Computing Fundamentals</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-blue-600 flex-shrink-0 mt-1" />
                  <span>Azure Cloud Platform</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-blue-600 flex-shrink-0 mt-1" />
                  <span>Storage Solutions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-blue-600 flex-shrink-0 mt-1" />
                  <span>Security & Access Control</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border-2 border-orange-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Azure Databricks</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-orange-600 flex-shrink-0 mt-1" />
                  <span>Apache Spark & PySpark</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-orange-600 flex-shrink-0 mt-1" />
                  <span>Delta Lake</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-orange-600 flex-shrink-0 mt-1" />
                  <span>Batch & Stream Processing</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-xl p-6 border-2 border-cyan-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Azure Data Factory</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-cyan-600 flex-shrink-0 mt-1" />
                  <span>ETL Pipelines</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-cyan-600 flex-shrink-0 mt-1" />
                  <span>Data Flows</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-cyan-600 flex-shrink-0 mt-1" />
                  <span>Integration Patterns</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-6 border-2 border-teal-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Azure Synapse Analytics</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-teal-600 flex-shrink-0 mt-1" />
                  <span>Data Warehousing</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-teal-600 flex-shrink-0 mt-1" />
                  <span>SQL & Spark Pools</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-teal-600 flex-shrink-0 mt-1" />
                  <span>Performance Optimization</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-6 border-2 border-pink-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Microsoft Fabric</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-pink-600 flex-shrink-0 mt-1" />
                  <span>Unified Analytics Platform</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-pink-600 flex-shrink-0 mt-1" />
                  <span>OneLake & Lakehouse</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-pink-600 flex-shrink-0 mt-1" />
                  <span>Real-time Intelligence</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Programming & Tools</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0 mt-1" />
                  <span>Python & SQL</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0 mt-1" />
                  <span>Azure DevOps & CI/CD</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0 mt-1" />
                  <span>Agile & SDLC</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Join our comprehensive Azure Data Engineering program and become job-ready
          </p>
          <button
            onClick={handleWhatsApp}
            className="px-10 py-4 bg-white text-blue-600 hover:bg-blue-50 rounded-xl font-semibold text-xl transition-all transform hover:scale-105 shadow-xl"
          >
            Enroll Now via WhatsApp
          </button>
        </div>
      </section>
    </div>
  );
}
