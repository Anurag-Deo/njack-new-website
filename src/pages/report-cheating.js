import { useState } from 'react';
import styles from '../styles/report-cheating.module.css';

import { Footer, Header } from '@/components';

import Head from 'next/head';
import Background from '@/components/Background';
import { api } from '@/lib/api';

export default function ReportCheating() {
  return (
    <>
      <Head>
        <title>{`Report Cheating`}</title>
      </Head>
      <Header selected={'Report'} />
      <Background />
      <div className={styles.parentDiv}>
        <ReportingForm></ReportingForm>
        <Footer />
      </div>
    </>
  );
}
const ReportingForm = ({ children, style }) => {
  const [statusURL, setStatusURL] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const setReport = async (e) => {
    e.preventDefault();
    const report = Object.fromEntries(new FormData(e.currentTarget));
    setLoading(true);
    setError('');
    try {
      const { id } = await api('setCheatingReport', {
        method: 'POST',
        body: { report }
      });
      setStatusURL(new URL(`/report/${encodeURIComponent(id)}`, window.location.origin).href);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  const StatusURLCard = () => {
    return (
      <div className={styles.statusURL}>
        <div className="card">
          <div className="desc">
            We Have Reported the ID, We will soon review it and show you the final status of report
            on the following URL.
          </div>
          <div
            style={{
              padding: '1em',
              background: '#26db93',
              color: 'black',
              fontWeight: '500',
              marginBlock: '1em',
              borderRadius: '5px'
            }}>
            <div>Save This Link:</div>{' '}
            <a href={statusURL} style={{ wordWrap: 'break-word', whiteSpace: 'pre-wrap' }}>
              {statusURL}
            </a>
          </div>
        </div>
      </div>
    );
  };
  return (
    <>
      <div>
          {statusURL != null ? (
            <StatusURLCard></StatusURLCard>
          ) : (
            <div style={style}>
              <h1>Anonymous Codeforces Plagiarism Reporting </h1>
              <form onSubmit={setReport} id="cheatingReportForm">
                <div className={styles['input-container']}>
                  <label htmlFor="cfId">
                    <span className={styles.mainLabel}>Codeforces ID of the suspected User</span>
                  </label>
                  <input type="text" id="cfId" name="cfId" required />
                </div>
                <div className={styles['input-container']}>
                  <label htmlFor="submissionLink">
                    <span className={styles.mainLabel}>Submission Link of the Copied Solution</span>
                  </label>
                  <input type="text" id="submissionLink" name="submissionLink" required />
                </div>
                <div className={styles['input-container']}>
                  <label htmlFor="reference">
                    <span className={styles.mainLabel}>References, if any</span> <br />
                    <span className={styles.hint}>(Link of other solutions it matches with)</span>
                  </label>
                  <input type="text" id="reference" name="reference" />
                </div>
                <div className={styles['input-container']}>
                  <label htmlFor="otherProofs">
                    <span className={styles.mainLabel}>Other Proofs, if any</span> <br />{' '}
                    <span className={styles.hint}>
                      (Please share the URL after uploading image(s) on
                      <a href="https://postimages.org/"> Post Images</a>)
                    </span>
                  </label>
                  <input type="text" id="otherProofs" name="otherProofs" />
                </div>
                <div className={styles['input-container']}>
                  <label htmlFor="comments">
                    <span className={styles.mainLabel}>Comments, if any</span>
                  </label>
                  <input type="text" id="comments" name="comments" />
                </div>
                {error && <p role="alert">{error}</p>}
                <input type="submit" value={loading ? 'Submitting…' : 'Submit'} disabled={loading} />
              </form>
              {children}
            </div>
          )}
      </div>
    </>
  );
};
