import { useState, useCallback } from 'react';
import type { Card } from '../types/card';
import { allCards } from '../data/cards';

export interface GameState {
  phase: 'idle' | 'dealing' | 'playing' | 'ended';
  landlordCards: Card[];
  playerCards: Card[];
  ai1Cards: Card[];
  ai2Cards: Card[];
  landlord: 'player' | 'ai1' | 'ai2' | null;
}

export function useGame() {
  const [state, setState] = useState<GameState>({
    phase: 'idle',
    landlordCards: [],
    playerCards: [],
    ai1Cards: [],
    ai2Cards: [],
    landlord: null
  });

  const shuffleCards = useCallback(() => {
    return [...allCards].sort(() => Math.random() - 0.5);
  }, []);

  const sortCards = useCallback((cards: Card[]) => {
    return [...cards].sort((a, b) => b.point - a.point);
  }, []);

  const startGame = useCallback(() => {
    const shuffled = shuffleCards();
    
    // 发牌：玩家、AI1、AI2 各 17 张，3 张底牌
    const playerCards = sortCards(shuffled.slice(0, 17));
    const ai1Cards = sortCards(shuffled.slice(17, 34));
    const ai2Cards = sortCards(shuffled.slice(34, 51));
    const landlordCards = shuffled.slice(51, 54);
    
    // 随机确定地主（简化处理：随机选一个）
    const rand = Math.random();
    if (rand < 0.33) {
      // 地主拿底牌
      setState({
        phase: 'dealing',
        landlordCards: sortCards([...playerCards, ...landlordCards]),
        playerCards: sortCards([...playerCards, ...landlordCards]),
        ai1Cards,
        ai2Cards,
        landlord: 'player'
      });
    } else if (rand < 0.66) {
      setState({
        phase: 'dealing',
        landlordCards,
        playerCards,
        ai1Cards: sortCards([...ai1Cards, ...landlordCards]),
        ai2Cards,
        landlord: 'ai1'
      });
    } else {
      setState({
        phase: 'dealing',
        landlordCards,
        playerCards,
        ai1Cards,
        ai2Cards: sortCards([...ai2Cards, ...landlordCards]),
        landlord: 'ai2'
      });
    }

    // 延迟进入playing阶段
    setTimeout(() => {
      setState(prev => ({ ...prev, phase: 'playing' }));
    }, 500);
  }, [shuffleCards, sortCards]);

  return {
    state,
    startGame
  };
}
