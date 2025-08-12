import { useState } from 'react';
import { 
  FiUsers, 
  FiEye, 
  FiDollarSign, 
  FiPlay,
  FiTrendingUp,
  FiTrendingDown,
  FiShoppingCart
} from 'react-icons/fi';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { dashboardData } from './data/dashboardData';
import { useTheme } from './context/ThemeContext';
import './Dashboard.css';

export default function Dashboard({ onLogout }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { isDarkMode } = useTheme();

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const renderMetricIcon = (iconName) => {
    const iconMap = {
      FiUsers: <FiUsers />,
      FiEye: <FiEye />,
      FiDollarSign: <FiDollarSign />,
      FiPlay: <FiPlay />
    };
    return iconMap[iconName] || <FiUsers />;
  };

  const renderTrendIcon = (trendType) => {
    return trendType === 'positive' ? <FiTrendingUp /> : <FiTrendingDown />;
  };

  const renderChannelIcon = (iconName) => {
    const map = {
      FiShoppingCart: <FiShoppingCart />,
      FaFacebook: <FaFacebook />,
      FaInstagram: <FaInstagram />
    };
    return map[iconName] || <FiShoppingCart />;
  };

  return (
    <div className="dashboard-container">
      <Navbar 
        onToggleSidebar={toggleSidebar} 
        sidebarCollapsed={sidebarCollapsed}
        onLogout={onLogout}
      />
      
      <div className="dashboard-content">
        <Sidebar collapsed={sidebarCollapsed} />
        
        <main className={`main-content ${sidebarCollapsed ? 'expanded' : ''}`}>
          <div className="metrics-row">
            {dashboardData.metrics.map((metric) => (
              <div key={metric.id} className="metric-card">
                {metric.type === 'action' ? (
                  <a href={metric.link} className="get-started-link">
                    <div className="metric-icon">
                      {renderMetricIcon(metric.icon)}
                    </div>
                    <span>{metric.value}</span>
                  </a>
                ) : (
                  <>
                    <div className="metric-header">
                      <div className="metric-icon">
                        {renderMetricIcon(metric.icon)}
                      </div>
                      {metric.trend && (
                        <div className={`trend ${metric.trendType}`}>
                          {renderTrendIcon(metric.trendType)}
                          <span>{metric.trend}</span>
                        </div>
                      )}
                    </div>
                    <h3>{metric.value}</h3>
                    <p>{metric.label}</p>
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="content-grid">
            <div className="highlights-card">
              <h2>{dashboardData.highlights.title}</h2>
              
              <div className="sales-highlight">
                <div className="sales-amount">
                  <span className="amount">{dashboardData.highlights.sales.amount}</span>
                  <span className={`change ${dashboardData.highlights.sales.changeType}`}>
                    {dashboardData.highlights.sales.change}
                  </span>
                </div>
                <p>{dashboardData.highlights.sales.label}</p>
              </div>

              <div className="sales-chart">
                <div className="chart-bars">
                  {dashboardData.highlights.chart.segments.map((segment, index) => (
                    <div 
                      key={index}
                      className="bar-segment" 
                      style={{ 
                        width: `${segment.percentage}%`, 
                        background: segment.color 
                      }}
                    ></div>
                  ))}
                </div>
                <div className="chart-legend">
                  {dashboardData.highlights.chart.segments.map((segment, index) => (
                    <div key={index} className="legend-item">
                      <div 
                        className="legend-dot" 
                        style={{ background: segment.color }}
                      ></div>
                      <span>{segment.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sales-channels">
                <h3>Sales Channels</h3>
                {dashboardData.highlights.channels.map((channel, index) => (
                  <div key={index} className="channel-item">
                    <div className="channel-icon">{renderChannelIcon(channel.icon)}</div>
                    <div className="channel-name">{channel.name}</div>
                    <div className="channel-amount">{channel.amount}</div>
                    <div className={`channel-change ${channel.changeType}`}>
                      <span>{channel.trend}</span>
                      <span>{channel.change}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Earnings Card */}
            <div className="earnings-card">
              <h2>{dashboardData.earnings.title} Overview</h2>
              <div className="earnings-chart">
                <div className="chart-container">
                  <svg className="line-chart" viewBox="0 0 800 300">
                    <defs>
                      <linearGradient id="earningsGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={dashboardData.earnings.chart.color} stopOpacity="0.3"/>
                        <stop offset="100%" stopColor={dashboardData.earnings.chart.color} stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                    
                    {/* Grid lines */}
                    <line x1="50" y1="50" x2="50" y2="250" stroke={isDarkMode ? "#404040" : "#e9ecef"} strokeWidth="1"/>
                    <line x1="50" y1="250" x2="750" y2="250" stroke={isDarkMode ? "#404040" : "#e9ecef"} strokeWidth="1"/>
                    
                    {/* Y-axis labels */}
                    {dashboardData.earnings.chart.yAxis.map((label, index) => (
                      <text 
                        key={index}
                        x="20" 
                        y={50 + (index * 40)} 
                        className="axis-label" 
                        fill={isDarkMode ? "#adb5bd" : "#6c757d"}
                      >
                        {label}
                      </text>
                    ))}
                    
                    {/* X-axis labels */}
                    {dashboardData.earnings.chart.data.map((point, index) => (
                      <text 
                        key={index}
                        x={100 + (index * 85)} 
                        y="270" 
                        className="axis-label" 
                        fill={isDarkMode ? "#adb5bd" : "#6c757d"}
                      >
                        {point.month}
                      </text>
                    ))}
                    
                    {/* Line path */}
                    <path 
                      d={`M ${dashboardData.earnings.chart.data.map((point, index) => 
                        `${100 + (index * 85)} ${250 - (point.value * 3.33)}`
                      ).join(' L ')}`}
                      stroke={dashboardData.earnings.chart.color} 
                      strokeWidth="3" 
                      fill="none"
                    />
                    
                    {/* Area fill */}
                    <path 
                      d={`M ${dashboardData.earnings.chart.data.map((point, index) => 
                        `${100 + (index * 85)} ${250 - (point.value * 3.33)}`
                      ).join(' L ')} L ${100 + ((dashboardData.earnings.chart.data.length - 1) * 85)} 250 L 100 250 Z`}
                      fill="url(#earningsGradient)"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}


