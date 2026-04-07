import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaArrowLeft, FaCalendarAlt, FaMapMarkerAlt, FaClock, FaTag, FaShare, FaUsers, FaMoneyBillWave } from 'react-icons/fa';
import ApiService from '../services/api';

const EventDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvent();
  }, [slug]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await ApiService.getEventBySlug(slug);
      
      if (response && response.success && response.data) {
        setEvent(response.data);
      } else {
        throw new Error('Event tidak ditemukan');
      }
    } catch (err) {
      console.error('Error fetching event details:', err);
      setError('Event tidak ditemukan atau terjadi kesalahan server.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString, format = 'full') => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (format === 'time') {
      return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
    }
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event?.title,
        text: event?.description,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Tautan disalin ke clipboard!');
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '8rem 20px', textAlign: 'center', minHeight: '60vh' }}>
        <div style={{ margin: '0 auto', width: '50px', height: '50px', border: '5px solid #f3f3f3', borderTop: '5px solid #2563eb', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <p style={{ marginTop: '1rem', color: '#64748b' }}>Memuat detail event...</p>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div style={{ padding: '8rem 20px', textAlign: 'center', minHeight: '60vh' }}>
        <h2 style={{ color: '#1e293b', marginBottom: '1rem' }}>Ups! Terjadi Kesalahan</h2>
        <p style={{ color: '#64748b', marginBottom: '2rem' }}>{error || 'Event tidak ditemukan'}</p>
        <button onClick={() => navigate('/events')} style={{ padding: '0.75rem 1.5rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
          Kembali ke Daftar Event
        </button>
      </div>
    );
  }

  return (
    <main style={{ background: '#f8fafc', minHeight: '100vh', paddingBottom: '4rem' }}>
      {/* Header Banner */}
      <div style={{ background: '#1e293b', paddingTop: '6rem', paddingBottom: '4rem', color: 'white' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 20px' }}>
          <button 
            onClick={() => navigate('/events')} 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: '#cbd5e1', cursor: 'pointer', marginBottom: '2rem', padding: 0 }}
          >
            <FaArrowLeft /> Kembali ke Daftar Event
          </button>
          
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <span style={{ padding: '0.25rem 0.75rem', background: '#3b82f6', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>
              {event.category || 'Event'}
            </span>
            {event.is_featured && (
              <span style={{ padding: '0.25rem 0.75rem', background: '#f59e0b', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold', color: 'white' }}>
                Featured
              </span>
            )}
          </div>
          
          <h1 style={{ fontSize: '2.5rem', lineHeight: '1.3', marginBottom: '1.5rem', fontWeight: 'bold' }}>
            {event.title}
          </h1>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', color: '#cbd5e1', fontSize: '0.95rem' }}>
            {event.start_date && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaCalendarAlt className="text-blue-400" />
                <span>{event.formatted_start_date || formatDate(event.start_date)}</span>
              </div>
            )}
            {event.location && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaMapMarkerAlt className="text-blue-400" />
                <span>{event.location}</span>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaTag className="text-blue-400" />
              <span style={{ textTransform: 'capitalize' }}>{event.event_type || 'offline'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div style={{ maxWidth: '900px', margin: '-2rem auto 0', padding: '0 20px', position: 'relative', zIndex: 10 }}>
        <div style={{ background: 'white', borderRadius: '12px', padding: '2.5rem', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', marginBottom: '3rem' }}>
          
          {/* Action Header */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1.5rem' }}>
            <button onClick={handleShare} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f1f5f9', color: '#475569', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', transition: 'background-color 0.2s' }}>
              <FaShare /> Bagikan Event
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '3rem' }} className="event-detail-grid">
            
            {/* Main Content */}
            <div>
              <h2 style={{ fontSize: '1.5rem', color: '#1e293b', marginBottom: '1rem', fontWeight: 'bold', textAlign: 'left' }}>Tentang Event Ini</h2>
              <div className="event-content-body" style={{ color: '#475569', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '2rem', textAlign: 'left', whiteSpace: 'pre-line' }}>
                {event.content ? (
                  <div dangerouslySetInnerHTML={{ __html: event.content }} />
                ) : (
                  <p>{event.description || 'Tidak ada deskripsi tersedia untuk event ini.'}</p>
                )}
              </div>

              {/* Tags */}
              {(event.tags && event.tags.length > 0) && (
                <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #f1f5f9' }}>
                  <h3 style={{ fontSize: '1.1rem', color: '#1e293b', marginBottom: '1rem', fontWeight: 'semibold' }}>Tags:</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {(Array.isArray(event.tags) ? event.tags : JSON.parse(event.tags || '[]')).map((tag, idx) => (
                      <span key={idx} style={{ background: '#f1f5f9', color: '#64748b', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.85rem' }}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Details */}
            <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '8px', alignSelf: 'start' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#1e293b', marginBottom: '1.5rem', fontWeight: 'bold', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem' }}>
                Informasi Pelaksanaan
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <div style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaCalendarAlt /> <strong>Tanggal</strong></div>
                  <div style={{ color: '#1e293b', fontWeight: '500' }}>
                    {formatDate(event.start_date)}
                    {event.end_date && event.end_date !== event.start_date && ` - ${formatDate(event.end_date)}`}
                  </div>
                </div>

                <div>
                  <div style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaClock /> <strong>Waktu</strong></div>
                  <div style={{ color: '#1e293b', fontWeight: '500' }}>
                    {event.is_all_day ? 'Sepanjang Hari' : `${event.start_time ? formatDate(event.start_time, 'time') : 'TBA'} ${event.end_time ? `- ${formatDate(event.end_time, 'time')}` : ''}`}
                  </div>
                </div>

                <div>
                  <div style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaMapMarkerAlt /> <strong>Lokasi</strong></div>
                  <div style={{ color: '#1e293b', fontWeight: '500' }}>{event.location || 'Online / TBA'}</div>
                </div>

                {event.requires_registration !== undefined && (
                  <div>
                    <div style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaUsers /> <strong>Kuota</strong></div>
                    <div style={{ color: '#1e293b', fontWeight: '500' }}>
                      {event.available_spots ? `${event.available_spots} Peserta` : 'Tidak Terbatas'} 
                      <span style={{ fontSize: '0.8rem', color: '#3b82f6', marginLeft: '0.5rem' }}>({event.registration_status})</span>
                    </div>
                  </div>
                )}

                {event.registration_fee !== undefined && (
                  <div>
                    <div style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaMoneyBillWave /> <strong>Biaya</strong></div>
                    <div style={{ color: '#1e293b', fontWeight: '500' }}>
                      {event.registration_fee > 0 ? `Rp ${new Intl.NumberFormat('id-ID').format(event.registration_fee)}` : 'Gratis'}
                    </div>
                  </div>
                )}

              </div>
              
              <button style={{ width: '100%', padding: '0.85rem', background: event.registration_status !== 'Registration closed' ? '#2563eb' : '#94a3b8', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', marginTop: '2rem', cursor: event.registration_status !== 'Registration closed' ? 'pointer' : 'not-allowed', transition: 'background-color 0.2s' }} disabled={event.registration_status === 'Registration closed'}>
                {event.registration_status !== 'Registration closed' ? 'Daftar Sekarang' : 'Pendaftaran Ditutup'}
              </button>

            </div>
          </div>
          
        </div>
      </div>
      
      {/* Inline styles for responsive grid */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) {
          .event-detail-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .event-content-body p {
          margin-bottom: 1.5rem;
          text-align: justify;
        }
        .event-content-body ul, .event-content-body ol {
          margin-bottom: 1.5rem;
          padding-left: 1.5rem;
          text-align: left;
        }
        .event-content-body li {
          margin-bottom: 0.5rem;
        }
      `}} />
    </main>
  );
};

export default EventDetail;