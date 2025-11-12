import { motion } from 'framer-motion'
import React, { ReactNode } from 'react'

import { ChevronRight } from '~/utils/Icons'

type SectionButtonProps = {
  children: ReactNode
  href?: string
}

export default function SectionButton({ children, href }: SectionButtonProps): JSX.Element {
  const buttonClasses = "flex items-center justify-center space-x-3 bg-primary-indigo hover:opacity-80 focus:opacity-100 text-white px-4 xl:px-6 py-3 rounded-lg text-lg font-medium focus:outline-none transition ease-in-out duration-200 hover:shadow-xl w-[200px]"

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses}
        whileHover={{ y: -4 }}
      >
        <span>{children}</span>
        <ChevronRight className="w-6 h-6 fill-current" />
      </motion.a>
    )
  }

  return (
    <motion.button
      className={buttonClasses}
      whileHover={{ y: -4 }}
    >
      <span>{children}</span>
      <ChevronRight className="w-6 h-6 fill-current" />
    </motion.button>
  )
}
