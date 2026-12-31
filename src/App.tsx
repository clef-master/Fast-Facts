import { Fragment, useState } from 'react'
import './App.css'
import { generateBoard } from './utils/gamelogic';
import type { GameBoard, Letter } from './types';

type AnswersState = Record<number, Partial<Record<Letter, string>>>;

function App() {
    const [board, setBoard] = useState<GameBoard>(() => generateBoard());
    const [answers, setAnswers] = useState<AnswersState>({});

    const handleInputChange = (categoryId: number, letter: Letter, value: string) => {
        setAnswers((prev) => ({
            ...prev,
            [categoryId]: {
                ...prev[categoryId],
                [letter]: value,
            },
        }));
    };

    const handleNewBoard = () => {
        setBoard(generateBoard());
        setAnswers({});
    };

    return (
        <div style={{ maxWidth: '850px', margin: '0 auto', padding: '1rem' }}>

        {/* 6 columns: 1 for category names + 5 for letters */}
        <div
            style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr repeat(5, 1fr)',
            gap: '8px',
            alignItems: 'center',
            }}
        >
            {/* Top-left empty cell */}
            <div />

            {/* Letter headers */}
            {board.letters.map((letter) => (
            <div key={letter} style={{ textAlign: 'center', fontWeight: 'bold' }}>
                {letter}
            </div>
            ))}

            {/* Category rows + text inputs */}
            {board.categories.map((category) => (
            <Fragment key={category.id}>
                <div style={{ fontWeight: 600 }}>{category.name}</div>

                {board.letters.map((letter) => (
                <input
                    key={`${category.id}-${letter}`}
                    type="text"
                    placeholder={`${letter}...`}
                    value={answers[category.id]?.[letter] ?? ''}
                    onChange={(e) => handleInputChange(category.id, letter, e.target.value)}
                    style={{ width: '100%', padding: '0.4rem', boxSizing: 'border-box' }}
                />
                ))}
            </Fragment>
            ))}
             <button onClick={handleNewBoard} style={{ marginBottom: '1rem' }}>
            New Board
            </button>
        </div>
        </div>
    );
}

export default App
