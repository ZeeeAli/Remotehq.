import { useState } from 'react';
import Button from '../base/Button';
import Select from '../base/Select';
import { jobTypes, locations } from '../../mocks/jobData';

export default function HeroSection() {
  const [jobType, setJobType] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = () => {
    // Navigate to jobs page with filters
    console.log('Searching for:', { jobType, location });
  };

  return (
    <section
      className="py-16 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #fbf3ea 0%, #eafdfb 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Stats Badge */}
            <div className="inline-flex items-center bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-gray-600">
              <span className="text-blue-600 font-medium">We have 208,000+ Remote Jobs</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-gray-800">
                Discover the Best
                <span className="block text-[#399ffa]">Remote Job</span>
              </h1>
            </div>

            {/* Search Form */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <Select
                  options={jobTypes}
                  value={jobType}
                  onChange={setJobType}
                  placeholder="Job Type"
                  className="w-full"
                />
                <Select
                  options={locations}
                  value={location}
                  onChange={setLocation}
                  placeholder="Location"
                  className="w-full"
                />
              </div>
              <Button onClick={handleSearch} className="w-full bg-blue-600 hover:bg-blue-700">
                <i className="ri-search-line mr-2"></i>
                Search
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-bold text-gray-800">18k+ Candidates</div>
                <div className="flex items-center mt-2">
                  <div className="flex -space-x-2">
                    <img
                      src="https://readdy.ai/api/search-image?query=professional%20business%20person%20headshot%2C%20confident%20expression%2C%20business%20attire%2C%20clean%20background&width=32&height=32&seq=candidate1&orientation=squarish"
                      alt="Candidate"
                      className="w-8 h-8 rounded-full border-2 border-white"
                    />
                    <img
                      src="https://readdy.ai/api/search-image?query=professional%20woman%20headshot%2C%20friendly%20smile%2C%20corporate%20attire%2C%20neutral%20background&width=32&height=32&seq=candidate2&orientation=squarish"
                      alt="Candidate"
                      className="w-8 h-8 rounded-full border-2 border-white"
                    />
                    <img
                      src="https://readdy.ai/api/search-image?query=professional%20man%20headshot%2C%20business%20suit%2C%20confident%20look%2C%20office%20background&width=32&height=32&seq=candidate3&orientation=squarish"
                      alt="Candidate"
                      className="w-8 h-8 rounded-full border-2 border-white"
                    />
                    <img
                      src="https://readdy.ai/api/search-image?query=professional%20diverse%20person%20headshot%2C%20business%20casual%2C%20modern%20office%20setting&width=32&height=32&seq=candidate4&orientation=squarish"
                      alt="Candidate"
                      className="w-8 h-8 rounded-full border-2 border-white"
                    />
                    <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-blue-600 text-sm font-medium">
                      +
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-800">50+ Followers</div>
                <div className="flex items-center mt-2">
                  <div className="bg-white rounded-full px-3 py-1 shadow-sm">
                    <div className="flex items-center space-x-2">
                      <img
                        src="https://readdy.ai/api/search-image?query=professional%20recruiter%20headshot%2C%20welcoming%20smile%2C%20business%20attire%2C%20corporate%20environment&width=24&height=24&seq=follower1&orientation=squarish"
                        alt="John Smith"
                        className="w-6 h-6 rounded-full"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-800">John Smith</div>
                        <div className="flex text-yellow-400 text-xs">
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="relative">
              <img
                src="https://essenceofqatar.com/wp-content/uploads/2024/09/Remote_Job.jpeg.jpg"
                alt="Professional woman working"
                className="w-full h-auto rounded-2xl shadow-2xl object-cover"
              />
              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-blue-200 rounded-full opacity-60"></div>
              <div className="absolute top-12 -right-6 w-6 h-6 bg-purple-200 rounded-full opacity-60"></div>
              <div className="absolute -bottom-6 left-12 w-10 h-10 bg-green-200 rounded-full opacity-60"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}