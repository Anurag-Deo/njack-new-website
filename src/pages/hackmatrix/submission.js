import { useEffect, useState } from 'react';
import styles from '../../styles/view-submissions.module.css';
import { Header, Footer } from '@/components';
import Head from 'next/head';
import Background from '@/components/Background';
import Loader from '@/components/Loader';
import { api } from '@/lib/api';

export default function ViewSubmissions() {
  const [submissions, setSubmissions] = useState([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTrack, setSelectedTrack] = useState('all');
  const [sortBy, setSortBy] = useState('timestamp');
  const [sortDirection, setSortDirection] = useState('desc');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    api('hackmatrix', { signal: controller.signal })
      .then(setSubmissions)
      .catch((error) => {
        if (!controller.signal.aborted) setError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  // Filtering and sorting effect
  useEffect(() => {
    if (submissions.length > 0) {
      let filtered = [...submissions];
      
      // Filter by track
      if (selectedTrack !== 'all') {
        filtered = filtered.filter(sub => sub.track === selectedTrack);
      }
      
      // Filter by search term
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(sub => 
          sub.teamName.toLowerCase().includes(term) || 
          sub.description.toLowerCase().includes(term)
        );
      }
      
      // Sorting
      filtered.sort((a, b) => {
        let aValue = a[sortBy];
        let bValue = b[sortBy];
        
        // Handle special cases for sorting
        if (sortBy === 'timestamp') {
          aValue = new Date(aValue).getTime();
          bValue = new Date(bValue).getTime();
        }
        
        if (sortDirection === 'asc') {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });

      filtered = filtered.filter((item) => {
        return item.teamName !== 'Testing' && item.teamName !== 'Hemant\'s Team';
      });
      
      setFilteredSubmissions(filtered);
    }
  }, [submissions, selectedTrack, sortBy, sortDirection, searchTerm]);

  // Handle viewing a submission in detail
  const viewSubmission = (submission) => {
    setSelectedSubmission(submission);
  };

  // Close detailed view
  const closeDetailView = () => {
    setSelectedSubmission(null);
  };

  // Track options for filter
  const trackOptions = [
    { value: 'all', label: 'All Tracks' },
    { value: 'blockchain', label: 'Blockchain & Web3' },
    { value: 'quantum', label: 'Quantum Technology' },
    { value: 'education', label: 'Education' },
    { value: 'sustainability', label: 'Sustainability' },
    { value: 'open', label: 'Open Innovation' }
  ];

  return (
    <>
      <Head>
        <title>Hackmatrix 2025 - View Submissions</title>
      </Head>
      <Header />
      <Background />
      
      <div className={styles.container}>
        <h1 className={styles.title}>Hackmatrix 2025 Submissions</h1>
          <>
            {loading ? (
              <Loader />
            ) : error ? (
              <div className={styles.error}>{error}</div>
            ) : (
              <div className={styles.submissionsContainer}>
                <div className={styles.filtersContainer}>
                  <div className={styles.filterGroup}>
                    <input
                      type="text"
                      placeholder="Search by team name or description"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className={styles.searchInput}
                    />
                  </div>
                  
                  <div className={styles.filterGroup}>
                    <select
                      value={selectedTrack}
                      onChange={(e) => setSelectedTrack(e.target.value)}
                      className={styles.trackSelect}
                    >
                      {trackOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className={styles.filterGroup}>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className={styles.sortSelect}
                    >
                      <option value="timestamp">Sort by Date</option>
                      <option value="teamName">Sort by Team Name</option>
                      <option value="track">Sort by Track</option>
                    </select>
                    
                    <button
                      onClick={() => setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')}
                      className={styles.sortDirectionButton}
                      title={sortDirection === 'asc' ? 'Ascending' : 'Descending'}
                    >
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </button>
                  </div>
                </div>
                
                <div className={styles.submissionCount}>
                  Showing {filteredSubmissions.length} of {submissions.length} submissions
                </div>
                
                <div className={styles.submissionsGrid}>
                  {filteredSubmissions.length > 0 ? (
                    filteredSubmissions.map(submission => (
                      <div
                        key={submission.id}
                        className={styles.submissionCard}
                        onClick={() => viewSubmission(submission)}
                      >
                        <h3 className={styles.teamName}>{submission.teamName}</h3>
                        <div className={styles.submissionCardMeta}>
                          <span className={styles.submissionTrack}>
                            {trackOptions.find(t => t.value === submission.track)?.label || submission.track}
                          </span>
                          <span className={styles.submissionDate}>
                            {new Date(submission.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <p className={styles.submissionPreview}>
                          {submission.description.substring(0, 150)}
                          {submission.description.length > 150 ? '...' : ''}
                        </p>
                        <a href={submission.pptLink} target="_blank">
                          <div className={styles.viewDetails}>View Details</div>
                        </a>
                      </div>
                    ))
                  ) : (
                    <div className={styles.noSubmissions}>
                      No submissions match your search criteria
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
      </div>
      
      <Footer />
    </>
  );
}
