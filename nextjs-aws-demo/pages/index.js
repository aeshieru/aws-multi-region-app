// pages/index.js
import Head from 'next/head';

export default function Home() {
  return (
    <div style={styles.container}>
      <Head>
        <title>AWS App Runner Demo</title>
        <meta name="description" content="Next.js on AWS App Runner" />
      </Head>

      {/* AWS-Style Navbar */}
      <nav style={styles.nav}>
        <div style={styles.navLogo}>AWS App Runner Demo</div>
      </nav>

      {/* Main Content */}
      <main style={styles.main}>
        <div style={styles.card}>
          <div style={styles.iconWrapper}>
            {/* Simple CSS representation of an AWS-style service icon */}
            <div style={styles.iconBox}></div>
          </div>
          <h1 style={styles.title}>Hello from AWS!</h1>
          <p style={styles.description}>
            Your Next.js application is successfully running on a custom server.
          </p>
          
          <div style={styles.statusBadge}>
            <span style={styles.dot}></span> Status: <strong>Running</strong>
          </div>

          <button style={styles.button}>View Documentation</button>
        </div>
      </main>

      <footer style={styles.footer}>
        &copy; {new Date().getFullYear()} Next.js AWS Demo
      </footer>
    </div>
  );
}

// Inline CSS Styles object
const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    backgroundColor: '#f2f3f3', // AWS Console light gray background
    margin: 0,
    padding: 0,
  },
  nav: {
    backgroundColor: '#232f3e', // AWS "Squid Ink" Dark Blue
    padding: '12px 24px',
    display: 'flex',
    alignItems: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
  navLogo: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: '18px',
    letterSpacing: '0.5px',
  },
  main: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '8px', // AWS tends to use small border radiuses
    boxShadow: '0 1px 1px 0 rgba(0,28,36,0.3), 1px 1px 1px 0 rgba(0,28,36,0.15), -1px 1px 1px 0 rgba(0,28,36,0.15)', // Subtle card shadow
    padding: '40px',
    maxWidth: '500px',
    width: '100%',
    textAlign: 'center',
    borderTop: '4px solid #FF9900', // AWS "Smile Orange" accent
  },
  iconWrapper: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  iconBox: {
    width: '60px',
    height: '60px',
    backgroundColor: '#FF9900',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maskImage: 'url(https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg)',
  },
  title: {
    color: '#232f3e',
    fontSize: '32px',
    marginBottom: '10px',
    marginTop: 0,
  },
  description: {
    color: '#545b64', // AWS dark gray text
    fontSize: '16px',
    lineHeight: '1.5',
    marginBottom: '24px',
  },
  statusBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
    border: '1px solid #0073bb', // AWS Link Blue
    color: '#0073bb',
    padding: '4px 12px',
    borderRadius: '16px',
    fontSize: '14px',
    marginBottom: '24px',
  },
  dot: {
    height: '8px',
    width: '8px',
    backgroundColor: '#1d8102', // Success Green
    borderRadius: '50%',
    display: 'inline-block',
    marginRight: '8px',
  },
  button: {
    backgroundColor: '#ec7211', // AWS Orange Button
    color: '#ffffff',
    border: 'none',
    padding: '10px 20px',
    fontSize: '14px',
    fontWeight: 'bold',
    borderRadius: '2px',
    cursor: 'pointer',
    boxShadow: '0 1px 0 rgba(0,0,0,0.1)',
  },
  footer: {
    textAlign: 'center',
    padding: '20px',
    color: '#545b64',
    fontSize: '12px',
  },
};