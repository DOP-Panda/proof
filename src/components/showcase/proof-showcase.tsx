"use client";

type Proof = {
  title: string;
  content: string;
};

interface ProofShowcaseProps {
  proofs: Proof[];
}

export function ProofShowcase({ proofs }: ProofShowcaseProps) {
  return (
    <main className="flex flex-col items-center w-full min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-extrabold font-headline tracking-tight text-foreground">
            CSS Box Model Showcase
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Each item below is styled to demonstrate the CSS box model, with distinct margin, border, padding, and content areas.
          </p>
        </div>

        <div className="w-full space-y-8">
          {proofs.map((proof, index) => (
            <div key={index} className="w-full max-w-2xl mx-auto">
              <div className="text-center text-sm font-mono text-muted-foreground mb-1">Margin</div>
              <div 
                className="bg-secondary p-4 rounded-xl"
                style={{ margin: '1rem' }}
              >
                <div className="text-center text-sm font-mono text-muted-foreground mb-1">Border</div>
                <div className="bg-primary/20 border-4 border-primary rounded-lg">
                  <div className="text-center text-sm font-mono text-muted-foreground mt-1">Padding</div>
                  <div className="p-6">
                      <div className="bg-card p-6 rounded-md shadow-inner w-full">
                        <div className="text-center text-sm font-mono text-muted-foreground mb-2">Content</div>
                        <h2 className="text-xl font-bold text-foreground mb-2 text-center">{proof.title}</h2>
                        <p className="text-base text-muted-foreground leading-relaxed text-center">
                          {proof.content}
                        </p>
                      </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
