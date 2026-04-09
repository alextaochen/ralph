export type Suit = 'spade' | 'heart' | 'club' | 'diamond' | 'joker';
export type Rank = '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A' | '2' | 'small_joker' | 'big_joker';

export interface Card {
  suit: Suit;
  rank: Rank;
  point: number;
}

export type CardInfo = {
  id: string;
  card: Card;
  selected?: boolean;
};
