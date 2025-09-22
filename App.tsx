import React, { useState, useEffect, useMemo } from 'react';
import GameBoard from './components/GameBoard';
import Shooter from './components/Shooter';
import Modal from './components/Modal';
import Confetti from './components/Confetti';
import ThemeModal from './components/ThemeModal';
import { useGameLogic } from './hooks/useGameLogic';
import { GAME_WIDTH, GAME_HEIGHT } from './constants';
import { useTheme } from './contexts/ThemeContext';

const App: React.FC = () => {
    const [isMuted, setIsMuted] = useState(false);
    const { currentTheme } = useTheme();
    const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);

    // --- Audio Asset Management ---
    // Centralize all Audio objects here to create them only once and unlock them on user interaction.
    const [music] = useState(() => {
        const audio = new Audio('https://cdn.pixabay.com/audio/2024/05/08/audio_7326c21e73.mp3');
        audio.loop = true;
        audio.volume = 0.2;
        return audio;
    });
    const [shootSound] = useState(() => {
        const audio = new Audio('https://cdn.pixabay.com/audio/2022/03/24/audio_7562f5bf30.mp3');
        audio.volume = 0.5;
        return audio;
    });
    const [popSound] = useState(() => {
        const audio = new Audio('https://cdn.pixabay.com/audio/2022/03/15/audio_2311060b94.mp3');
        audio.volume = 0.5;
        return audio;
    });
     const [specialSound] = useState(() => {
        const audio = new Audio('https://cdn.pixabay.com/audio/2022/03/15/audio_514806a662.mp3');
        audio.volume = 1.0;
        return audio;
    });
    const [winSound] = useState(() => new Audio('https://cdn.pixabay.com/audio/2022/11/17/audio_8217cbf01e.mp3'));
    const [loseSound] = useState(() => new Audio('https://cdn.pixabay.com/audio/2022/03/16/audio_1c521d8b1e.mp3'));

    const gameSounds = useMemo(() => ({
        pop: popSound,
        special: specialSound,
        win: winSound,
        lose: loseSound,
    }), [popSound, specialSound, winSound, loseSound]);

    const {
        gameState,
        bubbles,
        currentBubble,
        nextBubble,
        shotsLeft,
        score,
        currentLevel,
        snapBubble,
        setShotsLeft,
        loadLevel,
        nextLevel,
        restartGame,
    } = useGameLogic({ isMuted, sounds: gameSounds });

    
    useEffect(() => {
        if (gameState === 'playing' && !isMuted) {
            music.play().catch(e => console.error("Error playing music:", e));
        } else {
            music.pause();
        }
    }, [gameState, isMuted, music]);

    const handleShoot = (projectile: any) => {
        snapBubble(projectile);
    };
    
    const handleShotFired = () => {
        if (!isMuted) {
            shootSound.currentTime = 0;
            shootSound.play().catch(e => console.error("Error playing shoot sound:", e));
        }
        setShotsLeft(s => s - 1);
    }
    
    // This function is crucial for unlocking audio on browsers with strict autoplay policies.
    const initAudioAndStartGame = () => {
        const allSounds = [music, shootSound, popSound, specialSound, winSound, loseSound];
        // Play and immediately pause each sound to signal to the browser that the user has interacted.
        allSounds.forEach(sound => {
            sound.play().then(() => sound.pause()).catch(() => {});
        });
        loadLevel(0);
    };

    const StartScreen = () => (
      <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-40 text-white">
        <h1 className="text-6xl font-bold mb-4 text-yellow-300 drop-shadow-lg">Bubble Pop</h1>
        <h2 className="text-3xl font-bold mb-8 text-indigo-300 drop-shadow">Adventure</h2>
        <button
          onClick={initAudioAndStartGame}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-2xl transition-transform transform hover:scale-105 shadow-lg"
        >
          Start Game
        </button>
      </div>
    );

    return (
        <div className={`min-h-screen ${currentTheme.background} flex flex-col items-center justify-center p-4 font-sans transition-colors duration-500`}>
            <div className="w-full max-w-4xl flex items-start justify-center gap-8">
                {/* Game Info Panel */}
                <div className="text-white bg-black/30 backdrop-blur-sm p-6 rounded-lg shadow-lg border-2 border-indigo-400 w-48 flex-shrink-0">
                    <h2 className="text-2xl font-bold mb-4 text-yellow-300 text-center">INFO</h2>
                    <div className="space-y-3 text-lg">
                        <div><span className="font-semibold text-indigo-300">Level:</span> {currentLevel?.level || 1}</div>
                        <div><span className="font-semibold text-indigo-300">Score:</span> {score}</div>
                        <div><span className="font-semibold text-indigo-300">Shots:</span> {shotsLeft}</div>
                    </div>
                     <div className="mt-4 space-y-2">
                        <button
                            onClick={() => setIsThemeModalOpen(true)}
                            className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center gap-2"
                            aria-label="Change theme"
                        >
                            🎨 <span>Themes</span>
                        </button>
                         <button
                            onClick={() => setIsMuted(!isMuted)}
                            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center gap-2"
                            aria-label={isMuted ? 'Unmute sounds' : 'Mute sounds'}
                        >
                            {isMuted ? '🔇' : '🔊'}
                            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
                        </button>
                    </div>
                </div>

                {/* Game Area */}
                <div style={{ width: GAME_WIDTH, height: GAME_HEIGHT }} className="relative">
                    <GameBoard bubbles={bubbles}>
                        {gameState === 'playing' && (
                          <Shooter 
                            currentBubble={currentBubble} 
                            nextBubble={nextBubble}
                            bubbles={bubbles}
                            onShoot={handleShoot}
                            onShotFired={handleShotFired}
                            disabled={gameState !== 'playing'}
                          />
                        )}
                    </GameBoard>
                    
                    {gameState === 'start' && <StartScreen />}

                    <Confetti isActive={gameState === 'won'} width={GAME_WIDTH} height={GAME_HEIGHT} />

                    <ThemeModal isOpen={isThemeModalOpen} onClose={() => setIsThemeModalOpen(false)} />

                    <Modal title="Level Complete!" isOpen={gameState === 'won' && currentLevel?.level < 5}>
                        <p className="mb-2">Your Score: {score}</p>
                        <p className="mb-6">Awesome job! Ready for the next challenge?</p>
                        <button onClick={nextLevel} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full transition-transform transform hover:scale-105 shadow-lg">
                            Next Level
                        </button>
                    </Modal>

                    <Modal title="You Won!" isOpen={gameState === 'won' && currentLevel?.level === 5}>
                        <p className="mb-2">Your Final Score: {score}</p>
                        <p className="mb-6">You've completed all the levels! Congratulations!</p>
                        <button onClick={restartGame} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full transition-transform transform hover:scale-105 shadow-lg">
                            Play Again
                        </button>
                    </Modal>

                    <Modal title="Game Over" isOpen={gameState === 'lost'}>
                        <p className="mb-2">Your final score: {score}</p>
                        <p className="mb-6">Don't worry, you can try again!</p>
                        <button onClick={restartGame} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-full transition-transform transform hover:scale-105 shadow-lg">
                            Retry
                        </button>
                    </Modal>
                </div>
            </div>
        </div>
    );
};

export default App;