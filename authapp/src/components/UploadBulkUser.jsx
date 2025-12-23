import React, { useState } from 'react';
import axios from 'axios';
import { getToken } from './auth';
import { useNavigate } from 'react-router-dom';

const UploadBulkUser = () => {
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('');
  const [showDashboardButton, setShowDashboardButton] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setUploadStatus('⚠️ Please select a file first.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(
        'http://localhost:8764/admin/upload-users',
        formData,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
            'Content-Type': 'multipart/form-data',
          },
          maxBodyLength: Infinity,
        }
      );

      console.log('Upload Response:', response.data);
      setUploadStatus(`✅ Upload successful: ${response.data}`);
      setShowDashboardButton(true);
    } catch (error) {
      console.error('Upload error:', error);
      setUploadStatus(`❌ Error uploading file: ${error.message}`);
    }
  };

  const handleGoToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Upload Bulk Users</h2>

      <form onSubmit={handleUpload}>
        <label htmlFor="fileInput">Upload Excel File:</label>
        <input
          type="file"
          id="fileInput"
          accept=".xlsx, .xls"
          onChange={handleFileChange}
          style={{ margin: '0 10px' }}
        />
        <button type="submit" style={{ padding: '5px 15px', cursor: 'pointer' }}>
          Upload
        </button>
      </form>

      {uploadStatus && (
        <p style={{ marginTop: '20px', fontWeight: 'bold' }}>{uploadStatus}</p>
      )}

      {showDashboardButton && (
        <button
          onClick={handleGoToDashboard}
          style={{
            marginTop: '20px',
            padding: '8px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Go to Dashboard
        </button>
      )}
    </div>
  );
};

export default UploadBulkUser;
