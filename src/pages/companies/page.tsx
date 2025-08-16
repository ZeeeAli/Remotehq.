import { useState } from 'react';
import Header from '../../components/feature/Header';
import Button from '../../components/base/Button';
import Select from '../../components/base/Select';

const companies = [
  {
    id: 1,
    name: 'TechCorp Solutions',
    logo: 'https://readdy.ai/api/search-image?query=modern%20technology%20company%20logo%20with%20blue%20gradients%2C%20corporate%20tech%20branding%2C%20professional%20software%20development%20company%20emblem%20with%20clean%20white%20background&width=100&height=100&seq=techcorp-logo&orientation=squarish',
    industry: 'Technology',
    size: '500-1000 employees',
    location: 'Remote Global',
    description: 'Leading technology company specializing in innovative software solutions and digital transformation services.',
    openJobs: 12,
    website: 'https://techcorp.example.com',
    founded: '2015',
    rating: 4.8
  },
  {
    id: 2,
    name: 'DesignHub Creative',
    logo: 'https://readdy.ai/api/search-image?query=creative%20design%20agency%20logo%20with%20colorful%20gradients%2C%20modern%20design%20studio%20branding%2C%20artistic%20company%20emblem%20with%20minimalist%20background&width=100&height=100&seq=designhub-logo&orientation=squarish',
    industry: 'Design & Creative',
    size: '50-200 employees',
    location: 'Remote US',
    description: 'Award-winning creative agency focusing on brand identity, digital design, and user experience solutions.',
    openJobs: 8,
    website: 'https://designhub.example.com',
    founded: '2018',
    rating: 4.9
  },
  {
    id: 3,
    name: 'DataVision Analytics',
    logo: 'https://readdy.ai/api/search-image?query=data%20analytics%20company%20logo%20with%20green%20and%20blue%20colors%2C%20professional%20data%20science%20branding%2C%20corporate%20analytics%20emblem%20with%20clean%20background&width=100&height=100&seq=datavision-logo&orientation=squarish',
    industry: 'Data & Analytics',
    size: '200-500 employees',
    location: 'Remote Europe',
    description: 'Data analytics firm helping businesses make informed decisions through advanced analytics and AI solutions.',
    openJobs: 15,
    website: 'https://datavision.example.com',
    founded: '2016',
    rating: 4.7
  },
  {
    id: 4,
    name: 'CloudFirst Technologies',
    logo: 'https://readdy.ai/api/search-image?query=cloud%20technology%20company%20logo%20with%20silver%20and%20blue%20gradients%2C%20modern%20cloud%20computing%20branding%2C%20enterprise%20tech%20company%20emblem&width=100&height=100&seq=cloudfirst-logo&orientation=squarish',
    industry: 'Cloud Computing',
    size: '1000+ employees',
    location: 'Remote Global',
    description: 'Cloud infrastructure provider offering scalable solutions for enterprises and startups worldwide.',
    openJobs: 25,
    website: 'https://cloudfirst.example.com',
    founded: '2014',
    rating: 4.6
  },
  {
    id: 5,
    name: 'GreenTech Innovations',
    logo: 'https://readdy.ai/api/search-image?query=green%20technology%20company%20logo%20with%20eco-friendly%20colors%2C%20sustainable%20tech%20branding%2C%20environmental%20innovation%20company%20emblem&width=100&height=100&seq=greentech-logo&orientation=squarish',
    industry: 'Green Technology',
    size: '100-300 employees',
    location: 'Remote Americas',
    description: 'Sustainable technology company developing eco-friendly solutions for a better tomorrow.',
    openJobs: 6,
    website: 'https://greentech.example.com',
    founded: '2019',
    rating: 4.8
  },
  {
    id: 6,
    name: 'FinanceFlow Solutions',
    logo: 'https://readdy.ai/api/search-image?query=financial%20technology%20company%20logo%20with%20gold%20and%20dark%20blue%20colors%2C%20fintech%20branding%2C%20professional%20finance%20company%20emblem&width=100&height=100&seq=financeflow-logo&orientation=squarish',
    industry: 'Fintech',
    size: '300-500 employees',
    location: 'Remote Global',
    description: 'Financial technology company providing innovative payment solutions and digital banking services.',
    openJobs: 18,
    website: 'https://financeflow.example.com',
    founded: '2017',
    rating: 4.5
  }
];

const industries = ['All Industries', 'Technology', 'Design & Creative', 'Data & Analytics', 'Cloud Computing', 'Green Technology', 'Fintech'];
const companySizes = ['All Sizes', '1-50 employees', '50-200 employees', '200-500 employees', '500-1000 employees', '1000+ employees'];

export default function CompaniesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = !searchTerm ||
      company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesIndustry = !selectedIndustry || selectedIndustry === 'All Industries' || company.industry === selectedIndustry;
    const matchesSize = !selectedSize || selectedSize === 'All Sizes' || company.size === selectedSize;

    return matchesSearch && matchesIndustry && matchesSize;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Discover Amazing Companies
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Explore {companies.length}+ remote-first companies that are hiring talented professionals worldwide
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search companies..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <Select
                options={industries}
                value={selectedIndustry}
                onChange={setSelectedIndustry}
                placeholder="Select industry"
              />
            </div>
            <div>
              <Select
                options={companySizes}
                value={selectedSize}
                onChange={setSelectedSize}
                placeholder="Company size"
              />
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-gray-900">
            {filteredCompanies.length} Companies Found
          </h2>
        </div>

        {/* Companies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCompanies.map((company) => (
            <div key={company.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 cursor-pointer group">
              <div className="text-center mb-6">
                <img
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="w-20 h-20 rounded-lg object-cover mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                  {company.name}
                </h3>
                <p className="text-gray-600 mt-1">{company.industry}</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Founded:</span>
                  <span className="font-medium">{company.founded}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Size:</span>
                  <span className="font-medium">{company.size}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{company.location}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Rating:</span>
                  <div className="flex items-center">
                    <span className="font-medium mr-1">{company.rating}</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`ri-star-${i < Math.floor(company.rating) ? 'fill' : 'line'} text-yellow-400 text-sm`}></i>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-6 line-clamp-3">
                {company.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="text-sm">
                  <span className="font-semibold text-blue-600">{company.openJobs}</span>
                  <span className="text-gray-600"> open jobs</span>
                </div>
                <Button
                  size="sm"
                  onClick={() => window.open(company.website, '_blank')}
                >
                  View Company
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredCompanies.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-building-line text-3xl text-gray-400"></i>
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No companies found</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}