import React from 'react'
import { motion } from 'framer-motion'

import SectionTitle from './SectionTitle'
import SectionSubtitle from './SectionSubtitle'

export default function ContactSection(): JSX.Element {
  return (
    <section id="contact" className="flex flex-col items-center justify-center py-14 mx-auto w-full px-4 md:px-0">
      <div className="flex flex-col items-center justify-center space-y-4 max-w-lg text-center">
        <SectionSubtitle>Contact</SectionSubtitle>
        <SectionTitle>Get In Touch</SectionTitle>
      </div>
      <div className="py-14 max-w-2xl w-full">
        <form className="space-y-6">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              id="contact-name"
              name="name"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="contact-email"
              name="email"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-700">
              Subject
            </label>
            <input
              type="text"
              id="contact-subject"
              name="subject"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div className="text-center">
            <motion.button
              type="submit"
              className="bg-primary-indigo hover:opacity-80 focus:opacity-100 text-white px-6 py-3 rounded-lg text-lg font-medium focus:outline-none transition ease-in-out duration-200 hover:shadow-xl"
              whileHover={{ y: -2 }}
            >
              Send Message
            </motion.button>
          </div>
        </form>
      </div>
    </section>
  )
}
