import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Phone, MapPin, Send, AlertCircle } from 'lucide-react';
import Hero from '../components/Hero';

const Contact = () => {
  return (
    <div className="bg-[#FAF9F5]">
      <Hero
        subtitle="Get in Touch"
        title="Contact"
        description="Connect with us for enquiries, collaboration, or more information."
      />

      {/* Notice Banner */}
      <NoticeBanner />

      {/* Contact Content */}
      <ContactContent />
    </div>
  );
};

const NoticeBanner = () => {
  return (
    <div className="bg-blue-50 border-b border-blue-200">
      <div className="container-custom py-6">
        <div className="flex items-start space-x-3 max-w-4xl">
          <AlertCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-[#171717] leading-relaxed">
              <strong className="font-semibold">Contact Information:</strong> Official contact details 
              and social media links are pending confirmation. The enquiry form below is for demonstration 
              purposes only and does not transmit messages.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactContent = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 md:py-24">
      <div className="container-custom">
        <div className="editorial-grid">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6 }}
            className="col-span-12 lg:col-span-5 mb-12 lg:mb-0"
          >
            <div className="lg:sticky lg:top-24">
              <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-3">
                Get in Touch
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-6">
                Contact Information
              </h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4 p-4 bg-white border border-[#E9E7E1]">
                  <div className="w-10 h-10 bg-[#F5C400]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#F5C400]" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-[#242424]/60 uppercase tracking-wider mb-1">Email</p>
                    <p className="text-sm text-[#242424]">Awaiting confirmation</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-white border border-[#E9E7E1]">
                  <div className="w-10 h-10 bg-[#F5C400]/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#F5C400]" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-[#242424]/60 uppercase tracking-wider mb-1">Phone</p>
                    <p className="text-sm text-[#242424]">Awaiting confirmation</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-white border border-[#E9E7E1]">
                  <div className="w-10 h-10 bg-[#F5C400]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#F5C400]" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-[#242424]/60 uppercase tracking-wider mb-1">Location</p>
                    <p className="text-sm text-[#242424]">Elgeyo Marakwet County, Kenya</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#171717] p-6 text-[#FAF9F5]">
                <h3 className="text-sm font-semibold mb-4 text-[#F5C400] uppercase tracking-wider">
                  Social Media
                </h3>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-3 py-2 bg-white/10 text-[#FAF9F5]">Facebook</span>
                  <span className="px-3 py-2 bg-white/10 text-[#FAF9F5]">Twitter</span>
                  <span className="px-3 py-2 bg-white/10 text-[#FAF9F5]">Instagram</span>
                  <span className="px-3 py-2 bg-white/10 text-[#FAF9F5]">LinkedIn</span>
                </div>
                <p className="text-xs text-[#FAF9F5]/50 mt-4">Links pending verification</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-12 lg:col-span-7"
          >
            <div className="bg-white border border-[#E9E7E1] p-8">
              <h3 className="text-2xl font-serif font-bold text-[#171717] mb-6">
                Send a Message
              </h3>

              <div className="bg-orange-50 border-l-4 border-orange-400 p-4 mb-6">
                <p className="text-xs text-[#242424]/80 leading-relaxed">
                  <strong>Demonstration Only:</strong> This form is for user interface demonstration 
                  purposes. Submissions are not transmitted or stored.
                </p>
              </div>

              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-[#171717] mb-2">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-[#E9E7E1] focus:border-[#F5C400] focus:outline-none transition-colors"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-[#171717] mb-2">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-[#E9E7E1] focus:border-[#F5C400] focus:outline-none transition-colors"
          placeholder="your.email@example.com"
        />
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-[#171717] mb-2">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-[#E9E7E1] focus:border-[#F5C400] focus:outline-none transition-colors"
          placeholder="What is this regarding?"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[#171717] mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          className="w-full px-4 py-3 border border-[#E9E7E1] focus:border-[#F5C400] focus:outline-none transition-colors resize-none"
          placeholder="Your message..."
        />
      </div>

      <button
        type="submit"
        disabled={submitted}
        className="w-full py-4 bg-[#171717] text-[#FAF9F5] font-semibold hover:bg-[#242424] transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
      >
        {submitted ? (
          <span>Message Received (Demo)</span>
        ) : (
          <>
            <span>Send Message</span>
            <Send size={18} />
          </>
        )}
      </button>
    </form>
  );
};

export default Contact;
