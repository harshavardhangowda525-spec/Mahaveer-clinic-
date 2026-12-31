import { Armchair, MessagesSquare, ScanLine, ShieldCheck, UsersRound } from "lucide-react";

const principles = [
  { Icon: Armchair, title: "Comfort and personal attention", text: "Time to settle in, and care shaped around you." },
  { Icon: ShieldCheck, title: "A hygienic clinical environment", text: "Clean instruments and surfaces for every patient." },
  { Icon: ScanLine, title: "Modern dental equipment", text: "Tools that help the dentist see clearly and work precisely." },
  { Icon: MessagesSquare, title: "Clear treatment explanations", text: "Plain words about what was found and what comes next." },
  { Icon: UsersRound, title: "Family-friendly care", text: "One clinic for children, parents and grandparents." },
];

export function Principles() {
  return (
    <ul>
      {principles.map(({ Icon, title, text }) => (
        <li key={title} data-reveal className="group flex gap-5 border-t border-ink/15 py-5 last:border-b">
          <Icon strokeWidth={1.4} className="mt-0.5 size-7 shrink-0 text-bronze transition-transform duration-500 ease-silk group-hover:-translate-y-1" aria-hidden />
          <div><h3 className="font-sans! text-[1.1rem]! font-semibold! leading-snug! tracking-normal!">{title}</h3><p className="mt-1 text-slate">{text}</p></div>
        </li>
      ))}
    </ul>
  );
}
