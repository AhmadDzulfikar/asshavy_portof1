import { MapleLeaf } from "./MapleLeaf";

/** Leaf positions, so that placeholders next to each other do not look identical. */
const layouts = [
  { leaf: "-right-[6%] -top-[8%] rotate-[14deg]", glow: "100% 0%" },
  { leaf: "right-[6%] -top-[14%] -rotate-[22deg]", glow: "78% 0%" },
  { leaf: "-right-[10%] top-[2%] -rotate-[48deg]", glow: "100% 38%" },
  { leaf: "right-[2%] -top-[4%] rotate-[38deg]", glow: "90% 12%" },
  { leaf: "right-[12%] -top-[10%] rotate-[4deg]", glow: "70% 0%" },
];

type PlaceholderProps = {
  /** Organizer or project name. Leave it out where the name is already right next to it. */
  name?: string;
  /** Position in the list, which picks the leaf layout. */
  index?: number;
};

/** Fills the nearest positioned parent. */
export function Placeholder({ name, index = 0 }: PlaceholderProps) {
  const layout = layouts[index % layouts.length];
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-end overflow-hidden bg-[#22130f] [container-type:size]"
      style={{
        backgroundImage: `radial-gradient(95% 130% at ${layout.glow}, rgb(226 85 58 / 0.3), rgb(242 180 90 / 0.08) 50%, transparent 78%)`,
      }}
    >
      {/* The leaf fades out towards the name so the two never compete. */}
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_30%,transparent_82%)]">
        <MapleLeaf variant="outline" className={`absolute size-[min(98cqh,84cqw)] text-gold/45 ${layout.leaf}`} />
      </div>
      {name && (
        <p className="relative max-w-[94%] p-4 font-display text-base leading-snug font-semibold text-balance text-cream/90 @xs:text-lg @xl:p-7 @xl:text-3xl">
          {name}
        </p>
      )}
    </div>
  );
}
