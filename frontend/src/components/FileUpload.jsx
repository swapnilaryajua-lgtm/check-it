import React, { useState, useRef } from 'react';
import { uploadMedia } from '../api';

const FileUpload = ({ onUploadSuccess }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateFile = (file) => {
    setError(null);
    if (!file) return false;
    
    if (file.size > 100 * 1024 * 1024) {
      setError('File exceeds 100MB limit');
      return false;
    }
    
    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selectedFile = e.dataTransfer.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
      }
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
      }
    }
  };

  const onButtonClick = () => {
    inputRef.current.click();
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setUploading(true);
    setError(null);
    
    try {
      const response = await uploadMedia(file, (progressEvent) => {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        setProgress(percentCompleted);
      });
      
      if (onUploadSuccess) {
        onUploadSuccess(response.data);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'An error occurred during upload.');
      setUploading(false);
      setProgress(0);
    }
  };

  return (
    <div className="card w-full max-w-2xl mx-auto text-center">
      <div 
        className={`drop-zone p-12 rounded-xl mb-6 relative ${dragActive ? 'dragging' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          ref={inputRef}
          type="file" 
          className="hidden" 
          onChange={handleChange}
          accept="image/*,video/*,audio/*"
        />
        
        {file ? (
          <div className="flex flex-col items-center justify-center animate-fade-in">
            <div className="w-16 h-16 bg-surface-2 rounded-full flex items-center justify-center mb-4 text-brand-cyan">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <p className="text-lg font-medium mb-1">{file.name}</p>
            <p className="text-sm text-text-muted mb-4">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
            
            {uploading ? (
              <div className="w-full max-w-xs mx-auto">
                <div className="h-2 w-full bg-surface-2 rounded-full overflow-hidden mb-2">
                  <div 
                    className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-text-muted">Uploading... {progress}%</p>
              </div>
            ) : (
              <button className="btn-secondary text-sm py-2 px-4" onClick={() => setFile(null)}>
                Remove File
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center pointer-events-none">
            <div className="w-20 h-20 bg-surface-2 rounded-full flex items-center justify-center mb-6 text-brand-cyan">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
              </svg>
            </div>
            <p className="text-xl font-medium mb-2">Drag & drop your file here</p>
            <p className="text-text-muted mb-6">Supports Images, Video, and Audio up to 100MB</p>
            <button className="btn-secondary pointer-events-auto" onClick={onButtonClick}>
              Browse Files
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-6 text-left">
          <p className="font-medium text-sm">{error}</p>
        </div>
      )}

      {file && !uploading && (
        <button className="btn-primary w-full max-w-xs text-lg py-3" onClick={handleUpload}>
          Analyze File
        </button>
      )}
    </div>
  );
};

export default FileUpload;
