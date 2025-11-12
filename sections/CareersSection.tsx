import React from 'react'
import { motion } from 'framer-motion'

import SectionTitle from './SectionTitle'
import SectionSubtitle from './SectionSubtitle'

export default function CareersSection(): JSX.Element {
  return (
    <section id="careers" className="flex flex-col items-center justify-center py-14 mx-auto w-full px-4 md:px-0">
      <div className="flex flex-col items-center justify-center space-y-4 max-w-lg text-center">
        <SectionSubtitle>Careers</SectionSubtitle>
        <SectionTitle>Join Our Team</SectionTitle>
      </div>
      <div className="py-14 max-w-2xl w-full">
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label htmlFor="position" className="block text-sm font-medium text-gray-700">
              Position Applied For
            </label>
            <input
              type="text"
              id="position"
              name="position"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div className="text-center">
            <motion.button
              type="submit"
              className="bg-primary-indigo hover:opacity-80 focus:opacity-100 text-white px-6 py-3 rounded-lg text-lg font-medium focus:outline-none transition ease-in-out duration-200 hover:shadow-xl"
              whileHover={{ y: -2 }}
            >
              Submit Application
            </motion.button>
          </div>
        </form>
      </div>
    </section>
  )
}
