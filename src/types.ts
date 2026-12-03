export interface Course {
  id: string;
  name: string;
  image: string;
  tags: string[];
  description: string;
  oldPrice: string;
  price: string;
  lessonsCount: string;
  duration: string;
  syllabus: { title: string; desc: string }[];
}

export interface FAQItem {
  question: string;
  answer: string;
}
