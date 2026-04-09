import { Star } from "lucide-react";

interface TestimonialProps {
  name: string;
  initial: string;
  color: string;
  text: string;
}

const testimonials: TestimonialProps[] = [
  { name: "Erik L.", initial: "E", color: "bg-blue-600", text: "Works perfectly! No more worrying on the subway." },
  { name: "Anna S.", initial: "A", color: "bg-emerald-600", text: "Activated in 2 minutes. Super easy!" },
  { name: "Johan D.", initial: "J", color: "bg-amber-600", text: "Recommend to anyone working with sensitive data." },
];

const TestimonialCard = ({ name, initial, color, text }: TestimonialProps) => (
  <div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-stat-icon/20 text-sm font-semibold text-stat-icon">
          {initial}
        </div>
        <span className="font-bold text-foreground">{name}</span>
      </div>
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-star text-star" />
        ))}
      </div>
    </div>
    <p className="text-sm font-bold text-muted-foreground">{text}</p>
  </div>
);

const TestimonialList = () => (
  <div className="flex flex-col gap-3">
    {testimonials.map((t) => (
      <TestimonialCard key={t.name} {...t} />
    ))}
  </div>
);

export default TestimonialList;
