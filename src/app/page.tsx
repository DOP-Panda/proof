'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Play, Pause, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const proofs = [
    {
      id: 'proof1',
      text: 'Proof 1',
      song: '/music/tuhimara.mp3',
      longText: " Do you remember how it all began — that day I posted a note on Instagram, and you replied, asking who that person was? That was the moment everything changed… October 7, 2024.",
    },
    {
      id: 'proof2',
      text: 'Proof 2',
      song: '/music/tumtak.mp3',
      longText: "A few days ago, you asked me how you could believe that I still love you.\nThe answer is simple — during Durga Puja 2024, we clicked a photo together, and I added the song “Tum Tak.”\nBecause everything in my world revolves around you… how could it ever become “Dusra Tak” instead of “Tum Tak”?",
    },
    {
      id: 'proof3',
      text: 'Proof 3',
      song: '/music/indino.mp3',
      longText: "Do you know why I chose you, not because it was easy, but because even if I lost everything in the process, loving you would still be worth it.that’s what love means to me.",
    },
    {
      id: 'proof4',
      text: 'Proof 4',
      song: '/music/sarakho.mp3',
      longText: "At the end, I just want to be honest about what I feel for you.\nI still love you — just the same way I did in the past.\nI don’t know what you think about me now, but I’m saying this because I don’t want to regret one day that I never told you.\nSo here it is… I have nothing more to say, except that I still love you.",
    },
    {
      id: 'proof5',
      text: 'Proof 5',
      longText: "This is the final proof. It has Yes/No buttons instead of a song.",
    },
  ];

  const UNLOCK_DELAY = 20000; // 20 seconds

  const [expandedProof, setExpandedProof] = useState<string | null>(null);
  const [playingProof, setPlayingProof] = useState<string | null>(null);
  const [animatedText, setAnimatedText] = useState('');
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);
  const [unlockedUpTo, setUnlockedUpTo] = useState(1);
  const [animatingLock, setAnimatingLock] = useState<number | null>(null);
  const [unlockingAt, setUnlockingAt] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);

  const audioRefs = useRef<Record<string, HTMLAudioElement>>({});
  const fadeIntervals = useRef<Record<string, NodeJS.Timeout>>({});
  const animationInterval = useRef<NodeJS.Timeout>();


  useEffect(() => {
    proofs.forEach(proof => {
      if (proof.song) {
        const audio = new Audio(proof.song);
        audioRefs.current[proof.id] = audio;

        const handleSongEnd = () => {
          setPlayingProof(null);
          audio.volume = 1; // Reset volume for next playback
          
          const proofIndex = proofs.findIndex(p => p.id === proof.id);
          const isLastProof = proofIndex >= proofs.length - 1;
          
          // Check if we should start the timer
          if (!isLastProof && proofIndex + 2 > unlockedUpTo) {
             setUnlockingAt(Date.now() + UNLOCK_DELAY);
          }
        };
        
        audio.addEventListener('ended', handleSongEnd);

        audio.addEventListener('timeupdate', () => {
          const fadeOutDuration = 3; // seconds
          if (audio.duration > 0 && audio.duration - audio.currentTime <= fadeOutDuration && !fadeIntervals.current[proof.id]) {
            const fadeOutInterval = setInterval(() => {
              if (audio.duration > 0 && audio.duration - audio.currentTime > 0) {
                const newVolume = Math.max(0, (audio.duration - audio.currentTime) / fadeOutDuration);
                audio.volume = newVolume;
              } else {
                 audio.volume = 0;
                 clearInterval(fadeOutInterval);
                 delete fadeIntervals.current[proof.id];
              }
            }, 100);
            fadeIntervals.current[proof.id] = fadeOutInterval;
          }
        });
      }
    });

    return () => {
      Object.values(audioRefs.current).forEach(audio => {
        audio.pause();
        // It's tricky to remove specific event listeners without storing their reference,
        // but for this component's lifecycle, pausing is the most critical part.
      });
      Object.values(fadeIntervals.current).forEach(clearInterval);
      if(animationInterval.current) clearInterval(animationInterval.current);
    };
  }, [unlockedUpTo]); // Rerun when unlockedUpTo changes to ensure listeners have the correct state

  // Effect for text animation and starting music
  useEffect(() => {
    if (animationInterval.current) {
      clearInterval(animationInterval.current);
    }
    
    if (expandedProof) {
      const expandedProofData = proofs.find(p => p.id === expandedProof);
      if (!expandedProofData) return;
      
      // Autoplay music if available
      if (expandedProofData.song && playingProof !== expandedProof) {
        handlePlayPause({ stopPropagation: () => {} } as React.MouseEvent, expandedProof, true);
      }

      setIsAnimationComplete(false);
      setAnimatedText('');

      let charIndex = 0;
      animationInterval.current = setInterval(() => {
        if (charIndex < expandedProofData.longText.length) {
          setAnimatedText(prev => prev + expandedProofData.longText.charAt(charIndex));
          charIndex++;
        } else {
          clearInterval(animationInterval.current!);
          setIsAnimationComplete(true);
        }
      }, 50); // Typing speed
    } else {
      setAnimatedText('');
      setIsAnimationComplete(false);
    }

    return () => {
      if (animationInterval.current) {
        clearInterval(animationInterval.current);
      }
    };
  }, [expandedProof]);

  // Effect to start unlock timer when animation completes (for proofs without music)
  useEffect(() => {
      if (!expandedProof || !isAnimationComplete) return;

      const proofIndex = proofs.findIndex(p => p.id === expandedProof);
      const proofData = proofs[proofIndex];
      const isLastProof = proofIndex >= proofs.length - 1;

      if (isLastProof || proofIndex + 2 > unlockedUpTo || unlockingAt || proofData.song) {
          return;
      }
      
      // Start timer if animation is complete for a proof with no song
      setUnlockingAt(Date.now() + UNLOCK_DELAY);

  }, [isAnimationComplete, expandedProof, unlockedUpTo, unlockingAt]);

  // Effect for the unlock timer countdown
  useEffect(() => {
    let timerInterval: NodeJS.Timeout;

    if (unlockingAt) {
      timerInterval = setInterval(() => {
        const remaining = Math.max(0, unlockingAt - Date.now());
        setTimeRemaining(remaining);
        
        if (remaining === 0) {
          clearInterval(timerInterval);
          const proofIndex = proofs.findIndex(p => p.id === expandedProof);
          const newUnlockedLevel = proofIndex + 2;
          
          setAnimatingLock(newUnlockedLevel);
          setTimeout(() => {
              setUnlockedUpTo(newUnlockedLevel);
              setAnimatingLock(null);
              setUnlockingAt(null);
              setTimeRemaining(null);
          }, 1500); // Duration of shake + break animation
        }
      }, 100);
    } else {
      setTimeRemaining(null);
    }

    return () => {
      if (timerInterval) {
        clearInterval(timerInterval);
      }
    };
  }, [unlockingAt, expandedProof]);


  const stopAndResetAudio = (proofId: string) => {
    if (fadeIntervals.current[proofId]) {
      clearInterval(fadeIntervals.current[proofId]);
      delete fadeIntervals.current[proofId];
    }
    const audio = audioRefs.current[proofId];
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = 1; // Reset volume immediately
    }
  };
  
  const handleBoxClick = (proofId: string, proofIndex: number) => {
    const isLocked = proofIndex + 1 > unlockedUpTo;
    if (isLocked) return;

    if (expandedProof === proofId) {
      setExpandedProof(null);
      if (playingProof === proofId) {
        stopAndResetAudio(proofId);
        setPlayingProof(null);
      }
    } else {
      if (playingProof) {
        stopAndResetAudio(playingProof);
      }
      if (expandedProof && expandedProof !== proofId) {
        // Resetting the timer if user clicks a different proof before unlock
        if(unlockingAt) {
          setUnlockingAt(null);
        }
      }
      setExpandedProof(proofId);
    }
  };

  const handlePlayPause = (e: React.MouseEvent, proofId: string, isAutoplay: boolean = false) => {
    e.stopPropagation();

    const audio = audioRefs.current[proofId];
    if (!audio) return;

    if (playingProof === proofId) {
      stopAndResetAudio(proofId);
      setPlayingProof(null);
    } else {
      if (playingProof && audioRefs.current[playingProof]) {
        stopAndResetAudio(playingProof);
      }
      
      audio.volume = 0;
      audio.currentTime = 0;
      audio.play().catch(error => {
        console.error("Audio playback failed:", error);
      });
      setPlayingProof(proofId);

      // Fade in
      const fadeInDuration = 4; // seconds
      const step = 0.05;
      const intervalTime = (fadeInDuration * 1000 * step);

      let fadeInInterval = fadeIntervals.current[proofId];
      if (fadeInInterval) clearInterval(fadeInInterval);

      fadeInInterval = setInterval(() => {
        const newVolume = Math.min(1, audio.volume + step);
        audio.volume = newVolume;
        if (newVolume >= 1) {
          clearInterval(fadeInInterval);
          delete fadeIntervals.current[proofId];
        }
      }, intervalTime);
      fadeIntervals.current[proofId] = fadeInInterval;
    }
  };

  const handleYesNoClick = (e: React.MouseEvent, answer: 'yes' | 'no') => {
    e.stopPropagation();
    console.log(`You clicked ${answer}`);
    // You can add any logic here for what happens when Yes or No is clicked.
  }

  const cartoonButtonStyle =
  'font-bold text-2xl border-4 border-foreground rounded-lg px-6 py-2 transition-transform transform hover:scale-105';

  const formatTime = (milliseconds: number | null) => {
    if (milliseconds === null) return '';
    const totalSeconds = Math.ceil(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    return `${formattedMinutes}:${formattedSeconds}`;
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="flex flex-col space-y-4">
        {proofs.map((proof, index) => {
          const isLocked = index + 1 > unlockedUpTo;
          const isAnimating = animatingLock === index + 1;
          const isUnlocking = timeRemaining !== null && proofs.findIndex(p => p.id === expandedProof) + 1 === index;

          return (
            <div
              key={proof.id}
              onClick={() => handleBoxClick(proof.id, index)}
              className={cn(
                'relative w-80 overflow-hidden rounded-lg border-4 border-foreground transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                {
                  'h-auto': expandedProof === proof.id,
                  'h-32': expandedProof !== proof.id,
                  'cursor-pointer bg-accent': !isLocked,
                  'cursor-not-allowed bg-muted': isLocked,
                }
              )}
              style={{
                fontFamily: "'Gaegu', cursive",
                boxShadow: isLocked
                  ? 'none'
                  : '4px 4px 0px 0px hsl(var(--foreground))',
              }}
            >
              <div
                className={cn(
                  'relative w-full text-center text-3xl font-bold transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] p-4',
                  {
                    'top-0 pt-8': expandedProof === proof.id,
                    'top-1/2 -translate-y-1/2 p-0': expandedProof !== proof.id,
                    'text-accent-foreground': !isLocked,
                    'text-muted-foreground': isLocked,
                  }
                )}
              >
                {isLocked && (
                  <div className="flex justify-center items-center">
                    <Lock
                      className={cn(
                        'inline-block h-8 w-8 mr-2',
                        isAnimating && 'animate-unlock'
                      )}
                    />
                    {isUnlocking ? (
                      <span>{formatTime(timeRemaining)}</span>
                    ) : (
                      <span>Locked</span>
                    )}
                  </div>
                )}
                 {(!isLocked && expandedProof !== proof.id) && proof.text}
                 {(expandedProof === proof.id) && proof.text}
              </div>

              <div
                className={cn(
                  'flex flex-col justify-between p-4 text-center text-accent-foreground transition-opacity duration-200',
                  {
                    'opacity-100 delay-200': expandedProof === proof.id,
                    'opacity-0 delay-0 pointer-events-none': expandedProof !== proof.id,
                  }
                )}
              >
                <p className="min-h-[70px] whitespace-pre-wrap">{animatedText}</p>
                
                <div className="pt-4">
                {isAnimationComplete && expandedProof === proof.id && proof.song && (
                  <div className="flex justify-center">
                    <button
                      onClick={(e) => handlePlayPause(e, proof.id)}
                      className="rounded-full bg-primary p-2 text-primary-foreground"
                    >
                      {playingProof === proof.id ? (
                        <Pause size={24} />
                      ) : (
                        <Play size={24} />
                      )}
                    </button>
                  </div>
                )}
                {isAnimationComplete && expandedProof === proof.id && !proof.song && (
                  <div className="flex justify-center space-x-4">
                    <Button
                      onClick={(e) => handleYesNoClick(e, 'yes')}
                      className={cn(
                        cartoonButtonStyle,
                        'bg-green-500 text-white hover:bg-green-600'
                      )}
                      style={{ boxShadow: '4px 4px 0px 0px hsl(var(--foreground))' }}
                    >
                      Yes
                    </Button>
                    <Button
                      onClick={(e) => handleYesNoClick(e, 'no')}
                       className={cn(
                        cartoonButtonStyle,
                        'bg-red-500 text-white hover:bg-red-600'
                      )}
                      style={{ boxShadow: '4px 4px 0px 0px hsl(var(--foreground))' }}
                    >
                      No
                    </Button>
                  </div>
                )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </main>
  );
}
