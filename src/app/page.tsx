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
      longText:
        'Do you remember how it all began — that day I posted a note on Instagram, and you replied, asking who that person was? That was the moment everything changed… October 7, 2024.',
    },
    {
      id: 'proof2',
      text: 'Proof 2',
      song: '/music/tumtak.mp3',
      longText:
        '_A few days ago, you asked me how you could believe that I still love you.\nThe answer is simple — during Durga Puja 2024, we clicked a photo together, and I added the song “Tum Tak.”\nBecause everything in my world revolves around you… how could it ever become “Dusra Tak” instead of “Tum Tak”?',
    },
    {
      id: 'proof3',
      text: 'Proof 3',
      song: '/music/zabtak.mp3',
      longText:
        '_Do you know why I chose you, not because it was easy, but because even if I lost everything in the process, loving you would still be worth it.that’s what love means to me.',
    },
    {
      id: 'proof4',
      text: 'Proof 4',
      song: '/music/sarakho.mp3',
      longText:
        '_At the end, I just want to be honest about what I feel for you.\nI still love you — just the same way I did in the past.\nI don’t know what you think about me now, but I’m saying this because I don’t want to regret one day that I never told you.\nSo here it is… I have nothing more to say, except that I still love you.',
    },
    {
      id: 'proof5',
      text: 'Proof 5',
      longText:
        'Maybe time changed everything around us, but not what I feel for you.\nIf love came knocking again, would you open the door this time?',
    },
  ];

  const UNLOCK_DELAY = 20000; // 20 seconds

  // Local state
  const [playingProof, setPlayingProof] = useState<string | null>(null);
  const [animatedText, setAnimatedText] = useState<Record<string, string>>({});
  const [isAnimationComplete, setIsAnimationComplete] = useState<
    Record<string, boolean>
  >({});
  const [animatingLock, setAnimatingLock] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [lastExpanded, setLastExpanded] = useState<string | null>(null);
  const [animatedFinalMessage, setAnimatedFinalMessage] = useState('');
  
  // Local state replacing Firebase
  const [expandedProofs, setExpandedProofs] = useState<string[]>([]);
  const [unlockedUpTo, setUnlockedUpTo] = useState(1);
  const [unlockingAt, setUnlockingAt] = useState<number | null>(null);
  const [finalMessage, setFinalMessage] = useState<string | null>(null);
  const [finalAnswer, setFinalAnswer] = useState<'yes' | 'no' | null>(null);

  // Refs for audio and intervals
  const audioRefs = useRef<Record<string, HTMLAudioElement>>({});
  const fadeIntervals = useRef<Record<string, NodeJS.Timeout>>({});
  const animationIntervals = useRef<Record<string, NodeJS.Timeout>>({});


  // Initialize audio elements
  useEffect(() => {
    proofs.forEach((proof) => {
      if (proof.song) {
        const audio = new Audio(proof.song);
        audioRefs.current[proof.id] = audio;

        const handleSongEnd = () => {
          setPlayingProof(null);
          audio.volume = 1; // Reset volume for next playback

          const proofIndex = proofs.findIndex((p) => p.id === proof.id);
          const isLastProof = proofIndex >= proofs.length - 1;

          // Check if we should start the timer
          if (!isLastProof && proofIndex + 2 > unlockedUpTo && !unlockingAt) {
            setUnlockingAt(Date.now() + UNLOCK_DELAY);
          }
        };

        audio.addEventListener('ended', handleSongEnd);

        audio.addEventListener('timeupdate', () => {
          const fadeOutDuration = 3; // seconds
          if (
            audio.duration > 0 &&
            audio.duration - audio.currentTime <= fadeOutDuration &&
            !fadeIntervals.current[proof.id]
          ) {
            const fadeOutInterval = setInterval(() => {
              if (audio.duration > 0 && audio.duration - audio.currentTime > 0) {
                const newVolume = Math.max(
                  0,
                  (audio.duration - audio.currentTime) / fadeOutDuration
                );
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
      Object.values(audioRefs.current).forEach((audio) => {
        audio.pause();
      });
      Object.values(fadeIntervals.current).forEach(clearInterval);
      Object.values(animationIntervals.current).forEach(clearInterval);
    };
  }, [proofs, unlockedUpTo, unlockingAt]);

  // Effect for text animation and starting music
  useEffect(() => {
    if (!lastExpanded) return;

    if (animationIntervals.current[lastExpanded]) {
      clearInterval(animationIntervals.current[lastExpanded]);
    }

    const expandedProofData = proofs.find((p) => p.id === lastExpanded);
    if (!expandedProofData) return;

    // Autoplay music if available
    if (expandedProofData.song && playingProof !== lastExpanded) {
      handlePlayPause(
        { stopPropagation: () => {} } as React.MouseEvent,
        lastExpanded,
        true
      );
    }

    setIsAnimationComplete((prev) => ({ ...prev, [lastExpanded]: false }));
    setAnimatedText((prev) => ({ ...prev, [lastExpanded]: '' }));

    let charIndex = 0;
    animationIntervals.current[lastExpanded] = setInterval(() => {
      if (charIndex < expandedProofData.longText.length) {
        setAnimatedText((prev) => ({
          ...prev,
          [lastExpanded!]:
            (prev[lastExpanded!] || '') +
            expandedProofData.longText.charAt(charIndex),
        }));
        charIndex++;
      } else {
        clearInterval(animationIntervals.current[lastExpanded!]!);
        setIsAnimationComplete((prev) => ({
          ...prev,
          [lastExpanded!]: true,
        }));
      }
    }, 50); // Typing speed

    return () => {
      if (animationIntervals.current[lastExpanded!]) {
        clearInterval(animationIntervals.current[lastExpanded!]);
      }
    };
  }, [lastExpanded]);

  // Effect to start unlock timer when animation completes (for proofs without music)
  useEffect(() => {
    if (!lastExpanded || !isAnimationComplete[lastExpanded]) return;

    const proofIndex = proofs.findIndex((p) => p.id === lastExpanded);
    const proofData = proofs[proofIndex];
    const isLastProof = proofIndex >= proofs.length - 1;

    if (isLastProof || proofIndex + 2 > unlockedUpTo || unlockingAt || proofData.song) {
      return;
    }

    // Start timer if animation is complete for a proof with no song
    if (!unlockingAt) {
      setUnlockingAt(Date.now() + UNLOCK_DELAY);
    }
  }, [isAnimationComplete, lastExpanded, unlockedUpTo, unlockingAt, proofs]);

  // Effect for the unlock timer countdown
  useEffect(() => {
    let timerInterval: NodeJS.Timeout;

    if (unlockingAt) {
      timerInterval = setInterval(() => {
        const remaining = Math.max(0, unlockingAt - Date.now());
        setTimeRemaining(remaining);

        if (remaining === 0) {
          clearInterval(timerInterval);
          // Find which proof just finished to determine which to unlock next
          const lastUnlockedIndex = unlockedUpTo - 1;
          const newUnlockedLevel = lastUnlockedIndex + 2;

          setAnimatingLock(newUnlockedLevel);
          setTimeout(() => {
            setUnlockedUpTo(newUnlockedLevel);
            setUnlockingAt(null);
            setAnimatingLock(null);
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
  }, [unlockingAt, unlockedUpTo]);

  // Effect for the final message animation
  useEffect(() => {
    if (!finalMessage) return;

    setAnimatedFinalMessage('');

    let charIndex = 0;
    const finalMessageInterval = setInterval(() => {
      if (charIndex < finalMessage.length) {
        setAnimatedFinalMessage((prev) => prev + finalMessage.charAt(charIndex));
        charIndex++;
      } else {
        clearInterval(finalMessageInterval);
      }
    }, 50); // Typing speed

    return () => clearInterval(finalMessageInterval);
  }, [finalMessage]);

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
  
    // If the box is already expanded, do nothing.
    if (expandedProofs.includes(proofId)) return;
  
    // Add the new proof to the list of expanded proofs
    setExpandedProofs((prev) => [...prev, proofId]);
    setLastExpanded(proofId);
  };
  

  const handlePlayPause = (
    e: React.MouseEvent,
    proofId: string,
    isAutoplay: boolean = false
  ) => {
    e.stopPropagation();
  
    const audio = audioRefs.current[proofId];
    if (!audio) return;
  
    // If the clicked song is already playing, stop it.
    if (playingProof === proofId) {
      stopAndResetAudio(proofId);
      setPlayingProof(null);
      return;
    }
  
    // If another song is playing, stop it first.
    if (playingProof && audioRefs.current[playingProof]) {
      stopAndResetAudio(playingProof);
    }
  
    // Now, play the new song.
    audio.volume = 0;
    audio.currentTime = 0;
    audio.play().catch((error) => {
      if (error.name !== 'AbortError') {
        console.error('Audio playback failed:', error);
      }
    });
    setPlayingProof(proofId);
  
    // Fade in
    const fadeInDuration = 4; // seconds
    const step = 0.05;
    const intervalTime = fadeInDuration * 1000 * step;
  
    // Clear any existing fade interval for this audio
    if (fadeIntervals.current[proofId]) {
      clearInterval(fadeIntervals.current[proofId]);
    }
  
    const fadeInInterval = setInterval(() => {
      const newVolume = Math.min(1, audio.volume + step);
      audio.volume = newVolume;
      if (newVolume >= 1) {
        clearInterval(fadeInInterval);
        delete fadeIntervals.current[proofId];
      }
    }, intervalTime);
    fadeIntervals.current[proofId] = fadeInInterval;
  };

  const handleYesNoClick = async (e: React.MouseEvent, answer: 'yes' | 'no') => {
    e.stopPropagation();
    if (finalAnswer) return; // Prevent multiple clicks/answers

    const message =
      answer === 'yes'
        ? 'So, let’s plan a time to meet. I’m waiting to see you.'
        : 'thak you for your conformation.';
    
    setFinalMessage(message);
    setFinalAnswer(answer);

    // Log the response to the server
    try {
      await fetch('/api/log-response', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ answer }),
      });
    } catch (error) {
      console.error('Failed to log response:', error);
    }
  };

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
          const isExpanded = expandedProofs.includes(proof.id);
          const isLocked = index + 1 > unlockedUpTo;
          const isAnimating = animatingLock === index + 1;
          // Show timer on the next locked proof if a timer is active
          const isUnlocking = timeRemaining !== null && index === unlockedUpTo;

          return (
            <div
              key={proof.id}
              onClick={() => handleBoxClick(proof.id, index)}
              className={cn(
                'relative w-80 overflow-hidden rounded-lg border-4 border-foreground transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                {
                  'h-auto': isExpanded,
                  'h-32': !isExpanded,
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
                    'top-0 pt-8': isExpanded,
                    'top-1/2 -translate-y-1/2 p-0': !isExpanded,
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
                {!isLocked && !isExpanded && proof.text}
                {isExpanded && proof.text}
              </div>

              <div
                className={cn(
                  'flex flex-col justify-between p-4 text-center text-accent-foreground transition-opacity duration-200',
                  {
                    'opacity-100 delay-200': isExpanded,
                    'opacity-0 delay-0 pointer-events-none': !isExpanded,
                  }
                )}
              >
                <p className="min-h-[70px] whitespace-pre-wrap">
                  {animatedText[proof.id]}
                </p>

                <div className="pt-4">
                  {isAnimationComplete[proof.id] &&
                    isExpanded &&
                    proof.song && (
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
                  {isAnimationComplete[proof.id] &&
                    isExpanded &&
                    !proof.song && (
                      <div className="flex justify-center space-x-4">
                        <Button
                          onClick={(e) => handleYesNoClick(e, 'yes')}
                          disabled={!!finalAnswer}
                          className={cn(
                            cartoonButtonStyle,
                            'bg-green-500 text-white hover:bg-green-600',
                            { 'opacity-50 cursor-not-allowed': !!finalAnswer }
                          )}
                          style={{
                            boxShadow: '4px 4px 0px 0px hsl(var(--foreground))',
                          }}
                        >
                          Yes
                        </Button>
                        <Button
                          onClick={(e) => handleYesNoClick(e, 'no')}
                          disabled={!!finalAnswer}
                          className={cn(
                            cartoonButtonStyle,
                            'bg-red-500 text-white hover:bg-red-600',
                            { 'opacity-50 cursor-not-allowed': !!finalAnswer }
                          )}
                          style={{
                            boxShadow: '4px 4px 0px 0px hsl(var(--foreground))',
                          }}
                        >
                          No
                        </Button>
                      </div>
                    )}
                </div>
              </div>
            </div>
          );
        })}

        {finalMessage && (
          <div
            className={cn(
              'relative w-80 overflow-hidden rounded-lg border-4 border-foreground transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] h-auto bg-accent'
            )}
            style={{
              fontFamily: "'Gaegu', cursive",
              boxShadow: '4px 4px 0px 0px hsl(var(--foreground))',
            }}
          >
            <div
              className={cn(
                'flex flex-col justify-between p-4 text-center text-accent-foreground transition-opacity duration-200 opacity-100 delay-200'
              )}
            >
              <p className="min-h-[70px] whitespace-pre-wrap text-2xl">
                {animatedFinalMessage}
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
