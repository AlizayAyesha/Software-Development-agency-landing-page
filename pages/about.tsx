import React from 'react'
import Head from 'next/head'
import dynamic from 'next/dynamic'

import Layout from '~/layouts/default'

const AboutSection = dynamic(() => import('~/sections/AboutSection'), {
  ssr: false
})

export default function About(): JSX.Element {
  return (
    <>
      <Head>
        <title>About - Osomware</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <AboutSection />
      </Layout>
    </>
  )
}
