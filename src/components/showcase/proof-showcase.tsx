"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
            Each item below is styled to demonstrate the CSS box model, with distinct margin, border, padding, and content areas. Click one to see the content.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {proofs.map((proof, index) => (
            <AccordionItem value={`item-${index}`} key={index} className="border-b-0">
               <div className="w-full max-w-2xl mx-auto">
                <div className="text-center text-sm font-mono text-muted-foreground mb-1">Margin</div>
                <div 
                  className="bg-secondary p-4 rounded-xl"
                  style={{ margin: '1rem' }}
                >
                  <div className="text-center text-sm font-mono text-muted-foreground mb-1">Border</div>
                  <div className="bg-primary/20 border-4 border-primary rounded-lg">
                    <div className="text-center text-sm font-mono text-muted-foreground mt-1">Padding</div>
                    <div className="p-6">
                      <AccordionTrigger className="w-full hover:no-underline">
                        <div className="bg-card p-6 rounded-md shadow-inner w-full">
                          <div className="text-center text-sm font-mono text-muted-foreground mb-2">Content (Click to expand)</div>
                          <h2 className="text-xl font-bold text-foreground mb-2 text-center">{proof.title}</h2>
                        </div>
                      </AccordionTrigger>
                    </div>
                  </div>
                </div>
              </div>
              <AccordionContent>
                <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4">
                    <div className="bg-card p-6 rounded-md shadow-inner">
                        <p className="text-base text-muted-foreground leading-relaxed">
                            {proof.content}
                        </p>
                    </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </main>
  );
}
