
import React, { useState, useCallback } from 'react';
import type { ModalState } from './types';
import { getWordDefinition } from './services/geminiService';
import DefinitionModal from './components/DefinitionModal';
import VocabWord from './components/VocabWord';

const App: React.FC = () => {
    const [modalState, setModalState] = useState<ModalState>({
        isOpen: false,
        word: null,
        definition: null,
        sentence: null,
        isLoading: false,
        error: null,
    });

    const handleWordClick = useCallback(async (word: string) => {
        setModalState({
            isOpen: true,
            word,
            definition: null,
            sentence: null,
            isLoading: true,
            error: null,
        });

        try {
            const result = await getWordDefinition(word);
            setModalState({
                isOpen: true,
                word,
                definition: result.definition,
                sentence: result.sentence,
                isLoading: false,
                error: null,
            });
        } catch (err) {
            console.error(err);
            setModalState({
                isOpen: true,
                word,
                definition: null,
                sentence: null,
                isLoading: false,
                error: 'Kon de definitie niet ophalen. Probeer het later opnieuw.',
            });
        }
    }, []);

    const handleCloseModal = useCallback(() => {
        setModalState({
            isOpen: false,
            word: null,
            definition: null,
            sentence: null,
            isLoading: false,
            error: null,
        });
    }, []);

    return (
        <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white w-full max-w-3xl rounded-xl shadow-lg p-6 md:p-10">
                <header className="text-center mb-6">
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-800">Het Mysterie van de Verdwijnende Fietsbel</h1>
                    <p className="text-slate-500 mt-2">Klik op de <span className="font-bold text-blue-600">onderstreepte</span> woorden om de betekenis te leren.</p>
                </header>

                <main className="text-slate-700 text-lg leading-relaxed space-y-4">
                    <p>
                        Meneer De Wit was in paniek. Zijn glimmende fietsbel was weg! Hij besloot de situatie te
                        <VocabWord word="analyseren" onClick={handleWordClick} />.
                        Wie had een reden om zijn bel te stelen? Hij bekeek de camerabeelden van de school.
                    </p>
                    <p>
                        Op de beelden was vaag iets te zien. <VocabWord word="Desondanks" onClick={handleWordClick} /> de slechte beeldkwaliteit, zag hij een snelle beweging bij zijn fiets.
                        De <VocabWord word="oorzaak" onClick={handleWordClick} /> van de verdwijning moest op die beelden staan.
                        Hij zag een leerling, genaamd Stijn, langslopen. Was Stijn de dader? Meneer De Wit wilde niet te snel een
                        <VocabWord word="conclusie" onClick={handleWordClick} /> trekken.
                    </p>
                    <p>
                        <VocabWord word="Echter" onClick={handleWordClick} />, Stijn had zelf een gloednieuwe fietsbel. Het was dus niet logisch dat hij er een zou stelen.
                        Meneer De Wit zocht naar informatie die <VocabWord word="relevant" onClick={handleWordClick} /> was voor de zaak.
                        Toen zag hij het: een ekster vloog weg met iets glimmends. <VocabWord word="Bovendien" onClick={handleWordClick} /> was er op het dak een nest vol glinsterende spullen.
                    </p>
                    <p>
                        Het <VocabWord word="gevolg" onClick={handleWordClick} /> van zijn onderzoek was duidelijk: geen diefstal, maar een vogel met een dure smaak.
                        Om het verhaal aan de directeur te <VocabWord word="illustreren" onClick={handleWordClick} />, maakte hij een foto van het nest.
                        <VocabWord word="Uiteindelijk" onClick={handleWordClick} /> kreeg hij zijn fietsbel terug en was het mysterie opgelost.
                    </p>
                </main>
            </div>

            {modalState.isOpen && (
                <DefinitionModal
                    word={modalState.word}
                    definition={modalState.definition}
                    sentence={modalState.sentence}
                    isLoading={modalState.isLoading}
                    error={modalState.error}
                    onClose={handleCloseModal}
                />
            )}
        </div>
    );
};

export default App;
