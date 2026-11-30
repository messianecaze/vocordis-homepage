/* The Purpose Pattern in three hand-drawn parts, cut from the same ink drawing
   as the tree in the hero and in the Purpose Pattern Report (Nov 2026).
   Roots and trunk = Core Desires; branches and blossoms = Modes of Self-Gift;
   wind, rain and soil = Optimal Environments, conditions that exist without the tree.
   Drawings live in /public/tree/hand/. Wording unchanged. */

type Part = "desires" | "modes" | "env";

const drawing: Record<Part, string> = {
  desires: "/tree/hand/roots.svg",
  modes: "/tree/hand/crown.svg",
  env: "/tree/hand/ground.svg",
};

const items: { part: Part; where: string; title: string; text: string; note?: string }[] = [
  { part: "desires", where: "The roots and trunk", title: "Core Desires", text: "The fundamental drives woven into who you are", note: "They require no justification." },
  { part: "modes", where: "The branches and blossoms", title: "Modes of Self-Gift", text: "The characteristic ways you give yourself to others" },
  { part: "env", where: "The wind, rain and soil", title: "Optimal Environments", text: "The conditions in which you naturally flourish" },
];

function Drawing({ part, className }: { part: Part; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={drawing[part]} alt="" aria-hidden="true" />;
}

/* Also used on the Methodology page so both pages share the same drawings. */
export { Drawing as TreeIcon };

export function PurposeTree() {
  return (
    <ol className="pparts" aria-label="The three dimensions of the Purpose Pattern">
      {items.map((it) => (
        <li key={it.part} className="ppart">
          <div className="ppart-art">
            <Drawing part={it.part} />
          </div>
          <p className="ppart-where">{it.where}</p>
          <h3 className="ppart-title">{it.title}</h3>
          <p className="ppart-text">{it.text}</p>
          {it.note && <p className="ppart-text ppart-note">{it.note}</p>}
        </li>
      ))}
    </ol>
  );
}
