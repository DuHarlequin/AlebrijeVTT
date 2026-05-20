import React from 'react';

export function About() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '80px 20px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <h1 style={{ fontFamily: 'var(--font-fantasy)', fontSize: '48px', color: 'var(--accent-gold)' }}>Sobre Nosotros</h1>
      
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h2 style={{ fontFamily: 'var(--font-fantasy)', color: 'var(--text-main)' }}>Estudio Plumas y Astas</h2>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
          Somos un equipo apasionado por los juegos de rol de mesa y la tecnología web avanzada. 
          AlebrijeVTT nació de la necesidad de tener una herramienta que no requiriera instalaciones complejas, 
          pero que al mismo tiempo ofreciera la fidelidad gráfica de un videojuego moderno.
        </p>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
          Nuestra filosofía es **"System-Agnostic Core"**: creemos que las herramientas deben adaptarse a tu imaginación, no al revés.
        </p>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '80px 20px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <h1 style={{ fontFamily: 'var(--font-fantasy)', fontSize: '48px', color: 'var(--accent-gold)' }}>Contáctame</h1>
      
      <form className="glass-panel" style={{ padding: '40px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ color: 'var(--text-muted)' }}>Nombre</label>
          <input type="text" style={{ padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--bg-panel-border)', color: 'white' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ color: 'var(--text-muted)' }}>Correo Electrónico</label>
          <input type="email" style={{ padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--bg-panel-border)', color: 'white' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ color: 'var(--text-muted)' }}>Mensaje</label>
          <textarea rows={5} style={{ padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--bg-panel-border)', color: 'white', resize: 'vertical' }}></textarea>
        </div>
        <button type="button" style={{
          background: 'linear-gradient(45deg, #d4af37, #b08d28)',
          color: '#000',
          padding: '15px',
          borderRadius: '8px',
          border: 'none',
          fontWeight: 'bold',
          fontSize: '16px',
          cursor: 'pointer',
          marginTop: '10px'
        }}>
          Enviar Mensaje
        </button>
      </form>
    </div>
  );
}

export function Community() {
  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '80px 20px', display: 'flex', flexDirection: 'column', gap: '30px', alignItems: 'center' }}>
      <h1 style={{ fontFamily: 'var(--font-fantasy)', fontSize: '48px', color: 'var(--accent-gold)' }}>Comunidad</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '18px', textAlign: 'center' }}>Únete a la taberna virtual y comparte tus creaciones de Homebrewery.</p>
      
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <div className="glass-panel" style={{ padding: '30px', borderRadius: '16px', width: '300px', textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-fantasy)', color: '#5865F2' }}>Discord</h3>
          <p style={{ color: 'var(--text-muted)', margin: '15px 0' }}>Encuentra grupos y discute sobre las reglas.</p>
          <button style={{ background: '#5865F2', color: 'white', padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer' }}>Unirse al Servidor</button>
        </div>
        <div className="glass-panel" style={{ padding: '30px', borderRadius: '16px', width: '300px', textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-fantasy)', color: 'var(--accent-gold)' }}>Homebrewery</h3>
          <p style={{ color: 'var(--text-muted)', margin: '15px 0' }}>Descarga bestiarios y objetos mágicos.</p>
          <button style={{ background: 'transparent', border: '1px solid var(--accent-gold)', color: 'var(--accent-gold)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}>Explorar Galería</button>
        </div>
      </div>
    </div>
  );
}
