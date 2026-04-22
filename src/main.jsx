import React from 'react';
import ReactDOM from 'react-dom/client';
import Iyyun from '../iyyun.jsx';
import './styles.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    console.error('Iyyun render error:', error);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div style={{
        minHeight: '100vh',
        background: '#f3ecdc',
        color: '#1c1814',
        padding: '24px',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
      }}>
        <div style={{
          maxWidth: '760px',
          margin: '0 auto',
          background: 'rgba(255,255,255,0.55)',
          border: '1px solid rgba(28,24,20,0.2)',
          padding: '20px',
        }}>
          <h1 style={{ marginTop: 0, fontSize: '20px' }}>Iyyun failed to render</h1>
          <p style={{ lineHeight: 1.6 }}>
            This page hit a runtime error in the React app. The details below should make the actual problem visible instead of showing a blank screen.
          </p>
          <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', lineHeight: 1.5 }}>
            {String(this.state.error?.stack || this.state.error?.message || this.state.error)}
          </pre>
        </div>
      </div>
    );
  }
}

function GlobalErrorPanel() {
  const [message, setMessage] = React.useState('');

  React.useEffect(() => {
    const onError = (event) => {
      const next = event?.error?.stack || event?.message || 'Unknown window error';
      setMessage(String(next));
    };

    const onRejection = (event) => {
      const reason = event?.reason;
      const next = reason?.stack || reason?.message || String(reason || 'Unhandled promise rejection');
      setMessage(String(next));
    };

    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);

  if (!message) return null;

  return (
    <div style={{
      position: 'fixed',
      left: 12,
      right: 12,
      bottom: 12,
      zIndex: 99999,
      background: '#fff8f1',
      color: '#1c1814',
      border: '1px solid rgba(107,32,32,0.35)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
      padding: '12px 14px',
      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
      fontSize: '12px',
      lineHeight: 1.45,
      maxHeight: '45vh',
      overflow: 'auto',
    }}>
      <div style={{ fontWeight: 700, marginBottom: '8px' }}>Runtime error</div>
      <pre style={{ margin: 0, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{message}</pre>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <Iyyun />
      <GlobalErrorPanel />
    </ErrorBoundary>
  </React.StrictMode>
);
