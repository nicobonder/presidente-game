import React, { useState } from 'react';

export default function JoinScreen({ onJoin }) {
  const [name, setName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [mode, setMode] = useState(null); // 'friend' | 'random'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleJoin() {
    if (!name.trim()) { setError('Ingresá tu nombre'); return; }
    if (mode === 'friend' && !roomCode.trim()) { setError('Ingresá el código de sala'); return; }
    setLoading(true);
    setError('');
    try {
      await onJoin(name.trim(), mode === 'friend' ? roomCode.trim().toUpperCase() : null);
    } catch (e) {
      setError('Error al conectar. ¿Está corriendo el backend?');
    }
    setLoading(false);
  }

  return (
    <div className="join-screen-main">
      {/* Title */}
      <div className="join-title-div"  style={{ textAlign: 'center', marginBottom: 40 }}>
        <div className="join-title-div-icon" style={{ fontSize: 60, marginBottom: 8 }}>🏛️</div>
        <h1>
          ¡A 100 pasos de la Rosada!
        </h1>
        <p>
          El juego de la política argentina
        </p>
      </div>

      {/* Card */}
      <div className="join-card">
        {/* Name */}
        <label>
          Tu nombre
        </label>
        <input
          className="input-style"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Ej: El Gordo Lerena"
          maxLength={30}
          onKeyDown={e => e.key === 'Enter' && mode && handleJoin()}
        />

        {/* Mode selector */}
        <p className="join-mode-label">
          ¿Cómo querés jugar?
        </p>
        <div className="join-mode-div">
          {[
            { key: 'random', label: '🎲 Partida aleatoria', desc: 'Entrás a un juego con desconocidos' },
            { key: 'friend', label: '👥 Con amigos', desc: 'Usás un código de sala' },
          ].map(opt => (
            <button key={opt.key} onClick={() => setMode(opt.key)}
              style={{
                background: mode === opt.key ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.05)',
                border: `2px solid ${mode === opt.key ? '#6366f1' : 'rgba(255,255,255,0.1)'}`,
              }}>
              <div className="join-mode-label">{opt.label}</div>
              <div className="join-mode-description">{opt.desc}</div>
            </button>
          ))}
        </div>

        {/* Room code input */}
        {mode === 'friend' && (
          <div className="room-code-input-div">
            <label>
              Código de sala (dejalo vacío para crear una nueva)
            </label>
            <input
              value={roomCode}
              onChange={e => setRoomCode(e.target.value.toUpperCase())}
              placeholder="Ej: AB1234"
              maxLength={6}
              className="input-style"
            />
          </div>
        )}

        {error && (
          <p className="room-code-error">⚠️ {error}</p>
        )}

        <button
          onClick={handleJoin}
          disabled={!mode || loading}
          className="join-button"
          style={{
            background: (!mode || loading) ? '#374151' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: (!mode || loading) ? '#6b7280' : 'white',
            cursor: (!mode || loading) ? 'not-allowed' : 'pointer',
            boxShadow: mode && !loading ? '0 4px 20px rgba(99,102,241,0.4)' : 'none',
          }}>
          {loading ? 'Conectando...' : '▶ Entrar al juego'}
        </button>
      </div>
    </div>
  );
}
