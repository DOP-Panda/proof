'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Play, Pause } from 'lucide-react';

export default function Home() {
  const proofs = [
    {
      id: 'proof1',
      text: 'Proof 1',
      song: '/promise.mp3',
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
    // Initialize audio elements for each proof that has a song.
    proofs.forEach(proof => {
      if (proof.song && !audioRefs.current[proof.id]) {
        const audio = new Audio(proof.song);
        audio.loop = true;
        audioRefs.current[proof.id] = audio;
      }
    });

    // Cleanup function to pause all audio when the component unmounts.
    return () => {
      Object.values(audioRefs.current).forEach(audio => {
        audio.pause();
      });
    };
    // The empty dependency array ensures this effect runs only once on mount.
  }, [proofs]);

  const handleBoxClick = (proofId: string) => {
    if (expandedProof === proofId) {
      // If the clicked box is already expanded, collapse it.
      setExpandedProof(null);
      // Also stop the music if it was playing in this box.
      if (playingProof === proofId) {
        audioRefs.current[proofId]?.pause();
        setPlayingProof(null);
      }
    } else {
      // If another box is playing, stop it.
      if (playingProof) {
        audioRefs.current[playingProof]?.pause();
      }
      // Expand the new box and reset the currently playing song.
      setExpandedProof(proofId);
      setPlayingProof(null);
    }
  };

  const handlePlayPause = (e: React.MouseEvent, proofId: string) => {
    e.stopPropagation(); // Prevent the box from collapsing.

    const audio = audioRefs.current[proofId];
    if (!audio) return;

    const isCurrentlyPlaying = playingProof === proofId;

    // If another song is playing, pause it.
    if (playingProof && playingProof !== proofId) {
      audioRefs.current[playingProof]?.pause();
    }
    
    if (isCurrentlyPlaying) {
      // If the current song is playing, pause it.
      audio.pause();
      setPlayingProof(null);
    } else {
      // Otherwise, play the new song.
      audio.play().catch(error => console.error("Audio playback failed:", error));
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
