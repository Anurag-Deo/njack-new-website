import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import '@/styles/globals.css';
import Loader from '@/components/Loader';
import { api } from '@/lib/api';

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [coords, setCoords] = useState([]);
  const [subcoords, setSubCoords] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    const load = (path, update) =>
      api(path, { signal: controller.signal }).then(update).catch((error) => {
        if (!controller.signal.aborted) console.error(`Could not load ${path}:`, error.message);
      });
    load('getCoords', setCoords);
    load('getSubcoords', setSubCoords);
    load('getEvents', setEvents);
    return () => controller.abort();
  }, []);

  useEffect(() => {
    let timer;
    const handleComplete = () => (timer = setTimeout(() => setLoading(false), 1000));

    const handleStart = () => {
      if (timer) {
        clearTimeout(timer);
      }
      setLoading(true);
    };

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleComplete);

    return () => {
      clearTimeout(timer);
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('routeChangeError', handleComplete);
    };
  }, [router.events]);
  return (
    <main style={{ fontFamily: "'Josefin Sans', sans-serif", fontWeight: 500 }}>
      {loading ? (
        <Loader />
      ) : (
        <Component {...pageProps} coords={coords} subcoords={subcoords} events={events} />
      )}
    </main>
  );
}
