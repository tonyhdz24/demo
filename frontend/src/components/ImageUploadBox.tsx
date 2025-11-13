import { useState, useRef, type DragEvent } from 'react';

interface ImageUploadBoxProps {
    onImageSelect?: (file: File) => void;
}

export default function ImageUploadBox({ onImageSelect }: ImageUploadBoxProps) {
    const [imagePreview, setImagePreview] = useState<string | null> (null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageSelect = (file: File) => {

        // Check if the file is an image
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file.');
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);

        if (onImageSelect) {
            onImageSelect(file);
        }

        console.log('Image selected:', file.name, file.size, 'bytes');
    };

    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    }

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            handleImageSelect(files[0]);
        }
    };

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            handleImageSelect(files[0]);
        }
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemoveImage = () => {
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        console.log('Image removed');
    };

     return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInputChange}
        style={{ display: 'none' }}
      />

      {!imagePreview ? (
        /* Upload Area */
        <div
          onClick={handleClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          style={{
            aspectRatio: '1',
            backgroundColor: isDragging ? '#e0f2fe' : '#f3f4f6',
            border: isDragging ? '2px dashed #3b82f6' : '2px dashed #d1d5db',
            borderRadius: '8px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
            padding: '2rem'
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <svg
              style={{ width: '64px', height: '64px', margin: '0 auto', color: '#9ca3af' }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p style={{ 
              marginTop: '1rem', 
              fontSize: '0.875rem', 
              fontWeight: '500',
              color: '#374151'
            }}>
              {isDragging ? 'Drop image here' : 'Drag and drop an image'}
            </p>
            <p style={{ 
              marginTop: '0.25rem', 
              fontSize: '0.75rem', 
              color: '#6b7280' 
            }}>
              or click to browse
            </p>
            <p style={{ 
              marginTop: '0.5rem', 
              fontSize: '0.625rem', 
              color: '#9ca3af' 
            }}>
              PNG, JPG, GIF up to 10MB
            </p>
          </div>
        </div>
      ) : (
        /* Image Preview */
        <div style={{ position: 'relative' }}>
          <img
            src={imagePreview}
            alt="Preview"
            style={{
              width: '100%',
              aspectRatio: '1',
              objectFit: 'contain',
              backgroundColor: '#f3f4f6',
              borderRadius: '8px',
              border: '2px solid #e5e7eb'
            }}
          />
          
          {/* Image Actions */}
          <div style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            display: 'flex',
            gap: '0.5rem'
          }}>
            <button
              onClick={handleClick}
              style={{
                padding: '0.5rem 0.75rem',
                backgroundColor: 'white',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: '500',
                cursor: 'pointer',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
              }}
            >
              Change
            </button>
            <button
              onClick={handleRemoveImage}
              style={{
                padding: '0.5rem 0.75rem',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: '500',
                cursor: 'pointer',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
              }}
            >
              Remove
            </button>
          </div>
        </div>
      )}
    </div>
  );
    

    
}
