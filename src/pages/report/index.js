import { useEffect, useState } from 'react';
import Head from 'next/head';
import { Footer, Header } from '@/components';
import Background from '@/components/Background';
import Loader from '@/components/Loader';
import { api } from '@/lib/api';
import styles from '@/styles/report-status.module.css';

const filters = ['All', 'Pending', 'Cheater', 'Innocent'];

export default function CheckStatus() {
  const [id, setId] = useState(null);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const { search, pathname } = window.location;
    setId(new URLSearchParams(search).get('id') || pathname.split('/')[2] || '');
  }, []);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    api('getCheatingReport', { method: 'POST', body: { id }, signal: controller.signal })
      .then(([data]) => setReport(data))
      .catch((error) => {
        if (!controller.signal.aborted) setError(error.message);
      });
    return () => controller.abort();
  }, [id]);

  return (
    <>
      <Head>
        <title>Cheating Report Status</title>
      </Head>
      <Header selected="Report" />
      <Background />
      <div className={styles.parentDiv}>
        {id === '' ? (
          <ReviewReports />
        ) : report ? (
          <div className={styles.reportStatus}>
            <h1>Cheating Report Status</h1>
            <div>CF Handle</div>
            <div style={{ color: '#00ffea' }}>{report.cfId}</div>
            <div>Verification Status</div>
            <div style={{ color: '#00ffea' }}>{report.status}</div>
          </div>
        ) : error ? (
          <p className={styles.reportStatus} role="alert">{error}</p>
        ) : (
          <Loader />
        )}
        <Footer />
      </div>
    </>
  );
}

function ReviewReports() {
  const [reports, setReports] = useState(null);
  const [token, setToken] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('Pending');
  const [busy, setBusy] = useState(false);

  async function loadReports(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      setReports(await api('admin/reports', { token }));
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function updateReport(id, status) {
    setBusy(true);
    setError('');
    try {
      await api('admin/reports', { method: 'PATCH', token, body: { id, status } });
      setReports((current) =>
        current.map((report) => (report.id === id ? { ...report, status } : report))
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }

  const visible = reports?.filter((report) => filter === 'All' || report.status === filter);
  return (
    <section className={styles.admin}>
      <h1>Review Cheating Reports</h1>
      {error && <p role="alert">{error}</p>}
      {!reports ? (
        <form onSubmit={loadReports}>
          <label htmlFor="report-review-token">Reviewer token</label>{' '}
          <input
            id="report-review-token"
            type="password"
            value={token}
            onChange={(event) => setToken(event.target.value)}
            required
          />{' '}
          <button disabled={busy}>View reports</button>
        </form>
      ) : (
        <>
          <div className={styles.tabContainer}>
            {filters.map((value) => (
              <button
                type="button"
                key={value}
                className={value === filter ? styles.active : styles.tabButton}
                onClick={() => setFilter(value)}>
                {value}
              </button>
            ))}
          </div>
          {visible.length === 0 && <p>No reports match this filter.</p>}
          {visible.map((report) => (
            <div key={report.id} className={styles.report}>
              <div>CF Handle <span>{report.cfId}</span></div>
              <div>Submission Link <span>{report.submissionLink}</span></div>
              <div>References <span>{report.reference}</span></div>
              <div>Other Proofs <span>{report.otherProofs}</span></div>
              <div>Comments <span>{report.comments}</span></div>
              <div>Status <span>{report.status}</span></div>
              <div>Timestamp <span>{report.timestamp}</span></div>
              <div>ID <span>{report.id}</span></div>
              {['Cheater', 'Innocent'].map((status) => (
                <button
                  type="button"
                  key={status}
                  disabled={busy || report.status === status}
                  onClick={() => updateReport(report.id, status)}>
                  {status}
                </button>
              ))}
            </div>
          ))}
        </>
      )}
    </section>
  );
}
