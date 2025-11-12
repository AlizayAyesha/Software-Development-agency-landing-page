import React from 'react'
import Head from 'next/head'
import dynamic from 'next/dynamic'

import Layout from '~/layouts/default'

const ProjectSection = dynamic(() => import('~/sections/ProjectSection'), {
  ssr: false
})

export default function CaseStudies(): JSX.Element {
  return (
    <>
      <Head>
        <title>Case Studies - Osomware</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <ProjectSection />
      </Layout>
    </>
  )
}
