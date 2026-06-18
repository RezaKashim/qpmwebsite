"use client";

import { useState } from "react";
import { services } from "@/lib/site";

export default function ServiceTabs() {
  const [active, setActive] = useState(0);
  const s = services[active];

  return (
    <div>
      <div className="tabs" role="tablist">
        {services.map((svc, i) => (
          <button
            key={svc.slug}
            role="tab"
            aria-selected={i === active}
            className={`tab ${i === active ? "active" : ""}`}
            onClick={() => setActive(i)}
          >
            {svc.tab}
          </button>
        ))}
      </div>

      <div className={`split ${active % 2 === 1 ? "split--reverse" : ""}`}>
        <div className="split__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.image} alt={s.heading} />
        </div>
        <div>
          <h2>{s.heading}</h2>
          <ul className="checklist mt-1">
            {s.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
