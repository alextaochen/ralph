import type { Card } from '../types/card';

export type CardPattern = 
  | 'single'      // 单张
  | 'pair'        // 对子
  | 'triple'      // 三张
  | 'straight'    // 顺子
  | 'bomb'        // 炸弹
  | 'invalid';    // 无效

export interface PlayedCards {
  pattern: CardPattern;
  cards: Card[];
  point: number;  // 用于比较大小
}

function getPoint(cards: Card[]): number {
  if (cards.length === 0) return 0;
  return Math.max(...cards.map(c => c.point));
}

function sortByPoint(cards: Card[]): Card[] {
  return [...cards].sort((a, b) => b.point - a.point);
}

export function validateSingle(cards: Card[]): boolean {
  return cards.length === 1;
}

export function validatePair(cards: Card[]): boolean {
  if (cards.length !== 2) return false;
  return cards[0].point === cards[1].point;
}

export function validateTriple(cards: Card[]): boolean {
  if (cards.length !== 3) return false;
  return cards[0].point === cards[1].point && cards[1].point === cards[2].point;
}

export function validateStraight(cards: Card[]): boolean {
  if (cards.length < 5) return false;
  
  const sorted = sortByPoint(cards);
  const points = sorted.map(c => c.point);
  
  // 顺子不能有2、大王、小王
  const invalidPoints = [16, 50, 60]; // 2、小王、大王
  if (points.some(p => invalidPoints.includes(p))) return false;
  
  // 检查是否连续
  for (let i = 0; i < points.length - 1; i++) {
    if (points[i] - points[i + 1] !== 1) return false;
  }
  
  return true;
}

export function validateBomb(cards: Card[]): boolean {
  if (cards.length !== 4) return false;
  return cards[0].point === cards[1].point && 
         cards[1].point === cards[2].point && 
         cards[2].point === cards[3].point;
}

export function validatePlay(cards: Card[]): PlayedCards {
  const sorted = sortByPoint(cards);
  
  if (validateBomb(sorted)) {
    return {
      pattern: 'bomb',
      cards: sorted,
      point: getPoint(sorted)
    };
  }
  
  if (validateStraight(sorted)) {
    return {
      pattern: 'straight',
      cards: sorted,
      point: getPoint(sorted)
    };
  }
  
  if (validateTriple(sorted)) {
    return {
      pattern: 'triple',
      cards: sorted,
      point: getPoint(sorted)
    };
  }
  
  if (validatePair(sorted)) {
    return {
      pattern: 'pair',
      cards: sorted,
      point: getPoint(sorted)
    };
  }
  
  if (validateSingle(sorted)) {
    return {
      pattern: 'single',
      cards: sorted,
      point: getPoint(sorted)
    };
  }
  
  return {
    pattern: 'invalid',
    cards: sorted,
    point: 0
  };
}

export function canBeat(lastPlay: PlayedCards, myPlay: PlayedCards): boolean {
  if (myPlay.pattern === 'invalid') return false;
  
  // 炸弹可以打任何牌（除了比它大的炸弹）
  if (myPlay.pattern === 'bomb' && lastPlay.pattern === 'bomb') {
    return myPlay.point > lastPlay.point;
  }
  
  if (myPlay.pattern === 'bomb') {
    return true; // 炸弹可以打非炸弹
  }
  
  if (lastPlay.pattern === 'bomb') {
    return false; // 非炸弹打不过炸弹
  }
  
  // 牌型必须相同才能打过
  if (myPlay.pattern !== lastPlay.pattern) return false;
  
  // 张数必须相同
  if (myPlay.cards.length !== lastPlay.cards.length) return false;
  
  // 点数必须更大
  return myPlay.point > lastPlay.point;
}
