import React from "react";

/* ================================================================
   DE TAKWIJZER-TAK — merkdragend kunstwerk (versie 1)
   ----------------------------------------------------------------
   Illustratieve principes:
   • De tak is een gevulde, taps toelopende VORM (geen lijn):
     dik bij de voet, vloeiend uitlopend naar een fijne punt.
   • Blaadjes zijn gevulde vormen in drie tinten, elk met een
     subtiele nerf — als met de hand getekend.
   • Een vage achtergrondtak geeft diepte (gelaagdheid).
   • Puur SVG + één zacht kleurverloop. Geen filters, geen JS.
   • Zachte eenmalige verschijning via CSS; reduced-motion = stil.
   ================================================================ */

const KLEUR = {
  cream: "#F5F2EB",
  forest: "#1A2E1A",
  takDonker: "#A89A78",   // schaduwkant van de tak
  tak: "#C4B89B",         // hoofdtint
  takLicht: "#D9D0B4",    // lichte blaadjes
  takDiep: "#AFA284",     // diepe blaadjes
  goudZweem: "#CDB489",   // enkele blaadjes met gouden zweem
  nerf: "#8F855F",        // bladnerven
  achter: "#E9E2CD",      // achtergrondlaag
};


/* Eén blad: gevulde vorm + nerf. Positie, draaiing, schaal en tint per blad. */
function Blad({ x, y, hoek = 0, s = 1, tint = KLEUR.tak, glans = false, i = 0 }) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${hoek}) scale(${s})`}
      className="kunst-blad"
      style={{ animationDelay: `${0.5 + i * 0.045}s` }}
    >
      <path
        d="M0 0 C7 -9 16 -11.5 23.5 -9.5 C20.5 -1 11 4 2 3 C0.8 2 0 1 0 0 Z"
        fill={glans ? "url(#bladGlans)" : tint}
      />
      <path
        d="M2 1 C9 -3 15.5 -6 21 -8.5"
        stroke={KLEUR.nerf}
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
    </g>
  );
}

/* Knopje aan een twijguiteinde */
function Knop({ x, y, hoek = 0, s = 1, i = 0 }) {
  return (
    <path
      d={`M${x} ${y} q${3 * s} ${-5 * s} ${1.2 * s} ${-8.5 * s} q${-4 * s} ${3 * s} ${-1.2 * s} ${8.5 * s}Z`}
      fill={KLEUR.takDiep}
      transform={`rotate(${hoek} ${x} ${y})`}
      className="kunst-blad"
      style={{ animationDelay: `${1.3 + i * 0.08}s` }}
    />
  );
}

export function TakIllustratie({ className }) {
  return (
    <svg viewBox="0 0 440 660" fill="none" className={className} aria-hidden="true">
      <defs>
        {/* Zacht verloop op de tak: licht aan de bovenkant, dieper onderaan */}
        <linearGradient id="takVerloop" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={KLEUR.tak} />
          <stop offset="1" stopColor={KLEUR.takDonker} />
        </linearGradient>
        {/* Glans voor enkele blaadjes */}
        <linearGradient id="bladGlans" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={KLEUR.takLicht} />
          <stop offset="1" stopColor={KLEUR.goudZweem} />
        </linearGradient>
      </defs>

      {/* ------- ACHTERGRONDLAAG: vage tweede tak voor diepte ------- */}
      <g className="kunst-laag" style={{ animationDelay: "0.15s" }}>
        <path
          d="M150 610 C190 540 232 480 262 415 C290 353 306 295 330 240
             C331 237 328 236 326 238 C300 292 282 351 254 412
             C224 477 184 538 142 606 Z"
          fill={KLEUR.achter}
        />
        {[
          [318, 248, -60, 1.1], [336, 226, -35, 0.95], [300, 268, -90, 0.9],
          [280, 330, -75, 0.85], [252, 400, -100, 0.8],
        ].map(([x, y, hoek, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${hoek}) scale(${s})`}>
            <path d="M0 0 C7 -9 16 -11.5 23.5 -9.5 C20.5 -1 11 4 2 3 C0.8 2 0 1 0 0 Z" fill={KLEUR.achter} />
          </g>
        ))}
      </g>

      {/* ------- HOOFDSTAM: gevulde, taps toelopende vorm ------- */}
      <g className="kunst-laag" style={{ animationDelay: "0s" }}>
        <path
          d="M88 646
             C130 586 170 528 199 474
             C228 420 245 373 255 332
             C265 291 281 251 298 218
             C310 195 321 156 330 123
             C330.6 120.5 328 119.5 327 122
             C318 155 307 196 295 220
             C278 253 262 292 252 334
             C242 375 226 422 197 476
             C168 530 130 588 82 650 Z"
          fill="url(#takVerloop)"
        />

        {/* Zijtak rechts-onder */}
        <path
          d="M254 326
             C288 323 320 313 354 297
             C356 296 355.5 293.5 353 294.5
             C319 308 288 317 254 319.5 Z"
          fill="url(#takVerloop)"
        />
        {/* Zijtak rechts-boven (de grootste) */}
        <path
          d="M282 240
             C318 232 356 212 396 183
             C398 181.5 396.5 179 394 180.5
             C355 207 317 226 281 233.5 Z"
          fill="url(#takVerloop)"
        />
        {/* Zijtak links */}
        <path
          d="M297 220
             C272 204 249 186 222 162
             C220 160.5 218 162.5 220 164.5
             C246 189 269 208 294 225 Z"
          fill="url(#takVerloop)"
        />
        {/* Lage zijtak rechts */}
        <path
          d="M232 398
             C262 398 290 393 320 384
             C322 383.5 321.5 381 319 381.5
             C290 389 262 393.5 232 393 Z"
          fill="url(#takVerloop)"
        />
        {/* Topscheut */}
        <path
          d="M323 132
             C336 116 350 100 366 86
             C368 84.5 366.5 82 364.5 83.5
             C349 97 335 112 321 129 Z"
          fill="url(#takVerloop)"
        />

        {/* Fijnste twijgjes: haarlijnen aan de uiteinden */}
        <g stroke={KLEUR.takDonker} strokeWidth="1.1" strokeLinecap="round" opacity="0.9">
          <path d="M394 182 C404 176 412 168 418 160" />
          <path d="M396 184 C406 186 416 186 424 183" />
          <path d="M366 86 C372 78 376 70 378 62" />
          <path d="M222 163 C214 156 208 148 204 139" />
          <path d="M354 297 C364 296 374 292 382 286" />
          <path d="M320 385 C330 384 339 380 346 374" />
        </g>
      </g>

      {/* ------- BLAADJES: drie tinten, afwisselend, met nerf ------- */}
      {/* Kroon rond de topscheut */}
      <Blad x={362} y={88} hoek={-42} s={1.0} tint={KLEUR.takLicht} i={0} />
      <Blad x={372} y={72} hoek={-62} s={0.85} tint={KLEUR.tak} i={1} />
      <Blad x={350} y={74} hoek={-88} s={0.8} tint={KLEUR.takDiep} i={2} />
      <Blad x={334} y={110} hoek={-110} s={0.75} tint={KLEUR.tak} glans i={3} />

      {/* Grote zijtak rechts-boven */}
      <Blad x={394} y={180} hoek={-18} s={1.15} tint={KLEUR.takLicht} glans i={4} />
      <Blad x={410} y={166} hoek={-38} s={0.9} tint={KLEUR.tak} i={5} />
      <Blad x={420} y={186} hoek={4} s={0.85} tint={KLEUR.takDiep} i={6} />
      <Blad x={378} y={162} hoek={-62} s={0.85} tint={KLEUR.takDiep} i={7} />
      <Blad x={368} y={200} hoek={152} s={0.8} tint={KLEUR.tak} i={8} />
      <Blad x={340} y={214} hoek={168} s={0.7} tint={KLEUR.takDiep} i={9} />

      {/* Linker zijtak */}
      <Blad x={220} y={160} hoek={-142} s={1.0} tint={KLEUR.takLicht} i={10} />
      <Blad x={206} y={144} hoek={-118} s={0.85} tint={KLEUR.tak} i={11} />
      <Blad x={202} y={172} hoek={-172} s={0.8} tint={KLEUR.takDiep} i={12} />
      <Blad x={240} y={146} hoek={-98} s={0.75} tint={KLEUR.tak} glans i={13} />

      {/* Zijtak rechts-onder */}
      <Blad x={352} y={294} hoek={-8} s={1.05} tint={KLEUR.tak} glans i={14} />
      <Blad x={368} y={282} hoek={-30} s={0.85} tint={KLEUR.takLicht} i={15} />
      <Blad x={362} y={310} hoek={26} s={0.8} tint={KLEUR.takDiep} i={16} />
      <Blad x={332} y={276} hoek={-52} s={0.7} tint={KLEUR.takDiep} i={17} />

      {/* Lage zijtak */}
      <Blad x={318} y={382} hoek={2} s={0.9} tint={KLEUR.tak} i={18} />
      <Blad x={330} y={368} hoek={-24} s={0.75} tint={KLEUR.takLicht} i={19} />
      <Blad x={306} y={396} hoek={148} s={0.7} tint={KLEUR.takDiep} i={20} />

      {/* Accenten langs de stam */}
      <Blad x={262} y={302} hoek={-100} s={0.7} tint={KLEUR.takDiep} i={21} />
      <Blad x={286} y={244} hoek={-82} s={0.72} tint={KLEUR.tak} i={22} />
      <Blad x={244} y={356} hoek={-112} s={0.65} tint={KLEUR.tak} i={23} />
      <Blad x={214} y={444} hoek={-124} s={0.68} tint={KLEUR.takDiep} i={24} />
      <Blad x={200} y={462} hoek={150} s={0.6} tint={KLEUR.tak} i={25} />

      {/* Knopjes aan de fijnste twijgen */}
      <Knop x={420} y={159} hoek={30} i={0} />
      <Knop x={425} y={183} hoek={80} i={1} />
      <Knop x={378} y={61} hoek={10} i={2} />
      <Knop x={203} y={138} hoek={-30} i={3} />
      <Knop x={383} y={285} hoek={55} i={4} />
      <Knop x={347} y={373} hoek={50} i={5} />
    </svg>
  );
}
