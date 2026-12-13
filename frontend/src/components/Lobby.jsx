import React, { useState } from 'react';
import { PARTIES } from '../data/boardConfig';

export default function Lobby({ roomState, playerId, onSelectParty, onStartGame }) {
  const [hoveredParty, setHoveredParty] = useState(null);

  if (!roomState) return (
    <div style={centerStyle}>
      <div style={spinnerStyle} />
      <p style={{ color: '#94a3b8', marginTop: 16 }}>Conectando...</p>
    </div>
  );

  const players = roomState.players || [];
  const myPlayer = players.find(p => p.id === playerId);
  const takenParties = new Set(players.filter(p => p.party).map(p => p.party));
  const isHost = players[0]?.id === playerId;
  const readyCount = players.filter(p => p.party).length;
  const canStart = isHost && readyCount >= 2;

  return (
    <div className="lobby-screen-div">
      <h1>
        🏛️ ¡A 100 pasos de la Rosada!
      </h1>
      <p>
        Sala: <strong>{roomState.room_id}</strong>
        {' '}· Compartí este código con tus amigos
      </p>

      {/* Players list */}
      <div className="lobby-players-div">
        <h3>Jugadores en la sala ({players.length}/4)</h3>
        {players.map(p => (
          <div className="lobby-players" key={p.id}>
            <div className="lobby-players-item" style={{
              background: p.party ? PARTIES[p.party]?.color : '#374151',
            }}>
              {p.party ? (
                PARTIES[p.party]?.logo ? (
                  <img className="lobby-players-logo" src={PARTIES[p.party].logo} alt={PARTIES[p.party].short} />
                ) : (
                  <span className="lobby-players-span">{PARTIES[p.party]?.short?.[0]}</span>
                )
              ) : '👤'}
            </div>
            <div>
              <div className="lobby-players-name">
                {p.name} {p.id === playerId ? <span className="player-1">(vos)</span> : null}
                {players[0]?.id === p.id ? <span className="lobby-host"> HOST</span> : null}
              </div>
              <div className="party-name-div">
                {p.party ? PARTIES[p.party]?.name : 'Sin partido elegido'}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Party selection */}
      {!myPlayer?.party && (
        <>
          <h3 className="choose-party">Elegí tu partido:</h3>
          <div className="choose-party-div">
            {Object.values(PARTIES).map(party => {
              const taken = takenParties.has(party.id);
              return (
                <button className='choose-btn' key={party.id}
                  onClick={() => !taken && onSelectParty(party.id)}
                  onMouseEnter={() => setHoveredParty(party.id)}
                  onMouseLeave={() => setHoveredParty(null)}
                  disabled={taken}
                  style={{
                    background: taken ? 'rgba(255,255,255,0.03)' : (hoveredParty === party.id ? party.color : 'rgba(255,255,255,0.08)'),
                    border: `2px solid ${taken ? '#374151' : party.color}`,
                    color: taken ? '#4b5563' : 'white',
                    cursor: taken ? 'not-allowed' : 'pointer',
                    opacity: taken ? 0.5 : 1,
                  }}>
                  <div className='party-logo-div'>
                    {party.logo ? (
                      <img className='party-logo-img' src={party.logo} alt={party.short} />
                    ) : party.emoji}
                  </div>
                  <div className="party-short">{party.short}</div>
                  <div className="party-selection-name">{party.name}</div>
                  {taken && <div className="party-taken">Ocupado</div>}
                </button>
              );
            })}
          </div>
        </>
      )}

      {myPlayer?.party && !isHost && (
        <p className="your-choice">
          ✅ Elegiste {PARTIES[myPlayer.party]?.name}. Esperando que el host inicie el juego...
        </p>
      )}

      {isHost && (
        <button className="start-game-btn" onClick={onStartGame} disabled={!canStart}
          style={{
            background: canStart ? '#16a34a' : '#374151',
            color: canStart ? 'white' : '#6b7280',
            cursor: canStart ? 'pointer' : 'not-allowed',
          }}>
          {canStart ? '▶ Iniciar Juego' : `Esperando jugadores (${readyCount}/2 listos)`}
        </button>
      )}
    </div>
  );
}

const centerStyle = {
  display: 'flex', flexDirection: 'column',
  alignItems: 'center', justifyContent: 'center',
  minHeight: '100vh', background: '#0f172a',
};

const spinnerStyle = {
  width: 40, height: 40,
  border: '4px solid #334155',
  borderTopColor: '#6366f1',
  borderRadius: '50%',
  animation: 'spin 0.8s linear infinite',
};
