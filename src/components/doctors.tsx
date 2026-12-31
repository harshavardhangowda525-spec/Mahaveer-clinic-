import Image from "next/image";
import { doctors } from "@/content/people";
import { ArchTeeth } from "./arch";

export function Doctors() {
  return (
    <ul className="grid gap-6 lg:grid-cols-2">
      {doctors.map((d) => (
        <li key={d.name} data-reveal className="group grid grid-cols-[7.5rem_1fr] items-center gap-6 rounded-card bg-paper p-6 shadow-card sm:grid-cols-[10rem_1fr] sm:gap-8 sm:p-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-mist">
            {d.photo ? (
              <Image src={d.photo} alt={d.name} fill sizes="10rem" className="object-cover" />
            ) : (
              <div aria-hidden className="night grid size-full place-items-center">
                <svg viewBox="0 0 100 125" className="col-start-1 row-start-1 size-full transition-transform duration-1000 ease-silk group-hover:scale-105">
                  <ArchTeeth cx={50} cy={78} rx={35} ry={58} depth={7} className="fill-gold/70" />
                </svg>
                <span className="col-start-1 row-start-1 pt-8 font-display text-4xl">{d.initials}</span>
              </div>
            )}
          </div>
          <div>
            <h3 className="display-md">{d.name}</h3>
            <p className="mt-1 font-medium text-bronze">{d.credentials ?? d.role}</p>
            <p className="mt-3 text-slate">{d.about}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
