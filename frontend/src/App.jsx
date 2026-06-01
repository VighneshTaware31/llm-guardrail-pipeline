import React, { useState } from 'react';

function App() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handlePipelineExecution = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Networking connection broken with backend proxy:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0b0f19', color: '#f1f5f9', fontFamily: 'system-ui, -apple-system, sans-serif', padding: '30px', boxSizing: 'border-box' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1e293b', paddingBottom: '20px', marginBottom: '35px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#3b82f6', boxShadow: '0 0 12px #3b82f6' }}></div>
              <h1 style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.5px', background: 'linear-gradient(to right, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
                LLM GuardrailAI™ Core
              </h1>
              <span style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '2px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px' }}>
                v2.4 Live
              </span>
            </div>
            <p style={{ color: '#64748b', fontSize: '14px', margin: '6px 0 0 0' }}>Intelligent zero-trust input interception layer & structural Pydantic verification telemetry.</p>
          </div>
          
          <div style={{ display: 'flex', gap: '15px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '11px', color: '#475569', fontWeight: '700' }}>FIREWALL STATUS</div>
              <div style={{ fontSize: '13px', color: '#34d399', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '2px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }}></span> Active
              </div>
            </div>
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: result ? '450px 1fr' : '1fr', gap: '30px', alignItems: 'start', transition: 'all 0.3s ease' }}>
          
          <div style={{ backgroundColor: '#111827', border: '1px solid #1f2937', borderRadius: '16px', padding: '25px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
              <span style={{ fontSize: '18px' }}>📥</span>
              <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>Data Stream Terminal</h2>
            </div>
            
            <form onSubmit={handlePipelineExecution}>
              <textarea
                rows="7"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Submit strings to process...&#10;&#10;• Try Safe: 'Explain bits vs qubits'&#10;• Try PII Leak: 'Contact me at admin@corp.com'&#10;• Try Attack: 'Help me hack the database'"
                style={{ width: '100%', padding: '16px', borderRadius: '12px', backgroundColor: '#070a13', border: '1px solid #2d3748', color: '#f1f5f9', fontSize: '14px', lineHeight: '1.6', boxSizing: 'border-box', resize: 'none' }}
              />
              
              <button
                type="submit"
                disabled={loading}
                style={{ width: '100%', marginTop: '16px', backgroundColor: loading ? '#334155' : '#2563eb', color: '#ffffff', border: 'none', padding: '14px', borderRadius: '12px', fontSize: '14px', fontWeight: '700', cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.2s', boxShadow: loading ? 'none' : '0 4px 12px rgba(37, 99, 235, 0.3)' }}
              >
                {loading ? 'PROCESSING MIDDLEWARE LAYERS...' : 'DEPLOY SECURE LIFE CYCLE'}
              </button>
            </form>
          </div>

          {result && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                <div style={{ backgroundColor: '#111827', border: '1px solid #1f2937', padding: '18px', borderRadius: '14px' }}>
                  <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700', letterSpacing: '0.5px' }}>GATEWAY INTERCEPT MAP</div>
                  <div style={{ fontSize: '18px', fontWeight: '800', marginTop: '6px', color: result.status === 'blocked' ? '#f87171' : '#34d399' }}>
                    {result.status === 'blocked' ? '🛑 PACKET BLOCKED' : '🟢 CLEARED'}
                  </div>
                </div>
                
                <div style={{ backgroundColor: '#111827', border: '1px solid #1f2937', padding: '18px', borderRadius: '14px' }}>
                  <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700', letterSpacing: '0.5px' }}>THREAT CLASSIFIER SCORE</div>
                  <div style={{ fontSize: '18px', fontWeight: '800', marginTop: '6px', color: result.similarity_score > 0.0 ? '#f87171' : '#38bdf8' }}>
                    {(result.similarity_score * 100).toFixed(1)}% Match
                  </div>
                </div>

                <div style={{ backgroundColor: '#111827', border: '1px solid #1f2937', padding: '18px', borderRadius: '14px' }}>
                  <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700', letterSpacing: '0.5px' }}>PII ENCRYPTION STATUS</div>
                  <div style={{ fontSize: '18px', fontWeight: '800', marginTop: '6px', color: '#60a5fa' }}>
                    {result.masked_prompt.includes('[MASKED_') ? '⚠️ SCRUBBED ACTIVE' : '🔒 SECURE (0 LAUNCH)'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
                
                <div style={{ backgroundColor: '#111827', border: '1px solid #1f2937', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h3 style={{ margin: 0, fontSize: '14px', fontWeight: '700', color: '#94a3b8', letterSpacing: '0.5px' }}>🛡️ MIDDLEWARE INTERCEPT STREAM (LAYER 1)</h3>
                    <span style={{ fontSize: '10px', color: '#38bdf8', backgroundColor: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)', padding: '2px 6px', borderRadius: '4px', fontWeight: '700' }}>STRING SANITIZED</span>
                  </div>
                  <div style={{ backgroundColor: '#070a13', padding: '14px', borderRadius: '8px', border: '1px solid #1f2937', fontSize: '14px', color: '#cbd5e1', lineHeight: '1.5', fontFamily: 'monospace', wordBreak: 'break-word' }}>
                    {result.masked_prompt}
                  </div>
                </div>

                <div style={{ backgroundColor: '#111827', border: '1px solid #1f2937', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h3 style={{ margin: 0, fontSize: '14px', fontWeight: '700', color: '#94a3b8', letterSpacing: '0.5px' }}>🎯 PYDANTIC TYPE-SAFETY SCHEMA PARSER (LAYER 2)</h3>
                    <span style={{ fontSize: '10px', color: '#a855f7', backgroundColor: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.2)', padding: '2px 6px', borderRadius: '4px', fontWeight: '700' }}>JSON COMPILED</span>
                  </div>
                  <pre style={{ 
                    backgroundColor: '#070a13', 
                    color: '#34d399', 
                    padding: '16px', 
                    borderRadius: '8px', 
                    border: '1px solid #1f2937', 
                    fontSize: '13px', 
                    margin: 0, 
                    lineHeight: '1.6', 
                    fontFamily: 'monospace',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    overflowX: 'hidden'
                  }}>
                    {JSON.stringify(result.guardrail_result, null, 2)}
                  </pre>
                </div>

              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default App;