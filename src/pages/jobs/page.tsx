import { useState, useMemo, useEffect } from 'react';
import Header from '../../components/feature/Header';
import Button from '../../components/base/Button';
import Select from '../../components/base/Select';
import AuthModal from '../../components/feature/AuthModal';
import { getAllJobs, type Job } from '../../services/jobService';
import { jobTypes, locations, jobCategories } from '../../mocks/jobData';

export default function JobsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedJobType, setSelectedJobType] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);


  const jobsPerPage = 10;

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setLoading(true);
        const jobs = await getAllJobs();
        setAllJobs(jobs);
      } catch (error) {
        console.error('Error loading jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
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

  // Filter jobs based on selected criteria
  const filteredJobs = useMemo(() => {
    return allJobs.filter(job => {
      const matchesSearch = !searchTerm ||
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesType = !selectedJobType || job.type === selectedJobType;
      const matchesLocation = !selectedLocation || job.location.includes(selectedLocation.replace('Remote - ', ''));
      const matchesCategory = !selectedCategory || job.category === selectedCategory;

      return matchesSearch && matchesType && matchesLocation && matchesCategory;
    });
  }, [allJobs, searchTerm, selectedJobType, selectedLocation, selectedCategory]);

  // Pagination
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const paginatedJobs = filteredJobs.slice(startIndex, startIndex + jobsPerPage);

  const clearFilters = () => {
    setSelectedJobType('');
    setSelectedLocation('');
    setSearchTerm('');
    setSelectedCategory('');
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />

        <div className="bg-gradient-to-r from-blue-600 to-blue-800 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Find Your Perfect Remote Job
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Loading jobs...
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                <div className="h-6 bg-gray-300 rounded mb-6"></div>
                <div className="space-y-4">
                  <div className="h-10 bg-gray-300 rounded"></div>
                  <div className="h-10 bg-gray-300 rounded"></div>
                  <div className="h-10 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="space-y-4">
                {[...Array(5)].map((_, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gray-300 rounded-lg"></div>
                      <div className="flex-1 space-y-3">
                        <div className="h-6 bg-gray-300 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                        <div className="flex space-x-2">
                          <div className="h-6 bg-gray-300 rounded w-16"></div>
                          <div className="h-6 bg-gray-300 rounded w-20"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Header />

        {/* Page Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Find Your Perfect Remote Job
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Discover {allJobs.length}+ remote opportunities from top companies worldwide
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
                  <button
                    onClick={clearFilters}
                    className="text-sm text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Search */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Search Jobs
                    </label>
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Job title, company, skills..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Job Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Job Type
                    </label>
                    <Select
                      options={['All Types', ...jobTypes]}
                      value={selectedJobType}
                      onChange={(value) => setSelectedJobType(value === 'All Types' ? '' : value)}
                      placeholder="Select job type"
                    />
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <Select
                      options={['All Locations', ...locations]}
                      value={selectedLocation}
                      onChange={(value) => setSelectedLocation(value === 'All Locations' ? '' : value)}
                      placeholder="Select location"
                    />
                  </div>

                  {/* Categories */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Categories
                    </label>
                    <div className="space-y-2">
                      {jobCategories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(selectedCategory === category.name ? '' : category.name)}
                          className={`w-full text-left px-3 py-2 rounded-lg transition-colors duration-150 cursor-pointer ${selectedCategory === category.name
                            ? 'bg-blue-100 text-blue-700'
                            : 'hover:bg-gray-100 text-gray-700'
                            }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm">{category.name}</span>
                            <span className="text-xs text-gray-500">{category.jobCount}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900">
                      {filteredJobs.length} Jobs Found
                    </h2>
                    <p className="text-gray-600 mt-1">
                      Showing {Math.min(startIndex + 1, filteredJobs.length)}-{Math.min(startIndex + jobsPerPage, filteredJobs.length)} of {filteredJobs.length} results
                    </p>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">Sort by:</span>
                    <Select
                      options={['Newest First', 'Oldest First', 'Salary High to Low', 'Salary Low to High']}
                      value=""
                      onChange={() => { }}
                      placeholder="Newest First"
                      className="w-40"
                    />
                  </div>
                </div>
              </div>

              {/* Job Listings */}
              {filteredJobs.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i className="ri-search-line text-gray-400 text-3xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
                  <p className="text-gray-600 mb-6">
                    Try adjusting your search criteria or browse all available positions
                  </p>
                  <Button onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {paginatedJobs.map((job) => (
                    <div key={job.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 p-6 cursor-pointer">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <img
                            src={job.logo}
                            alt={`${job.company} logo`}
                            className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                          />

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                                  {job.title}
                                  {job.featured && (
                                    <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                      <i className="ri-star-fill mr-1"></i>
                                      Featured
                                    </span>
                                  )}
                                </h3>
                                <p className="text-gray-600 mb-3">{job.company}</p>
                              </div>

                              <div className="text-right">
                                <div className="text-lg font-semibold text-gray-900 mb-1">
                                  {job.salary}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {job.postedDate}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                              <div className="flex items-center">
                                <i className="ri-map-pin-line mr-1"></i>
                                {job.location}
                              </div>
                              <div className="flex items-center">
                                <i className="ri-time-line mr-1"></i>
                                {job.type}
                              </div>
                              {job.category && (
                                <div className="flex items-center">
                                  <i className="ri-folder-line mr-1"></i>
                                  {job.category}
                                </div>
                              )}
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex flex-wrap gap-2">
                                {job.tags.map((tag, index) => (
                                  <span
                                    key={index}
                                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>

                              <div className="flex items-center space-x-3">
                                <button className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-150 cursor-pointer">
                                  <i className="ri-heart-line"></i>
                                </button>
                                <Button
                                  size="sm"
                                  onClick={() => handleApplyClick(job.website)}
                                >
                                  Apply Now
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Page {currentPage} of {totalPages}
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <i className="ri-arrow-left-line"></i>
                      </button>

                      {[...Array(totalPages)].map((_, index) => {
                        const page = index + 1;
                        return (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-3 py-2 rounded-lg cursor-pointer ${currentPage === page
                              ? 'bg-blue-600 text-white'
                              : 'border border-gray-300 hover:bg-gray-50'
                              }`}
                          >
                            {page}
                          </button>
                        );
                      })}

                      <button
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <i className="ri-arrow-right-line"></i>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        defaultTab="signup"
      />
    </>
  );
}