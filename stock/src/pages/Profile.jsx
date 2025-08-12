import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { FiMail, FiUser, FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { dashboardData } from '../data/dashboardData';
import '../Dashboard.css';

function ProfileSection({ title, children }) {
  return (
    <div className="network-data">
      <div className="data-section">
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}

function PublicProfile() {
  const user = dashboardData.userProfile;
  return (
    <div className="network-content">
      <ProfileSection title="Overview">
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon"><FiUser /></div>
            <div className="activity-content">
              <div className="activity-title">{user.name}</div>
              <div className="activity-desc">Professional account</div>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon"><FiMail /></div>
            <div className="activity-content">
              <div className="activity-title">Email</div>
              <div className="activity-desc">{user.email}</div>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon"><FiBriefcase /></div>
            <div className="activity-content">
              <div className="activity-title">Role</div>
              <div className="activity-desc">Product Designer</div>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon"><FiMapPin /></div>
            <div className="activity-content">
              <div className="activity-title">Location</div>
              <div className="activity-desc">Remote, Worldwide</div>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon"><FiCalendar /></div>
            <div className="activity-content">
              <div className="activity-title">Member since</div>
              <div className="activity-desc">Jan 2020</div>
            </div>
          </div>
        </div>
      </ProfileSection>
    </div>
  );
}

function PersonalProfile() {
  return (
    <div className="network-content">
      <ProfileSection title="Personal Details">
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-content">
              <div className="activity-title">Bio</div>
              <div className="activity-desc">Enthusiastic creator focused on UI/UX and dashboards.</div>
            </div>
          </div>
        </div>
      </ProfileSection>
    </div>
  );
}

function BusinessProfile() {
  return (
    <div className="network-content">
      <ProfileSection title="Business Information">
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-content">
              <div className="activity-title">Company</div>
              <div className="activity-desc">Metronic Inc.</div>
            </div>
          </div>
        </div>
      </ProfileSection>
    </div>
  );
}

export default function Profile({ onLogout }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);
  const location = useLocation();

  const isActive = (path) => location.pathname.startsWith(path);

  const user = dashboardData.userProfile;

  return (
    <div className="dashboard-container">
      <Navbar onToggleSidebar={toggleSidebar} sidebarCollapsed={sidebarCollapsed} onLogout={onLogout} />
      <div className="dashboard-content">
        <Sidebar collapsed={sidebarCollapsed} />
        <main className={`main-content ${sidebarCollapsed ? 'expanded' : ''}`}>
          <div className="network-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="profile-avatar"><span>{user.avatar}</span></div>
              <div>
                <h1 style={{ margin: 0 }}>{user.name}</h1>
                <div style={{ color: 'var(--text-muted)' }}>{user.email}</div>
              </div>
            </div>
            <div className="network-controls">
              <nav style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link className={`btn btn-light ${isActive('/profile/public') ? 'active' : ''}`} to="/profile/public">Public</Link>
                <Link className={`btn btn-light ${isActive('/profile/personal') ? 'active' : ''}`} to="/profile/personal">Personal</Link>
                <Link className={`btn btn-light ${isActive('/profile/business') ? 'active' : ''}`} to="/profile/business">Business</Link>
              </nav>
            </div>
          </div>
          <Routes>
            <Route path="/" element={<PublicProfile />} />
            <Route path="public" element={<PublicProfile />} />
            <Route path="personal" element={<PersonalProfile />} />
            <Route path="business" element={<BusinessProfile />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}



