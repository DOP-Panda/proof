'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Play, Pause } from 'lucide-react';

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
      song: 'https://storage.googleapis.com/studioprompt-public/Promise-Iclips-Nova.mp3',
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
  ];

  const [expandedProof, setExpandedProof] = useState<string | null>(null);
  const [playingProof, setPlayingProof] = useState<string | null>(null);
  const audioRefs = useRef<Record<string, HTMLAudioElement>>({});

  useEffect(() => {
    // This effect runs only once on the client after the component mounts.
    proofs.forEach(proof => {
      if (proof.song) {
        // We create the audio elements here and store them in a ref.
        audioRefs.current[proof.id] = new Audio(proof.song);
      }
    });

    // Cleanup function to pause any playing audio when the component unmounts.
    return () => {
      Object.values(audioRefs.current).forEach(audio => {
        audio.pause();
      });
    };
  }, []); // Empty dependency array ensures this runs only once.

  const handleBoxClick = (proofId: string) => {
    if (expandedProof === proofId) {
      setExpandedProof(null);
      if (playingProof === proofId) {
        audioRefs.current[proofId]?.pause();
        setPlayingProof(null);
      }
    } else {
      // Pause currently playing song before expanding a new one.
      if (playingProof) {
        audioRefs.current[playingProof]?.pause();
      }
      setExpandedProof(proofId);
      setPlayingProof(null); // Reset playing proof when expanding a new box
    }
  };

  const handlePlayPause = (e: React.MouseEvent, proofId: string) => {
    e.stopPropagation(); // Prevent the box from collapsing when clicking the button

    const audio = audioRefs.current[proofId];
    if (!audio) return;

    if (playingProof === proofId) {
      // If the clicked proof is currently playing, pause it.
      audio.pause();
      setPlayingProof(null);
    } else {
      // If another proof is playing, pause it first.
      if (playingProof && audioRefs.current[playingProof]) {
        audioRefs.current[playingProof].pause();
      }
      
      // Play the new proof.
      audio.play().catch(error => {
        console.error("Audio playback failed:", error);
      });
      setPlayingProof(proofId);
    }
  };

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
              <p>
                Here is some placeholder text that appears when the box is
                expanded. You can replace this with your own content.
              </p>
              {expandedProof === proof.id && proof.song && (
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
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
