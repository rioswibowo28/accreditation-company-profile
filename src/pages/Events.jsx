import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ApiService from '../services/api';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaTag, FaSearch, FaExclamationCircle } from 'react-icons/fa';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('semua');
  const [categories, setCategories] = useState(['semua']);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await ApiService.getEvents();
      
      if (response && response.success) {
        const eventsData = response.data || [];
        setEvents(eventsData);
        
        const eventCategories = eventsData
          .map(event => event.category)
          .filter(Boolean);
        setCategories(['semua', ...new Set(eventCategories)]);
      } else {
        throw new Error('Gagal memuat data event');
      }
    } catch (err) {
      console.error('Error fetching events:', err);
      setError('Akses server lambat atau offline, silahkan coba beberapa saat lagi.');
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = (event.title || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (event.content || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'semua' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  const formatTime = (timeString) => {
    if (!timeString) return '';
    // if it's full datetime, parse it
    if (timeString.includes('T')) {
      const date = new Date(timeString);
      return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
    }
    // simple time format
    return timeString.substring(0, 5) + ' WIB';
  };

  if (loading) {
    return (
      <div className="articles-page" style={{ padding: '8rem 20px', textAlign: 'center', minHeight: '60vh' }}>
        <div className="loading-spinner" style={{ margin: '0 auto', width: '50px', height: '50px', border: '5px solid #f3f3f3', borderTop: '5px solid #2563eb', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <p style={{ marginTop: '1rem', color: '#64748b' }}>Memuat data event...</p>
      </div>
    );
  }

  if (error && events.length === 0) {
    return (
      <div className="articles-page" style={{ padding: '8rem 20px', textAlign: 'center', minHeight: '60vh' }}>
        <FaExclamationCircle size={48} color="#ef4444" style={{ marginBottom: '1rem' }} />
        <h2 style={{ color: '#1e293b', marginBottom: '0.5rem' }}>Ups! Terjadi Kesalahan</h2>
        <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>{error}</p>
        <button 
          onClick={fetchEvents}
          style={{ padding: '0.75rem 1.5rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <main className="articles-page" style={{ background: '#f8fafc', paddingBottom: '4rem' }}>
      {/* Header Section */}
      <section className="articles-hero" style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', color: 'white', padding: '6rem 20px 4rem', textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Event & Agenda</h1>
        <p style={{ fontSize: '1.1rem', color: '#cbd5e1', maxWidth: '700px', margin: '0 auto' }}>
          Ikuti berbagai kegiatan, seminar, dan pelatihan terbaru yang diselenggarakan oleh lembaga kami.
        </p>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* Search & Filter */}
        <div className="search-filter-section" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Categories */}
          <div className="categories-overflow" style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
            {categories.map((cat, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(cat)}
                style={{ 
                  padding: '0.5rem 1rem', 
                  background: selectedCategory === cat ? '#2563eb' : '#f1f5f9', 
                  color: selectedCategory === cat ? 'white' : '#475569', 
                  border: 'none', 
                  borderRadius: '20px', 
                  cursor: 'pointer', 
                  fontWeight: '500', 
                  whiteSpace: 'nowrap',
                  textTransform: 'capitalize',
                  transition: 'all 0.2s'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="search-bar" style={{ display: 'flex', flex: '1', minWidth: '250px', maxWidth: '350px', position: 'relative' }}>
            <FaSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input 
              type="text" 
              placeholder="Cari event..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '0.95rem' }}
            />
          </div>
        </div>

        {/* Content */}
        {filteredEvents.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', background: 'white', borderRadius: '12px', border: '1px dashed #e2e8f0' }}>
            <FaCalendarAlt size={48} color="#cbd5e1" style={{ marginBottom: '1rem' }} />
            <h3 style={{ color: '#1e293b', marginBottom: '0.5rem' }}>Tidak ada event ditemukan</h3>
            <p style={{ color: '#64748b' }}>Coba ubah kata kunci pencarian atau pilih kategori lain.</p>
          </div>
        ) : (
          <div className="events-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {filteredEvents.map(event => (
              <Link 
                to={`/events/${event.slug}`} 
                key={event.id} 
                className="event-card" 
                style={{ textDecoration: 'none', color: 'inherit', background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s', cursor: 'pointer' }} 
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} 
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                
                {/* Event Image */}
                <div style={{ width: '100%', height: '200px', backgroundColor: '#e2e8f0', position: 'relative' }}>
                  {event.image_url ? (
                    <img 
                      src={event.image_url.startsWith('http') ? event.image_url : `http://127.0.0.1:8000/storage/${event.image_url}`} 
                      alt={event.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/600x400?text=Event+Image';
                      }}
                    />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', color: '#94a3b8' }}>
                      <FaCalendarAlt size={40} />
                    </div>
                  )}
                  {event.category && (
                    <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#3b82f6', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                      {event.category}
                    </div>
                  )}
                </div>

                {/* Event Content */}
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#3b82f6', fontSize: '0.85rem', marginBottom: '0.75rem', fontWeight: '500' }}>
                    <FaCalendarAlt />
                    <span>{formatDate(event.start_date)}</span>
                  </div>
                  
                  <h3 style={{ fontSize: '1.25rem', color: '#1e293b', marginBottom: '1rem', lineHeight: '1.4', fontWeight: 'bold' }}>
                    {event.title}
                  </h3>

                  <div style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {event.start_time && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FaClock style={{ color: '#94a3b8' }} />
                        <span>{formatTime(event.start_time)} {event.end_time ? `- ${formatTime(event.end_time)}` : ''}</span>
                      </div>
                    )}
                    {event.location && (
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                        <FaMapMarkerAlt style={{ color: '#94a3b8', marginTop: '3px', flexShrink: 0 }} />
                        <span style={{ lineHeight: '1.4' }}>{event.location}</span>
                      </div>
                    )}
                  </div>

                  <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.85rem', color: '#94a3b8', textTransform: 'capitalize' }}>
                      <FaTag style={{ marginRight: '0.25rem' }} />
                      {event.event_type || 'offline'}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Events;