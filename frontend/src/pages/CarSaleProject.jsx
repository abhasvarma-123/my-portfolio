
import { Link } from 'react-router-dom'

function CarSaleProject() {
  return (
    <main className="project-detail">

      <Link to="/" className="back-link">
        ← Back to Portfolio
      </Link>

      <div className="project-detail-header">
        <span className="section-label">FEATURED PROJECT · 01</span>

        <h1>
          Car Sale <span>Management System.</span>
        </h1>

        <p>
          A full-stack car dealership platform designed to
          simplify vehicle sales, inventory management and
          customer transactions.
        </p>

        <div className="project-tags">
          <span>Python</span>
          <span>Django</span>
          <span>MySQL</span>
        </div>
      </div>

      <div className="project-preview-placeholder">
        <span>PROJECT SCREENSHOT WILL BE ADDED HERE</span>
      </div>

      <div className="project-information">

        <div>
          <h2>Project Overview</h2>
          <p>
            Designed and developed a full-stack car dealership
            platform with 11+ relational database models covering
            vehicle listings, parts inventory, purchases, loan
            applications, test-drive bookings and cart/checkout.
          </p>
        </div>

        <div>
          <h2>Key Features</h2>
          <ul>
            <li>Role-based authentication for customers, dealers and admins.</li>
            <li>Vehicle listings and parts inventory management.</li>
            <li>Purchase and cart/checkout functionality.</li>
            <li>Loan applications and test-drive bookings.</li>
            <li>Structured relational database using Django ORM.</li>
          </ul>
        </div>

        <div>
          <h2>Technologies Used</h2>
          <div className="project-tags">
            <span>Python</span>
            <span>Django</span>
            <span>MySQL</span>
          </div>
        </div>

        <a
          href="https://github.com/abhasvarma-123/CarSaleManagementSystem.git"
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          View GitHub Repository ↗
        </a>

      </div>

    </main>
  )
}

export default CarSaleProject
