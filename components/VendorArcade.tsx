
import React, { useState, useEffect, useRef } from 'react';
import { Gift, Ticket, Zap, X, Sparkles, Package, RotateCw, ArrowDown, Crown, Volume2, VolumeX, Frown } from 'lucide-react';
import { VendorGame, GameReward, GameRewardType } from '../types';

interface VendorArcadeProps {
  game: VendorGame;
  userTokens: number;
  onPlay: (gameId: string) => void;
  onClose: () => void;
  lastWin: GameReward | 'LOSS' | null;
}

const VendorArcade: React.FC<VendorArcadeProps> = ({ game, userTokens, onPlay, onClose, lastWin }) => {
  const [machineState, setMachineState] = useState<'IDLE' | 'SPINNING' | 'STOPPED' | 'WIN' | 'LOSE'>('IDLE');
  const [isLeverAnimating, setIsLeverAnimating] = useState(false);
  const [selectedBox, setSelectedBox] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  // Determine Game Type
  const isMysteryBox = game.title.toLowerCase().includes('mystery') || game.title.toLowerCase().includes('box') || game.type === 'RAFFLE';
  const hasStock = game.rewards.some(r => r.stock > 0);

  // Audio Refs
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});

  useEffect(() => {
    // Initialize with reliable CDN URLs
    audioRefs.current = {
      spin: new Audio('https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/alien_hum.wav'),
      win: new Audio('https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/bonus.wav'),
      lever: new Audio('https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3'),
      stop: new Audio('https://codeskulptor-demos.commondatastorage.googleapis.com/pang/arrow.mp3'),
      lose: new Audio('https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/explosion_01.wav') // Added lose sound
    };

    // Configure loop for spin sound
    if (audioRefs.current.spin) {
        audioRefs.current.spin.loop = true;
    }

    return () => {
      Object.values(audioRefs.current).forEach((audio: HTMLAudioElement) => {
        audio.pause();
        audio.currentTime = 0;
      });
    };
  }, []);

  // Sound Helper with Error Handling
  const playSound = async (key: 'spin' | 'win' | 'lever' | 'stop' | 'lose') => {
    if (isMuted || !audioRefs.current[key]) return;
    const audio = audioRefs.current[key];
    
    try {
      audio.currentTime = 0;
      audio.volume = key === 'spin' ? 0.3 : 0.5;
      await audio.play();
    } catch (e: any) {
      // Ignore AbortError (happens when pause is called while loading/playing)
      if (e.name !== 'AbortError' && e.name !== 'NotAllowedError') {
        console.warn(`Audio play failed for ${key}:`, e.message);
      }
    }
  };

  const stopSound = (key: 'spin' | 'win') => {
    const audio = audioRefs.current[key];
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  };

  // Effect to handle WIN or LOSE state
  useEffect(() => {
    if (machineState === 'WIN' && lastWin && lastWin !== 'LOSS') {
      playSound('win');
      triggerConfetti();
    } else if (machineState === 'LOSE') {
      playSound('lose');
    }
    
    // Cleanup sounds when leaving WIN state (e.g. closing)
    return () => {
        stopSound('win');
    };
  }, [machineState, lastWin]);

  const triggerConfetti = () => {
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.backgroundColor = ['#ff00ff', '#00ffff', '#39ff14', '#ffff00'][Math.floor(Math.random() * 4)];
      confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 4000);
    }
  };

  const handleSlotSpin = () => {
    if (userTokens < game.entryCost || machineState !== 'IDLE' || !hasStock) return;
    
    // 1. Lever Pull Animation & Sound
    playSound('lever');
    setIsLeverAnimating(true);
    setTimeout(() => setIsLeverAnimating(false), 600); // Reset lever class

    // 2. Start Spinning Logic after slight delay for lever
    setTimeout(() => {
        setMachineState('SPINNING');
        playSound('spin');
        
        // Fetch Result
        onPlay(game.id);

        // 3. Stop Spin & Reveal (Show reels stopped)
        setTimeout(() => {
           stopSound('spin');
           playSound('stop');
           setMachineState('STOPPED');
           
           // 4. Show Win/Lose Screen Overlay
           setTimeout(() => {
              if (lastWin === 'LOSS') {
                 setMachineState('LOSE');
              } else {
                 setMachineState('WIN');
              }
           }, 1000); // 1s delay to see the aligned slots
        }, 3000); // 3s spin duration
    }, 300);
  };

  const handleMysteryBoxPick = (index: number) => {
     if (userTokens < game.entryCost || machineState !== 'IDLE' || !hasStock) return;
     setSelectedBox(index);
     setMachineState('SPINNING');
     playSound('lever'); // Re-use click sound
     
     // Delay processing to allow animation
     setTimeout(() => {
        onPlay(game.id);
        // Wait for result to be set, then show win/lose
        setTimeout(() => {
           if (lastWin === 'LOSS') {
              setMachineState('LOSE');
           } else {
              setMachineState('WIN');
           }
           setSelectedBox(null);
        }, 500);
     }, 1000);
  };

  // Get the icon that represents the reward to show on reels
  const getRewardIcon = () => {
      // If loss, show a X or sad face
      if (lastWin === 'LOSS') return <Frown size={40} className="text-gray-500" />;
      if (!lastWin) return <Crown size={40} className="text-yellow-400" />;
      
      switch(lastWin.type) {
          case GameRewardType.TICKET: return <Ticket size={40} className="text-neon-pink drop-shadow-[0_0_10px_rgba(255,0,255,0.8)]" />;
          case GameRewardType.COUPON: return <Zap size={40} className="text-neon-blue drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]" />;
          default: return <Gift size={40} className="text-neon-yellow drop-shadow-[0_0_10px_rgba(255,255,0,0.8)]" />;
      }
  };

  const showResultScreen = machineState === 'WIN' || machineState === 'LOSE';

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 animate-in fade-in duration-300">
       <div className="w-full max-w-md bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden relative shadow-2xl shadow-neon-purple/20 min-h-[600px] flex flex-col transition-colors">
          
          {/* Header */}
          <div className="p-4 flex justify-between items-center bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/5 z-20 relative">
             <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-100 dark:bg-neon-purple/20 rounded-lg text-purple-600 dark:text-neon-purple">
                   {isMysteryBox ? <Package size={20}/> : <Sparkles size={20} />}
                </div>
                <div>
                   <h3 className="font-bold text-gray-900 dark:text-white leading-none">{game.title}</h3>
                   <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">Win Tickets, Coupons & More!</p>
                </div>
             </div>
             <div className="flex gap-2">
                 <button onClick={() => setIsMuted(!isMuted)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full text-gray-400 hover:text-gray-900 dark:hover:text-white">
                    {isMuted ? <VolumeX size={20}/> : <Volume2 size={20}/>}
                 </button>
                 <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full text-gray-400 hover:text-gray-900 dark:hover:text-white"><X size={20}/></button>
             </div>
          </div>

          <div className="flex-1 p-6 flex flex-col items-center justify-center relative">
             {/* Background Glow - Turns Gray on Loss */}
             <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 blur-[80px] rounded-full pointer-events-none transition-colors duration-500 ${machineState === 'LOSE' ? 'bg-gray-200 dark:bg-gray-800/20' : 'bg-pink-100 dark:bg-neon-pink/10'}`} />

             {showResultScreen ? (
                // --- RESULT SCREEN ---
                <div className="text-center animate-in zoom-in duration-500 relative z-30 flex flex-col items-center w-full">
                   {machineState === 'WIN' && lastWin && lastWin !== 'LOSS' ? (
                      <>
                        <div className="w-40 h-40 mb-6 relative">
                            <div className="absolute inset-0 bg-neon-green blur-2xl opacity-20 animate-pulse rounded-full"></div>
                            <img 
                              src={lastWin.image || (lastWin.type === GameRewardType.TICKET ? "https://cdn-icons-png.flaticon.com/512/2503/2503509.png" : "https://cdn-icons-png.flaticon.com/512/616/616490.png")} 
                              className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_15px_rgba(57,255,20,0.5)] animate-bounce-fast"
                            />
                        </div>
                        <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-2 italic tracking-wider drop-shadow-lg animate-bounce">YOU WON!</h2>
                        
                        <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase mb-6 tracking-widest ${
                            lastWin.rarity === 'LEGENDARY' ? 'bg-yellow-500 text-black shadow-[0_0_20px_rgba(234,179,8,0.6)] animate-pulse' : 
                            lastWin.rarity === 'RARE' ? 'bg-purple-100 text-purple-600 dark:bg-neon-purple dark:text-white shadow-sm' : 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                        }`}>
                            {lastWin.rarity} DROP
                        </div>
                        
                        <p className="text-2xl font-bold text-neon-pink mb-2">{lastWin.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-xs mx-auto">{lastWin.description}</p>
                        
                        <div className="flex gap-3 w-full">
                            <button onClick={onClose} className="flex-1 py-4 bg-gray-100 dark:bg-white/10 rounded-2xl font-bold text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">Close</button>
                            <button onClick={onClose} className="flex-1 py-4 bg-neon-green text-black font-bold rounded-2xl hover:scale-105 transition-transform shadow-[0_0_20px_rgba(57,255,20,0.4)]">Claim Reward</button>
                        </div>
                      </>
                   ) : (
                      // LOSS SCREEN
                      <>
                        <div className="w-32 h-32 mb-6 relative flex items-center justify-center bg-gray-100 dark:bg-white/5 rounded-full border border-gray-200 dark:border-white/10">
                            <Frown size={64} className="text-gray-400 dark:text-gray-500" />
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-2 tracking-wider">No Luck!</h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-xs mx-auto">The slots didn't align this time. Don't give up!</p>
                        
                        <div className="flex gap-3 w-full">
                            <button onClick={onClose} className="flex-1 py-4 bg-gray-100 dark:bg-white/10 rounded-2xl font-bold text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">Close</button>
                            <button 
                               onClick={() => setMachineState('IDLE')} // Reset to play again
                               className="flex-1 py-4 bg-black dark:bg-white text-white dark:text-black font-bold rounded-2xl hover:scale-105 transition-transform"
                            >
                               Try Again
                            </button>
                        </div>
                      </>
                   )}
                </div>
             ) : (
                // --- GAMEPLAY SCREEN ---
                <>
                   {isMysteryBox ? (
                      // MYSTERY BOX UI
                      <div className="w-full">
                         <h3 className="text-center text-gray-900 dark:text-white font-bold mb-8 animate-pulse">Pick a Box to Open</h3>
                         <div className="flex justify-center gap-4 mb-10">
                            {[0, 1, 2].map((i) => (
                               <button
                                 key={i}
                                 onClick={() => handleMysteryBoxPick(i)}
                                 disabled={machineState !== 'IDLE' || !hasStock}
                                 className={`relative w-24 h-24 rounded-2xl border-2 transition-all duration-300 transform ${
                                    selectedBox === i 
                                       ? 'bg-neon-pink/20 border-neon-pink scale-110 shadow-[0_0_30px_#ff00ff] animate-shake z-10' 
                                       : machineState !== 'IDLE' && selectedBox !== null
                                          ? 'opacity-30 scale-90 border-gray-200 dark:border-white/5 bg-gray-100 dark:bg-white/5 grayscale'
                                          : 'bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-black border-gray-200 dark:border-white/20 hover:border-neon-pink/50 dark:hover:border-white/50 hover:scale-105'
                                 }`}
                               >
                                  <div className="absolute inset-0 flex items-center justify-center">
                                     <Package size={40} className={selectedBox === i ? "text-neon-pink" : "text-gray-400"} />
                                  </div>
                                  <div className="absolute -bottom-8 left-0 right-0 text-center">
                                     <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Box #{i + 1}</span>
                                  </div>
                                  {selectedBox === i && machineState !== 'IDLE' && (
                                     <div className="absolute inset-0 bg-white/20 animate-ping rounded-2xl"></div>
                                  )}
                               </button>
                            ))}
                         </div>
                      </div>
                   ) : (
                      // SLOT MACHINE UI
                      <div className="w-full flex flex-col items-center transform scale-110 sm:scale-100">
                         {/* Machine Header */}
                         <div className="mb-6 relative">
                            <div className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg shadow-[0_0_20px_rgba(192,38,211,0.5)] z-10 relative">
                               <h2 className="text-2xl font-black text-white uppercase tracking-widest italic drop-shadow-md">CYBER SLOTS</h2>
                            </div>
                            <div className="absolute inset-0 bg-neon-pink blur-xl opacity-40 rounded-full"></div>
                         </div>

                         {/* Slot Container */}
                         <div className="bg-gray-800 dark:bg-[#1a1a1a] p-4 rounded-3xl border-4 border-gray-600 dark:border-gray-800 shadow-2xl relative">
                            {/* Neon Border */}
                            <div className={`absolute inset-0 rounded-3xl border-2 ${machineState === 'SPINNING' ? 'border-neon-pink shadow-[0_0_20px_#ff00ff]' : 'border-white/10'} transition-all pointer-events-none`}></div>
                            
                            {/* REELS ROW */}
                            <div className="flex gap-2 bg-white dark:bg-black p-2 rounded-xl overflow-hidden border border-gray-300 dark:border-white/10">
                               {[0, 100, 200].map((delay, index) => (
                                  <div key={index} className="w-20 h-28 bg-gray-50 dark:bg-[#0a0a0a] rounded-lg border border-gray-200 dark:border-white/5 relative overflow-hidden flex items-center justify-center">
                                     
                                     {/* SPINNING STATE */}
                                     {machineState === 'SPINNING' && (
                                         <div 
                                            className="flex flex-col items-center justify-start animate-slot-spin"
                                            style={{ 
                                                animationDuration: '0.15s', 
                                                animationDelay: `${delay}ms`,
                                                gap: '24px', 
                                                paddingTop: '24px'
                                            }}
                                         >
                                            {/* Blur Loop */}
                                            <Crown size={40} className="text-yellow-400 blur-[1px]" />
                                            <Zap size={40} className="text-neon-blue blur-[1px]" />
                                            <Gift size={40} className="text-neon-pink blur-[1px]" />
                                            <Crown size={40} className="text-yellow-400 blur-[1px]" />
                                            <Zap size={40} className="text-neon-blue blur-[1px]" />
                                            <Gift size={40} className="text-neon-pink blur-[1px]" />
                                         </div>
                                     )}

                                     {/* IDLE STATE */}
                                     {machineState === 'IDLE' && (
                                         <div className="text-gray-400 dark:text-gray-600 opacity-50">
                                             <Crown size={32} />
                                         </div>
                                     )}

                                     {/* STOPPED/WIN/LOSE STATE (Result) */}
                                     {(machineState === 'STOPPED' || machineState === 'WIN' || machineState === 'LOSE') && (
                                         <div className="animate-in zoom-in duration-300">
                                             {getRewardIcon()}
                                         </div>
                                     )}

                                     {/* Overlay Shadow for depth */}
                                     <div className="absolute inset-0 bg-gradient-to-b from-black/10 dark:from-black/80 via-transparent to-black/10 dark:to-black/80 pointer-events-none"></div>
                                  </div>
                               ))}
                            </div>

                            {/* LEVER HANDLE */}
                            <div className={`absolute top-10 -right-8 w-6 h-32 flex flex-col items-center origin-top transition-transform ${isLeverAnimating ? 'animate-lever-pull' : ''}`}>
                               {/* Stick */}
                               <div className="w-2 h-24 bg-gradient-to-r from-gray-400 to-gray-600 dark:from-gray-500 dark:to-gray-700 rounded-full"></div>
                               {/* Knob */}
                               <div className="w-8 h-8 rounded-full bg-red-600 shadow-lg border-b-4 border-red-800 -mt-1 z-10 relative">
                                  <div className="absolute top-1 left-2 w-2 h-2 bg-white/40 rounded-full"></div>
                                </div>
                               {/* Base Connector */}
                               <div className="absolute top-0 w-6 h-6 bg-gray-600 dark:bg-gray-800 rounded-full -z-10 border border-gray-500 dark:border-gray-600"></div>
                            </div>

                         </div>
                      </div>
                   )}

                   {/* Potential Rewards Marquee */}
                   <div className="w-full mt-8 mb-4 overflow-hidden bg-gray-100 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/5 p-3">
                      <p className="text-[9px] text-center text-gray-500 uppercase tracking-widest mb-3">Possible Loot</p>
                      <div className="flex justify-center gap-6">
                         {game.rewards.slice(0, 3).map((r, i) => (
                            <div key={i} className={`flex flex-col items-center gap-1.5 transition-opacity ${r.stock === 0 ? 'opacity-30 grayscale' : 'opacity-80 hover:opacity-100'}`}>
                               <div className={`w-10 h-10 rounded-xl bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 flex items-center justify-center ${r.rarity === 'LEGENDARY' ? 'text-yellow-500 dark:text-yellow-400 shadow-[0_0_10px_rgba(234,179,8,0.2)]' : 'text-gray-400'}`}>
                                  {r.type === GameRewardType.TICKET ? <Ticket size={16}/> : 
                                   r.type === GameRewardType.COUPON ? <Zap size={16}/> : 
                                   <Gift size={16}/>}
                               </div>
                               <span className="text-[9px] text-gray-500 dark:text-gray-400 font-bold">{r.value}</span>
                               {r.stock === 0 && <span className="text-[8px] text-red-500 font-bold">SOLD OUT</span>}
                            </div>
                         ))}
                      </div>
                   </div>

                   {/* Controls */}
                   <div className="w-full space-y-3 z-20">
                      <div className="flex justify-between items-center text-xs font-bold px-2">
                         <span className="text-gray-500 dark:text-gray-400 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_5px_#39ff14]"></div> Balance: {userTokens} MT</span>
                         <span className="text-neon-pink">Cost: {game.entryCost} MT</span>
                      </div>
                      
                      {!isMysteryBox && (
                         <button 
                           onClick={handleSlotSpin}
                           disabled={machineState !== 'IDLE' || userTokens < game.entryCost || !hasStock}
                           className={`w-full py-4 rounded-2xl font-bold text-lg shadow-[0_0_25px_rgba(192,38,211,0.4)] transition-all relative overflow-hidden group 
                              ${!hasStock ? 'bg-gray-300 dark:bg-gray-800 text-gray-500 cursor-not-allowed grayscale' : 'bg-gradient-to-r from-neon-purple to-pink-600 text-white hover:scale-[1.02] active:scale-95'}
                           `}
                         >
                            {machineState !== 'IDLE' ? (
                               <span className="animate-pulse flex items-center justify-center gap-2"><RotateCw className="animate-spin" size={20}/> Spinning...</span>
                            ) : !hasStock ? (
                               <span>SOLD OUT</span>
                            ) : (
                               <div className="flex items-center justify-center gap-3">
                                  <span>SPIN TO WIN</span>
                                  <ArrowDown className="animate-bounce" size={18} />
                               </div> 
                            )}
                         </button>
                      )}

                      {userTokens < game.entryCost && hasStock && (
                         <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-center gap-2 animate-shake text-center">
                            <p className="text-xs text-red-500 dark:text-red-400 font-bold">Not enough MT. Sell items to earn more!</p>
                         </div>
                      )}
                   </div>
                </>
             )}
          </div>
          
          <style>{`
            @keyframes slot-spin {
              0% { transform: translateY(0); filter: blur(2px); }
              /* Each icon is 40px + 24px gap = 64px. 3 icons = 192px. */
              100% { transform: translateY(-192px); filter: blur(2px); }
            }
            .animate-slot-spin { animation: slot-spin 0.15s linear infinite; }
            .animate-shake { animation: shake 0.2s linear infinite; }
            @keyframes shake {
              0%, 100% { transform: translateX(0); }
              25% { transform: translateX(-2px) rotate(-1deg); }
              75% { transform: translateX(2px) rotate(1deg); }
            }
            @keyframes leverPull {
              0% { transform: rotateX(0deg); }
              50% { transform: rotateX(150deg); } /* Pull down */
              100% { transform: rotateX(0deg); } /* Spring back */
            }
            .animate-lever-pull {
               animation: leverPull 0.6s ease-in-out;
               transform-origin: top center;
            }
          `}</style>
       </div>
    </div>
  );
};

export default VendorArcade;
