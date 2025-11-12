import React from 'react'
import Head from 'next/head'
import dynamic from 'next/dynamic'

import Layout from '~/layouts/default'

const HeroSection = dynamic(() => import('~/sections/HeroSection'), {
  ssr: false
})

const ServicesSection = dynamic(() => import('~/sections/ServicesSection'), {
  ssr: false
})

const AboutSection = dynamic(() => import('~/sections/AboutSection'), {
  ssr: false
})

const ProjectSection = dynamic(() => import('~/sections/ProjectSection'), {
  ssr: false
})

const CareersSection = dynamic(() => import('~/sections/CareersSection'), {
  ssr: false
})

const FeedbackSection = dynamic(() => import('~/sections/FeedbackSection'), {
  ssr: false
})

const ContactSection = dynamic(() => import('~/sections/ContactSection'), {
  ssr: false
})

export default function Index(): JSX.Element {
  return (
    <>
      <Head>
        <title>Osomware</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <ProjectSection />
        <CareersSection />
        <FeedbackSection />
        <ContactSection />
      </Layout>
    </>
  )
}
