import type { Card, Suit, Rank } from '../types/card';

const suits: Suit[] = ['spade', 'heart', 'club', 'diamond'];
const ranks: Rank[] = ['3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', '2'];

const pointMap: Record<Rank, number> = {
  '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
  'J': 11, 'Q': 12, 'K': 13, 'A': 14, '2': 16,
  'small_joker': 50, 'big_joker': 60
};

function createCard(suit: Suit, rank: Rank): Card {
  return { suit, rank, point: pointMap[rank] };
}

export const allCards: Card[] = [
  ...suits.flatMap(suit => ranks.map(rank => createCard(suit, rank))),
  { suit: 'joker', rank: 'small_joker', point: 50 },
  { suit: 'joker', rank: 'big_joker', point: 60 }
];

export const suitSymbols: Record<Suit, string> = {
  spade: '♠',
  heart: '♥',
  club: '♣',
  diamond: '♦',
  joker: ''
};

export const rankLabels: Record<Rank, string> = {
  '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '10': '10',
  'J': 'J', 'Q': 'Q', 'K': 'K', 'A': 'A', '2': '2',
  'small_joker': '小王',
  'big_joker': '大王'
};
