import { FaFacebookF, FaTwitter, FaYoutube, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', url: '/about' },
    { name: 'Contact Us', url: '/contact' },
    { name: 'Privacy Policy', url: '/privacy-policy' },
    { name: 'Terms & Condition', url: '/terms&condition' },
    { name: 'FAQs & Help', url: '/FAQs' },
    { name: 'Refund Policy', url: '/refund-policy' }
  ];

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Quick Link</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.url} className="text-gray-300 hover:text-white">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Contact</h4>
            <address className="not-italic text-gray-300">
              <p className="flex items-center mb-2">
                <span className="mr-2">📍</span> Kolkata, West Bengal
              </p>
              <p className="flex items-center mb-2">
                <span className="mr-2">📞</span> +91 6296491136
              </p>
              <p className="flex items-center mb-4">
                <span className="mr-2">✉️</span> edu.learns85@gmail.com
              </p>
            </address>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 text-white p-2 rounded-full hover:bg-blue-600">
                <FaTwitter />
              </a>
              <a href="#" className="bg-gray-800 text-white p-2 rounded-full hover:bg-blue-700">
                <FaFacebookF />
              </a>
              <a href="#" className="bg-gray-800 text-white p-2 rounded-full hover:bg-red-600">
                <FaYoutube />
              </a>
              <a href="#" className="bg-gray-800 text-white p-2 rounded-full hover:bg-blue-500">
                <FaLinkedinIn />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Subscribe to our Newsletter</h4>
            <p className="text-gray-300 mb-4">
              Subscribe now and join our growing community of learners committed to lifelong education!
            </p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-gray-800 text-white px-4 py-2 rounded-l w-full focus:outline-none"
                required
              />
              <button 
                type="submit"
                className="bg-orange-500 text-white px-4 rounded-r py-2 hover:bg-orange-700"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-6 text-center text-gray-400">
          <p>&copy; <a href="/" className="hover:text-white">Learnfree</a>, All Right Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

