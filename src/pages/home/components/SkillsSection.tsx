
import { useState } from 'react';
import { jobCategories } from '../../../mocks/jobData';

export default function SkillsSection() {
  const [showAll] = useState(false);

  const displayedCategories = showAll ? jobCategories : jobCategories.slice(0, 5);

  return (
    <section className="py-20" style={{ backgroundColor: '#e1f1ff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Browse Jobs by Skills
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore opportunities in your area of expertise. We have thousands of remote positions across different skill categories.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {displayedCategories.map((category) => (
            <div key={category.id} className="group cursor-pointer">
              <div className="text-center space-y-4 p-6 rounded-2xl bg-white hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className={`w-20 h-20 ${category.color} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <i className={`${category.icon} text-white text-3xl`}></i>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {category.name}
                  </h3>
                  <div className="text-sm text-gray-600">
                    <span className="font-medium text-blue-600">{category.jobCount}</span> jobs available
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}
