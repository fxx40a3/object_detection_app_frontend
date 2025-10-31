
import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [image, setImage] = useState(null);
  const [detections, setDetections] = useState([]);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('image', image);

    try {
      const res = await axios.post('http://127.0.0.1:5000/detect', formData);
      setDetections(res.data.detections);
    } catch (err) {
      console.error('Upload failed:', err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Object Detection App</h2>
      <input type="file" onChange={handleImageChange} />
      <button onClick={handleUpload}>Detect</button>

      {preview && (
        <div style={{ position: 'relative', marginTop: 20 }}>
          <img src={preview} alt="Preview" style={{ maxWidth: '100%' }} />
          {detections.map((det, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                border: '2px solid red',
                left: det.xmin,
                top: det.ymin,
                width: det.xmax - det.xmin,
                height: det.ymax - det.ymin,
                color: 'red',
                fontWeight: 'bold',
              }}
            >
              {det.name} ({(det.confidence * 100).toFixed(1)}%)
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;