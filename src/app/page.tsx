'use client';

export default function Home() {
  const proofs = ['proof1', 'proof2', 'proof3', 'proof4'];

  const handleClick = (proof: string) => {
    alert(`You clicked on ${proof}!`);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="flex flex-col space-y-4">
        {proofs.map(proof => (
          <div
            key={proof}
            onClick={() => handleClick(proof)}
            className="flex h-24 w-64 cursor-pointer items-center justify-center rounded-lg border-4 border-foreground bg-accent text-3xl font-bold text-accent-foreground transition-transform hover:scale-105 active:scale-100"
            style={{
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
