import React from 'react';
import dynamic from 'next/dynamic';
import { Header, Footer } from '@/components';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import 'react-notion-x/src/styles.css';
import Loader from '@/components/Loader';
import { notionPageUrl, useNotionPage } from '@/lib/notion';
import styles from './ResourcePage.module.css';

const Code = dynamic(() => import('react-notion-x/build/third-party/code').then((m) => m.Code));
const Collection = dynamic(() =>
  import('react-notion-x/build/third-party/collection').then((m) => m.Collection)
);
const Equation = dynamic(() =>
  import('react-notion-x/build/third-party/equation').then((m) => m.Equation)
);
const Pdf = dynamic(() => import('react-notion-x/build/third-party/pdf').then((m) => m.Pdf), {
  ssr: false
});
const Modal = dynamic(() => import('react-notion-x/build/third-party/modal').then((m) => m.Modal), {
  ssr: false
});

const NotionRenderer = dynamic(() => import('react-notion-x').then((mod) => mod.NotionRenderer), {
  ssr: false
});

export default function ResourcePage({ division, roadmap, pageId, children }) {
  const { data: pageData, error } = useNotionPage(pageId);
  return (
    <>
      <Header selected={'Resources'} />
      <section aria-labelledby="division-resources-title" className={styles.resources}>
        <h1 id="division-resources-title">{division} Resources</h1>
        <div className={styles.roadmap}>
          <div>
            <h2>{roadmap.title}</h2>
            <p>{roadmap.description}</p>
          </div>
          <a
            className={styles.roadmapLink}
            href={roadmap.href}
            download={roadmap.download}
            target={roadmap.download ? undefined : '_blank'}
            rel={roadmap.download ? undefined : 'noopener noreferrer'}
          >
            {roadmap.label}{roadmap.download ? '' : ' ↗'}
          </a>
        </div>
        {children}
      </section>
      <div>
        <Head>
          <title>{`NJACK | ${division} Resources`}</title>
          <style>
            {`
            .notion-app{
              background-color: #111 !important;
            }
            .notion-page{
              width: 90% !important;
            }
            .notion-page-no-cover{
              padding-top: 0px !important;
            }
            .notion-frame{
              background-color: #111;
            }
            .notion-nav-header, .notion-header{
              display: none !important;
            }
            .notion-title{
              color: #ffffff; 
            }
            .notion-collection-header-title{
              color: #ffffff;
            }
            .notion-collection-card{
              background-color: #282828 !important;
              border-radius: 15px !important;
              color: #ffffff !important;
            }
            .notion-collection-card:hover{
              transform: scale(1.05);
              transition: transform 0.2s ease-in-out;
            }
            .notion-page-title-text{
              color: #ffffff;
            }
            .notion-collection-view-type-title{
                color: #ffffff !important;
            }
            svg{
                fill: #ffffff !important;
            }
            .notion-collection-card-cover .notion-collection-card-cover-empty{
              background: url(https://blog.testproject.io/wp-content/uploads/2021/08/article-of-P1P-2_-002.png) !important;
              background-position: center;
              background-size: cover !important;
            }
            .notion-page-icon{
              display: none !important;
            }
          `}
          </style>
        </Head>
        {pageData ? (
          <NotionRenderer
            recordMap={pageData}
            fullPage={true}
            darkMode={false}
            mapPageUrl={notionPageUrl}
            components={{
              Code,
              Collection,
              Equation,
              Pdf,
              Modal,
              nextImage: Image,
              nextLink: Link
            }}
          />
        ) : error ? (
          <p className={styles.status} role="alert">The Notion resources are temporarily unavailable.</p>
        ) : (
          <Loader />
        )}
      </div>
      <Footer />
    </>
  );
}
