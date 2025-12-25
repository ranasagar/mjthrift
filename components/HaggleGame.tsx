
import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, Dice5, HelpCircle, Trophy, Zap, Target, Smile, Hash, Image as ImageIcon, TrendingDown, Eraser } from 'lucide-react';
import { HaggleGameType } from '../types';

interface HaggleGameProps {
  onComplete: (discountPercent: number) => void;
  onClose: () => void;
}

const GAMES = [
  { id: HaggleGameType.SPIN_WHEEL, name: 'Spin Wheel', icon: Zap, color: 'text-neon-pink' },
  { id: HaggleGameType.LUDO_ROLL, name: 'Ludo Duel', icon: Dice5, color: 'text-neon-blue' },
  { id: HaggleGameType.SCRATCH_OFF, name: 'Scratch Off', icon: Eraser, color: 'text-gray-600 dark:text-gray-200' },
  { id: HaggleGameType.CARD_FLIP, name: 'Card Flip', icon: Trophy, color: 'text-purple-500' },
  { id: HaggleGameType.QUIZ_DUEL, name: 'Quiz Duel', icon: HelpCircle, color: 'text-yellow-500 dark:text-neon-yellow' },
  { id: HaggleGameType.TAP_BATTLE, name: 'Tap Battle', icon: Target, color: 'text-orange-500' },
  { id: HaggleGameType.EMOJI_BATTLE, name: 'Emoji War', icon: Smile, color: 'text-neon-green' },
  { id: HaggleGameType.GUESS_NUMBER, name: 'Guess #', icon: Hash, color: 'text-red-500 dark:text-red-400' },
  { id: HaggleGameType.REVERSE_AUCTION, name: 'Rev. Auction', icon: TrendingDown, color: 'text-pink-500 dark:text-pink-400' },
  { id: HaggleGameType.MEME_BATTLE, name: 'Meme War', icon: ImageIcon, color: 'text-blue-500 dark:text-blue-400' },
];

const HaggleGame: React.FC<HaggleGameProps> = ({ onComplete, onClose }) => {
  const [selectedGame, setSelectedGame] = useState<HaggleGameType | null>(null);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-white dark:bg-gray-900/90 border border-gray-200 dark:border-white/10 rounded-3xl p-6 relative overflow-hidden shadow-2xl shadow-neon-purple/20 max-h-[90vh] overflow-y-auto hide-scrollbar transition-colors">
        
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-neon-pink/10 blur-[80px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-blue/10 blur-[80px] rounded-full pointer-events-none" />

        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black dark:hover:text-white z-20">✕</button>

        {!selectedGame ? (
          <GameSelector onSelect={setSelectedGame} />
        ) : (
          <ActiveGame gameType={selectedGame} onComplete={onComplete} />
        )}

      </div>
    </div>
  );
};

// --- Sub-Components ---

const GameSelector: React.FC<{ onSelect: (g: HaggleGameType) => void }> = ({ onSelect }) => (
  <div className="relative z-10">
    <div className="text-center mb-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Select a Challenge</h2>
      <p className="text-xs text-gray-500">Win a game to unlock huge discounts!</p>
    </div>
    
    <div className="grid grid-cols-2 gap-3">
      {GAMES.map((game) => (
        <button
          key={game.id}
          onClick={() => onSelect(game.id)}
          className="flex flex-col items-center justify-center p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 hover:border-neon-purple dark:hover:border-neon-purple/50 transition-all group active:scale-95"
        >
          <game.icon size={28} className={`mb-2 ${game.color} group-hover:scale-110 transition-transform`} />
          <span className="text-xs font-bold text-gray-700 dark:text-gray-200">{game.name}</span>
        </button>
      ))}
    </div>
    
    <div className="mt-6 p-3 rounded-xl bg-purple-50 dark:bg-neon-purple/10 border border-purple-200 dark:border-neon-purple/30 text-[10px] text-center text-purple-700 dark:text-gray-300">
      ⚠️ Games are fair & verified by Milijuli FairPlay™
    </div>
  </div>
);

const ActiveGame: React.FC<{ gameType: HaggleGameType, onComplete: (d: number) => void }> = ({ gameType, onComplete }) => {
  switch (gameType) {
    case HaggleGameType.SPIN_WHEEL: return <SpinWheelGame onComplete={onComplete} />;
    case HaggleGameType.LUDO_ROLL: return <LudoGame onComplete={onComplete} />;
    case HaggleGameType.SCRATCH_OFF: return <ScratchOffGame onComplete={onComplete} />;
    case HaggleGameType.CARD_FLIP: return <CardFlipGame onComplete={onComplete} />;
    case HaggleGameType.QUIZ_DUEL: return <QuizGame onComplete={onComplete} />;
    case HaggleGameType.TAP_BATTLE: return <TapBattleGame onComplete={onComplete} />;
    case HaggleGameType.EMOJI_BATTLE: return <EmojiBattleGame onComplete={onComplete} />;
    case HaggleGameType.GUESS_NUMBER: return <GuessNumberGame onComplete={onComplete} />;
    case HaggleGameType.TRUTH_DARE: return <TruthDareGame onComplete={onComplete} />;
    case HaggleGameType.MEME_BATTLE: return <MemeBattleGame onComplete={onComplete} />;
    case HaggleGameType.REVERSE_AUCTION: return <ReverseAuctionGame onComplete={onComplete} />;
    default: return <div>Game Loading Error</div>;
  }
};

// 1. Spin Wheel
const SpinWheelGame: React.FC<{ onComplete: (d: number) => void }> = ({ onComplete }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<number | null>(null);
  const segments = [0, 5, 10, 0, 15, 5, 20, 0]; 

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    const randomSpins = 360 * (5 + Math.floor(Math.random() * 5));
    const randomSegment = Math.floor(Math.random() * segments.length);
    const segmentAngle = 360 / segments.length;
    const finalRotation = randomSpins + (randomSegment * segmentAngle);

    setRotation(finalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const winningValue = segments[segments.length - (randomSegment % segments.length) - 1]; // Fixed index calc
      setResult(winningValue);
    }, 3000);
  };

  return (
    <div className="text-center relative z-10">
      <h3 className="text-lg font-bold text-neon-pink mb-6 animate-pulse">Spin for Discount</h3>
      <div className="relative w-56 h-56 mx-auto mb-8">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-3 z-20 text-gray-900 dark:text-white drop-shadow-lg"><ArrowDown size={32} fill="currentColor" /></div>
        <div className="w-full h-full rounded-full border-4 border-gray-200 dark:border-white/20 relative transition-transform duration-[3000ms] cubic-bezier(0.1, 0, 0.2, 1)"
          style={{ transform: `rotate(${rotation}deg)`, background: 'conic-gradient(#ff00ff 0% 12.5%, #111 12.5% 25%, #00ffff 25% 37.5%, #111 37.5% 50%, #bf00ff 50% 62.5%, #111 62.5% 75%, #39ff14 75% 87.5%, #111 87.5% 100%)' }}>
        </div>
      </div>
      {result === null ? (
        <button onClick={spin} disabled={isSpinning} className="w-full py-4 rounded-xl bg-neon-pink text-black font-bold uppercase tracking-widest hover:scale-105 transition-transform">{isSpinning ? 'Rolling...' : 'SPIN'}</button>
      ) : (
        <div className="animate-bounce-fast">
           <p className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{result > 0 ? `🎉 ${result}% OFF` : '😢 Try Again'}</p>
           <button onClick={() => onComplete(result)} className="w-full py-3 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl">Claim</button>
        </div>
      )}
    </div>
  );
};

// 2. Ludo Duel
const LudoGame: React.FC<{ onComplete: (d: number) => void }> = ({ onComplete }) => {
  const [userRoll, setUserRoll] = useState<number | null>(null);
  const [botRoll, setBotRoll] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);

  const roll = () => {
    setRolling(true);
    setTimeout(() => {
      const u = Math.floor(Math.random() * 6) + 1;
      const b = Math.floor(Math.random() * 6) + 1;
      setUserRoll(u);
      setBotRoll(b);
      setRolling(false);
    }, 1500);
  };

  return (
    <div className="text-center relative z-10">
      <h3 className="text-lg font-bold text-neon-blue mb-6">High Roll Wins!</h3>
      <div className="flex justify-center gap-8 mb-8">
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-2">You</p>
          <div className="w-20 h-20 bg-gray-100 dark:bg-white/10 rounded-2xl flex items-center justify-center border border-neon-blue/30 text-gray-900 dark:text-white">
             {rolling ? <Dice5 className="animate-spin" /> : <span className="text-3xl font-bold">{userRoll ?? '?'}</span>}
          </div>
        </div>
        <div className="flex items-center text-xl font-bold text-gray-400">VS</div>
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-2">Vendor</p>
          <div className="w-20 h-20 bg-gray-100 dark:bg-white/10 rounded-2xl flex items-center justify-center border border-red-500/30 text-gray-900 dark:text-white">
             {rolling ? <Dice5 className="animate-spin" /> : <span className="text-3xl font-bold">{botRoll ?? '?'}</span>}
          </div>
        </div>
      </div>
      {!userRoll ? (
        <button onClick={roll} disabled={rolling} className="w-full py-4 rounded-xl bg-neon-blue text-black font-bold uppercase tracking-widest">{rolling ? 'Rolling...' : 'ROLL DICE'}</button>
      ) : (
        <button onClick={() => onComplete(userRoll > (botRoll || 0) ? 15 : (userRoll === botRoll ? 5 : 0))} className="w-full py-3 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl">Continue</button>
      )}
    </div>
  );
}

// 3. Scratch Off Game (New)
const ScratchOffGame: React.FC<{ onComplete: (d: number) => void }> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [prize] = useState(() => Math.random() > 0.5 ? 20 : 10);
  const [revealed, setRevealed] = useState(false);
  const [scratchedPercent, setScratchedPercent] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill with silver overlay
    ctx.fillStyle = '#C0C0C0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add text "SCRATCH HERE"
    ctx.fillStyle = '#666';
    ctx.font = '20px Arial';
    ctx.fillText('SCRATCH ME', 80, 110);

    const checkReveal = () => {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let transparent = 0;
      for (let i = 0; i < imageData.data.length; i += 4) {
        if (imageData.data[i + 3] === 0) transparent++;
      }
      const percent = (transparent / (imageData.data.length / 4)) * 100;
      setScratchedPercent(percent);
      if (percent > 40 && !revealed) {
        setRevealed(true);
      }
    };

    const handleScratch = (e: any) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX || e.touches?.[0].clientX) - rect.left;
      const y = (e.clientY || e.touches?.[0].clientY) - rect.top;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 15, 0, 2 * Math.PI);
      ctx.fill();
      
      checkReveal();
    };

    canvas.addEventListener('mousemove', handleScratch);
    canvas.addEventListener('touchmove', handleScratch);
    
    return () => {
      canvas.removeEventListener('mousemove', handleScratch);
      canvas.removeEventListener('touchmove', handleScratch);
    };
  }, [revealed]);

  return (
    <div className="text-center relative z-10 select-none">
       <h3 className="text-lg font-bold text-gray-700 dark:text-gray-200 mb-6">Scratch & Win</h3>
       <div className="relative w-[300px] h-[200px] mx-auto mb-6 rounded-xl overflow-hidden bg-white text-black flex items-center justify-center border border-gray-200 shadow-lg">
          <div className="absolute inset-0 flex items-center justify-center">
             <span className="text-5xl font-black text-neon-pink">{prize}% OFF</span>
          </div>
          <canvas 
            ref={canvasRef} 
            width={300} 
            height={200} 
            className={`absolute inset-0 cursor-crosshair transition-opacity duration-1000 ${revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          />
       </div>
       
       {revealed ? (
         <div className="animate-in fade-in zoom-in">
            <p className="text-xl font-bold mb-4 text-gray-900 dark:text-white">You Revealed {prize}%!</p>
            <button onClick={() => onComplete(prize)} className="w-full py-3 bg-neon-green text-black font-bold rounded-xl">Claim Prize</button>
         </div>
       ) : (
         <p className="text-xs text-gray-500">Scratch the card above...</p>
       )}
    </div>
  );
};


// 4. Card Flip
const CardFlipGame: React.FC<{ onComplete: (d: number) => void }> = ({ onComplete }) => {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);
  const [rewards] = useState(() => [0, 5, 10].sort(() => Math.random() - 0.5));

  return (
    <div className="text-center relative z-10">
      <h3 className="text-lg font-bold text-purple-600 dark:text-purple-400 mb-6">Pick a Card</h3>
      <div className="flex justify-center gap-3 mb-8">
        {[0, 1, 2].map((i) => (
          <button key={i} onClick={() => setFlippedIndex(i)} disabled={flippedIndex !== null}
            className={`w-24 h-32 rounded-xl border transition-all duration-500 transform perspective-1000 ${flippedIndex === i ? 'rotate-y-180 bg-white text-black border-white' : 'bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900 dark:to-black border-purple-300 dark:border-purple-500/50 hover:scale-105'}`}>
            {flippedIndex === i ? <div className="h-full flex flex-col items-center justify-center animate-in zoom-in"><span className="text-2xl font-bold">{rewards[i]}%</span></div> : <div className="h-full flex items-center justify-center text-purple-500/50"><Trophy size={32} /></div>}
          </button>
        ))}
      </div>
      {flippedIndex !== null && <button onClick={() => onComplete(rewards[flippedIndex])} className="w-full py-3 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl">Claim & Continue</button>}
    </div>
  );
};

// 5. Quiz Duel
const QuizGame: React.FC<{ onComplete: (d: number) => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const questions = [
    { q: "What's the capital of Nepal?", options: ["Pokhara", "Kathmandu", "Lalitpur"], ans: 1 },
    { q: "Which is a popular Nepali slang?", options: ["Bro", "Yar", "Both"], ans: 2 },
    { q: "Milijuli means?", options: ["Together", "Alone", "Shopping"], ans: 0 }
  ];
  const handleAnswer = (idx: number) => {
    if (idx === questions[step].ans) setScore(s => s + 1);
    if (step < 2) setStep(s => s + 1);
    else setFinished(true);
  };
  if (finished) return <button onClick={() => onComplete(score === 3 ? 15 : (score === 2 ? 10 : 0))} className="w-full py-3 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl">Collect {score === 3 ? 15 : (score === 2 ? 10 : 0)}%</button>;
  return (
    <div className="text-center relative z-10">
      <h3 className="text-lg font-bold text-yellow-600 dark:text-neon-yellow mb-2">Pop Culture Quiz</h3>
      <p className="text-lg font-medium text-gray-900 dark:text-white mb-8">{questions[step].q}</p>
      <div className="space-y-3">{questions[step].options.map((opt, i) => <button key={i} onClick={() => handleAnswer(i)} className="w-full p-4 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-neon-yellow hover:text-black transition-all text-sm text-gray-900 dark:text-white">{opt}</button>)}</div>
    </div>
  );
};

// 6. Tap Battle
const TapBattleGame: React.FC<{ onComplete: (d: number) => void }> = ({ onComplete }) => {
  const [taps, setTaps] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const [active, setActive] = useState(false);
  const [finished, setFinished] = useState(false);
  useEffect(() => {
    if (active && timeLeft > 0) { const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000); return () => clearTimeout(timer); }
    else if (active && timeLeft === 0) { setFinished(true); setActive(false); }
  }, [active, timeLeft]);
  if (finished) return <button onClick={() => onComplete(taps >= 20 ? 10 : 0)} className="w-full py-3 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl">{taps >= 20 ? 'Won 10%!' : 'Too Slow'}</button>;
  return (
    <div className="text-center relative z-10">
      <h3 className="text-lg font-bold text-orange-500 mb-6">Tap Fast! (Goal: 20)</h3>
      <button onClick={() => { if(!active) setActive(true); setTaps(t => t+1); }} className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-500 to-red-600 border-4 border-white/20 flex items-center justify-center mx-auto active:scale-90 transition-transform"><span className="text-4xl font-bold text-white">{taps}</span></button>
    </div>
  );
};

// 7. Emoji Battle (Find the odd one out)
const EmojiBattleGame: React.FC<{ onComplete: (d: number) => void }> = ({ onComplete }) => {
  const [grid, setGrid] = useState<string[]>([]);
  const [target, setTarget] = useState<number>(0);
  const [level, setLevel] = useState(1);
  const emojis = ['😂', '😎', '🔥', '💀', '🤡', '👀', '👟'];

  const initLevel = () => {
    const mainEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    const oddEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    if (mainEmoji === oddEmoji) return initLevel();
    
    const size = level === 1 ? 4 : (level === 2 ? 9 : 16);
    const newGrid = Array(size).fill(mainEmoji);
    const oddIndex = Math.floor(Math.random() * size);
    newGrid[oddIndex] = oddEmoji;
    
    setGrid(newGrid);
    setTarget(oddIndex);
  };

  useEffect(() => initLevel(), [level]);

  const handleClick = (index: number) => {
    if (index === target) {
      if (level < 3) setLevel(l => l + 1);
      else onComplete(15);
    } else {
      onComplete(0); // Fail
    }
  };

  return (
    <div className="text-center">
      <h3 className="text-lg font-bold text-neon-green mb-4">Find the Odd Emoji!</h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Level {level}/3</p>
      <div className={`grid gap-2 mx-auto ${level === 1 ? 'grid-cols-2 w-32' : (level === 2 ? 'grid-cols-3 w-48' : 'grid-cols-4 w-64')}`}>
        {grid.map((e, i) => (
          <button key={i} onClick={() => handleClick(i)} className="aspect-square bg-gray-100 dark:bg-white/5 rounded-lg text-2xl hover:bg-gray-200 dark:hover:bg-white/20 flex items-center justify-center">{e}</button>
        ))}
      </div>
    </div>
  );
};

// 8. Guess Number (High/Low)
const GuessNumberGame: React.FC<{ onComplete: (d: number) => void }> = ({ onComplete }) => {
  const [secret] = useState(() => Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState('');
  const [msg, setMsg] = useState('Guess 1-100');
  const [tries, setTries] = useState(5);

  const handleGuess = () => {
    const g = parseInt(guess);
    if (isNaN(g)) return;
    if (g === secret) onComplete(20);
    else {
      setMsg(g < secret ? 'Too Low! 🔼' : 'Too High! 🔽');
      setTries(t => t - 1);
      setGuess('');
      if (tries - 1 === 0) onComplete(0);
    }
  };

  return (
    <div className="text-center">
      <h3 className="text-lg font-bold text-red-500 dark:text-red-400 mb-4">Crack the Code</h3>
      <p className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{msg}</p>
      <p className="text-xs text-gray-500 mb-6">{tries} attempts left</p>
      <input type="number" value={guess} onChange={e => setGuess(e.target.value)} className="bg-gray-100 dark:bg-black border border-gray-300 dark:border-white/20 rounded-xl px-4 py-2 text-center text-gray-900 dark:text-white w-24 text-2xl mb-4 focus:border-red-500 outline-none" autoFocus />
      <button onClick={handleGuess} className="w-full py-3 bg-red-500 text-white font-bold rounded-xl">Submit</button>
    </div>
  );
};

// 9. Truth or Dare
const TruthDareGame: React.FC<{ onComplete: (d: number) => void }> = ({ onComplete }) => {
  const [mode, setMode] = useState<'TRUTH' | 'DARE' | null>(null);

  const truths = ["What's the most expensive thing you regret buying?", "Have you ever ghosted a seller?", "Do you wear fake brands?"];
  const dares = ["Double tap the like button 10 times!", "Share this app link (simulated)", "Promise to rate 5 stars"];
  const [question, setQuestion] = useState('');

  const pick = (m: 'TRUTH' | 'DARE') => {
    setMode(m);
    setQuestion(m === 'TRUTH' ? truths[Math.floor(Math.random() * truths.length)] : dares[Math.floor(Math.random() * dares.length)]);
  };

  if (!mode) return (
    <div className="text-center space-y-4">
       <h3 className="text-lg font-bold text-gray-700 dark:text-gray-200">Truth or Dare?</h3>
       <button onClick={() => pick('TRUTH')} className="w-full py-4 bg-blue-500/10 dark:bg-blue-500/20 text-blue-500 dark:text-blue-400 border border-blue-500/50 rounded-xl font-bold hover:bg-blue-500/20">TRUTH</button>
       <button onClick={() => pick('DARE')} className="w-full py-4 bg-red-500/10 dark:bg-red-500/20 text-red-500 dark:text-red-400 border border-red-500/50 rounded-xl font-bold hover:bg-red-500/20">DARE</button>
    </div>
  );

  return (
    <div className="text-center">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{mode}</h3>
      <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 px-4">"{question}"</p>
      <button onClick={() => onComplete(10)} className="w-full py-3 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl">{mode === 'TRUTH' ? 'I Answered' : 'Dare Done!'}</button>
    </div>
  );
};

// 10. Meme Battle
const MemeBattleGame: React.FC<{ onComplete: (d: number) => void }> = ({ onComplete }) => {
  const memes = [
    "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=200&h=200&fit=crop", // Batman
    "https://images.unsplash.com/photo-1580477667995-2b94f01c9516?w=200&h=200&fit=crop", // Doge
    "https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=200&h=200&fit=crop"  // Cat
  ];

  const choose = () => {
    // RNG win logic
    const win = Math.random() > 0.3;
    onComplete(win ? 12 : 5);
  };

  return (
    <div className="text-center">
      <h3 className="text-lg font-bold text-blue-500 dark:text-blue-400 mb-4">Choose the Dankest Meme</h3>
      <div className="flex gap-2 justify-center mb-6">
        {memes.map((m, i) => (
           <img key={i} src={m} onClick={choose} className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:scale-110 transition-transform border border-gray-200 dark:border-white/10" />
        ))}
      </div>
      <p className="text-xs text-gray-500">Bot judges your taste...</p>
    </div>
  );
};

// 11. Reverse Auction
const ReverseAuctionGame: React.FC<{ onComplete: (d: number) => void }> = ({ onComplete }) => {
  const [discount, setDiscount] = useState(25);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (active) {
      const timer = setInterval(() => {
        setDiscount(d => {
          if (d <= 5) {
            setActive(false);
            clearInterval(timer);
            return 0;
          }
          return d - 1;
        });
      }, 200);
      return () => clearInterval(timer);
    }
  }, [active]);

  if (!active && discount === 0) return <div className="text-center"><p className="text-xl mb-4 text-red-500">Too Slow!</p><button onClick={() => onComplete(0)} className="px-6 py-2 bg-gray-100 text-black rounded-lg">Exit</button></div>;

  return (
    <div className="text-center">
       <h3 className="text-lg font-bold text-pink-500 dark:text-pink-400 mb-2">Freeze the Discount!</h3>
       <p className="text-xs text-gray-500 dark:text-gray-400 mb-8">It drops every millisecond</p>
       <div className="text-6xl font-black text-gray-900 dark:text-white mb-8">{discount}%</div>
       <button onClick={() => { setActive(false); onComplete(discount); }} className="w-full py-4 bg-pink-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(236,72,153,0.5)]">FREEZE!</button>
    </div>
  );
};

export default HaggleGame;
