import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

type ProofResponse = { ok: boolean; version: string; message: string };
interface Runner {
  withSuccessHandler(fn: (result: ProofResponse) => void): Runner;
  withFailureHandler(fn: (error: { message?: string }) => void): Runner;
  getProofStatus(): void;
}
declare const google: { script?: { run?: Runner } } | undefined;

function App() {
  const [status, setStatus] = useState('Not tested');
  const [detail, setDetail] = useState('Open the deployed Apps Script test URL to verify the server call.');
  const [pending, setPending] = useState(false);
  function checkServer() {
    if (typeof google === 'undefined' || !google.script?.run) {
      setStatus('Apps Script unavailable');
      setDetail('Local build only. No live server call was made.');
      return;
    }
    setPending(true); setStatus('Testing.');
    google.script.run.withSuccessHandler(result => {
      setPending(false);
      setStatus(result?.ok && result.version === 'POC-0.1.0' ? 'Passed' : 'Unexpected response');
      setDetail(result?.message ?? 'No server message received.');
    }).withFailureHandler(error => {
      setPending(false); setStatus('Failed'); setDetail(error?.message ?? 'Unknown server error.');
    }).getProofStatus();
  }
  return <main>
    <header><h1>TypeScript + Apps Script</h1><span>POC-0.1.0</span></header>
    <section><h2>Frontend</h2><p className="success">React rendered successfully.</p></section>
    <section><h2>Server connection</h2><p className={status === 'Passed' ? 'success' : ''} role="status">{status}</p><p>{detail}</p><button disabled={pending} onClick={checkServer}>Test Apps Script connection</button></section>
  </main>;
}
const root = document.getElementById('root');
if (!root) throw new Error('No dashboard mount target');
createRoot(root).render(<App />);
