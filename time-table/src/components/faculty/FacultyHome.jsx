import React from 'react';
import { useNavigate } from 'react-router-dom';

const FacultyHome = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-header">
        <h1>Faculty Overview</h1>
      </div>

      <div className="faculty-dashboard-grid">
        <div className="stat-card" onClick={() => navigate('/faculty/timetable')} style={{borderTop: '4px solid #4299e1'}}>
          <h3>Next Class</h3>
          <div className="stat-value" style={{fontSize: '1.5rem', color: '#2b6cb0'}}>
            CS101 - Data Structures
          </div>
          <div className="stat-subtitle">10:00 AM - Room 301</div>
        </div>

        <div className="stat-card" onClick={() => navigate('/faculty/requests')} style={{borderTop: '4px solid #ecc94b'}}>
          <h3>Pending Requests</h3>
          <div className="stat-value" style={{color: '#d69e2e'}}>3</div>
          <div className="stat-subtitle">Rescheduling approvals needed</div>
        </div>

        <div className="stat-card" style={{borderTop: '4px solid #48bb78'}}>
          <h3>Weekly Workload</h3>
          <div className="stat-value" style={{color: '#2f855a'}}>16 Hrs</div>
          <div className="stat-subtitle">4 Theory / 2 Labs</div>
        </div>
      </div>

      <div className="recent-activity">
        <h3>Today's Schedule</h3>
        <div className="status-item">
            <span className="status-dot" style={{background: '#cbd5e0'}}></span>
            09:00 - 10:00 : <strong>Free Slot</strong>
        </div>
        <div className="status-item">
            <span className="status-dot healthy"></span>
            10:00 - 11:00 : <strong>CS101 (Theory)</strong> - Room 301
        </div>
         <div className="status-item">
            <span className="status-dot healthy"></span>
            11:00 - 01:00 : <strong>CS102 (Lab)</strong> - Computer Lab 1
        </div>
      </div>
    </div>
  );
};

export default FacultyHome;
