import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaCalendarAlt, FaChevronRight } from 'react-icons/fa';
import ApiService from '../services/api';

const Careers = () => {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        const response = await ApiService.getCareers();
        if (response && response.success) {
          setCareers(response.data);
        } else {
          setError(response?.message || 'Gagal mengambil data karir.');
        }
      } catch (err) {
        setError('Terjadi kesalahan koneksi.');
      } finally {
        setLoading(false);
      }
    };

    fetchCareers();
  }, []);

  return (
    <div className="page-container careers-page">
      <div className="page-header" style={{ padding: '60px 0', backgroundColor: '#f8f9fa', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '36px', color: '#333', marginBottom: '15px' }}>Karir & Rekrutmen</h1>
          <p style={{ fontSize: '18px', color: '#666', maxWidth: '800px', margin: '0 auto' }}>Bergabunglah dengan tim surveyor LAMDAKU. Temukan peluang karir terbaik untuk Anda.</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 15px' }}>
        {loading ? (
          <div className="text-center" style={{ padding: '40px 0' }}>
            <div className="spinner" style={{ width: '40px', height: '40px', border: '4px solid #0056b3', borderTop: '4px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
            <p style={{ marginTop: '15px', color: '#666' }}>Memuat data karir...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger" style={{ backgroundColor: '#f8d7da', color: '#721c24', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>{error}</div>
        ) : careers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px 0', color: '#666', border: '1px dashed #ccc', borderRadius: '10px' }}>
            <h3>Belum Ada Lowongan Terbuka</h3>
            <p>Saat ini tidak ada rekrutmen atau lowongan karir yang sedang dibuka. Silakan kembali lagi nanti.</p>
          </div>
        ) : (
          <div className="careers-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
            {careers.map((career) => (
              <div key={career.id} className="career-card" style={{ backgroundColor: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', transition: 'transform 0.3s ease', border: '1px solid #eee' }}>
                <div style={{ padding: '25px' }}>
                  <span style={{ display: 'inline-block', backgroundColor: '#e6f2ff', color: '#0056b3', padding: '5px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', marginBottom: '15px' }}>OPEN RECRUITMENT</span>
                  <h3 style={{ fontSize: '22px', color: '#333', marginBottom: '15px' }}>{career.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', color: '#888', fontSize: '14px', marginBottom: '20px' }}>
                    <FaCalendarAlt style={{ marginRight: '8px' }} /> 
                    <span>Dibuka sejak: {new Date(career.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                  <div style={{ color: '#555', marginBottom: '25px', lineHeight: '1.6', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {career.description.replace(/<[^>]+>/g, '')}
                  </div>
                  <Link to={`/careers/${career.slug}`} style={{ display: 'inline-flex', alignItems: 'center', color: '#0056b3', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px', transition: 'color 0.2s ease' }}>
                    Lihat Detail & Daftar <FaChevronRight style={{ marginLeft: '5px', fontSize: '12px' }} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .career-card:hover { transform: translateY(-5px); box-shadow: 0 8px 25px rgba(0,0,0,0.1) !important; }
      `}} />
    </div>
  );
};

export default Careers;