import React, { useState } from 'react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import './NativePhotoPicker.css';

interface NativePhotoPickerProps {
  currentImage?: string;
  onImageSelected: (imageUrl: string) => void;
  onClose: () => void;
}

export const NativePhotoPicker: React.FC<NativePhotoPickerProps> = ({
  currentImage,
  onImageSelected,
  onClose,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const takePhoto = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: true,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
        width: 300,
        height: 300,
      });

      if (image.dataUrl) {
        onImageSelected(image.dataUrl);
        onClose();
      }
    } catch (err) {
      console.error('Error taking photo:', err);
      setError('Failed to take photo. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const selectFromGallery = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: true,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos,
        width: 300,
        height: 300,
      });

      if (image.dataUrl) {
        onImageSelected(image.dataUrl);
        onClose();
      }
    } catch (err) {
      console.error('Error selecting photo:', err);
      setError('Failed to select photo. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="native-photo-picker-overlay">
      <div className="native-photo-picker">
        <div className="picker-header">
          <h3>Profile Picture</h3>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>

        {currentImage && (
          <div className="current-image-preview">
            <img src={currentImage} alt="Current profile" />
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="picker-actions">
          <button
            className="action-button camera-button"
            onClick={takePhoto}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="loading-spinner" />
            ) : (
              <>
                📷 Take Photo
              </>
            )}
          </button>

          <button
            className="action-button gallery-button"
            onClick={selectFromGallery}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="loading-spinner" />
            ) : (
              <>
                🖼️ Choose from Library
              </>
            )}
          </button>
        </div>

        <div className="picker-footer">
          <button className="cancel-button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
