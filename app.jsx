import { useState } from 'react';

export default function App() {
  const [connected, setConnected] = useState(false);
  const [artist, setArtist] = useState('da-vinci');
  const [style, setStyle] = useState('renaissance');
  const [mood, setMood] = useState('neutral');
  const [background, setBackground] = useState('joconde');
  const [volume, setVolume] = useState(50);
  const [showBackground, setShowBackground] = useState(true);

  // Cartes artiste + œuvre associée
  const artistCards = [
    {
      id: 'da-vinci',
      name: 'Léonard de Vinci',
      icon: '🎨',
      portrait:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Leonardo_self.jpg/800px-Leonardo_self.jpg',
      artworkId: 'joconde',
      artworkName: 'La Joconde',
      artwork:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/800px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg',
    },
    {
      id: 'vermeer',
      name: 'Vermeer',
      icon: '💎',
      portrait:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Johannes_Vermeer_-_The_Procuress_-_Google_Art_Project.jpg/800px-Johannes_Vermeer_-_The_Procuress_-_Google_Art_Project.jpg',
      artworkId: 'vermeer',
      artworkName: 'Jeune Fille à la perle',
      artwork:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/1665_Girl_with_a_Pearl_Earring.jpg/800px-1665_Girl_with_a_Pearl_Earring.jpg',
    },
    {
      id: 'van-gogh',
      name: 'Van Gogh',
      icon: '⭐',
      portrait:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg/800px-Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg',
      artworkId: 'van-gogh',
      artworkName: 'La Nuit étoilée',
      artwork:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1280px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg',
    },
  ];

  // Synchronise style + fond quand on change d'artiste
  const handleArtistChange = (artistId) => {
    setArtist(artistId);
    const a = artistCards.find((x) => x.id === artistId);
    if (a) setBackground(a.artworkId);
    if (artistId === 'da-vinci') setStyle('renaissance');
    if (artistId === 'vermeer') setStyle('baroque');
    if (artistId === 'van-gogh') setStyle('postimpressionnisme');
  };

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <h1>Contrôle du Miroir Artistique</h1>
          </div>
          <div className="ws-indicator">
            <span className={`ws-dot ${connected ? 'ok' : ''}`} />
            <span>{connected ? 'Connecté' : 'Déconnecté'}</span>
          </div>
        </div>
      </header>

      <div className="container">
        <main className="main-content">
          {/* Cartes Artistes (portraits) */}
          <section className="section">
            <h2 className="section-title">Choisir un Artiste</h2>
            <div className="grid">
              {artistCards.map((a) => (
                <button
                  key={a.id}
                  className={`card artist-card ${artist === a.id ? 'active' : ''}`}
                  onClick={() => handleArtistChange(a.id)}
                  aria-label={`Choisir ${a.name}`}
                >
                  <img className="img" src={a.portrait} alt={`Portrait de ${a.name}`} />
                  <div className="overlay"></div>
                  <div className="label" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 22, marginBottom: 6 }}>{a.icon}</div>
                    <div style={{ fontWeight: 300 }}>{a.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Style visuel */}
          <section className="section">
            <h2 className="section-title">Style Visuel</h2>
            <div className="grid">
              {['renaissance', 'baroque', 'postimpressionnisme'].map((s) => (
                <button
                  key={s}
                  className={`pill ${style === s ? 'active' : ''}`}
                  onClick={() => setStyle(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </section>

          {/* Humeur (avec emoji) */}
          <section className="section">
            <h2 className="section-title">Humeur</h2>
            <div className="grid">
              {[
                { id: 'happy', label: 'happy', emoji: '😄' },
                { id: 'sad', label: 'sad', emoji: '😢' },
                { id: 'surprised', label: 'surprised', emoji: '😲' },
                { id: 'neutral', label: 'neutral', emoji: '😐' },
              ].map((m) => (
                <button
                  key={m.id}
                  className={`pill ${mood === m.id ? 'active' : ''}`}
                  onClick={() => setMood(m.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  <span style={{ fontSize: '1.4rem' }}>{m.emoji}</span>
                  {m.label}
                </button>
              ))}
            </div>
          </section>

          {/* Cartes Fond Visuel (œuvres) */}
          <section className="section">
            <h2 className="section-title">Fond Visuel</h2>
            <div className="grid">
              {artistCards.map((a) => (
                <button
                  key={a.artworkId}
                  className={`card background-card ${background === a.artworkId ? 'active' : ''}`}
                  onClick={() => setBackground(a.artworkId)}
                  aria-label={`Choisir ${a.artworkName}`}
                >
                  <img className="img" src={a.artwork} alt={a.artworkName} />
                  <div className="overlay"></div>
                  <div className="label" style={{ fontWeight: 300 }}>
                    {a.artworkName}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Contrôles */}
          <section className="section">
            <h2 className="section-title">Contrôles</h2>
            <div className="controls">
              {/* Volume */}
              <div className="range">
                <label>Volume : {volume}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                />
              </div>

              {/* Toggle fond */}
              <div className="toggle">
                <span style={{ color: 'var(--muted)' }}>Affichage du fond</span>
                <button
                  className={`btn ${showBackground ? 'active' : ''}`}
                  onClick={() => setShowBackground(!showBackground)}
                >
                  {showBackground ? 'Visible' : 'Masqué'}
                </button>
              </div>

              {/* CTA */}
              <button className="cta" onClick={() => alert('Lecture de la biographie… 🎙️')}>
                🎙️ Lecture Bio
              </button>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
