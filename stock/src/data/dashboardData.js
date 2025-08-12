export const dashboardData = {
  // Navigation Data
  navigation: {
    logo: {
      text: "A",
      color: "#dc3545"
    },
    links: [
      { id: 1, name: "Home", path: "/", active: true },
      { id: 2, name: "Profiles", path: "/profiles", active: false },
      { id: 3, name: "My Account", path: "/account", active: false },
      { id: 4, name: "Network", path: "/network", active: false },
      { id: 5, name: "Store", path: "/store", active: false },
      { id: 6, name: "Authentication", path: "/auth", active: false }
    ],
    actions: [
      { id: 1, name: "Search", icon: "FiSearch" },
      { id: 2, name: "Notifications", icon: "FiBell" },
      { id: 3, name: "Messages", icon: "FiMessageSquare" },
      { id: 4, name: "App Launcher", icon: "FiGrid" }
    ]
  },

  // Sidebar Data
  sidebar: {
    items: [
      { id: 1, name: "User Management", icon: "FiUser", path: "/users", active: false },
      { id: 2, name: "Settings", icon: "FiSettings", path: "/settings", active: false },
      { id: 3, name: "Team", icon: "FiUsers", path: "/team", active: false },
      { id: 4, name: "Security", icon: "FiShield", path: "/security", active: false },
      { id: 5, name: "Development", icon: "FiHexagon", path: "/dev", active: false },
      { id: 6, name: "Products", icon: "FiBox", path: "/products", active: false },
      { id: 7, name: "Business", icon: "FiBuilding", path: "/business", active: false }
    ]
  },

  // Metrics Data - includes "All time sales"
  metrics: [
    { 
      id: 1, 
      value: "608", 
      label: "New subscribers", 
      trend: "+12%", 
      trendType: "positive",
      icon: "FiUsers"
    },
    { 
      id: 2, 
      value: "2.5k", 
      label: "Stream audience", 
      trend: "+8%", 
      trendType: "positive",
      icon: "FiEye"
    },
    { 
      id: 3, 
      value: "Get Started", 
      label: "Quick Action", 
      type: "action", 
      link: "/get-started",
      icon: "FiPlay"
    }
  ],

  highlights: {
    title: "Sales Highlights",
    sales: {
      amount: "$295.7k",
      change: "+2.7%",
      changeType: "positive",
      label: "All time sales"
    },
    chart: {
      segments: [
        { name: "Metronic", percentage: 60, color: "#28a745" },
        { name: "Bundle", percentage: 25, color: "#dc3545" },
        { name: "MetronicNest", percentage: 15, color: "#6f42c1" }
      ]
    },
    channels: [
      {
        name: "Online Store",
        icon: "FiShoppingCart",
        amount: "$172k",
        change: "3.9%",
        changeType: "positive",
        trend: "↗"
      },
      {
        name: "Facebook",
        icon: "FaFacebook",
        amount: "$85k",
        change: "0.7%",
        changeType: "negative",
        trend: "↘"
      },
      {
        name: "Instagram",
        icon: "FaInstagram",
        amount: "$36k",
        change: "8.2%",
        changeType: "positive",
        trend: "↗"
      }
    ]
  },

  // Earnings Data
  earnings: {
    title: "Earnings",
    chart: {
      data: [
        { month: "Jan", value: 58 },
        { month: "Feb", value: 65 },
        { month: "Mar", value: 45 },
        { month: "Apr", value: 55 },
        { month: "May", value: 50 },
        { month: "Jun", value: 40 },
        { month: "Jul", value: 60 },
        { month: "Aug", value: 55 }
      ],
      yAxis: ["$0K", "$20K", "$40K", "$60K", "$80K", "$100K"],
      color: "#3B82F6"
    }
  },

  // User Profile Data
  userProfile: {
    name: "User",
    email: "demo@kt.com",
    avatar: "U",
    badge: "Pro",
    menuItems: [
      { id: 1, name: "Public Profile", icon: "FiFileText", path: "/profile/public" },
      { id: 2, name: "My Profile", icon: "FiUser", path: "/profile" },
      { id: 3, name: "My Account", icon: "FiSettings", path: "/account", hasSubmenu: true },
      { id: 4, name: "Dev Forum", icon: "FiCode", path: "/dev-forum" },
      { id: 5, name: "Language", icon: "FiGlobe", path: "/language", current: "English", flag: "🇺🇸" },
      { id: 6, name: "Dark Mode", icon: "FiMoon", type: "toggle", enabled: false }
    ]
  }
};

// Icon mapping for dynamic icon rendering
export const iconMap = {
  FiHome: "FiHome",
  FiUsers: "FiUsers", 
  FiUser: "FiUser",
  FiGlobe: "FiGlobe",
  FiShoppingCart: "FiShoppingCart",
  FiShield: "FiShield",
  FiSearch: "FiSearch",
  FiBell: "FiBell",
  FiMessageSquare: "FiMessageSquare",
  FiGrid: "FiGrid",
  FiSettings: "FiSettings",
  FiHexagon: "FiHexagon",
  FiBox: "FiBox",
  FiBuilding: "FiBriefcase",
  FiChevronDown: "FiChevronDown",
  FiMoon: "FiMoon",
  FiLogOut: "FiLogOut",
  FiFileText: "FiFileText",
  FiCode: "FiCode",
  FiEye: "FiEye",
  FiDollarSign: "FiDollarSign",
  FiPlay: "FiPlay"
};
