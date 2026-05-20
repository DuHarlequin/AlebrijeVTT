import React, { useState, useEffect } from 'react';
import { marked } from 'marked';
import yaml from 'js-yaml';

export function HomebreweryNotebook() {
  const [isOpen, setIsOpen] = useState(false);
  const [markdownText, setMarkdownText] = useState(`---
targetType: "MONSTER_NPC"
systemAgnosticId: "sa_creature_049"
entityName: "Acechador de las Agujas"
baseStats:
  health: { current: 84, max: 84 }
  armor: 16
  speed: "40ft"
---
# Acechador de las Agujas
*Una abominación nacida del tejido descartado.*

El acechador caza exclusivamente en áreas cubiertas por la **Niebla Permanente**.
`);
  const [htmlContent, setHtmlContent] = useState('');
  const [metadata, setMetadata] = useState<any>(null);

  useEffect(() => {
    // Parse Frontmatter
    const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
    const match = markdownText.match(frontmatterRegex);
    
    let contentToParse = markdownText;
    if (match) {
      try {
        const parsedYaml = yaml.load(match[1]);
        setMetadata(parsedYaml);
        contentToParse = markdownText.replace(frontmatterRegex, '');
      } catch (e) {
        console.error("Error parsing YAML frontmatter", e);
      }
    }
    
    // Parse Markdown
    setHtmlContent(marked(contentToParse) as string);
  }, [markdownText]);

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="glass-panel"
        style={{
          position: 'absolute',
          top: '20px',
          right: '370px',
          zIndex: 20,
          color: 'var(--accent-gold)',
          border: '1px solid var(--accent-gold)',
          padding: '10px 20px',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
        Abrir Cuaderno Homebrewery
      </button>
    );
  }

  return (
    <div className="glass-panel" style={{
      position: 'absolute',
      top: '20px',
      right: '370px',
      width: '800px',
      height: '600px',
      zIndex: 30,
      display: 'flex',
      borderRadius: '12px',
      overflow: 'hidden'
    }}>
      <div style={{ flex: 1, padding: '20px', borderRight: '1px solid var(--bg-panel-border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <h3 style={{ fontFamily: 'var(--font-fantasy)', color: 'var(--accent-gold)' }}>Editor (Markdown + YAML)</h3>
          <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', color: 'var(--text-muted)', border: 'none', cursor: 'pointer' }}>Cerrar</button>
        </div>
        <textarea 
          value={markdownText}
          onChange={(e) => setMarkdownText(e.target.value)}
          style={{ flex: 1, background: 'rgba(0,0,0,0.5)', color: 'var(--text-main)', padding: '15px', border: 'none', outline: 'none', resize: 'none', fontFamily: 'monospace' }}
        />
      </div>
      
      <div style={{ flex: 1, padding: '20px', background: '#f5f0e1', color: '#333', overflowY: 'auto' }}>
        <h3 style={{ fontFamily: 'var(--font-fantasy)', color: '#8a1c1c', borderBottom: '2px solid #8a1c1c', paddingBottom: '10px', marginBottom: '20px' }}>
          Compilado Visual
        </h3>
        {metadata && (
          <div style={{ background: '#e0d8c3', padding: '10px', marginBottom: '20px', border: '1px solid #c7bda1' }}>
            <strong>Entidad:</strong> {metadata.entityName} <br/>
            <strong>Armadura:</strong> {metadata.baseStats?.armor} <br/>
            <strong>PV:</strong> {metadata.baseStats?.health?.current}
          </div>
        )}
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} style={{ fontFamily: 'serif', lineHeight: 1.6 }} />
      </div>
    </div>
  );
}
