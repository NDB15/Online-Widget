import React, { useRef, useState } from 'react';

interface PhotoPickerProps {
  onImageSelect: (imageUrl: string) => void;
  onClose: () => void;
  currentImage: string;
}

export const PhotoPicker: React.FC<PhotoPickerProps> = ({ 
  onImageSelect, 
  onClose, 
  currentImage 
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewImage, setPreviewImage] = useState(currentImage);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      setIsLoading(false);
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB');
      setIsLoading(false);
      return;
    }

    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setPreviewImage(result);
        setIsLoading(false);
      };
      reader.onerror = () => {
        alert('Error reading file');
        setIsLoading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      alert('Error processing image');
      setIsLoading(false);
    }
  };

  const handlePhotoLibraryClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleCameraClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.setAttribute('capture', 'environment');
      fileInputRef.current.click();
    }
  };

  const handleSave = () => {
    onImageSelect(previewImage);
    onClose();
  };

  const handleUrlChange = (url: string) => {
    setPreviewImage(url);
  };

  return (
    <div className="photo-picker-overlay" onClick={onClose}>
      <div className="photo-picker-modal" onClick={(e) => e.stopPropagation()}>
        <div className="photo-picker-header">
          <h3>Choose Profile Picture</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        
        <div className="photo-preview-section">
          <div className="photo-preview-container">
            {isLoading ? (
              <div className="loading-spinner">Loading...</div>
            ) : (
              <img 
                src={previewImage} 
                alt="Preview" 
                className="photo-preview"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEyMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik02MCA0NEM2NC40MTgzIDQ0IDY4IDQ3LjU4MTcgNjggNTJDNjggNTYuNDE4MyA2NC40MTgzIDYwIDYwIDYwQzU1LjU4MTcgNjAgNTIgNTYuNDE4MyA1MiA1MkM1MiA0Ny41ODE3IDU1LjU4MTcgNDQgNjAgNDRaIiBmaWxsPSIjOUNBM0FGII8+CjxwYXRoIGQ9Ik00MCA3NkM0MCA3MC40NzcyIDQ0LjQ3NzIgNjYgNTAgNjZINzBDNzUuNTIyOCA2NiA4MCA3MC40NzcyIDgwIDc2VjgwSDQwVjc2WiIgZmlsbD0iIzlDQTNBRiIvPgo8L3N2Zz4K';
                }}
              />
            )}
          </div>
          <p>Preview</p>
        </div>

        <div className="photo-options">
          <button 
            className="photo-option-btn camera-btn"
            onClick={handleCameraClick}
            disabled={isLoading}
          >
            📷 Take Photo
          </button>
          
          <button 
            className="photo-option-btn library-btn"
            onClick={handlePhotoLibraryClick}
            disabled={isLoading}
          >
            📱 Choose from Library
          </button>
        </div>

        <div className="url-input-section">
          <label htmlFor="image-url">Or paste image URL:</label>
          <input
            id="image-url"
            type="url"
            value={previewImage.startsWith('data:') ? '' : previewImage}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="url-input"
          />
        </div>

        <div className="photo-picker-actions">
          <button 
            className="cancel-btn" 
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button 
            className="save-btn" 
            onClick={handleSave}
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : 'Save Picture'}
          </button>
        </div>

        {/* Hidden file input for native photo picker */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
          multiple={false}
        />
      </div>
    </div>
  );
};
