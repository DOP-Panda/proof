export default function Home() {
  const proofs = ['proof1', 'proof2', 'proof3', 'proof4'];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="flex flex-col space-y-4">
        {proofs.map((proof) => (
          <div
            key={proof}
            className="flex h-24 w-64 items-center justify-center rounded-2xl border-4 border-foreground bg-accent text-2xl font-bold text-accent-foreground shadow-[8px_8px_0_0_#000]"
            style={{
              fontFamily: "'Gaegu', cursive",
            }}
          >
            {proof}
          </div>
        ))}
      </div>
    </main>
  );
}
