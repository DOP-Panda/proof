export default function Home() {
  const proofs = ["proof1", "proof2", "proof3", "proof4"];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="flex flex-col space-y-4">
        {proofs.map((proof, index) => (
          <div
            key={proof}
            className="flex h-24 w-64 items-center justify-center rounded-lg border-4 border-foreground bg-accent text-3xl font-bold text-accent-foreground transition-transform hover:scale-105"
            style={{
              fontFamily: "'Gaegu', cursive",
              transform: `rotate(${index % 2 === 0 ? '-' : ''}1.5deg)`,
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
