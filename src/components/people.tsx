import { useId } from "react";

/**
 * Original line-art people for the footer crowd: everyday folks drawn from a few
 * building blocks (hair, outfit, face details, accessories). viewBox is 200×300,
 * head-to-hips, cropped at the bottom like a crowd seen from the front.
 */

const INK = "#111";
const PAPER = "#fff";

export type Hair =
  | "short"
  | "side"
  | "long"
  | "bun"
  | "braid"
  | "curly"
  | "elder"
  | "hijab"
  | "cap"
  | "ponytail";
export type Outfit = "tee" | "shirt" | "polo" | "kurta" | "saree" | "hoodie" | "jacket" | "uniform";
export type Mouth = "smile" | "grin" | "flat" | "o";

export type Traits = {
  hair: Hair;
  outfit: Outfit;
  dark?: boolean; // outfit colour: black instead of white
  pattern?: "stripes" | "dots" | "checks";
  mouth?: Mouth;
  glasses?: boolean;
  bindi?: boolean;
  earrings?: boolean;
  mustache?: boolean;
  beard?: "full" | "stubble";
  phone?: boolean;
  bag?: boolean;
  backpack?: boolean;
  wave?: boolean;
  /** Relative height: kids ~0.72, adults ~1. */
  scale?: number;
};

const TORSO = "M24 300 C26 214 48 166 100 162 C152 166 174 214 176 300 Z";

function Pattern({ kind, clip, dark }: { kind: Traits["pattern"]; clip: string; dark?: boolean }) {
  const c = dark ? PAPER : INK;
  if (kind === "stripes") {
    return (
      <g clipPath={`url(#${clip})`} stroke={c} strokeWidth={5}>
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={0} x2={200} y1={182 + i * 15} y2={182 + i * 15} />
        ))}
      </g>
    );
  }
  if (kind === "dots") {
    return (
      <g clipPath={`url(#${clip})`} fill={c} stroke="none">
        {Array.from({ length: 70 }, (_, i) => {
          const row = Math.floor(i / 10);
          const x = 14 + (i % 10) * 19 + (row % 2) * 9;
          const y = 180 + row * 18;
          return <path key={i} d={`M${x} ${y} q3 -5 6 0 q-3 5 -6 0`} />;
        })}
      </g>
    );
  }
  if (kind === "checks") {
    return (
      <g clipPath={`url(#${clip})`} stroke={c} strokeWidth={2.5}>
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`v${i}`} x1={10 + i * 20} x2={10 + i * 20} y1={160} y2={300} />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`h${i}`} x1={0} x2={200} y1={178 + i * 18} y2={178 + i * 18} />
        ))}
      </g>
    );
  }
  return null;
}

function Outfit({ t, clip }: { t: Traits; clip: string }) {
  const fill = t.dark ? INK : PAPER;
  const line = t.dark ? PAPER : INK;
  const seams = (
    <g fill="none" stroke={line} strokeWidth={3}>
      <path d="M50 214 Q57 256 54 300" />
      <path d="M150 214 Q143 256 146 300" />
    </g>
  );

  switch (t.outfit) {
    case "tee":
      return (
        <>
          <path d={TORSO} fill={fill} />
          <Pattern kind={t.pattern} clip={clip} dark={t.dark} />
          <path d={TORSO} fill="none" />
          {seams}
          <path d="M84 162 Q100 184 116 162 Z" fill={PAPER} />
        </>
      );
    case "shirt":
    case "uniform":
      return (
        <>
          <path d={TORSO} fill={fill} />
          <Pattern kind={t.pattern} clip={clip} dark={t.dark} />
          <path d={TORSO} fill="none" />
          {seams}
          <path d="M88 160 L100 190 L112 160 Z" fill={PAPER} />
          <path d="M86 154 L100 188 L78 180 Z" fill={fill} />
          <path d="M114 154 L100 188 L122 180 Z" fill={fill} />
          <path d="M100 190 L100 300" fill="none" stroke={line} strokeWidth={3} />
          <circle cx={100} cy={214} r={2.5} fill={line} stroke="none" />
          <circle cx={100} cy={246} r={2.5} fill={line} stroke="none" />
          {t.outfit === "uniform" && <path d="M95 186 L105 186 L109 250 L100 262 L91 250 Z" fill={INK} />}
          {t.outfit === "shirt" && !t.phone && <path d="M122 214 h22 v20 h-22 Z" fill="none" stroke={line} strokeWidth={3} />}
        </>
      );
    case "polo":
      return (
        <>
          <path d={TORSO} fill={fill} />
          {seams}
          <path d="M90 160 L100 180 L110 160 Z" fill={PAPER} />
          <path d="M86 154 L100 180 L70 186 L74 166 Z" fill={fill} stroke={line} strokeWidth={3} />
          <path d="M114 154 L100 180 L130 186 L126 166 Z" fill={fill} stroke={line} strokeWidth={3} />
          <path d="M100 182 L100 214" fill="none" stroke={line} strokeWidth={3} />
          <circle cx={100} cy={194} r={2.3} fill={line} stroke="none" />
          <circle cx={100} cy={206} r={2.3} fill={line} stroke="none" />
        </>
      );
    case "kurta":
      return (
        <>
          <path d={TORSO} fill={fill} />
          <Pattern kind={t.pattern} clip={clip} dark={t.dark} />
          <path d={TORSO} fill="none" />
          {seams}
          <path d="M84 156 Q100 166 116 156 L116 164 Q100 174 84 164 Z" fill={fill} />
          <path d="M100 170 L100 222" fill="none" stroke={line} strokeWidth={3} />
          {[184, 198, 212].map((y) => (
            <circle key={y} cx={100} cy={y} r={2.3} fill={line} stroke="none" />
          ))}
        </>
      );
    case "saree":
      return (
        <>
          <path d={TORSO} fill={fill} />
          <Pattern kind={t.pattern} clip={clip} dark={t.dark} />
          <path d={TORSO} fill="none" />
          <path d="M80 164 Q100 192 120 164 Z" fill={PAPER} />
          {/* pallu draped over the left shoulder */}
          <path d="M122 160 C140 166 152 178 160 196 L96 300 L58 300 Z" fill={t.dark ? PAPER : INK} />
          <g fill={t.dark ? INK : PAPER} stroke="none">
            {Array.from({ length: 7 }, (_, i) => (
              <circle key={i} cx={146 - i * 10} cy={196 + i * 15} r={2.6} />
            ))}
          </g>
          <path d="M160 196 L96 300" fill="none" stroke={t.dark ? INK : PAPER} strokeWidth={3} />
        </>
      );
    case "hoodie":
      return (
        <>
          <path d={TORSO} fill={fill} />
          {seams}
          <path d="M62 172 Q100 136 138 172 Q100 196 62 172 Z" fill={fill} stroke={line} strokeWidth={3} />
          <path d="M84 166 Q100 182 116 166 Z" fill={PAPER} />
          <path d="M90 180 L88 214 M110 180 L112 214" fill="none" stroke={line} strokeWidth={3} />
          <path d="M66 262 Q100 252 134 262 L132 300 L68 300 Z" fill="none" stroke={line} strokeWidth={3} />
        </>
      );
    case "jacket":
      return (
        <>
          <path d={TORSO} fill={fill} />
          {seams}
          <path d="M80 164 L100 300 L120 164 Q100 176 80 164 Z" fill={t.dark ? PAPER : INK} />
          <Pattern kind={t.pattern} clip={`${clip}-inner`} dark={!t.dark} />
          <path d="M80 164 L94 230 L70 196 Z" fill={fill} stroke={line} strokeWidth={3} />
          <path d="M120 164 L106 230 L130 196 Z" fill={fill} stroke={line} strokeWidth={3} />
          <path d="M84 166 Q100 180 116 166 Z" fill={PAPER} />
        </>
      );
  }
}

function HairBack({ hair }: { hair: Hair }) {
  switch (hair) {
    case "long":
      return <path d="M64 94 C58 52 80 44 100 44 C122 44 144 52 138 94 L148 176 C132 186 118 176 116 154 L84 154 C82 176 68 186 52 176 Z" fill={INK} />;
    case "hijab":
      return <path d="M64 96 C58 46 82 38 100 38 C118 38 142 46 136 96 C140 132 152 150 172 176 C140 196 60 196 28 176 C48 150 60 132 64 96 Z" fill={INK} />;
    case "ponytail":
      return <path d="M126 62 C150 64 156 96 148 128 C144 110 138 92 128 82 Z" fill={INK} />;
    default:
      return null;
  }
}

/** The braid falls over the shoulder, so it is drawn on top of the outfit. */
function Braid() {
  return (
    <g fill={INK}>
      {Array.from({ length: 7 }, (_, i) => (
        <ellipse key={i} cx={66 - i * 1.5} cy={124 + i * 16} rx={10 - i * 0.6} ry={10} />
      ))}
      <path d="M60 236 l-4 14 l10 0 Z" />
    </g>
  );
}

function HairFront({ hair }: { hair: Hair }) {
  switch (hair) {
    case "short":
      return <path d="M70 86 C66 52 86 40 104 42 C124 42 136 56 131 86 C126 70 116 64 100 66 C86 66 76 72 70 86 Z" fill={INK} />;
    case "side":
      // Short sides, volume on top swept towards one side; ends above the brows.
      return (
        <>
          <path d="M70 90 C62 58 78 34 106 34 C130 34 144 50 136 82 C132 70 124 62 112 60 C100 58 88 62 80 70 C75 75 72 82 70 90 Z" fill={INK} />
        </>
      );
    case "long":
    case "braid":
    case "ponytail":
      return <path d="M70 92 C68 56 86 46 100 50 C114 46 132 56 130 92 C122 70 110 62 100 58 C90 62 78 70 70 92 Z" fill={INK} />;
    case "bun":
      return (
        <>
          <circle cx={100} cy={44} r={15} fill={INK} />
          <path d="M70 90 C68 58 86 50 100 52 C114 50 132 58 130 90 C122 72 110 64 100 62 C90 64 78 72 70 90 Z" fill={INK} />
        </>
      );
    case "curly":
      return (
        <g fill={INK}>
          {[
            [72, 74], [76, 58], [88, 48], [102, 44], [116, 48], [127, 58], [130, 74], [70, 90], [131, 90],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={13} />
          ))}
        </g>
      );
    case "elder":
      return (
        <g fill={PAPER}>
          <path d="M70 102 C62 84 68 66 82 64 C76 78 76 90 74 102 Z" />
          <path d="M130 102 C138 84 132 66 118 64 C124 78 124 90 126 102 Z" />
          <path d="M92 56 q8 -8 16 0" fill="none" />
        </g>
      );
    case "hijab":
      return <path d="M70 82 C74 60 88 54 100 54 C112 54 126 60 130 82 C120 70 80 70 70 82 Z" fill={INK} />;
    case "cap":
      return (
        <>
          <path d="M68 80 C66 50 86 40 100 40 C116 40 134 50 132 80 Z" fill={INK} />
          <path d="M98 78 C116 74 140 76 152 84 C140 88 116 86 98 84 Z" fill={INK} />
        </>
      );
  }
}

function Face({ t, blink }: { t: Traits; blink?: boolean }) {
  const mouth = t.mouth ?? "smile";
  return (
    <>
      <g className={blink ? "p-blink" : undefined} style={{ transformOrigin: "100px 92px" }} fill={INK} stroke="none">
        <ellipse cx={88} cy={93} rx={3.2} ry={3.8} />
        <ellipse cx={112} cy={93} rx={3.2} ry={3.8} />
      </g>
      <g fill="none" strokeWidth={3.2}>
        <path d="M81 83 Q87 79 94 82" />
        <path d="M106 82 Q113 79 119 83" />
        <path d="M100 96 Q96 106 101 108" />
      </g>
      {t.beard === "full" && (
        <path d="M71 98 C72 126 86 132 100 132 C114 132 128 126 129 98 C126 114 116 120 100 120 C84 120 74 114 71 98 Z" fill={INK} />
      )}
      {t.beard === "stubble" && (
        <g fill={INK} stroke="none" opacity={0.75}>
          {Array.from({ length: 18 }, (_, i) => {
            const a = Math.PI * (0.12 + (i / 17) * 0.76);
            return <circle key={i} cx={100 - Math.cos(a) * 24} cy={106 + Math.sin(a) * 16} r={1.1} />;
          })}
        </g>
      )}
      {t.mustache && <path d="M88 111 Q94 105 100 109 Q106 105 112 111 Q106 114 100 112 Q94 114 88 111 Z" fill={INK} />}
      <g fill="none" stroke={t.beard === "full" ? PAPER : INK} strokeWidth={3.2}>
        {mouth === "smile" && <path d="M91 116 Q100 123 109 116" />}
        {mouth === "flat" && <path d="M93 118 L107 118" />}
        {mouth === "grin" && <path d="M90 115 Q100 128 110 115 Z" fill={PAPER} stroke={INK} />}
        {mouth === "o" && <ellipse cx={100} cy={118} rx={4} ry={5} fill={INK} />}
      </g>
      {t.bindi && <circle cx={100} cy={75} r={2.6} fill={INK} stroke="none" />}
      {t.glasses && (
        <g fill="none" strokeWidth={3}>
          <circle cx={88} cy={93} r={9.5} />
          <circle cx={112} cy={93} r={9.5} />
          <path d="M97.5 92 Q100 89 102.5 92 M78.5 91 L71 88 M121.5 91 L129 88" />
        </g>
      )}
    </>
  );
}

function Extras({ t }: { t: Traits }) {
  const fill = t.dark ? INK : PAPER;
  return (
    <>
      {t.bag && (
        <>
          <path d="M70 168 L146 300" stroke={INK} strokeWidth={11} fill="none" />
          <path d="M70 168 L146 300" stroke={PAPER} strokeWidth={4} fill="none" />
        </>
      )}
      {t.backpack && (
        <g fill={INK}>
          <path d="M62 178 C70 176 76 180 76 186 L72 300 L60 300 Z" />
          <path d="M138 178 C130 176 124 180 124 186 L128 300 L140 300 Z" />
        </g>
      )}
      {t.phone && (
        <>
          <path d="M44 300 L72 226 L94 234 L72 300 Z" fill={fill} />
          <rect x={84} y={190} width={20} height={32} rx={4} fill={INK} transform="rotate(-14 94 206)" />
          <ellipse cx={86} cy={222} rx={12} ry={9} fill={PAPER} />
          <path d="M80 216 q6 -4 12 0" fill="none" strokeWidth={2.5} />
        </>
      )}
    </>
  );
}

export function Person({ t, animated = false, className }: { t: Traits; animated?: boolean; className?: string }) {
  const id = useId().replace(/:/g, "");
  const clip = `torso-${id}`;
  const fill = t.dark ? INK : PAPER;
  return (
    <svg viewBox="0 0 200 300" className={className} aria-hidden="true" overflow="visible">
      <defs>
        <clipPath id={clip}>
          <path d={TORSO} />
        </clipPath>
        <clipPath id={`${clip}-inner`}>
          <path d="M80 164 L100 300 L120 164 Z" />
        </clipPath>
      </defs>
      <g stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
        {/* Head sits 20 units lower than its drawing coordinates, giving a short neck. */}
        <g transform="translate(0 20)">
          <g className={animated ? "p-tilt" : undefined} style={{ transformOrigin: "100px 140px" }}>
            <HairBack hair={t.hair} />
            <path d="M88 110 L88 150 L112 150 L112 110" fill={PAPER} />
          </g>
        </g>
        <Outfit t={t} clip={clip} />
        {t.hair === "braid" && <Braid />}
        <g transform="translate(0 20)">
        <g className={animated ? "p-tilt" : undefined} style={{ transformOrigin: "100px 140px" }}>
          {t.hair !== "hijab" && (
            <>
              <ellipse cx={71} cy={94} rx={6.5} ry={9.5} fill={PAPER} />
              <ellipse cx={129} cy={94} rx={6.5} ry={9.5} fill={PAPER} />
            </>
          )}
          {t.earrings && t.hair !== "hijab" && (
            <>
              <circle cx={70} cy={108} r={3.5} fill={INK} />
              <circle cx={130} cy={108} r={3.5} fill={INK} />
            </>
          )}
          <ellipse cx={100} cy={90} rx={29.5} ry={36} fill={PAPER} />
          <Face t={t} blink={animated} />
          <HairFront hair={t.hair} />
        </g>
        </g>
        <Extras t={t} />
        {t.wave && (
          <g className={animated ? "p-wave" : undefined} style={{ transformOrigin: "160px 300px" }}>
            {/* forearm raised from the bottom edge, open palm waving */}
            <path d="M150 300 L156 210 L180 210 L178 300 Z" fill={PAPER} />
            <path d="M146 300 L150 268 L182 268 L182 300 Z" fill={fill} />
            <path
              d="M154 214 C150 200 150 186 154 178 L156 194 L157 160 C157 153 166 153 166 160 L166 190 L168 154 C168 147 177 147 177 154 L176 190 L180 162 C181 155 189 156 188 163 L185 196 L192 182 C195 176 203 179 200 186 L186 214 Z"
              fill={PAPER}
            />
          </g>
        )}
      </g>
    </svg>
  );
}

/** You, standing still in the middle of the crowd. */
export const ME: Traits = {
  hair: "side",
  outfit: "polo",
  dark: true,
  mustache: true,
  beard: "stubble",
  mouth: "smile",
  wave: true,
};

/** The passers-by. */
export const CROWD: Traits[] = [
  { hair: "long", outfit: "saree", bindi: true, earrings: true, pattern: "dots" },
  { hair: "short", outfit: "shirt", mustache: true, pattern: "checks" },
  { hair: "elder", outfit: "kurta", glasses: true, mustache: true, mouth: "flat" },
  { hair: "hijab", outfit: "tee", dark: true, glasses: true },
  { hair: "cap", outfit: "tee", pattern: "stripes", scale: 0.72, mouth: "grin", backpack: true },
  { hair: "bun", outfit: "kurta", dark: true, bindi: true, earrings: true, phone: true },
  { hair: "side", outfit: "jacket", dark: true, beard: "full", pattern: "stripes" },
  { hair: "braid", outfit: "uniform", scale: 0.74, mouth: "o", backpack: true },
  { hair: "curly", outfit: "tee", glasses: true, mouth: "grin", bag: true },
  { hair: "short", outfit: "polo", beard: "stubble", phone: true },
  { hair: "long", outfit: "tee", dark: true, earrings: true, mouth: "smile" },
  { hair: "elder", outfit: "shirt", glasses: true, beard: "full", mouth: "smile" },
  { hair: "ponytail", outfit: "hoodie", mouth: "smile", phone: true },
  { hair: "short", outfit: "kurta", pattern: "dots", mustache: true, bag: true },
  { hair: "bun", outfit: "saree", dark: true, glasses: true, bindi: true, mouth: "flat" },
  { hair: "side", outfit: "tee", pattern: "stripes", mouth: "o", scale: 0.78 },
  { hair: "hijab", outfit: "kurta", pattern: "dots", mouth: "smile", bag: true },
  { hair: "curly", outfit: "shirt", dark: true, mustache: true, phone: true },
  { hair: "long", outfit: "jacket", glasses: true, earrings: true },
  { hair: "short", outfit: "hoodie", dark: true, beard: "stubble", mouth: "flat" },
  { hair: "braid", outfit: "kurta", dark: true, bindi: true, earrings: true, mouth: "grin" },
  { hair: "cap", outfit: "polo", mustache: true, bag: true },
];
