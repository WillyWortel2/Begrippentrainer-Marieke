
import React from 'react';

interface VocabWordProps {
    word: string;
    onClick: (word: string) => void;
}

const VocabWord: React.FC<VocabWordProps> = ({ word, onClick }) => {
    return (
        <span
            className="font-bold text-blue-600 cursor-pointer transition-colors duration-200 hover:text-blue-700 underline decoration-dotted mx-1"
            onClick={() => onClick(word)}
        >
            {word}
        </span>
    );
};

export default VocabWord;
