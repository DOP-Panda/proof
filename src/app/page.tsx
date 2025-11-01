'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Slider } from '@/components/ui/slider';

export default function Home() {
  const proofs = ['proof1', 'proof2', 'proof3', 'proof4'];
  const [expandedProof, setExpandedProof] = useState<string | null>(null);

  const handleClick = (proof: string) => {
    if (expandedProof === proof) {
      setExpandedProof(null);
    } else {
      setExpandedProof(proof);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="flex flex-col space-y-4">
        {proofs.map((proof) => (
          <div
            key={proof}
            onClick={() => handleClick(proof)}
            className={cn(
              'relative w-80 cursor-pointer overflow-hidden rounded-lg border-4 border-foreground bg-accent transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
              {
                'h-80': expandedProof === proof,
                'h-32': expandedProof !== proof,
              }
            )}
            style={{
              fontFamily: "'Gaegu', cursive",
              boxShadow: '4px 4px 0px 0px hsl(var(--foreground))',
            }}
          >
            <div
              className={cn(
                'absolute w-full text-center text-3xl font-bold text-accent-foreground transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                {
                  'top-12': expandedProof === proof,
                  'top-1/2 -translate-y-1/2': expandedProof !== proof,
                }
              )}
            >
              {proof}
            </div>

            <div
              className={cn(
                'absolute top-24 left-0 right-0 p-4 pt-4 text-center text-accent-foreground transition-opacity duration-200',
                {
                  'opacity-100 delay-200': expandedProof === proof,
                  'opacity-0': expandedProof !== proof,
                }
              )}
            >
              <p>
                Here is some placeholder text that appears when the box is
                expanded. You can replace this with your own content.
              </p>
            </div>
            
            <div
              className={cn(
                'absolute bottom-12 left-0 right-0 px-8 text-accent-foreground transition-opacity duration-200',
                {
                  'opacity-100 delay-200': expandedProof === proof,
                  'opacity-0': expandedProof !== proof,
                }
              )}
              onClick={(e) => e.stopPropagation()}
            >
              <Slider defaultValue={[33]} max={100} step={1} />
            </div>

          </div>
        ))}
      </div>
    </main>
  );
}
