/* The Purpose Pattern in three hand-drawn parts, cut from the same ink drawing
   as the tree in the hero and in the Purpose Pattern Report (Nov 2026).
   Roots and trunk = Core Desires; branches and blossoms = Modes of Self-Gift;
   wind, rain and soil = Optimal Environments, conditions that exist without the tree.
   Drawings live in /public/tree/hand/. */

type Part = "desires" | "modes" | "env";

const drawing: Record<Part, string> = {
  desires: "/tree/hand/roots.svg",
  modes: "/tree/hand/crown.svg",
  env: "/tree/hand/ground.svg",
};

/* Same words as the Purpose Pattern Report (prompt 3.14 template, Nov 2026). */
const items: { part: Part; where: string; title: string; text: string; note?: string }[] = [
  { part: "desires", where: "The why · the roots and trunk", title: "Core Desires", text: "The innate longings at the root of your pattern" },
  { part: "modes", where: "The how · the branches and blossoms", title: "Modes of Self-Gift", text: "How your Purpose Pattern is visible to others" },
  { part: "env", where: "The where · the wind, rain and soil", title: "Optimal Environments", text: "The settings in which you are most yourself" },
]

function Drawing({ part, className }: { part: Part; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={drawing[part]} alt="" aria-hidden="true" />;
}

/* Also used on the Methodology page so both pages share the same drawings. */
export { Drawing as TreeIcon };

function Part({ part, align }: { part: Part; align: "left" | "right" | "center" }) {
  const it = items.find((i) => i.part === part)!;
  return (
    <div className={`pplate-item pplate-item--${align}`}>
      <p className="ppart-where">{it.where}</p>
      <h3 className="ppart-title">{it.title}</h3>
      <p className="ppart-text">{it.text}</p>
      {it.note && <p className="ppart-text ppart-note">{it.note}</p>}
    </div>
  );
}

/* The whole tree, with each part named beside it, as on the report's statement page:
   Modes level with the crown, Optimal Environments level with the wind, Core Desires under the roots. */
export function PurposeTree() {
  return (
    <div className="pplate" role="group" aria-label="The three dimensions of the Purpose Pattern">
      <div className="pplate-left"><Part part="modes" align="right" /></div>
      <div className="pplate-art" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="pplate-wide" src="/tree/hand/plate.svg" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="pplate-narrow" src="/tree/hand/tree.svg" alt="" />
      </div>
      <div className="pplate-right"><Part part="env" align="left" /></div>
      <div className="pplate-bottom"><Part part="desires" align="center" /></div>
    </div>
  );
}
