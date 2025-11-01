import { ProofShowcase } from '@/components/showcase/proof-showcase';

const proofs = [
  {
    title: "Proof of Concept 1: Scalability",
    content:
      "This section demonstrates the system's ability to handle a growing amount of work by adding resources to the system. We have successfully tested the application with up to 1 million concurrent users, maintaining a response time of under 200ms.",
  },
  {
    title: "Proof of Concept 2: Security",
    content:
      "Our platform employs end-to-end encryption for all data in transit and at rest. We have undergone rigorous third-party penetration testing and have been certified compliant with SOC 2 Type II and ISO 27001 standards, ensuring your data is always protected.",
  },
  {
    title: "Proof of Concept 3: Reliability",
    content:
      "With a 99.999% uptime guarantee, our infrastructure is built on a distributed, fault-tolerant architecture. Automated failover and disaster recovery protocols are in place across multiple geographic regions to ensure uninterrupted service.",
  },
  {
    title: "Proof of Concept 4: User Experience",
    content:
      "Extensive user research and A/B testing have guided the development of our intuitive interface. User satisfaction scores have consistently exceeded 95%, and task completion rates have improved by 40% compared to previous versions.",
  },
  {
    title: "Proof of Concept 5: Integration",
    content:
      "Our robust API library allows for seamless integration with over 100 popular third-party services. The API documentation is comprehensive, and our developer support team is available to assist with any custom integration needs.",
  },
];

export default function Home() {
  return <ProofShowcase proofs={proofs} />;
}
