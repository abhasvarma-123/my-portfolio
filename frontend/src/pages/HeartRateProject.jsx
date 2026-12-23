
import { Link } from 'react-router-dom'

function HeartRateProject() {
  return (
    <main className="project-detail">

      <Link to="/" className="back-link">
        ← Back to Portfolio
      </Link>

      <div className="project-detail-header">
        <span className="section-label">FEATURED PROJECT · 02</span>

        <h1>
          Heart Rate Estimation <span>using rPPG.</span>
        </h1>

        <p>
          A contactless heart-rate estimation system that uses
          webcam facial video to estimate heart rate without
          requiring wearable sensors.
        </p>

        <div className="project-tags">
          <span>Python</span>
          <span>Tkinter</span>
          <span>PyTorch</span>
          <span>rPPG</span>
        </div>
      </div>

      <div className="project-preview-placeholder">
        <span>PROJECT SCREENSHOT WILL BE ADDED HERE</span>
      </div>

      <div className="project-information">

        <div>
          <h2>Project Overview</h2>
          <p>
            Built a contactless heart-rate estimation application
            using remote photoplethysmography (rPPG) on webcam
            facial video, eliminating the need for wearable sensors.
          </p>
        </div>

        <div>
          <h2>Key Features</h2>
          <ul>
            <li>Contactless heart-rate estimation using facial video.</li>
            <li>Real-time webcam video capture.</li>
            <li>Tkinter graphical user interface.</li>
            <li>Heart-rate visualization and live session tracking.</li>
          </ul>
        </div>

        <div>
          <h2>Technologies Used</h2>
          <div className="project-tags">
            <span>Python</span>
            <span>Tkinter</span>
            <span>PyTorch</span>
          </div>
        </div>

      </div>

    </main>
  )
}

export default HeartRateProject
