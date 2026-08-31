'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicleType: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Hello Roadboss!%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AVehicle Type: ${formData.vehicleType}%0AMessage: ${formData.message}`
    window.open(`https://wa.me/27837587262?text=${msg}`, '_blank')
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading">
          Ready to <span className="text-gold">Start Earning?</span>
        </h2>
        <p className="section-subheading">
          Get in touch with us today and turn your vehicle into a money-making machine.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          <ContactInfo />
          <ContactForm formData={formData} onSubmit={handleSubmit} onChange={handleChange} />
        </div>
      </div>
    </section>
  )
}

function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
        <div className="space-y-4">
          <a
            href="https://wa.me/27837587262"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-black-light p-4 rounded-xl border border-gold/20 hover:border-gold/50 transition-all"
          >
            <div className="bg-gold/10 p-3 rounded-lg">
              <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Call or WhatsApp</p>
              <p className="text-white font-medium">083 758 7262</p>
            </div>
          </a>

          <div className="flex items-center gap-4 bg-black-light p-4 rounded-xl border border-gold/20">
            <div className="bg-gold/10 p-3 rounded-lg">
              <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Address</p>
              <p className="text-white font-medium">24 Msenge Street, Pimville Zone 3</p>
              <p className="text-gray-400 text-sm">Soweto 1809</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gold/20 to-gold/5 p-6 rounded-xl border border-gold/30">
        <p className="text-gold font-medium mb-2">Quick Response Guarantee</p>
        <p className="text-gray-300 text-sm">
          Message us on WhatsApp and we will get back to you within minutes during business hours.
        </p>
      </div>
    </div>
  )
}


function ContactForm({
  formData,
  onSubmit,
  onChange,
}: {
  formData: { name: string; phone: string; vehicleType: string; message: string }
  onSubmit: (e: React.FormEvent) => void
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
}) {
  return (
    <div className="bg-black-light p-8 rounded-2xl border border-gold/20">
      <h3 className="text-xl font-bold text-white mb-6">Send Us a Message</h3>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm text-gray-400 mb-1">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={onChange}
            required
            className="w-full bg-black border border-gold/20 rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm text-gray-400 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={onChange}
            required
            className="w-full bg-black border border-gold/20 rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors"
            placeholder="Your phone number"
          />
        </div>
        <div>
          <label htmlFor="vehicleType" className="block text-sm text-gray-400 mb-1">
            Vehicle Type
          </label>
          <select
            id="vehicleType"
            name="vehicleType"
            value={formData.vehicleType}
            onChange={onChange}
            required
            className="w-full bg-black border border-gold/20 rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors"
          >
            <option value="">Select vehicle type</option>
            <option value="Small Car">Small Car</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="7-Seater">7-Seater</option>
          </select>
        </div>
        <div>
          <label htmlFor="message" className="block text-sm text-gray-400 mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={onChange}
            rows={4}
            className="w-full bg-black border border-gold/20 rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors resize-none"
            placeholder="Tell us about your vehicle and goals..."
          />
        </div>
        <button type="submit" className="w-full btn-primary">
          Send via WhatsApp
        </button>
      </form>
    </div>
  )
}

