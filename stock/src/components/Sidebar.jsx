import { 
  FiUser, 
  FiSettings, 
  FiUsers, 
  FiShield, 
  FiHexagon, 
  FiBox, 
  FiBriefcase 
} from 'react-icons/fi';
import { dashboardData } from '../data/dashboardData';

export default function Sidebar({ collapsed }) {
  const renderIcon = (iconName) => {
    const iconMap = {
      FiUser: <FiUser />,
      FiSettings: <FiSettings />,
      FiUsers: <FiUsers />,
      FiShield: <FiShield />,
      FiHexagon: <FiHexagon />,
      FiBox: <FiBox />,
      FiBuilding: <FiBriefcase />
    };
    return iconMap[iconName] || <FiUser />;
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-content">
        <div className="sidebar-icons">
          {dashboardData.sidebar.items.map((item) => (
            <button 
              key={item.id} 
              className={`sidebar-icon ${item.active ? 'active' : ''}`}
              title={collapsed ? item.name : ''}
            >
              {renderIcon(item.icon)}
              {!collapsed && <span className="sidebar-label">{item.name}</span>}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
