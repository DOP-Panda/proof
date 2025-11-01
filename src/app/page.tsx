'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const proofs = [
    {
      id: 'proof1',
      text: 'Proof 1',
      song: '/music/promise.mp3',
    },
    {
      id: 'proof2',
      text: 'Proof 2',
      song: '/music/tumtak.mp3',
    },
    {
      id: 'proof3',
      text: 'Proof 3',
      song: 'https://storage.googleapis.com/studioprompt-public/Promise-Iclips-Nova.mp3',
    },
    {
      id: 'proof4',
      text: 'Proof 4',
      song: 'https://storage.googleapis.com/studioprompt-public/Promise-Iclips-Nova.mp3',
    },
    {
      id: 'proof5',
      text: 'Proof 5',
    },
  ];

  const fullText = "Here is some placeholder text that appears when the box is expanded. You can replace this with your own content.";
  const sentences = fullText.match(/[^.!?]+[.!?]+/g) || [fullText];


  const [expandedProof, setExpandedProof] = useState<string | null>(null);
  const [playingProof, setPlayingProof] = useState<string | null>(null);
  const [animatedText, setAnimatedText] = useState('');
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);
  const audioRefs = useRef<Record<string, HTMLAudioElement>>({});
  const fadeIntervals = useRef<Record<string, NodeJS.Timeout>>({});
  const animationTimeout = useRef<NodeJS.Timeout>();


  useEffect(() => {
    proofs.forEach(proof => {
      if (proof.song) {
        const audio = new Audio(proof.song);
        audioRefs.current[proof.id] = audio;

        audio.addEventListener('ended', () => {
          setPlayingProof(null);
          audio.volume = 1; // Reset volume for next playback
        });

        audio.addEventListener('timeupdate', () => {
          const fadeOutDuration = 3; // seconds
          if (audio.duration - audio.currentTime <= fadeOutDuration && !fadeIntervals.current[proof.id]) {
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
      });
      Object.values(fadeIntervals.current).forEach(clearInterval);
      if(animationTimeout.current) clearTimeout(animationTimeout.current);
    };
  }, []);

  useEffect(() => {
    if (animationTimeout.current) {
        clearTimeout(animationTimeout.current);
    }
    
    if (expandedProof) {
        setIsAnimationComplete(false);
        setAnimatedText('');

        let currentSentenceIndex = 0;
        const animate = () => {
            if (currentSentenceIndex < sentences.length) {
                setAnimatedText(prev => prev + sentences[currentSentenceIndex]);
                currentSentenceIndex++;
                animationTimeout.current = setTimeout(animate, 500); // Delay between sentences
            } else {
                setIsAnimationComplete(true);
            }
        };
        animationTimeout.current = setTimeout(animate, 300); // Initial delay
    } else {
        setAnimatedText('');
        setIsAnimationComplete(false);
    }

    return () => {
        if (animationTimeout.current) {
            clearTimeout(animationTimeout.current);
        }
    };
}, [expandedProof]);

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
  
  const handleBoxClick = (proofId: string) => {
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
        setAnimatedText('');
        setIsAnimationComplete(false);
      }
      setExpandedProof(proofId);
      setPlayingProof(null); 
    }
  };

  const handlePlayPause = (e: React.MouseEvent, proofId: string) => {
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
      const fadeInDuration = 2; // seconds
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

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="flex flex-col space-y-4">
        {proofs.map((proof) => (
          <div
            key={proof.id}
            onClick={() => handleBoxClick(proof.id)}
            className={cn(
              'relative w-80 cursor-pointer overflow-hidden rounded-lg border-4 border-foreground bg-accent transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
              {
                'h-80': expandedProof === proof.id,
                'h-32': expandedProof !== proof.id,
              }
            )}
            style={{
              fontFamily: "'Gaegu', cursive",
              boxShadow: '4px 4px 0px 0px hsl(var(--foreground))',
            }}
          >
            <div
              className={cn(
                'relative w-full text-center text-3xl font-bold text-accent-foreground transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                {
                  'top-8': expandedProof === proof.id,
                  'top-1/2 -translate-y-1/2': expandedProof !== proof.id,
                }
              )}
            >
              {proof.text}
            </div>

            <div
              className={cn(
                'absolute top-24 bottom-4 left-4 right-4 flex flex-col justify-between p-4 text-center text-accent-foreground transition-opacity duration-200',
                {
                  'opacity-100 delay-200': expandedProof === proof.id,
                  'opacity-0 delay-0 pointer-events-none': expandedProof !== proof.id,
                }
              )}
            >
              <p className="h-[70px]">{animatedText}</p>
              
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
        ))}
      </div>
    </main>
  );
}
