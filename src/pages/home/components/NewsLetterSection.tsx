import { useState } from 'react';
import Button from '../../../components/base/Button';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Never Miss a Job Opportunity
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Get the latest remote job opportunities delivered straight to your inbox. Join over 50,000 professionals who trust Jobsy for their career growth.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 text-white placeholder-white border border-gray-500"
              />
              <Button type="submit" className="bg-white text-blue-600 hover:bg-gray-100 px-6 whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </form>

          {subscribed && (
            <div className="bg-green-500 text-white px-6 py-3 rounded-lg inline-block">
              <i className="ri-check-line mr-2"></i>
              Successfully subscribed! Welcome to Jobsy community.
            </div>
          )}

          <div className="flex items-center justify-center space-x-8 text-blue-200">
            <div className="flex items-center">
              <i className="ri-mail-line mr-2"></i>
              <span className="text-sm">Weekly Job Alerts</span>
            </div>
            <div className="flex items-center">
              <i className="ri-shield-check-line mr-2"></i>
              <span className="text-sm">No Spam Guaranteed</span>
            </div>
            <div className="flex items-center">
              <i className="ri-user-unfollow-line mr-2"></i>
              <span className="text-sm">Unsubscribe Anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}