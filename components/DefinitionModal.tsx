
import React, { useEffect, useRef } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface DefinitionModalProps {
    word: string | null;
    definition: string | null;
    sentence: string | null;
    isLoading: boolean;
    error: string | null;
    onClose: () => void;
}

const DefinitionModal: React.FC<DefinitionModalProps> = ({ word, definition, sentence, isLoading, error, onClose }) => {
    const modalContentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    useEffect(() => {
      const timer = setTimeout(() => {
        if (modalContentRef.current) {
          modalContentRef.current.classList.remove('scale-95', 'opacity-0');
          modalContentRef.current.classList.add('scale-100', 'opacity-100');
        }
      }, 10);
      return () => clearTimeout(timer);
    }, []);


    const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50"
            onClick={handleOverlayClick}
        >
            <div 
                ref={modalContentRef}
                className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full transform transition-all duration-200 scale-95 opacity-0"
            >
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center min-h-[200px]">
                         <LoadingSpinner />
                         <p className="text-slate-500 mt-4">Definitie ophalen voor "{word}"...</p>
                    </div>
                ) : error ? (
                    <div>
                        <h2 className="text-3xl font-bold text-red-600 mb-3">Fout</h2>
                        <p className="text-slate-600 text-lg">{error}</p>
                    </div>
                ) : (
                    <>
                        <h2 className="text-3xl font-bold text-slate-800 mb-3 capitalize">{word}</h2>
                        <p className="text-slate-600 text-lg">{definition}</p>
                        <div className="mt-4 pt-4 border-t border-slate-200">
                            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Voorbeeldzin</h3>
                            <p className="text-slate-600 text-lg italic mt-1">{sentence}</p>
                        </div>
                    </>
                )}
                <button 
                    onClick={onClose}
                    className="mt-6 w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                >
                    {error ? 'Sluiten' : 'Begrepen!'}
                </button>
            </div>
        </div>
    );
};

export default DefinitionModal;
