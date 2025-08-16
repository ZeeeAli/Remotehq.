import Header from '../../components/feature/Header';
import Button from '../../components/base/Button';

const teamMembers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    image: 'https://readdy.ai/api/search-image?query=professional%20businesswoman%20headshot%2C%20confident%20female%20CEO%20in%20modern%20office%20setting%2C%20corporate%20executive%20portrait%20with%20friendly%20smile%20and%20business%20attire&width=300&height=300&seq=sarah-ceo&orientation=squarish',
    bio: 'Former VP of Engineering at Google with 15+ years of experience in building remote teams.'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'CTO',
    image: 'https://readdy.ai/api/search-image?query=professional%20Asian%20male%20tech%20executive%20headshot%2C%20experienced%20CTO%20in%20modern%20office%20environment%2C%20corporate%20technology%20leader%20portrait&width=300&height=300&seq=michael-cto&orientation=squarish',
    bio: 'Tech visionary who led engineering teams at Stripe and Airbnb, passionate about remote work culture.'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Head of Product',
    image: 'https://readdy.ai/api/search-image?query=professional%20Latina%20female%20product%20manager%20headshot%2C%20modern%20office%20setting%2C%20confident%20product%20leader%20with%20warm%20smile&width=300&height=300&seq=emily-product&orientation=squarish',
    bio: 'Product strategist with expertise in user experience design and remote collaboration tools.'
  },
  {
    id: 4,
    name: 'David Park',
    role: 'Head of Operations',
    image: 'https://readdy.ai/api/search-image?query=professional%20Korean%20male%20operations%20executive%20headshot%2C%20business%20operations%20leader%20in%20corporate%20environment%2C%20friendly%20professional%20portrait&width=300&height=300&seq=david-operations&orientation=squarish',
    bio: 'Operations expert who scaled remote teams from startups to Fortune 500 companies.'
  }
];

const stats = [
  { number: '50,000+', label: 'Remote Jobs Posted' },
  { number: '10,000+', label: 'Companies Trust Us' },
  { number: '500,000+', label: 'Job Seekers Helped' },
  { number: '95%', label: 'Success Rate' }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <div
        className="relative py-24 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #fbf3ea 0%, #eafdfb 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              About Jobsy
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We're on a mission to revolutionize remote work by connecting talented professionals
              with amazing companies that embrace the future of work.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At Jobsy, we believe the future of work is remote. We're dedicated to breaking down
                geographical barriers and creating opportunities for professionals worldwide to work
                with the best companies, regardless of location.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our platform connects exceptional talent with forward-thinking companies that
                understand the value of remote work culture, flexibility, and work-life balance.
              </p>
              <Button size="lg" className="px-8">
                Join Our Mission
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=modern%20remote%20work%20team%20collaboration%2C%20diverse%20professionals%20working%20together%20on%20laptops%20in%20bright%20modern%20office%20space%2C%20teamwork%20and%20innovation%20concept&width=600&height=400&seq=mission-image&orientation=landscape"
                alt="Our Mission"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Numbers that show how we're changing the remote work landscape
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate people behind Jobsy who are dedicated to transforming remote work
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="text-center group cursor-pointer">
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-48 h-48 rounded-full object-cover mx-auto shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20" style={{ backgroundColor: '#e1f1ff' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Jobsy
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-global-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Global Accessibility
              </h3>
              <p className="text-gray-600">
                Breaking down geographical barriers to create equal opportunities for everyone, everywhere.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-heart-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Work-Life Balance
              </h3>
              <p className="text-gray-600">
                Promoting healthy work cultures that prioritize flexibility and personal well-being.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-lightbulb-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Innovation First
              </h3>
              <p className="text-gray-600">
                Continuously improving our platform to provide the best experience for job seekers and employers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Join the Remote Work Revolution?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Whether you're looking for your next opportunity or searching for top talent,
            Jobsy is here to help you succeed in the remote work world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 px-8">
              Find Jobs
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8">
              Post a Job
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}