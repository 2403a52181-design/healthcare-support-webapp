export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
}

export const faqData: FAQItem[] = [
  {
    id: "1",
    question: "How can I request medical support?",
    answer: "You can request medical support by visiting our Patient Support page and filling out the form with your details and medical concern. Our team will review it and get back to you shortly.",
    keywords: ["request", "medical support", "apply", "help", "patient", "form"]
  },
  {
    id: "2",
    question: "How can I volunteer?",
    answer: "We are always looking for passionate volunteers! You can register by going to our Volunteer page and submitting your details, skills, and availability.",
    keywords: ["volunteer", "join", "help us", "contribute", "participate"]
  },
  {
    id: "3",
    question: "What documents are required?",
    answer: "Generally, we need a valid ID proof. If available, please also provide any previous medical records or referral letters relevant to your case.",
    keywords: ["document", "required", "needed", "proof", "id", "records", "papers"]
  },
  {
    id: "4",
    question: "How do I contact support?",
    answer: "You can reach us at +91 98765 43210 or email us at care@jaruratcare.org. We are available Monday to Saturday, 9AM to 6PM.",
    keywords: ["contact", "reach", "phone", "email", "call", "support"]
  },
  {
    id: "5",
    question: "How much does the service cost?",
    answer: "All services provided by Jarurat Care are completely free of charge. We believe healthcare is a right, not a privilege.",
    keywords: ["cost", "free", "charge", "fee", "price", "money", "pay"]
  },
  {
    id: "6",
    question: "Where are you located?",
    answer: "We currently operate in 15 cities across India, including Delhi, Mumbai, Kolkata, Chennai, and Bangalore. Our main office is in New Delhi.",
    keywords: ["location", "city", "where", "area", "address", "cities", "operate"]
  }
];
