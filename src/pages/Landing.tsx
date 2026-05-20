import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Sword, Map as MapIcon } from 'lucide-react';

export function Landing() {
  return (
    <div style={{ position: 'relative', width: '100%', minHeight: 'calc(100vh - 70px)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Background Image */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url(/hero.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.4,
        zIndex: -1,
        maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)'
      }}></div>

      <div style={{ maxWidth: '1200px', width: '100%', padding: '80px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '30px' }}>
        <h1 style={{ fontFamily: 'var(--font-fantasy)', fontSize: '64px', color: 'var(--accent-gold)', textShadow: '0 0 30px var(--accent-gold-glow)', margin: 0, lineHeight: 1.1 }}>
          Forja Tu Leyenda en la<br/>Mesa Virtual Definitiva
        </h1>
        <p style={{ fontSize: '20px', color: 'var(--text-muted)', maxWidth: '800px', lineHeight: 1.6 }}>
          AlebrijeVTT es el primer motor de juegos de rol agnóstico de sistema con renderizado 3D de posado rígido, niebla de guerra geométrica y forja de dados personalizada. Todo en tu navegador web.
        </p>

        <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
          <Link to="/play" style={{
            background: 'linear-gradient(45deg, #d4af37, #b08d28)',
            color: '#000',
            padding: '15px 40px',
            borderRadius: '40px',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 0 30px rgba(212, 175, 55, 0.4)',
            transition: 'transform 0.2s'
          }}>
            <Sword size={24} /> Entrar a la Partida
          </Link>
          <Link to="/about" className="glass-panel" style={{
            color: 'var(--text-main)',
            padding: '15px 40px',
            borderRadius: '40px',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'background 0.2s'
          }}>
            <Sparkles size={24} /> Descubrir Más
          </Link>
        </div>

        {/* Features Preview */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', width: '100%', marginTop: '80px' }}>
          {[
            { icon: <MapIcon size={40} color="var(--accent-gold)" />, title: 'Exploración Táctica', desc: 'Niebla de Guerra y luces dinámicas PBR en tiempo real.' },
            { icon: <Sword size={40} color="var(--accent-gold)" />, title: 'Miniaturas 3D', desc: 'Importa tus .glb con posado rígido de alto rendimiento.' },
            { icon: <Sparkles size={40} color="var(--accent-gold)" />, title: 'Forja de Dados', desc: 'Dados físicos simulados en WebAssembly.' }
          ].map((feat, i) => (
            <div key={i} className="glass-panel" style={{ padding: '30px', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
              {feat.icon}
              <h3 style={{ fontFamily: 'var(--font-fantasy)', fontSize: '24px', color: 'var(--text-main)' }}>{feat.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
