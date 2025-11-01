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
      <div className="relative flex flex-col space-y-4">
        {proofs.map((proof, index) => (
          <div
            key={proof}
            onClick={() => handleClick(proof)}
            className={cn(
              'flex h-32 w-80 cursor-pointer items-center justify-center rounded-lg border-4 border-foreground bg-accent text-3xl font-bold text-accent-foreground transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
              {
                'absolute z-10 h-80': expandedProof === proof,
                'hover:scale-105 active:scale-100': expandedProof !== proof,
              }
            )}
            style={{
              zIndex: expandedProof === proof ? 10 : proofs.length - index,
              fontFamily: "'Gaegu', cursive",
              boxShadow: '4px 4px 0px 0px hsl(var(--foreground))',
            }}
          >
            {proof}
          </div>
        ))}
      </div>
    </main>
  );
}
