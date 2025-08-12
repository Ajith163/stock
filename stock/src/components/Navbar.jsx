import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiSearch, 
  FiBell, 
  FiMessageSquare, 
  FiGrid, 
  FiChevronDown, 
  FiChevronUp,
  FiMoon, 
  FiLogOut, 
  FiFileText, 
  FiUser, 
  FiSettings, 
  FiCode, 
  FiGlobe,
  FiMenu,
  FiX,
  FiBriefcase,
  FiCreditCard,
  FiShield,
  FiFlag,
  FiUsers,
  FiHeart,
  FiZap,
  FiBookOpen,
  FiSun,
  FiShoppingCart
} from 'react-icons/fi';
import { dashboardData } from '../data/dashboardData';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ onToggleSidebar, sidebarCollapsed, onLogout }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredNavItem, setHoveredNavItem] = useState(null);
  const [isLogoOpen, setIsLogoOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const avatarRef = useRef(null);

  const toggleProfile = () => setIsProfileOpen((prev) => !prev);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleLogout = () => {
    onLogout();
    setIsProfileOpen(false);
  };

  const renderIcon = (iconName) => {
    const iconMap = {
      FiSearch: <FiSearch />,
      FiBell: <FiBell />,
      FiMessageSquare: <FiMessageSquare />,
      FiGrid: <FiGrid />
    };
    return iconMap[iconName] || <FiSearch />;
  };

  const renderProfileIcon = (iconName) => {
    const iconMap = {
      FiFileText: <FiFileText />,
      FiUser: <FiUser />,
      FiSettings: <FiSettings />,
      FiCode: <FiCode />,
      FiGlobe: <FiGlobe />,
      FiMoon: <FiMoon />,
      FiSun: <FiSun />
    };
    return iconMap[iconName] || <FiUser />;
  };


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (avatarRef.current && !avatarRef.current.contains(event.target)) {
        setIsProfileOpen(false);
        if (hoveredNavItem === 'profile') setHoveredNavItem(null);
      }
    };
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        setIsProfileOpen(false);
        setHoveredNavItem(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [hoveredNavItem]);

  return (
    <nav className={`navbar ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="navbar-left">
       
        
        <button
          type="button"
          className={`logo ${isLogoOpen || hoveredNavItem === 'logo' ? 'open' : ''}`}
          onMouseEnter={() => setHoveredNavItem('logo')}
          onMouseLeave={() => setHoveredNavItem(null)}
          onFocus={() => setHoveredNavItem('logo')}
          onBlur={() => setHoveredNavItem(null)}
          onClick={() => setIsLogoOpen((prev) => !prev)}
          aria-haspopup="true"
          aria-expanded={isLogoOpen || hoveredNavItem === 'logo'}
        >
          <span className="logo-text">{dashboardData.navigation.logo?.text || 'M'}</span>
          <span className="brand-name">{dashboardData.navigation.logo?.name || 'METRONIC'}</span>
          <FiChevronDown className="logo-arrow" />

          {(isLogoOpen || hoveredNavItem === 'logo') && (
            <div className="logo-dropdown">
              <div className="logo-header">
                <div className="logo-avatar"><span>{dashboardData.userProfile.avatar}</span></div>
                <div className="logo-user">
                  <div className="logo-name">{dashboardData.userProfile.name}</div>
                  <div className="logo-email">{dashboardData.userProfile.email}</div>
                </div>
              </div>

              <div className="logo-section">
                <div className="logo-section-title">User</div>
                <a href="/profile/public" className="logo-item">
                  <FiFileText />
                  <span>Public Profile</span>
                </a>
                <a href="/account" className="logo-item">
                  <FiSettings />
                  <span>My Account</span>
                </a>
                <a href="/network" className="logo-item">
                  <FiUsers />
                  <span>Network</span>
                </a>
                <a href="/auth" className="logo-item">
                  <FiShield />
                  <span>Authentication</span>
                </a>
              </div>

              <div className="logo-section">
                <div className="logo-section-title">Apps</div>
                <a href="/store/client" className="logo-item">
                  <FiShoppingCart />
                  <span>Store - Client</span>
                </a>
                <a href="/store/admin" className="logo-item">
                  <FiSettings />
                  <span>Store - Admin</span>
                  <span className="soon-badge">Soon</span>
                </a>
                <a href="/store/services" className="logo-item">
                  <FiGrid />
                  <span>Store - Services</span>
                  <span className="soon-badge">Soon</span>
                </a>
                <a href="/ai-prompt" className="logo-item">
                  <FiZap />
                  <span>AI Prompt</span>
                  <span className="soon-badge">Soon</span>
                </a>
                <a href="/invoice" className="logo-item">
                  <FiFileText />
                  <span>Invoice Generator</span>
                  <span className="soon-badge">Soon</span>
                </a>
              </div>
            </div>
          )}
        </button>
         <button 
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          {sidebarCollapsed ? <FiMenu /> : <FiX />}
        </button>
        <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          {dashboardData.navigation.links.map((link) => (
            <div 
              key={link.id} 
              className="nav-item"
              onMouseEnter={() => setHoveredNavItem(link.id)}
              onMouseLeave={() => setHoveredNavItem(null)}
            >
              <a 
                href={link.path} 
                className={`nav-link ${link.active ? 'active' : ''}`}
              >
                {link.name}
                {link.name === "Network" && hoveredNavItem === link.id ? (
                  <FiChevronUp className="nav-arrow" />
                ) : (
                  <FiChevronDown className="nav-arrow" />
                )}
              </a>
              
              {link.name === "Profiles" && hoveredNavItem === link.id && (
                <div className="sub-nav">
                  <a href="/profile/public" className="sub-nav-item">
                    <FiFileText />
                    <span>Public Profile</span>
                  </a>
                  <a href="/profile/personal" className="sub-nav-item">
                    <FiUser />
                    <span>Personal Profile</span>
                  </a>
                  <a href="/profile/business" className="sub-nav-item">
                    <FiBriefcase />
                    <span>Business Profile</span>
                  </a>
                </div>
              )}
              
              {link.name === "My Account" && hoveredNavItem === link.id && (
                <div className="sub-nav">
                  <a href="/account/settings" className="sub-nav-item">
                    <FiSettings />
                    <span>Settings</span>
                  </a>
                  <a href="/account/billing" className="sub-nav-item">
                    <FiCreditCard />
                    <span>Billing</span>
                  </a>
                  <a href="/account/security" className="sub-nav-item">
                    <FiShield />
                    <span>Security</span>
                  </a>
                </div>
              )}

              {link.name === "Network" && hoveredNavItem === link.id && (
                <div className="network-mega-dropdown">
                  <div className="mega-dropdown-content">
                    <div className="mega-dropdown-column">
                      <h3>General Pages</h3>
                      <div className="mega-dropdown-items">
                        <a href="/network/get-started" className="mega-dropdown-item">
                          <FiFlag />
                          <span>Get Started</span>
                        </a>
                        <a href="/network/colleagues" className="mega-dropdown-item">
                          <FiUsers />
                          <span>Colleagues</span>
                          <span className="soon-badge">Soon</span>
                        </a>
                        <a href="/network/donators" className="mega-dropdown-item">
                          <FiHeart />
                          <span>Donators</span>
                          <span className="soon-badge">Soon</span>
                        </a>
                        <a href="/network/leads" className="mega-dropdown-item">
                          <FiZap />
                          <span>Leads</span>
                          <span className="soon-badge">Soon</span>
                        </a>
                      </div>
                    </div>

                    <div className="mega-dropdown-column">
                      <h3>User Cards</h3>
                      <div className="mega-dropdown-items">
                        <a href="/network/mini-cards" className="mega-dropdown-item">
                          <FiUser />
                          <span>Mini Cards</span>
                        </a>
                        <a href="/network/team-members" className="mega-dropdown-item">
                          <FiUsers />
                          <span>Team Members</span>
                        </a>
                        <a href="/network/authors" className="mega-dropdown-item">
                          <FiUser />
                          <span>Authors</span>
                        </a>
                        <a href="/network/nft-users" className="mega-dropdown-item">
                          <FiUser />
                          <span>NFT Users</span>
                        </a>
                        <a href="/network/social-users" className="mega-dropdown-item">
                          <FiUsers />
                          <span>Social Users</span>
                        </a>
                        <a href="/network/gamers" className="mega-dropdown-item">
                          <FiUser />
                          <span>Gamers</span>
                          <span className="soon-badge">Soon</span>
                        </a>
                      </div>
                    </div>

                    <div className="mega-dropdown-column">
                      <h3>User Base</h3>
                      <div className="mega-dropdown-items">
                        <a href="/network/datatables" className="mega-dropdown-item active-link">
                          <FiUser />
                          <span>Datatables</span>
                        </a>
                        <a href="/network/team-crew" className="mega-dropdown-item">
                          <FiUsers />
                          <span>Team Crew</span>
                        </a>
                        <a href="/network/app-roster" className="mega-dropdown-item">
                          <FiUser />
                          <span>App Roster</span>
                        </a>
                        <a href="/network/market-authors" className="mega-dropdown-item">
                          <FiUser />
                          <span>Market Authors</span>
                        </a>
                        <a href="/network/saas-users" className="mega-dropdown-item">
                          <FiUsers />
                          <span>SaaS Users</span>
                        </a>
                        <a href="/network/store-clients" className="mega-dropdown-item">
                          <FiUser />
                          <span>Store Clients</span>
                        </a>
                        <a href="/network/visitors" className="mega-dropdown-item">
                          <FiUser />
                          <span>Visitors</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="mega-dropdown-footer">
                    <div className="footer-content">
                      <div className="footer-text">
                        <h4>Read to Get Started ?</h4>
                        <p>Take your docs to the next level of Metronic</p>
                      </div>
                      <button className="read-docs-btn">
                        <FiBookOpen />
                        Read Documentation
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="navbar-right">
        <div className="nav-actions">
          {dashboardData.navigation.actions.map((action) => (
            <button key={action.id} className="nav-icon" title={action.name}>
              {renderIcon(action.icon)}
            </button>
          ))}
          
          <button 
            className="nav-icon theme-toggle" 
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            onClick={toggleTheme}
          >
            {isDarkMode ? <FiSun /> : <FiMoon />}
          </button>
        </div>

        <div className="user-avatar-container" ref={avatarRef}>
          <button 
            className="user-avatar" 
            type="button"
            aria-haspopup="true"
            aria-expanded={isProfileOpen || hoveredNavItem === 'profile'}
            onClick={toggleProfile}
            onMouseEnter={() => setHoveredNavItem('profile')}
            onMouseLeave={() => setHoveredNavItem(null)}
          >
            <div className="avatar-circle">
              <span>{dashboardData.userProfile.avatar}</span>
            </div>
          </button>
          
          {(isProfileOpen || hoveredNavItem === 'profile') && (
            <div className="profile-dropdown">
              <div className="profile-header">
                <div className="profile-avatar">
                  <span>{dashboardData.userProfile.avatar}</span>
                </div>
                <div className="profile-info">
                  <div className="profile-name">{dashboardData.userProfile.name}</div>
                  <div className="profile-email">
                    {dashboardData.userProfile.email}
                    <span className="pro-badge">{dashboardData.userProfile.badge}</span>
                  </div>
                </div>
              </div>
              
              <div className="profile-menu">
                {dashboardData.userProfile.menuItems.map((item) => (
                  <div key={item.id} className="profile-menu-item">
                    {item.type === 'toggle' ? (
                      <>
                        {renderProfileIcon(item.icon)}
                        <span>{item.name}</span>
                        <div 
                          className="toggle-switch"
                          onClick={(e) => {
                            if (e.target.tagName !== 'INPUT') toggleTheme();
                          }}
                        >
                          <input 
                            type="checkbox" 
                            checked={isDarkMode}
                            onChange={toggleTheme}
                            aria-label="Toggle dark mode"
                          />
                          <span className="toggle-slider"></span>
                        </div>
                      </>
                    ) : (
                      <a href={item.path} className="menu-link">
                        {renderProfileIcon(item.icon)}
                        <span>{item.name}</span>
                        {item.hasSubmenu && <FiChevronDown className="menu-arrow" />}
                        {item.current && (
                          <div className="language-info">
                            <span>{item.current}</span>
                            <span className="flag">{item.flag}</span>
                          </div>
                        )}
                      </a>
                    )}
                  </div>
                ))}
              </div>
              
              <button className="logout-button" onClick={handleLogout}>
                <FiLogOut />
                Logout
              </button>
            </div>
          )}
        </div>

        <button 
          className="mobile-menu-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </nav>
  );
}


