import type { Card as CardType } from '../types/card';
import { suitSymbols, rankLabels } from '../data/cards';
import './Card.css';

interface CardProps {
  card: CardType;
  selected?: boolean;
  onClick?: () => void;
  faceDown?: boolean;
}

export function Card({ card, selected, onClick, faceDown }: CardProps) {
  const isRed = card.suit === 'heart' || card.suit === 'diamond' || card.suit === 'joker';

  if (faceDown) {
    return <div className="card card-back" onClick={onClick} />;
  }

  return (
    <div
      className={`card ${selected ? 'selected' : ''} ${isRed ? 'red' : ''}`}
      onClick={onClick}
    >
      <div className="card-corner top-left">
        <span className="rank">{rankLabels[card.rank]}</span>
        <span className="suit">{suitSymbols[card.suit]}</span>
      </div>
      <div className="card-center">
        <span className="suit-large">{suitSymbols[card.suit]}</span>
      </div>
      <div className="card-corner bottom-right">
        <span className="rank">{rankLabels[card.rank]}</span>
        <span className="suit">{suitSymbols[card.suit]}</span>
      </div>
    </div>
  );
}
