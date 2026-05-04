export interface Project {
  id: number
  title: string
  description: string
  longDescription: string
  image: string
  technologies: string[]
  liveLink: string
  githubLink: string
  serverGithubLink?: string
  challenges: string[]
  futureImprovements: string[]
  features: string[]
  featured: boolean
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: 'RiskRadar – Fraud Detection Web App',
    description: 'A powerful fraud detection web application that helps identify and analyze suspicious activities and potential risks in real-time.',
    longDescription: `RiskRadar is an advanced fraud detection web application designed to help businesses and individuals identify, monitor, and mitigate fraudulent activities. Built with modern web technologies, this platform provides real-time risk analysis and comprehensive fraud detection capabilities.

The application features an intuitive dashboard that displays risk scores, suspicious activity alerts, and detailed fraud analysis reports. Users can monitor transactions, track suspicious patterns, and receive instant notifications when potential fraud is detected.

The frontend is built with React.js, providing a responsive and interactive user interface with real-time data visualization. The backend leverages Node.js and Express.js to process and analyze data efficiently, while MongoDB stores transaction records and risk profiles.

Key technical implementations include real-time risk scoring algorithms, pattern recognition for fraud detection, user authentication and role-based access control, comprehensive reporting and analytics, and an alert system for immediate fraud notifications.`,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'JWT', 'Tailwind CSS', 'Chart.js'],
    liveLink: 'https://riskradar-app.web.app/',
    githubLink: 'https://github.com/HasinIshrakK/risk_radar',
    serverGithubLink: 'https://github.com/HasinIshrakK/risk_radar_server',
    challenges: [
      'Implementing real-time fraud detection algorithms',
      'Processing and analyzing large volumes of transaction data',
      'Creating accurate risk scoring models',
      'Building an intuitive dashboard for complex data visualization',
      'Ensuring data security and privacy compliance'
    ],
    futureImprovements: [
      'Integrate machine learning models for better fraud prediction',
      'Add automated fraud response and blocking system',
      'Implement advanced analytics with predictive insights',
      'Add multi-language support for global users',
      'Include API integration for third-party financial systems'
    ],
    features: [
      'Real-time Fraud Detection',
      'Risk Score Analysis',
      'Suspicious Activity Monitoring',
      'Interactive Analytics Dashboard',
      'Instant Alert Notifications',
      'Transaction History Tracking',
      'User Authentication & Roles',
      'Detailed Fraud Reports',
      'Pattern Recognition',
      'Responsive Design'
    ],
    featured: true
  },
  {
    id: 2,
    title: 'Local Chef Bazar',
    description: 'A comprehensive food delivery platform connecting local chefs with customers for authentic homemade meals.',
    longDescription: `Local Chef Bazar is an innovative food delivery platform that bridges the gap between talented local chefs and food enthusiasts seeking authentic, homemade meals. This comprehensive web application provides a marketplace where home-based chefs can showcase their culinary skills and customers can discover and order delicious, locally-prepared food.

The platform features a sophisticated chef registration system where culinary artists can create detailed profiles, upload mouth-watering food photos, set their menus, and manage their availability. Customers can browse through various cuisines, read chef profiles and reviews, place orders, and track their deliveries in real-time.

Key technical implementations include real-time order tracking, integrated payment processing, chef verification system, rating and review functionality, and location-based chef discovery. The application also features advanced search filters by cuisine type, dietary preferences, price range, and delivery time.

The platform demonstrates expertise in building complex marketplace applications, implementing geolocation services, managing multi-user roles, and creating engaging user experiences that foster community connections through food. Special attention was given to mobile responsiveness and performance optimization to ensure smooth operation across all devices.`,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Tailwind CSS', 'Stripe API', 'Socket.io', 'Google Maps API'],
    liveLink: 'https://local-chef-bazar-a11.web.app',
    githubLink: 'https://github.com/tahmidman20/local-chef-bazar',
    challenges: [
      'Implementing real-time order tracking and notifications',
      'Managing complex multi-user authentication (customers, chefs, admins)',
      'Creating efficient geolocation-based chef discovery',
      'Handling dynamic menu management for multiple chefs',
      'Implementing secure payment processing with order management',
      'Optimizing performance for large food image galleries'
    ],
    futureImprovements: [
      'Add live chat between customers and chefs',
      'Implement AI-powered food recommendations',
      'Add subscription meal plans and recurring orders',
      'Include video cooking tutorials from chefs',
      'Add group ordering functionality for offices/events',
      'Implement chef earnings analytics dashboard'
    ],
    features: [
      'Chef Registration & Profile Management',
      'Dynamic Menu Creation & Management',
      'Real-time Order Tracking',
      'Geolocation-based Chef Discovery',
      'Secure Payment Processing',
      'Rating & Review System',
      'Multi-cuisine Search & Filtering',
      'Order History & Favorites',
      'Push Notifications',
      'Responsive Mobile Design',
      'Admin Dashboard',
      'Chef Verification System'
    ],
    featured: true
  },
  {
    id: 3,
    title: 'Green Nest Plants',
    description: 'An e-commerce platform for plant enthusiasts featuring plant catalog, care guides, and online shopping.',
    longDescription: `Green Nest Plants is a specialized e-commerce platform designed for plant lovers and gardening enthusiasts. This comprehensive web application combines online shopping functionality with educational content to help users discover, purchase, and care for their plants.

The platform features a beautiful, nature-inspired design with an extensive plant catalog showcasing various indoor and outdoor plants. Each plant listing includes detailed information about care requirements, growth conditions, and maintenance tips to help customers make informed decisions.

Key features include advanced search and filtering options, shopping cart functionality, user accounts for order tracking, and a comprehensive plant care guide section. The responsive design ensures a seamless experience across all devices, making it easy for users to browse and shop for plants on any platform.

The application demonstrates expertise in e-commerce development, user experience design, and creating engaging interfaces for niche markets. Special attention was paid to visual appeal and user-friendly navigation to enhance the shopping experience for plant enthusiasts.`,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&h=600&fit=crop',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Stripe API', 'JWT', 'Cloudinary'],
    liveLink: 'https://green-nest-plants-1fc.netlify.app',
    githubLink: 'https://github.com/tahmidman20/green-nest-plants',
    challenges: [
      'Creating an intuitive plant browsing and filtering system',
      'Implementing detailed plant care information display',
      'Optimizing image loading for plant galleries',
      'Designing nature-inspired UI that appeals to plant enthusiasts',
      'Managing complex product variations (pot sizes, plant maturity)'
    ],
    futureImprovements: [
      'Add plant care reminder notifications',
      'Implement AR feature to visualize plants in user spaces',
      'Add community forum for plant care discussions',
      'Include plant identification feature using AI',
      'Add subscription service for plant care products'
    ],
    features: [
      'Plant Catalog & Search',
      'Detailed Plant Care Guides',
      'Shopping Cart & Checkout',
      'User Account Management',
      'Order Tracking System',
      'Plant Care Tips & Articles',
      'Responsive Design',
      'Image Gallery & Zoom',
      'Product Reviews & Ratings',
      'Wishlist Functionality'
    ],
    featured: true
  },
  {
    id: 4,
    title: 'Online Learning Platform',
    description: 'A comprehensive e-learning platform with course management, video streaming, and interactive learning features.',
    longDescription: `A full-featured online learning platform designed to provide seamless educational experiences for both instructors and students. Built with modern web technologies, this platform offers comprehensive course management, interactive learning tools, and engaging user interfaces.

The platform features course creation and management tools for instructors, allowing them to upload video content, create quizzes, manage assignments, and track student progress. Students can browse courses, enroll in programs, watch video lectures, submit assignments, and interact with instructors and peers.

Key technical implementations include video streaming optimization, user authentication and authorization, progress tracking, payment integration for course purchases, and responsive design for cross-device compatibility. The platform also includes advanced features like discussion forums, live chat support, and certificate generation upon course completion.

The application demonstrates proficiency in full-stack development, database design, user experience optimization, and scalable architecture patterns suitable for educational technology solutions.`,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Stripe API', 'Socket.io', 'Tailwind CSS'],
    liveLink: 'https://online-learning-course.netlify.app',
    githubLink: 'https://github.com/tahmidman20/online-learning-platform',
    challenges: [
      'Implementing efficient video streaming and buffering',
      'Managing complex user roles and permissions',
      'Creating scalable course content management system',
      'Optimizing performance for large video files',
      'Implementing real-time chat and notifications'
    ],
    futureImprovements: [
      'Add mobile applications for iOS and Android',
      'Implement AI-powered course recommendations',
      'Add advanced analytics and reporting dashboard',
      'Include virtual classroom with video conferencing',
      'Integrate with popular LMS systems'
    ],
    features: [
      'Course Creation & Management',
      'Video Streaming & Playback',
      'User Authentication & Profiles',
      'Progress Tracking & Analytics',
      'Interactive Quizzes & Assignments',
      'Discussion Forums & Chat',
      'Payment Integration',
      'Certificate Generation',
      'Responsive Design',
      'Search & Filtering'
    ],
    featured: true
  }
]