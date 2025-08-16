
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/base/Button';
import AuthModal from '../../../components/feature/AuthModal';
import { getFeaturedJobs, type Job } from '../../../services/jobService';

export default function FeaturedJobsSection() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [featuredJobs, setFeaturedJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeaturedJobs = async () => {
      try {
        setLoading(true);
        const jobs = await getFeaturedJobs();
        setFeaturedJobs(jobs);
      } catch (error) {
        console.error('Error loading featured jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedJobs();
  }, []);

  const handleApplyClick = (jobWebsite?: string) => {
    // Always redirect to company website when Apply Now is clicked
    if (jobWebsite) {
      window.open(jobWebsite, '_blank');
    } else {
      // Fallback if no website is provided
      window.open('https://example.com/apply', '_blank');
    }
  };

  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Jobs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover handpicked opportunities from top companies looking for talented professionals
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 animate-pulse">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-300 rounded-lg"></div>
                    <div className="space-y-2">
                      <div className="h-6 bg-gray-300 rounded w-48"></div>
                      <div className="h-4 bg-gray-300 rounded w-32"></div>
                    </div>
                  </div>
                  <div className="w-20 h-6 bg-gray-300 rounded-full"></div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-300 rounded w-full"></div>
                  <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  <div className="flex space-x-2">
                    <div className="h-6 bg-gray-300 rounded w-16"></div>
                    <div className="h-6 bg-gray-300 rounded w-20"></div>
                    <div className="h-6 bg-gray-300 rounded w-14"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Jobs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover handpicked opportunities from top companies looking for talented professionals
            </p>
          </div>

          {featuredJobs.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-briefcase-line text-gray-400 text-3xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No featured jobs available</h3>
              <p className="text-gray-600 mb-6">Check back later for new opportunities</p>
              <Link to="/jobs">
                <Button>
                  Browse All Jobs
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="grid lg:grid-cols-2 gap-8 mb-12">
                {featuredJobs.map((job) => (
                  <div key={job.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <img
                          src={job.logo}
                          alt={`${job.company} logo`}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                          <p className="text-gray-600">{job.company}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        <i className="ri-star-fill mr-1"></i>
                        Featured
                      </span>
                    </div>

                    <div className="flex items-center space-x-6 mb-6 text-sm text-gray-600">
                      <div className="flex items-center">
                        <i className="ri-map-pin-line mr-2"></i>
                        {job.location}
                      </div>
                      <div className="flex items-center">
                        <i className="ri-time-line mr-2"></i>
                        {job.type}
                      </div>
                      <div className="flex items-center">
                        <i className="ri-money-dollar-circle-line mr-2"></i>
                        {job.salary}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {job.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{job.postedDate}</span>
                      <div className="flex items-center space-x-3">
                        <button className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-150 cursor-pointer">
                          <i className="ri-heart-line text-lg"></i>
                        </button>
                        <Button
                          onClick={() => handleApplyClick(job.website)}
                        >
                          Apply Now
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Link to="/jobs">
                  <Button variant="outline" size="lg" className="whitespace-nowrap">
                    <i className="ri-search-line mr-2"></i>
                    View All Jobs
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        defaultTab="signup"
      />
    </>
  );
}
