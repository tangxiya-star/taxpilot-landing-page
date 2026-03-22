import React from 'react';

const BrandSystem: React.FC = () => {
  return (
    <div className="min-h-screen bg-newsprint text-ink font-sans p-8 flex items-center justify-center antialiased">
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
            --color-beige: #E3DFD5;
            --color-black: #0D0D0D;
            --color-emerald: #22C55E;
            --color-white: #ffffff;
            
            --font-display: 'Space Grotesk', sans-serif;
            --font-sans: 'Plus Jakarta Sans', sans-serif;
            --font-mono: 'JetBrains Mono', monospace;
            
            --border-heavy: 2px solid var(--color-black);
            --border-fine: 1px solid rgba(0,0,0,0.1);
            
            --grid-gap: 1px;
        }
        
        body {
            background-color: var(--color-beige);
            color: var(--color-black);
        }
        
        .brand-matrix {
            background-color: var(--color-black); 
            display: grid;
            grid-template-columns: repeat(12, 1fr);
            width: 100%;
            max-width: 1400px;
            gap: var(--grid-gap);
            border: var(--border-fine);
            position: relative;
            box-shadow: 20px 20px 0px rgba(13, 13, 13, 0.05);
        }
        
        .brand-matrix::before, .brand-matrix::after {
            content: '';
            position: absolute;
            width: 15px;
            height: 15px;
            border: var(--border-fine);
            pointer-events: none;
        }
        .brand-matrix::before { top: -8px; left: -8px; border-right: none; border-bottom: none; }
        .brand-matrix::after { bottom: -8px; right: -8px; border-left: none; border-top: none; }
        
        .panel {
            background-color: var(--color-beige);
            position: relative;
            overflow: hidden;
        }
        .panel.bg-emerald {
            background-color: var(--color-emerald);
            color: var(--color-black);
        }
        .panel.bg-black {
            background-color: var(--color-black);
            color: var(--color-beige);
        }
        
        .meta-text {
            font-family: var(--font-mono);
            font-size: 0.65rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            line-height: 1.2;
        }
        .label-text {
            font-family: var(--font-sans);
            font-size: 0.7rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: -0.01em;
        }
        
        .panel-header {
            grid-column: span 12;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.75rem 1.5rem;
        }
        .header-block {
            display: flex;
            gap: 2rem;
        }
        .header-block span { opacity: 0.7; }
        
        .panel-hero {
            grid-column: span 9;
            padding: 6rem 4rem;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .logo-lockup {
            display: flex;
            align-items: center;
            gap: 4vw;
            width: 100%;
            max-width: 900px;
        }
        
        .wordmark {
            font-family: var(--font-display);
            font-size: clamp(3rem, 10vw, 12rem);
            line-height: 0.82;
            letter-spacing: -0.01em;
            text-transform: uppercase;
            display: flex;
            flex-direction: column;
            color: var(--color-black);
            margin-top: -0.05em; 
        }
        .wordmark span.accent {
            color: var(--color-emerald);
        }
        
        .symbol-container {
            flex-shrink: 0;
            width: clamp(60px, 15vw, 180px);
            height: clamp(60px, 15vw, 180px);
        }
        .svg-mark {
            width: 100%;
            height: 100%;
            display: block;
        }
        
        .panel-alt {
            grid-column: span 3;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 1.5rem;
        }
        .pill-mask {
            width: 100%;
            aspect-ratio: 1/2;
            background-color: var(--color-black);
            border-radius: 999px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 2rem auto;
            max-height: 60vh;
        }
        .pill-mask .svg-mark {
            width: 50%;
            height: 50%;
            color: var(--color-beige);
        }
        
        .panel-detail {
            grid-column: span 4;
            padding: 2rem;
            display: flex;
            flex-direction: column;
            min-height: 350px;
            border-top: var(--border-fine);
        }
        .detail-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 2rem;
            border-bottom: 1px solid rgba(13, 13, 13, 0.1);
            padding-bottom: 0.5rem;
        }
        
        .construction-grid {
            position: relative;
            flex-grow: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            background-image: 
                linear-gradient(rgba(13, 13, 13, 0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(13, 13, 13, 0.05) 1px, transparent 1px);
            background-size: 20px 20px;
            background-position: center center;
            border: 1px solid rgba(13, 13, 13, 0.1);
        }
        
        .construction-grid .svg-mark {
            width: 60%;
            opacity: 0.9;
        }
        .blueprint-line {
            position: absolute;
            background-color: var(--color-emerald);
            opacity: 0.5;
        }
        .bp-h { width: 100%; height: 1px; top: 50%; left: 0; }
        .bp-v { height: 100%; width: 1px; left: 50%; top: 0; }
        .bp-label {
            position: absolute;
            font-family: var(--font-mono);
            font-size: 0.55rem;
            color: var(--color-emerald);
            background: var(--color-beige);
            padding: 0 4px;
        }
        
        .type-specimen {
            flex-grow: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }
        .type-huge {
            font-family: var(--font-display);
            font-size: 6rem;
            line-height: 0.8;
            margin-bottom: 1rem;
        }
        .type-chars {
            font-family: var(--font-display);
            font-size: 1.25rem;
            line-height: 1.4;
            word-break: break-all;
            letter-spacing: 0.05em;
        }
        .type-mono {
            font-family: var(--font-mono);
            font-size: 0.75rem;
            margin-top: 1rem;
            opacity: 0.6;
        }
        
        .palette-container {
            display: flex;
            height: 100%;
            gap: 1rem;
            align-items: flex-end;
            padding-top: 2rem;
        }
        .swatch-col {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        .swatch {
            width: 100%;
            aspect-ratio: 1/2;
            border-radius: 999px;
            border: var(--border-fine);
        }
        .swatch.s-black { background-color: var(--color-black); }
        .swatch.s-emerald { background-color: var(--color-emerald); border-color: var(--color-emerald); }
        .swatch.s-beige { background-color: var(--color-beige); border: 1px solid rgba(13, 13, 13, 0.2); }
        
        .security-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1rem;
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(34, 197, 94, 0.2);
            border-radius: 9999px;
            color: var(--color-emerald);
            font-family: var(--font-mono);
            font-size: 0.65rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        
        .swatch-meta {
            font-family: var(--font-mono);
            font-size: 0.6rem;
            line-height: 1.4;
        }
        
        @media (max-width: 1024px) {
            .panel-hero { grid-column: span 12; padding: 4rem 2rem; }
            .panel-alt { grid-column: span 12; border-top: var(--border-fine); flex-direction: row; align-items: center; }
            .pill-mask { margin: 0 2rem; max-height: 200px; aspect-ratio: 2/1; flex-direction: row; }
            .pill-mask .svg-mark { width: auto; height: 50%; }
            .panel-detail { grid-column: span 6; }
        }
        @media (max-width: 768px) {
            .logo-lockup { flex-direction: column; text-align: center; gap: 2rem; }
            .panel-detail { grid-column: span 12; }
            .header-block.hide-mobile { display: none; }
        }
        
        .logo-lockup:hover .svg-mark .pilot-arrow {
            transform: translate(6px, -6px);
            transition: transform 0.1s steps(2);
        }
        .svg-mark .pilot-arrow {
            transition: transform 0.1s steps(2);
        }
      ` }} />

      <div className="brand-matrix">
        <header className="panel panel-header">
          <div className="header-block">
            <span className="meta-text">ID: TXP-2024</span>
            <span className="meta-text hide-mobile">SYSTEM_REF: 89.04.A</span>
          </div>
          <div className="header-block">
            <div className="label-text">Brand Asset // Core System</div>
          </div>
          <div className="header-block hide-mobile">
            <span className="meta-text">EXECUTION: STRICT</span>
            <span className="meta-text">&lt;INITIATED /&gt;</span>
          </div>
        </header>
        
        <main className="panel panel-hero">
          <div className="logo-lockup">
            <div className="symbol-container">
              <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" className="svg-mark">
                <g color="var(--color-black)">
                  <path d="M 40 20 L 20 20 L 20 100 L 40 100" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="square" strokeLinejoin="miter"></path>
                  <path d="M 80 20 L 100 20 L 100 100 L 80 100" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="square" strokeLinejoin="miter"></path>
                </g>
                <g className="pilot-arrow stroke-accent">
                  <line x1="30" y1="90" x2="70" y2="30" stroke="var(--color-emerald)" strokeWidth="16" strokeLinecap="square"></line>
                  <path d="M 40 30 L 70 30 L 70 60" fill="none" stroke="var(--color-emerald)" strokeWidth="16" strokeLinecap="square" strokeLinejoin="miter"></path>
                </g>
              </svg>
            </div>
            <div className="wordmark">
              <div>TAX</div>
              <div>PILOT<span className="accent">.</span></div>
            </div>
          </div>
        </main>
        
        <aside className="panel panel-alt bg-emerald">
          <div className="detail-header" style={{ borderBottomColor: 'rgba(13,13,13,0.2)' }}>
            <span className="label-text">Context</span>
            <span className="meta-text">/* INV_STATE */</span>
          </div>
          
          <div className="pill-mask">
            <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" className="svg-mark">
              <g color="var(--color-beige)">
                <path d="M 40 20 L 20 20 L 20 100 L 40 100" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="square" strokeLinejoin="miter"></path>
                <path d="M 80 20 L 100 20 L 100 100 L 80 100" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="square" strokeLinejoin="miter"></path>
              </g>
              <g className="pilot-arrow stroke-accent" style={{ color: 'var(--color-beige)' }}>
                <line x1="30" y1="90" x2="70" y2="30" stroke="currentColor" strokeWidth="16" strokeLinecap="square"></line>
                <path d="M 40 30 L 70 30 L 70 60" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="square" strokeLinejoin="miter"></path>
              </g>
            </svg>
          </div>
          <div className="meta-text" style={{ opacity: 0.8 }}>
            APPLICATION IN HIGH-CONTRAST ENVIRONMENTS.<br />
            UTILIZE PRIMARY PILL CONTAINER SYSTEM.
          </div>
        </aside>
        
        <section className="panel panel-detail">
          <div className="detail-header">
            <span className="label-text">Symbol Construction</span>
            <span className="meta-text">FIG. 01</span>
          </div>
          <div className="construction-grid">
            <div className="blueprint-line bp-h"></div>
            <div className="blueprint-line bp-v"></div>
            <span className="bp-label" style={{ top: '50%', left: '10px' }}>Y-AXIS</span>
            <span className="bp-label" style={{ top: '10px', left: '50%', transform: 'translateX(-50%)' }}>X-AXIS</span>
            <span className="bp-label" style={{ bottom: '10px', right: '10px' }}>ANGLE: 45°</span>
            
            <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" className="svg-mark">
              <g color="var(--color-black)">
                <path d="M 40 20 L 20 20 L 20 100 L 40 100" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="square" strokeLinejoin="miter"></path>
                <path d="M 80 20 L 100 20 L 100 100 L 80 100" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="square" strokeLinejoin="miter"></path>
              </g>
              <g className="stroke-accent">
                <line x1="30" y1="90" x2="70" y2="30" stroke="var(--color-emerald)" strokeWidth="16" strokeLinecap="square"></line>
                <path d="M 40 30 L 70 30 L 70 60" fill="none" stroke="var(--color-emerald)" strokeWidth="16" strokeLinecap="square" strokeLinejoin="miter"></path>
              </g>
            </svg>
          </div>
          <div className="meta-text" style={{ marginTop: '1rem' }}>
            Syntax Integration: [ ] (Ledger) + / (Code) + &gt; (Pilot)
          </div>
        </section>
        
        <section className="panel panel-detail">
          <div className="detail-header">
            <span className="label-text">Primary Typeface</span>
            <span className="meta-text">SPACE GROTESK</span>
          </div>
          <div className="type-specimen">
            <div className="type-huge" style={{ fontFamily: 'var(--font-display)' }}>Aa</div>
            <div className="type-chars" style={{ fontFamily: 'var(--font-display)' }}>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z <br /> 0 1 2 3 4 5 6 7 8 9 ! ? @ &amp; %</div>
            <div className="type-mono">
              weight: 700<br />
              tracking: -0.03em<br />
              leading: 0.9<br />
              case: MIXED CASE
            </div>
          </div>
        </section>
        
        <section className="panel panel-detail">
          <div className="detail-header">
            <span className="label-text">Core Palette</span>
            <span className="meta-text">:root {'{ vars }'}</span>
          </div>
          <div className="palette-container">
            <div className="swatch-col">
              <div className="swatch s-black"></div>
              <div className="swatch-meta">
                DEEP INK<br />
                HEX: #0D0D0D<br />
                USE: PRIMARY
              </div>
            </div>
            <div className="swatch-col">
              <div className="swatch s-emerald"></div>
              <div className="swatch-meta">
                EMERALD<br />
                HEX: #22C55E<br />
                USE: ACCENT
              </div>
            </div>
            <div className="swatch-col">
              <div className="swatch s-beige"></div>
              <div className="swatch-meta">
                NEWSPRINT<br />
                HEX: #E3DFD5<br />
                USE: BASE
              </div>
            </div>
          </div>
        </section>
        <section className="panel panel-detail">
          <div className="detail-header">
            <span className="label-text">Security & Trust</span>
            <span className="meta-text">VISUAL_ENCRYPTION</span>
          </div>
          <div className="p-8 flex flex-col gap-6">
            <div className="flex gap-4 items-center">
              <div className="security-badge">
                <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse"></div>
                256-BIT AES ENCRYPTED
              </div>
              <div className="security-badge" style={{ background: 'rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.1)', color: 'var(--color-black)' }}>
                PLAID SECURED
              </div>
            </div>
            <p className="text-xs opacity-50 font-medium leading-relaxed max-w-md">
              Trust is built through transparency and technical excellence. Our visual system uses the "Security Pulse" and high-contrast badges to signal safety without cluttering the interface.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BrandSystem;
