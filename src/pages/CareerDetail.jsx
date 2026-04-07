import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaCalendarAlt, FaArrowLeft, FaFileDownload, FaBriefcase } from 'react-icons/fa';
import ApiService from '../services/api';

const CareerDetail = () => {
  const { slug } = useParams();
  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCareerDetail = async () => {
      try {
        const response = await ApiService.getCareerBySlug(slug);
        if (response && response.success) {
          setCareer(response.data);
        } else {
          setError(response?.message || 'Gagal memuat detail karir.');
        }
      } catch (err) {
        setError('Terjadi kesalahan koneksi.');
      } finally {
        setLoading(false);
      }
    };

    fetchCareerDetail();
  }, [slug]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <div style={{ width: '50px', height: '50px', border: '5px solid #f3f3f3', borderTop: '5px solid #0056b3', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
        <p style={{ marginTop: '15px' }}>Memuat informasi karir...</p>
      </div>
    );
  }

  if (error || !career) {
    return (
      <div className="container" style={{ padding: '80px 15px', textAlign: 'center' }}>
        <div style={{ padding: '30px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '8px', display: 'inline-block' }}>
          <h3>Oppss!</h3>
          <p>{error || 'Halaman tidak ditemukan.'}</p>
          <Link to="/careers" style={{ display: 'inline-block', marginTop: '15px', padding: '10px 20px', backgroundColor: '#dc3545', color: '#fff', textDecoration: 'none', borderRadius: '5px' }}>
            Kembali ke Karir
          </Link>
        </div>
      </div>
    );
  }

  // Find backend URL for documents (usually stored in public/careers)
  const apiBaseURL = 'http://127.0.0.1:8000/storage/careers/'; 

  return (
    <div className="career-detail-container" style={{ padding: '40px 15px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '30px' }}>
        <Link to="/careers" style={{ display: 'inline-flex', alignItems: 'center', color: '#0056b3', textDecoration: 'none', fontWeight: 'bold' }}>
          <FaArrowLeft style={{ marginRight: '8px' }} /> Kembali ke Daftar Karir
        </Link>
      </div>

      <div style={{ backgroundColor: '#fff', borderRadius: '15px', padding: '40px', boxShadow: '0 5px 25px rgba(0,0,0,0.06)', border: '1px solid #ebebeb' }}>
        
        <span style={{ display: 'inline-block', backgroundColor: '#e6f2ff', color: '#0056b3', padding: '5px 15px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold', marginBottom: '20px' }}>
          OPEN RECRUITMENT
        </span>
        
        <h1 style={{ fontSize: '32px', color: '#333', marginBottom: '15px', fontWeight: '700' }}>{career.title}</h1>
        
        <div style={{ display: 'flex', alignItems: 'center', color: '#777', marginBottom: '35px', paddingBottom: '20px', borderBottom: '1px solid #f0f0f0' }}>
          <span style={{ display: 'flex', alignItems: 'center' }}>
            <FaCalendarAlt style={{ marginRight: '8px' }} /> 
            Waktu Dibuka: {new Date(career.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
          </span>
        </div>

        <div style={{ marginTop: '20px' }}>
          <h3 style={{ color: '#2c3e50', fontSize: '20px', marginBottom: '15px' }}>Deskripsi Detail</h3>
          <div 
            className="career-content-body"
            style={{ 
              lineHeight: '1.8', 
              fontSize: '16px', 
              color: '#444',
              textAlign: 'left',
              whiteSpace: 'pre-line',
              marginBottom: '35px'
            }}
            dangerouslySetInnerHTML={{ __html: career.description.replace(/\n/g, '<br/>') }}
          />

          <h3 style={{ color: '#2c3e50', fontSize: '20px', marginBottom: '15px' }}>Persyaratan Pendaftaran</h3>
          <div 
            className="career-content-body"
            style={{ 
              lineHeight: '1.8', 
              fontSize: '16px', 
              color: '#444',
              textAlign: 'left',
              whiteSpace: 'pre-line',
              padding: '20px',
              backgroundColor: '#f9fafb',
              borderRadius: '10px'
            }}
            dangerouslySetInnerHTML={{ __html: career.requirements.replace(/\n/g, '<br/>') }}
          />

          {career.document && (
            <div style={{ marginTop: '40px' }}>
              {career.document.match(/\.(jpeg|jpg|gif|png|webp|svg)$/i) && (
                <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                  <img 
                    src={`${apiBaseURL}${career.document}`} 
                    alt="Poster Karir" 
                    style={{ maxWidth: '100%', maxHeight: '500px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} 
                  />
                </div>
              )}
               <div style={{ padding: '25px', backgroundColor: '#eef6fc', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #cce5ff' }}>
                 <div>
                    <h4 style={{ margin: '0 0 5px 0', color: '#0056b3', fontSize: '18px' }}>Dokumen Pendukung / Poster</h4>
                    <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>Unduh dokumen terkait rekrutmen ini.</p>
                 </div>
                 <a 
                   href={`${apiBaseURL}${career.document}`} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   style={{ display: 'inline-flex', alignItems: 'center', padding: '10px 20px', backgroundColor: '#0056b3', color: '#ffffff', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold', transition: 'background-color 0.2s ease' }}
                 >
                   <FaFileDownload style={{ marginRight: '8px' }} /> Download File
                 </a>
               </div>
            </div>
          )}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}} />
    </div>
  );
};

export default CareerDetail;