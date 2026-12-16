import { useId } from 'react';

/* Full-colour anatomical kidney artwork (inline SVG, no image files).
   The kidney is drawn in a 100×100 box with its hilum (the notch where the vessels enter) on the right. */

const OUTLINE = 'M51 7C29 4 11 24 11 50c0 28 18 47 39 44 14-2 19-15 13-26-5-9-11-12-11-19s8-11 13-19c7-11 0-21-14-23Z';
const PYRAMID = 'M0 0C-2-3-7.4-9-6.8-13.4-6-17.6 6-17.6 6.8-13.4 7.4-9 2-3 0 0Z';
/** [x, y, angle] of each renal pyramid's tip */
const PYRAMIDS = [[51, 31, 10], [40, 34, -40], [33.5, 44.5, -78], [33.5, 57, -104], [39, 68, -142], [50, 72, 182]];

/** Gradient ids must be unique per drawing, and safe inside url(#…). */
export const useArtId = () => `k${useId().replace(/\W/g, '')}`;

export function KidneyDefs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-cortex`} cx=".34" cy=".3" r=".8">
        <stop offset="0" stopColor="#ee9082" /><stop offset=".42" stopColor="#c9504a" />
        <stop offset=".8" stopColor="#98302f" /><stop offset="1" stopColor="#6f1c22" />
      </radialGradient>
      <radialGradient id={`${id}-cut`} cx=".5" cy=".5" r=".6">
        <stop offset="0" stopColor="#f3b5a0" /><stop offset=".7" stopColor="#e08a77" /><stop offset="1" stopColor="#c9605a" />
      </radialGradient>
      <linearGradient id={`${id}-pyr`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8f2a30" /><stop offset="1" stopColor="#c4554f" />
      </linearGradient>
      <linearGradient id={`${id}-artery`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f4695d" /><stop offset="1" stopColor="#b81f24" />
      </linearGradient>
      <linearGradient id={`${id}-vein`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6f9cf0" /><stop offset="1" stopColor="#2a4fae" />
      </linearGradient>
      <linearGradient id={`${id}-ureter`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffe7ac" /><stop offset="1" stopColor="#e0a94e" />
      </linearGradient>
      <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" /></filter>
      <clipPath id={`${id}-clip`}><path d={OUTLINE} /></clipPath>
    </defs>
  );
}

/** The organ itself. `cut` opens it to show cortex, pyramids and renal pelvis. */
export function KidneyBody({ id, cut = false }: { id: string; cut?: boolean }) {
  return (
    <g>
      <path d={OUTLINE} fill={`url(#${id}-cortex)`} />
      <g clipPath={`url(#${id}-clip)`}>
        {cut ? (
          <>
            <path d={OUTLINE} fill={`url(#${id}-cut)`} transform="translate(2.7 3) scale(.94)" />
            {PYRAMIDS.map(([x, y, a]) => (
              <g key={a} transform={`translate(${x} ${y}) rotate(${a})`}>
                <path d={PYRAMID} fill={`url(#${id}-pyr)`} />
                <path d="M0-3V-14M-1-4-3.6-13M1-4 3.6-13" stroke="#f0a393" strokeWidth=".6" opacity=".7" fill="none" strokeLinecap="round" />
              </g>
            ))}
            <g fill="none" stroke="#f7d58a" strokeLinecap="round">
              <path strokeWidth="4.4" d="M54 51C51 44 51 38 51 32M52 51C46 46 43 41 40.500 35.500M52 51C45 50 40 47 35 45M52 52C45 53 40 55 35 56.700M52 52C47 57 43 62 40 67M54 52C51 59 50.500 65 50 71" />
              <path strokeWidth="9" d="M50 51.500h7" />
            </g>
          </>
        ) : (
          <>
            <path d="M74 22C58 34 50 42 50 49s9 14 24 30" fill="none" stroke="#5c141b" strokeWidth="9" opacity=".5" filter={`url(#${id}-soft)`} />
            <path d="M30 86C18 76 14 62 14 50" fill="none" stroke="#4f1018" strokeWidth="5" opacity=".3" filter={`url(#${id}-soft)`} />
          </>
        )}
        <path d="M21 42C23 28 32 17 45 13" fill="none" stroke="#fff" strokeWidth={cut ? 2 : 5} strokeLinecap="round" opacity={cut ? .45 : .5} filter={cut ? undefined : `url(#${id}-soft)`} />
        {!cut && <path d="M24 35C27 27 32 21 39 17.500" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" opacity=".75" />}
      </g>
      <path d={OUTLINE} fill="none" stroke="#6b1a20" strokeOpacity=".45" strokeWidth="1" />
    </g>
  );
}

/** One kidney with renal artery, vein and ureter — used for the logo and icons. */
export default function KidneyArt({ size = 48, cut = false, className }: { size?: number | string; cut?: boolean; className?: string }) {
  const id = useArtId();
  return (
    <svg className={className} width={size} height={size} viewBox="4 0 100 100" aria-hidden="true">
      <KidneyDefs id={id} />
      <path d="M58 54C70 57 73 68 73 79v19" fill="none" stroke="#c98f35" strokeWidth="8" strokeLinecap="round" />
      <path d="M58 54C70 57 73 68 73 79v19" fill="none" stroke="#ffdf98" strokeWidth="5" strokeLinecap="round" />
      <KidneyBody id={id} cut={cut} />
      {cut && <path d="M54 52C70 56 73 68 73 79v19" fill="none" stroke="#ffdf98" strokeWidth="5" strokeLinecap="round" />}
      <path d="M54 53C68 54 80 52 99 52" fill="none" stroke="#2a4fae" strokeWidth="9" strokeLinecap="round" />
      <path d="M56 51.500C69 52.500 80 50.500 98 50.500" fill="none" stroke="#7ea7f4" strokeWidth="2.600" strokeLinecap="round" />
      <path d="M54 46C67 46 78 39 99 39" fill="none" stroke="#b81f24" strokeWidth="7.500" strokeLinecap="round" />
      <path d="M57 44.500C68 44 78 37.500 98 37.500" fill="none" stroke="#f98b80" strokeWidth="2.200" strokeLinecap="round" />
    </svg>
  );
}

/** The whole urinary system: both kidneys, great vessels, ureters and bladder. Seen from the front. */
export function UrinarySystem({ className }: { className?: string }) {
  const id = useArtId();
  const ureters = 'M86 92C118 94 127 118 127 150c0 34 8 52 22 66M234 83C202 85 193 112 193 148c0 34-8 54-22 68';
  return (
    <svg className={className} viewBox="24 4 272 258" role="img" aria-label="Illustration of the kidneys, renal arteries and veins, ureters and bladder">
      <KidneyDefs id={id} />
      <defs>
        <linearGradient id={`${id}-ao`}><stop offset="0" stopColor="#f4695d" /><stop offset=".45" stopColor="#d93a36" /><stop offset="1" stopColor="#97151c" /></linearGradient>
        <linearGradient id={`${id}-ivc`}><stop offset="0" stopColor="#7ea7f4" /><stop offset=".45" stopColor="#4470cf" /><stop offset="1" stopColor="#23408f" /></linearGradient>
        <radialGradient id={`${id}-bl`} cx=".38" cy=".3" r=".8"><stop offset="0" stopColor="#ffe9b8" /><stop offset=".55" stopColor="#f0b968" /><stop offset="1" stopColor="#bd7a35" /></radialGradient>
      </defs>

      {/* the patient's right kidney sits slightly lower; the left one is cut open */}
      <g transform="translate(22 30) scale(1.2)"><KidneyBody id={id} /></g>
      <g transform="translate(298 20) scale(-1.2 1.2)"><KidneyBody id={id} cut /></g>

      {/* ureters */}
      <path d={ureters} fill="none" stroke="#b57d2d" strokeWidth="7" strokeLinecap="round" />
      <path d={ureters} fill="none" stroke="#ffdf98" strokeWidth="4" strokeLinecap="round" />

      {/* renal arteries run behind the vena cava */}
      <g fill="none" strokeLinecap="round">
        <path d="M172 78C150 78 122 82 88 85M172 74C196 71 212 74 232 76" stroke="#b81f24" strokeWidth="8" />
        <path d="M172 76C150 76 122 80 90 83M174 72C196 69 212 72 230 74" stroke="#f98b80" strokeWidth="2" />
      </g>
      <path d="M163 6h17v128c0 8 7 18 14 30l-11 5c-5-9-9-17-11-22-3 5-5 12-8 20l-10-5c6-12 9-20 9-28Z" fill={`url(#${id}-ao)`} />
      <path d="M138 6h20v132c0 9-2 19-6 30l-9-4c2-6 3-11 3-16-3 6-7 13-11 20l-10-5c8-13 13-22 13-31Z" fill={`url(#${id}-ivc)`} />
      <g fill="none" strokeLinecap="round">
        <path d="M144 94C126 94 108 94 87 93M152 88C180 88 208 87 233 84" stroke="#2a4fae" strokeWidth="9" />
        <path d="M143 92C126 92 108 92 89 91M154 86C180 86 208 85 231 82" stroke="#8fb4f8" strokeWidth="2" />
      </g>

      {/* bladder */}
      <path d="M160 206c24 0 35 10 35 24 0 15-16 24-29 26v6h-12v-6c-13-2-29-11-29-26 0-14 11-24 35-24Z" fill={`url(#${id}-bl)`} />
      <path d="M137 224c3-6 10-9 18-9.500" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}
