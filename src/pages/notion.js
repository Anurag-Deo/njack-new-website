import { useEffect, useState } from 'react';
import 'react-notion-x/src/styles.css';
import { NotionPage } from '@/components/NotionPage';
import { Footer, Header } from '@/components';
import Loader from '@/components/Loader';
import { useNotionPage } from '@/lib/notion';

export default function Page() {
  const [id, setId] = useState(null);
  useEffect(() => {
    const { search, pathname } = window.location;
    const legacyId = pathname.split('/').filter(Boolean)[0];
    setId(new URLSearchParams(search).get('id') || (legacyId === 'notion' ? '' : legacyId) || '');
  }, []);
  const { data, error } = useNotionPage(id);

  return (
    <>
      <Header selected="Resources" />
      {id === '' || error ? (
        <p role="alert">{error || 'Notion page not found'}</p>
      ) : data ? (
        <NotionPage recordMap={data} />
      ) : (
        <Loader />
      )}
      <Footer />
    </>
  );
}
