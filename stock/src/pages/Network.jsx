import { useState } from 'react';
import { FiUsers, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

export default function Network() {
  const [selectedPeriod, setSelectedPeriod] = useState('1 month');
  const { isDarkMode } = useTheme();

  return (
    <div className="network-page">
      <div className="network-header">
        <h1>Network Dashboard</h1>
        <div className="network-controls">
          <div className="control-group">
            <label>Referrals only</label>
            <div className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-slider"></span>
            </div>
          </div>
          <div className="control-group">
            <select 
              value={selectedPeriod} 
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="period-select"
            >
              <option value="1 month">1 month</option>
              <option value="3 months">3 months</option>
              <option value="6 months">6 months</option>
              <option value="1 year">1 year</option>
            </select>
          </div>
        </div>
      </div>

      <div className="network-content">
        <div className="network-stats">
          <div className="stat-card">
            <div className="stat-header">
              <h3>Total Users</h3>
              <FiUsers className="stat-icon" />
            </div>
            <div className="stat-value">2,847</div>
            <div className="stat-change positive">
              <FiTrendingUp />
              <span>+12.5%</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3>Active Connections</h3>
              <FiUsers className="stat-icon" />
            </div>
            <div className="stat-value">1,234</div>
            <div className="stat-change positive">
              <FiTrendingUp />
              <span>+8.3%</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3>New Members</h3>
              <FiUsers className="stat-icon" />
            </div>
            <div className="stat-value">156</div>
            <div className="stat-change negative">
              <FiTrendingDown />
              <span>-2.1%</span>
            </div>
          </div>
        </div>

        <div className="network-chart">
          <div className="chart-header">
            <h2>Network Growth</h2>
            <p>User growth over the selected period</p>
          </div>
          <div className="chart-container">
            <svg className="network-line-chart" viewBox="0 0 800 300">
              <defs>
                <linearGradient id="networkGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={isDarkMode ? "#3B82F6" : "#3B82F6"} stopOpacity="0.3"/>
                  <stop offset="100%" stopColor={isDarkMode ? "#3B82F6" : "#3B82F6"} stopOpacity="0"/>
                </linearGradient>
              </defs>
              
              {/* Grid lines */}
              <line x1="50" y1="50" x2="50" y2="250" stroke={isDarkMode ? "#404040" : "#e9ecef"} strokeWidth="1"/>
              <line x1="50" y1="250" x2="750" y2="250" stroke={isDarkMode ? "#404040" : "#e9ecef"} strokeWidth="1"/>
              
              {/* Y-axis labels */}
              <text x="20" y="50" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>3K</text>
              <text x="20" y="100" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>2K</text>
              <text x="20" y="150" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>1K</text>
              <text x="20" y="200" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>500</text>
              <text x="20" y="250" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>0</text>
              
              {/* X-axis labels */}
              <text x="100" y="270" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>Jan</text>
              <text x="200" y="270" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>Feb</text>
              <text x="300" y="270" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>Mar</text>
              <text x="400" y="270" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>Apr</text>
              <text x="500" y="270" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>May</text>
              <text x="600" y="270" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>Jun</text>
              <text x="700" y="270" className="chart-label" fill={isDarkMode ? "#adb5bd" : "#6c757d"}>Jul</text>
              
              {/* Line path */}
              <path 
                d="M 100 200 L 200 180 L 300 150 L 400 120 L 500 100 L 600 80 L 700 60"
                stroke={isDarkMode ? "#3B82F6" : "#3B82F6"} 
                strokeWidth="3" 
                fill="none"
              />
              
              {/* Area fill */}
              <path 
                d="M 100 200 L 200 180 L 300 150 L 400 120 L 500 100 L 600 80 L 700 60 L 700 250 L 100 250 Z"
                fill="url(#networkGradient)"
              />
            </svg>
          </div>
        </div>

        <div className="network-data">
          <div className="data-section">
            <h3>Recent Activity</h3>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon">
                  <FiUsers />
                </div>
                <div className="activity-content">
                  <div className="activity-title">New user joined</div>
                  <div className="activity-desc">John Doe joined the network</div>
                  <div className="activity-time">2 hours ago</div>
                </div>
              </div>
              
              <div className="activity-item">
                <div className="activity-icon">
                  <FiTrendingUp />
                </div>
                <div className="activity-content">
                  <div className="activity-title">Connection made</div>
                  <div className="activity-desc">Sarah connected with Mike</div>
                  <div className="activity-time">4 hours ago</div>
                </div>
              </div>
              
              <div className="activity-item">
                <div className="activity-icon">
                  <FiUsers />
                </div>
                <div className="activity-content">
                  <div className="activity-title">Group created</div>
                  <div className="activity-desc">Tech Enthusiasts group created</div>
                  <div className="activity-time">1 day ago</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
