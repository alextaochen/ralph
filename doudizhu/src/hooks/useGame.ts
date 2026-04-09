import { useState, useCallback } from 'react';
import type { Card } from '../types/card';
import { allCards } from '../data/cards';
import { validatePlay, canBeat, type PlayedCards, type CardPattern } from '../utils/cardPatterns';

export interface GameState {
  phase: 'idle' | 'dealing' | 'playing' | 'ended';
  landlordCards: Card[];
  playerCards: Card[];
  ai1Cards: Card[];
  ai2Cards: Card[];
  landlord: 'player' | 'ai1' | 'ai2' | null;
  lastPlay: PlayedCards | null;
  lastPlayer: 'player' | 'ai1' | 'ai2' | null;
  currentPlayer: 'player' | 'ai1' | 'ai2';
  message: string;
}

export function useGame() {
  const [state, setState] = useState<GameState>({
    phase: 'idle',
    landlordCards: [],
    playerCards: [],
    ai1Cards: [],
    ai2Cards: [],
    landlord: null,
    lastPlay: null,
    lastPlayer: null,
    currentPlayer: 'player',
    message: ''
  });

  const shuffleCards = useCallback(() => {
    return [...allCards].sort(() => Math.random() - 0.5);
  }, []);

  const sortCards = useCallback((cards: Card[]) => {
    return [...cards].sort((a, b) => b.point - a.point);
  }, []);

  const startGame = useCallback(() => {
    const shuffled = shuffleCards();
    
    const playerCards = sortCards(shuffled.slice(0, 17));
    const ai1Cards = sortCards(shuffled.slice(17, 34));
    const ai2Cards = sortCards(shuffled.slice(34, 51));
    const landlordCards = shuffled.slice(51, 54);
    
    const rand = Math.random();
    if (rand < 0.33) {
      setState({
        phase: 'dealing',
        landlordCards: sortCards([...playerCards, ...landlordCards]),
        playerCards: sortCards([...playerCards, ...landlordCards]),
        ai1Cards,
        ai2Cards,
        landlord: 'player',
        lastPlay: null,
        lastPlayer: null,
        currentPlayer: 'player',
        message: '你是地主，先出牌！'
      });
    } else if (rand < 0.66) {
      setState({
        phase: 'dealing',
        landlordCards,
        playerCards,
        ai1Cards: sortCards([...ai1Cards, ...landlordCards]),
        ai2Cards,
        landlord: 'ai1',
        lastPlay: null,
        lastPlayer: null,
        currentPlayer: 'player',
        message: '你是农民，等待出牌...'
      });
    } else {
      setState({
        phase: 'dealing',
        landlordCards,
        playerCards,
        ai1Cards,
        ai2Cards: sortCards([...ai2Cards, ...landlordCards]),
        landlord: 'ai2',
        lastPlay: null,
        lastPlayer: null,
        currentPlayer: 'player',
        message: '你是农民，等待出牌...'
      });
    }

    setTimeout(() => {
      setState(prev => ({ ...prev, phase: 'playing' }));
    }, 500);
  }, [shuffleCards, sortCards]);

  const playCards = useCallback((cards: Card[]): { success: boolean; message: string } => {
    if (state.phase !== 'playing') {
      return { success: false, message: '游戏未开始' };
    }

    if (state.currentPlayer !== 'player') {
      return { success: false, message: '等待 AI 出牌...' };
    }

    const played = validatePlay(cards);
    
    if (played.pattern === 'invalid') {
      return { success: false, message: '无效的出牌' };
    }

    // 如果上家出过牌，必须打过
    if (state.lastPlay && state.lastPlayer !== 'player') {
      if (!canBeat(state.lastPlay, played)) {
        return { success: false, message: '打不过上家的牌' };
      }
    }

    // 从玩家手牌中移除出的牌
    const newPlayerCards = state.playerCards.filter(
      pc => !cards.some(c => c.suit === pc.suit && c.rank === pc.rank)
    );

    // 更新状态
    setState(prev => ({
      ...prev,
      playerCards: newPlayerCards,
      lastPlay: played,
      lastPlayer: 'player',
      currentPlayer: 'ai1',
      message: `你出了 ${getPatternName(played.pattern)}`
    }));

    // 检查是否获胜
    if (newPlayerCards.length === 0) {
      setTimeout(() => {
        setState(prev => ({ ...prev, phase: 'ended', message: '你赢了！' }));
      }, 100);
    }

    return { success: true, message: '' };
  }, [state]);

  const aiPlay = useCallback(() => {
    const aiCards = state.ai1Cards;
    if (aiCards.length === 0) return;

    // 简单 AI：找到能打过的最小牌型
    let playableCards: Card[] | null = null;
    
    if (!state.lastPlay || state.lastPlayer === 'ai2') {
      // 可以出任意牌，找最小的单张
      playableCards = [aiCards[aiCards.length - 1]]; // 点数最小的
    } else {
      // 必须打过上家
      for (let i = 0; i < aiCards.length; i++) {
        const testPlay = validatePlay([aiCards[i]]);
        if (state.lastPlay && canBeat(state.lastPlay, testPlay)) {
          playableCards = [aiCards[i]];
          break;
        }
      }
    }

    if (!playableCards) {
      // AI 过牌
      setState(prev => ({
        ...prev,
        currentPlayer: 'ai2',
        message: 'AI1 过牌'
      }));
    } else {
      const played = validatePlay(playableCards);
      const newAiCards = state.ai1Cards.filter(
        ac => !playableCards.some(c => c.suit === ac.suit && c.rank === ac.rank)
      );

      setState(prev => ({
        ...prev,
        ai1Cards: newAiCards,
        lastPlay: played,
        lastPlayer: 'ai1',
        currentPlayer: 'ai2',
        message: `AI1 出了 ${getPatternName(played.pattern)}`
      }));

      if (newAiCards.length === 0) {
        setTimeout(() => {
          setState(prev => ({ ...prev, phase: 'ended', message: 'AI1 赢了！' }));
        }, 100);
      }
    }
  }, [state]);

  const ai2Play = useCallback(() => {
    const ai2Cards = state.ai2Cards;
    if (ai2Cards.length === 0) return;

    let playableCards: Card[] | null = null;
    
    if (!state.lastPlay || state.lastPlayer === 'ai1') {
      playableCards = [ai2Cards[ai2Cards.length - 1]];
    } else {
      for (let i = 0; i < ai2Cards.length; i++) {
        const testPlay = validatePlay([ai2Cards[i]]);
        if (state.lastPlay && canBeat(state.lastPlay, testPlay)) {
          playableCards = [ai2Cards[i]];
          break;
        }
      }
    }

    if (!playableCards) {
      setState(prev => ({
        ...prev,
        currentPlayer: 'player',
        message: 'AI2 过牌，你出牌'
      }));
    } else {
      const played = validatePlay(playableCards);
      const newAi2Cards = state.ai2Cards.filter(
        ac => !playableCards.some(c => c.suit === ac.suit && c.rank === ac.rank)
      );

      setState(prev => ({
        ...prev,
        ai2Cards: newAi2Cards,
        lastPlay: played,
        lastPlayer: 'ai2',
        currentPlayer: 'player',
        message: `AI2 出了 ${getPatternName(played.pattern)}`
      }));

      if (newAi2Cards.length === 0) {
        setTimeout(() => {
          setState(prev => ({ ...prev, phase: 'ended', message: 'AI2 赢了！' }));
        }, 100);
      }
    }
  }, [state]);

  return {
    state,
    startGame,
    playCards,
    aiPlay,
    ai2Play,
    pass: () => {
      if (state.currentPlayer !== 'player') return { success: false, message: '等待 AI 出牌' };
      if (!state.lastPlay || state.lastPlayer === 'player') {
        return { success: false, message: '你必须出牌' };
      }
      setState(prev => ({
        ...prev,
        currentPlayer: 'ai1',
        message: '你选择不出'
      }));
      return { success: true, message: '' };
    }
  };
}

function getPatternName(pattern: CardPattern): string {
  const names: Record<CardPattern, string> = {
    single: '单张',
    pair: '对子',
    triple: '三张',
    straight: '顺子',
    bomb: '炸弹',
    invalid: '无效'
  };
  return names[pattern];
}
