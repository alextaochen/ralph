import { useState } from 'react';
import { Card } from './components/Card';
import { allCards } from './data/cards';
import type { Card as CardType } from './types/card';
import './App.css';

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [playerCards, setPlayerCards] = useState<CardType[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const shuffleAndDeal = () => {
    const shuffled = [...allCards].sort(() => Math.random() - 0.5);
    setPlayerCards(shuffled.slice(0, 17).sort((a, b) => b.point - a.point));
    setGameStarted(true);
  };

  const toggleSelect = (card: CardType) => {
    const id = `${card.suit}-${card.rank}`;
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>斗地主</h1>
        <p>简化版人机对战斗地主</p>
      </header>

      {!gameStarted ? (
        <div className="start-screen">
          <div className="logo-area">
            <div className="card-stack">
              {allCards.slice(0, 20).map((_, i) => (
                <div key={i} className="stacked-card" style={{ transform: `rotate(${(i - 10) * 2}deg)` }} />
              ))}
            </div>
          </div>
          <button className="start-button" onClick={shuffleAndDeal}>
            开始游戏
          </button>
          <p className="card-count">共 {allCards.length} 张牌</p>
        </div>
      ) : (
        <div className="game-area">
          <div className="player-area">
            <div className="player-info">
              <span className="player-label">你的手牌</span>
              <span className="card-count">{playerCards.length} 张</span>
            </div>
            <div className="player-cards">
              {playerCards.map(card => (
                <Card
                  key={`${card.suit}-${card.rank}`}
                  card={card}
                  selected={selectedIds.has(`${card.suit}-${card.rank}`)}
                  onClick={() => toggleSelect(card)}
                />
              ))}
            </div>
            <div className="action-area">
              <span className="selected-count">已选 {selectedIds.size} 张</span>
              <button className="action-button" disabled={selectedIds.size === 0}>
                出牌
              </button>
              <button className="action-button secondary">
                不出
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
