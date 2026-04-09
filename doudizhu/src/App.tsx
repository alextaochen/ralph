import { useState, useEffect } from 'react';
import { Card } from './components/Card';
import { allCards } from './data/cards';
import { useGame } from './hooks/useGame';
import { validatePlay, type PlayedCards } from './utils/cardPatterns';
import './App.css';

function App() {
  const { state, startGame, playCards, aiPlay, ai2Play, pass } = useGame();
  const [selectedCards, setSelectedCards] = useState<Set<string>>(new Set());
  const [lastPlayedCards, setLastPlayedCards] = useState<PlayedCards | null>(null);

  const cardKey = (card: { suit: string; rank: string }) => `${card.suit}-${card.rank}`;

  const toggleSelect = (card: { suit: string; rank: string; point: number }) => {
    const key = cardKey(card);
    const newSelected = new Set(selectedCards);
    if (newSelected.has(key)) {
      newSelected.delete(key);
    } else {
      newSelected.add(key);
    }
    setSelectedCards(newSelected);
  };

  const handlePlay = () => {
    const selected = state.playerCards.filter(pc => selectedCards.has(cardKey(pc)));
    if (selected.length === 0) return;

    const result = playCards(selected);
    if (result.success) {
      setSelectedCards(new Set());
      setLastPlayedCards(validatePlay(selected));
    } else {
      alert(result.message);
    }
  };

  const handlePass = () => {
    const result = pass();
    if (!result.success) {
      alert(result.message);
    }
  };

  // AI 自动出牌
  useEffect(() => {
    if (state.phase !== 'playing') return;
    
    let timeout: ReturnType<typeof setTimeout>;
    
    if (state.currentPlayer === 'ai1') {
      timeout = setTimeout(() => {
        aiPlay();
      }, 1000);
    } else if (state.currentPlayer === 'ai2') {
      timeout = setTimeout(() => {
        ai2Play();
      }, 1000);
    }
    
    return () => clearTimeout(timeout);
  }, [state.currentPlayer, state.phase, aiPlay, ai2Play]);

  return (
    <div className="app">
      <header className="header">
        <h1>斗地主</h1>
        <p>
          {state.landlord 
            ? `地主：${state.landlord === 'player' ? '你' : 'AI'}` 
            : '简化版人机对战斗地主'}
        </p>
      </header>

      {state.phase === 'idle' ? (
        <div className="start-screen">
          <div className="logo-area">
            <div className="card-stack">
              {allCards.slice(0, 20).map((_, i) => (
                <div key={i} className="stacked-card" style={{ transform: `rotate(${(i - 10) * 2}deg)` }} />
              ))}
            </div>
          </div>
          <button className="start-button" onClick={startGame}>
            开始游戏
          </button>
          <p className="card-count">共 54 张牌</p>
        </div>
      ) : (
        <div className="game-area">
          <div className="ai-area top">
            <div className="ai-info">
              <span className="player-label">AI 2</span>
              <span className="card-count">{state.ai2Cards.length} 张</span>
            </div>
            <div className="ai-cards">
              {state.ai2Cards.map((_, i) => (
                <div key={i} className="card-back-small" />
              ))}
            </div>
          </div>

          <div className="table-area">
            <div className="landlord-cards">
              {state.landlordCards.map((card, i) => (
                <Card key={i} card={card} faceDown={state.phase !== 'ended'} />
              ))}
            </div>
            <div className="last-play">
              {lastPlayedCards && (
                <div className="last-play-info">
                  <span>上轮出牌：{getPatternName(lastPlayedCards.pattern)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="ai-area bottom">
            <div className="ai-info">
              <span className="player-label">AI 1</span>
              <span className="card-count">{state.ai1Cards.length} 张</span>
            </div>
            <div className="ai-cards">
              {state.ai1Cards.map((_, i) => (
                <div key={i} className="card-back-small" />
              ))}
            </div>
          </div>

          <div className="player-area">
            <div className="player-info">
              <span className="player-label">你的手牌</span>
              <span className="card-count">{state.playerCards.length} 张</span>
            </div>
            <div className="player-cards">
              {state.playerCards.map((card, index) => (
                <Card
                  key={`${card.suit}-${card.rank}-${index}`}
                  card={card}
                  selected={selectedCards.has(cardKey(card))}
                  onClick={() => state.currentPlayer === 'player' && toggleSelect(card)}
                />
              ))}
            </div>
            <div className="action-area">
              <span className="message">{state.message}</span>
              {state.currentPlayer === 'player' && state.phase === 'playing' && (
                <>
                  <button className="action-button" onClick={handlePlay} disabled={selectedCards.size === 0}>
                    出牌
                  </button>
                  <button className="action-button secondary" onClick={handlePass}>
                    不出
                  </button>
                </>
              )}
            </div>
          </div>

          {state.phase === 'ended' && (
            <div className="game-over">
              <h2>{state.message}</h2>
              <button className="start-button" onClick={startGame}>
                重新开始
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function getPatternName(pattern: string): string {
  const names: Record<string, string> = {
    single: '单张',
    pair: '对子',
    triple: '三张',
    straight: '顺子',
    bomb: '炸弹',
    invalid: '无效'
  };
  return names[pattern] || pattern;
}

export default App;
