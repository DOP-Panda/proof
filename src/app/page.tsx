'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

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
              'relative flex w-80 cursor-pointer items-center justify-center rounded-lg border-4 border-foreground bg-accent transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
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
                'text-3xl font-bold text-accent-foreground transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                {
                  '-translate-y-[8.5rem]': expandedProof === proof,
                }
              )}
            >
              {proof}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
