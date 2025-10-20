import { SparklesIcon } from './icons';

interface Suggestion {
    title: string;
    description: string;
}

interface SuggestionCardProps {
  suggestion: Suggestion;
}

export const SuggestionCard = ({ suggestion }: SuggestionCardProps) => {
  return (
    <div className="suggestion-card-wrapper">
        <div className="suggestion-card">
            <div className="suggestion-card-header">
                <SparklesIcon className="w-6 h-6" />
                <h3>{suggestion.title}</h3>
            </div>
            <p>{suggestion.description}</p>
            <div className="suggestion-card-actions">
                <button className="suggestion-card-btn dismiss">Descartar</button>
                <button className="suggestion-card-btn apply">Aplicar</button>
            </div>
        </div>
    </div>
  );
};
