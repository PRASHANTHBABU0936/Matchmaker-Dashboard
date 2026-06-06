'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './CustomerDetail.module.css';
import Link from 'next/link';
import profiles from '@/data/profiles.json';
import { ChevronLeft, Send, Sparkles, Loader2 } from 'lucide-react';
import React from 'react'; // added to satisfy parser if needed

export default function CustomerDetailPage({ params }) {
  // Use React.use to unwrap params since Next.js 15+ expects params to be a Promise
  const resolvedParams = React.use(params);
  const router = useRouter();
  const customer = profiles.find(p => p.id === resolvedParams.id);
  
  const [matches, setMatches] = useState([]);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [emailDraft, setEmailDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (customer) {
      fetchMatches();
    }
  }, [customer]);

  const fetchMatches = async () => {
    setLoadingMatches(true);
    try {
      const res = await fetch(`/api/match/${customer.id}`);
      const data = await res.json();
      setMatches(data.matches || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMatches(false);
    }
  };

  const handleSendMatch = (match) => {
    setSelectedMatch(match);
    setEmailDraft(match.emailDraft || `Hi ${customer.firstName},\n\nI have found a great match for you! Meet ${match.firstName}. They are a ${match.designation} from ${match.city}.\n\nLet me know if you would like an introduction.\n\nBest,\nYour Matchmaker`);
    setModalOpen(true);
  };

  const confirmSend = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setModalOpen(false);
      setToastMessage(`Match sent to ${customer.firstName}!`);
      setTimeout(() => setToastMessage(''), 3000);
    }, 1000);
  };

  if (!customer) {
    return <div>Customer not found.</div>;
  }

  const age = new Date().getFullYear() - new Date(customer.dateOfBirth).getFullYear();

  return (
    <div className={styles.container}>
      <Link href="/dashboard" className={styles.backLink}>
        <ChevronLeft size={16} /> Back to Dashboard
      </Link>

      {toastMessage && (
        <div style={{ background: '#4CAF50', color: 'white', padding: '16px', borderRadius: '8px', position: 'fixed', top: '20px', right: '20px', zIndex: 1000 }}>
          {toastMessage}
        </div>
      )}

      <div className={styles.profileHeader}>
        <div>
          <h1 className={styles.profileName}>{customer.firstName} {customer.lastName}</h1>
          <p className={styles.profileSubtitle}>{age} yrs • {customer.gender} • {customer.city}, {customer.country}</p>
        </div>
        <button className={styles.actionBtn}>
          Edit Profile
        </button>
      </div>

      <div className={styles.contentGrid}>
        {/* Biodata Section */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Full Biodata</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Height</span><span className={styles.infoValue}>{customer.height} cm</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Religion / Caste</span><span className={styles.infoValue}>{customer.religion}, {customer.caste}</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Marital Status</span><span className={styles.infoValue}>{customer.maritalStatus}</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Education</span><span className={styles.infoValue}>{customer.degree} from {customer.undergraduateCollege}</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Profession</span><span className={styles.infoValue}>{customer.designation} at {customer.currentCompany}</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Income</span><span className={styles.infoValue}>{customer.income}</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Languages</span><span className={styles.infoValue}>{customer.languagesKnown}</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Siblings</span><span className={styles.infoValue}>{customer.siblings}</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Diet</span><span className={styles.infoValue}>{customer.diet}</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Smoking / Drinking</span><span className={styles.infoValue}>{customer.smoking} / {customer.drinking}</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Family Type</span><span className={styles.infoValue}>{customer.familyType}</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Want Kids</span><span className={styles.infoValue}>{customer.wantKids}</span></div>
            <div className={styles.infoGroup}><span className={styles.infoLabel}>Open to Relocate</span><span className={styles.infoValue}>{customer.openToRelocate}</span></div>
          </div>
        </div>

        {/* Matches Section */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Suggested Matches</h2>
          {loadingMatches ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#717171' }}>
              <Loader2 className="animate-spin" size={20} /> Running AI matchmaking algorithm...
            </div>
          ) : (
            <div className={styles.matchList}>
              {matches.map((match) => (
                <div key={match.id} className={styles.matchCard}>
                  <div className={styles.matchHeader}>
                    <div>
                      <h3 className={styles.matchName}>{match.firstName} {match.lastName}</h3>
                      <p className={styles.matchMeta}>{new Date().getFullYear() - new Date(match.dateOfBirth).getFullYear()} yrs • {match.height}cm • {match.city} • {match.income}</p>
                    </div>
                    <span className={styles.matchScore}>{match.score}/10 Match</span>
                  </div>
                  
                  <div className={styles.aiExplanation}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px', fontWeight: 'bold' }}>
                      <Sparkles size={14} /> AI Analysis
                    </div>
                    {match.explanation}
                  </div>

                  <div className={styles.matchAction}>
                    <button className="btn-primary" onClick={() => handleSendMatch(match)}>
                      <Send size={16} /> Send Match
                    </button>
                  </div>
                </div>
              ))}
              {matches.length === 0 && !loadingMatches && (
                <p>No suitable matches found.</p>
              )}
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2 className={styles.modalTitle}>Send Match to {customer.firstName}</h2>
            <p>Review and edit the AI-generated introduction email below.</p>
            <textarea 
              className={styles.emailPreview}
              value={emailDraft}
              onChange={(e) => setEmailDraft(e.target.value)}
            />
            <div className={styles.modalActions}>
              <button className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
              <button className="btn-primary" onClick={confirmSend} disabled={sending}>
                {sending ? 'Sending...' : 'Send Email'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
