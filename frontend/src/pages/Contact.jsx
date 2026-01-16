import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Loader, CheckCircle, AlertTriangle } from 'lucide-react';
import { restaurantInfo } from '../mock';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    messageType: '',
    message: ''
  });

  const [submission, setSubmission] = useState({
    status: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmission({ status: 'submitting', message: '' });

    const backendUrl = process.env.REACT_APP_BACKEND_URL;
    
    // Map frontend state to backend model
    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.messageType, // Map messageType to subject
      message: formData.message
    };

    try {
      const response = await fetch(`${backendUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: 'An unknown error occurred.' }));
        throw new Error(errorData.detail || 'Failed to send message.');
      }

      setSubmission({ status: 'success', message: 'Thank you! Your message has been sent successfully.' });
      setFormData({ name: '', email: '', phone: '', messageType: '', message: '' }); // Reset form

      // Optional: Hide success message after a few seconds
      setTimeout(() => {
        setSubmission({ status: 'idle', message: '' });
      }, 5000);

    } catch (error) {
      console.error('Contact form submission error:', error);
      setSubmission({ status: 'error', message: `An error occurred: ${error.message}` });
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600')" }}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Get in Touch
          </h1>
          <p className="text-xl text-gray-200">
            We'd love to hear from you. Reserve your table or ask us anything!
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: '#2C3E50' }}>
                Visit Us
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-[#E84118] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-[#2C3E50]">Address</h3>
                    <p className="text-gray-700">{restaurantInfo.address}</p>
                    <a
                      href="https://maps.google.com/?q=The+Grill+Jabalpur"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E84118] hover:text-[#C0392B] font-semibold mt-2 inline-block"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-[#E84118] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-[#2C3E50]">Phone</h3>
                    <a href={`tel:${restaurantInfo.phone}`} className="text-gray-700 hover:text-[#E84118]">
                      {restaurantInfo.phone}
                    </a>
                    <p className="text-sm text-gray-500 mt-1">Click to call us directly</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-[#E84118] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-[#2C3E50]">Email</h3>
                    <a href={`mailto:${restaurantInfo.email}`} className="text-gray-700 hover:text-[#E84118]">
                      {restaurantInfo.email}
                    </a>
                    <p className="text-sm text-gray-500 mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-[#E84118] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-[#2C3E50]">Opening Hours</h3>
                    <div className="text-gray-700">
                      <p>Monday - Friday: {restaurantInfo.hours.weekdays}</p>
                      <p>Saturday - Sunday: {restaurantInfo.hours.weekends}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-[#FFF8F0] rounded-lg">
                <h3 className="font-semibold text-lg mb-4 text-[#2C3E50]">Quick Actions</h3>
                <div className="space-y-3">
                  <p className="text-gray-700"><span className="font-semibold">Easy Accessibility:</span> Ample parking space available</p>
                  <p className="text-gray-700"><span className="font-semibold">Private Events:</span> Party hall for 40-50 guests</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: '#2C3E50' }}>
                Send Us a Message
              </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E84118] focus:border-transparent" placeholder="John Doe" disabled={submission.status === 'submitting'} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E84118] focus:border-transparent" placeholder="john@example.com" disabled={submission.status === 'submitting'} />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E84118] focus:border-transparent" placeholder="+91 98765 43210" disabled={submission.status === 'submitting'} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
                    <select name="messageType" value={formData.messageType} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E84118] focus:border-transparent" disabled={submission.status === 'submitting'}>
                      <option value="">Select a subject</option>
                      <option value="Table Reservation">Table Reservation</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Event Booking">Event Booking</option>
                      <option value="Feedback">Feedback</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E84118] focus:border-transparent" placeholder="Tell us how we can help you..." disabled={submission.status === 'submitting'}></textarea>
                  </div>

                  <button type="submit" className="btn-primary w-full flex items-center justify-center space-x-2" disabled={submission.status === 'submitting'}>
                    {submission.status === 'submitting' ? <Loader className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                    <span>{submission.status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>

              {submission.status === 'success' && (
                <div className="mt-4 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg text-center flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 mr-3" />
                  <p>{submission.message}</p>
                </div>
              )}
              {submission.status === 'error' && (
                <div className="mt-4 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-center flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 mr-3" />
                  <p>{submission.message}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-[#FFF8F0]">
        <div className="container">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: '#2C3E50' }}>
              Find Us on the Map
            </h2>
            <p className="text-gray-600">Located in the heart of Jabalpur with easy accessibility</p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29541.437094324854!2d79.94!3d23.16!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDA5JzM2LjAiTiA3OcKwNTYnMjQuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Grill Location"
            ></iframe>
          </div>
          <div className="text-center mt-8">
            <a
              href="https://maps.google.com/?q=The+Grill+Jabalpur"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-block"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;