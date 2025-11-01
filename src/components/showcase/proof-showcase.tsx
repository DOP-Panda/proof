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
      <div className="max-w-3xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-extrabold font-headline tracking-tight text-foreground">
            Proof Showcase
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explore our core principles and the evidence that backs them up. Click any section to learn more.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full bg-card rounded-xl shadow-md border p-2">
          {proofs.map((proof, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className={index === proofs.length - 1 ? "border-b-0" : ""}
            >
              <AccordionTrigger className="p-4 text-lg font-medium text-left text-foreground hover:no-underline rounded-lg hover:bg-accent/50 transition-colors">
                {proof.title}
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <p className="text-base text-muted-foreground leading-relaxed">
                  {proof.content}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </main>
  );
}
