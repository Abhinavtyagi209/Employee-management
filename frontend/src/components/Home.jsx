import React from 'react';
import { useNavigate } from 'react-router-dom'; // For navigation

// Home Component (Landing Page)
function Home() {
  const navigate = useNavigate(); // Hook for navigation

  const goToSignIn = () => navigate('/signin');
  const goToSignUp = () => navigate('/signup');

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navLogo}>
          <h1>StackCart and Makers</h1>
        </div>
        <div style={styles.navButtons}>
          <button style={styles.navButton} onClick={goToSignIn}>Sign In</button>
          <button style={styles.navButton} onClick={goToSignUp}>Sign Up</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={styles.hero}>
        <h2 style={styles.heroTitle}>Revolutionize Your Workforce</h2>
        <p style={styles.heroSubtitle}>Seamless employee management tools designed for modern teams.</p>
        <button style={styles.ctaButton}>Get Started</button>
      </section>

      {/* Features Section */}
      <section style={styles.features}>
        <h2 style={styles.sectionTitle}>Why Choose Us?</h2>
        <div style={styles.featureGrid}>
          <div style={styles.featureCard}>
            <div style={styles.icon}>📊</div> {/* Simple emoji icon */}
            <h3>Employee Tracking</h3>
            <p>Monitor attendance, shifts, and productivity in real-time with intuitive dashboards.</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.icon}>💰</div>
            <h3>Payroll Management</h3>
            <p>Automate salary calculations, tax filings, and payments effortlessly.</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.icon}>⭐</div>
            <h3>Performance Reviews</h3>
            <p>Conduct fair evaluations and track employee growth with data-driven insights.</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.icon}>📈</div>
            <h3>Reporting & Analytics</h3>
            <p>Generate insightful reports to drive better decisions and optimize operations.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>&copy; 2023 StackCart and Makers. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Styles (CSS-in-JS for elegance and simplicity)
const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    minHeight: '100vh', // Ensures full-screen height, allows growth if needed
    width: '100vw',
    color: '#fff',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
  },
  navbar: {
    position: 'fixed',
    top: 0,
    width: '100%',
    background: 'rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(10px)', // Subtle blur for elegance
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
  },
  navLogo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
  },
  navButtons: {
    display: 'flex',
    gap: '15px',
  },
  navButton: {
    padding: '10px 20px',
    fontSize: '1rem',
    background: 'rgba(255, 255, 255, 0.2)',
    color: '#fff',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '25px',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  hero: {
    padding: '120px 20px 60px', // Extra top padding for navbar
    textAlign: 'center',
    animation: 'fadeIn 1s ease-in',
  },
  heroTitle: {
    fontSize: '3.5rem',
    margin: '0 0 20px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
  },
  heroSubtitle: {
    fontSize: '1.5rem',
    margin: '0 0 30px',
    lineHeight: '1.6',
  },
  ctaButton: {
    padding: '15px 30px',
    fontSize: '1.2rem',
    background: '#fff',
    color: '#667eea',
    border: 'none',
    borderRadius: '30px',
    cursor: 'pointer',
    transition: 'transform 0.3s',
  },
  features: {
    padding: '60px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
    animation: 'fadeIn 1.5s ease-in',
  },
  sectionTitle: {
    textAlign: 'center',
    fontSize: '2.5rem',
    marginBottom: '40px',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px',
  },
  featureCard: {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
    textAlign: 'center',
    transition: 'transform 0.3s, box-shadow 0.3s',
  },
  icon: {
    fontSize: '3rem',
    marginBottom: '15px',
  },
  footer: {
    padding: '20px',
    textAlign: 'center',
    background: 'rgba(0, 0, 0, 0.2)',
    marginTop: 'auto',
  },
};

// Add hover effects and animations via CSS
const hoverStyles = `
  .navButton:hover {
    background: rgba(255, 255, 255, 0.4);
    transform: scale(1.05);
  }
  .featureCard:hover {
    transform: translateY(-10px);
    box-shadow: 0 12px 30px rgba(0,0,0,0.3);
  }
  .ctaButton:hover {
    transform: scale(1.1);
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.type = 'text/css';
styleSheet.innerText = hoverStyles;
document.head.appendChild(styleSheet);

export default Home;