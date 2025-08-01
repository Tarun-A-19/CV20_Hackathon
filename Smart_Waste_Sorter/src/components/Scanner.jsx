import React, { useState, useEffect, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import ResultCard from './ResultCard';

const styles = {
  scannerContainer: { textAlign: 'center' },
  buttonContainer: { display: 'flex', justifyContent: 'center', gap: '1rem', margin: '1rem 0' },
  button: {
    padding: '0.8rem 1.5rem',
    fontSize: '1rem',
    cursor: 'pointer',
    backgroundColor: '#61dafb',
    border: 'none',
    borderRadius: '5px',
    color: '#282c34',
    fontWeight: 'bold',
  },
  webcamContainer: { marginTop: '1rem', position: 'relative', display: 'inline-block' },
  previewImage: { maxWidth: '100%', maxHeight: '250px', marginTop: '1rem', borderRadius: '8px', border: '3px solid #61dafb' },
  loader: { marginTop: '1rem', fontSize: '1.2rem' },
};

const Scanner = () => {
  const [scanResult, setScanResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [mode, setMode] = useState('options');

  const webcamRef = useRef(null);
  const fileInputRef = useRef(null);

  const analyzeImage = async (imageDataUrl) => {
    setIsLoading(true);
    setLoadingMessage('🧠 Analyzing Image...');
    setScanResult(null);

    try {
      const response = await fetch(imageDataUrl);
      const imageBlob = await response.blob();

      const analysisResponse = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': imageBlob.type },
        body: imageBlob,
      });

      if (!analysisResponse.ok) {
        throw new Error('Analysis request failed on the backend');
      }

      const analysisResult = await analysisResponse.json();
      console.log('Backend Analysis Result:', analysisResult);

      if (analysisResult && analysisResult.wasteCategory) {
        const itemName = analysisResult.identifiedItem.charAt(0).toUpperCase() + analysisResult.identifiedItem.slice(1);
        
        setScanResult({
          category: analysisResult.wasteCategory,
          disposalTips: `Item identified as: ${itemName}. Please dispose of it with other ${analysisResult.wasteCategory} items.`
        });

      } else {
        setScanResult({ category: 'Unrecognized', disposalTips: 'The AI could not identify this item.' });
      }
    } catch (error) {
      console.error("Error during analysis:", error);
      setScanResult({ category: 'Error', disposalTips: 'An error occurred during image analysis.' });
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const handleCapture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (imageSrc) {
      setImagePreview(imageSrc);
      analyzeImage(imageSrc);
    }
    setMode('options');
  }, [webcamRef]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImagePreview(imageUrl);
      analyzeImage(imageUrl);
    }
  };

  const triggerFileUpload = () => fileInputRef.current.click();

  const handleBack = () => {
    setImagePreview(null);
    setScanResult(null);
    setMode('options');
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  return (
    <div style={styles.scannerContainer}>
      <h2>Smart Waste Scanner</h2>
      
      <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }}/>
      
      {imagePreview && <img src={imagePreview} alt="Scan preview" style={styles.previewImage} />}
      
      {mode === 'webcam' && (
        <div style={styles.webcamContainer}>
          <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" width={400} videoConstraints={{ facingMode: "environment" }} />
          <div style={styles.buttonContainer}>
            <button onClick={handleCapture} style={styles.button}>Capture Photo</button>
            <button onClick={() => setMode('options')} style={{ ...styles.button, backgroundColor: '#555', color: 'white' }}>Cancel</button>
          </div>
        </div>
      )}
      
      {!imagePreview && mode === 'options' && (
        <div style={styles.buttonContainer}>
          <button onClick={() => setMode('webcam')} style={styles.button}>📷 Use Camera</button>
          <button onClick={triggerFileUpload} style={styles.button}>📄 Upload File</button>
        </div>
      )}
      
      {imagePreview && (
         <div style={styles.buttonContainer}>
            <button onClick={handleBack} style={{...styles.button, backgroundColor: '#f44336'}}>Scan Another</button>
         </div>
      )}
      
      {isLoading && <div style={styles.loader}>{loadingMessage}</div>}
      {scanResult && <ResultCard data={scanResult} />}
    </div>
  );
};

export default Scanner;