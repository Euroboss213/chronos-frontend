import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './certificatepopup.css';

const CertificatePopup = ({ certificate, onClose }) => {
  if (!certificate) return null;

  const { file_path, certificate_name, status } = certificate;
  const storageBaseUrl = import.meta.env.VITE_STORAGE_BASE_URL;
  const fileUrl = `${storageBaseUrl}/${encodeURI(file_path)}`;

  const [blobUrl, setBlobUrl] = useState(null);
  const [error, setError] = useState(null);

  const isPdf = file_path.toLowerCase().endsWith('.pdf');
  const isImage = /\.(jpg|jpeg|png|gif)$/i.test(file_path.toLowerCase());

  // Fetch file with ngrok-skip-browser-warning header
  useEffect(() => {
    const fetchFile = async () => {
      try {
        const response = await axios.get(fileUrl, {
          headers: { 'ngrok-skip-browser-warning': 'true' },
          responseType: 'blob',
        });
        const url = URL.createObjectURL(response.data);
        setBlobUrl(url);
      } catch (err) {
        setError('Failed to load file. Please try again.');
        console.error('Error fetching file:', err);
      }
    };

    fetchFile();

    // Cleanup blob URL on component unmount
    return () => {
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
    };
  }, [fileUrl]);

  // Format and color the status
  const formattedStatus = status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Unknown';
  const statusColor = status?.toLowerCase() === 'approved' ? '#28a745' : status?.toLowerCase() === 'pending' ? '#ffc107' : 'inherit';

  return (
    <div className="certificate-popup-overlay">
      <div className="certificate-popup">
        <header className="certificate-popup-header">
          <h2>{certificate_name || 'Certificate'}</h2>
          <span style={{ fontSize: '14px' }}>
            Status: <span style={{ color: statusColor }}>{formattedStatus}</span>
          </span>
          <button className="certificate-popup-close" onClick={onClose}>
            ×
          </button>
        </header>
        <div className="certificate-popup-content">
          {error ? (
            <p>{error}</p>
          ) : blobUrl ? (
            isPdf ? (
              <iframe
                src={blobUrl}
                title={certificate_name}
                className="certificate-popup-file"
              />
            ) : isImage ? (
              <img
                src={blobUrl}
                alt={certificate_name}
                className="certificate-popup-file"
              />
            ) : (
              <p>Unsupported file type</p>
            )
          ) : (
            <p>Loading file...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CertificatePopup;