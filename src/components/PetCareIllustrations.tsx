import React from 'react';
import type { IllustrationSceneId, ServiceIconId } from '../types/print';

export interface IllustrationPalette {
  isInkSaver: boolean;
  primary: string;
  accent: string;
  accentSoft: string;
  hair: string;
  hairHighlight: string;
  skin: string;
  skinShade: string;
  blush: string;
  shirt: string;
  shirtShade: string;
  coat: string;
  dogFur: string;
  dogFurDark: string;
  catFur: string;
  catFurAccent: string;
  foamFill: string;
  foamStroke: string;
  bubbleStroke: string;
  dryerBody: string;
  shadowFill: string;
  lineStroke: string;
}

export interface ServiceIconOption {
  id: ServiceIconId;
  label: string;
}

export const SERVICE_ICON_OPTIONS: ServiceIconOption[] = [
  { id: 'dryer', label: 'Dryer' },
  { id: 'vet-cross', label: 'Vet Care' },
  { id: 'bowl', label: 'Meals' },
  { id: 'paw', label: 'Walk & Play' },
  { id: 'bath', label: 'Spa Bath' },
  { id: 'heart', label: 'Pet Sitting' },
];

export interface IllustrationSceneOption {
  id: IllustrationSceneId;
  name: string;
  caption: string;
}

export const ILLUSTRATION_SCENE_OPTIONS: IllustrationSceneOption[] = [
  {
    id: 'grooming',
    name: 'Pet Grooming',
    caption: 'Bath & blow-dry',
  },
  {
    id: 'veterinary',
    name: 'Vet Checkup',
    caption: 'Clinic wellness',
  },
  {
    id: 'daily-care',
    name: 'Daily Care',
    caption: 'Play & sitting',
  },
];

interface PawWatermarkProps {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  fill: string;
}

/**
 * Pure vector paw print accent for subtle background decoration.
 */
export function PawWatermark({
  x,
  y,
  scale = 1,
  rotate = 0,
  fill,
}: PawWatermarkProps) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Main pad */}
      <path
        d="M -26 14 C -28 -2 -14 -16 0 -16 C 14 -16 28 -2 26 14 C 24 27 12 29 0 25 C -12 29 -24 27 -26 14 Z"
        fill={fill}
      />
      {/* Four toe pads */}
      <ellipse cx={-30} cy={-16} rx={10} ry={13.5} transform="rotate(-24 -30 -16)" fill={fill} />
      <ellipse cx={-10} cy={-31} rx={10.5} ry={14.5} transform="rotate(-8 -10 -31)" fill={fill} />
      <ellipse cx={12} cy={-30} rx={10.5} ry={14.5} transform="rotate(10 12 -30)" fill={fill} />
      <ellipse cx={30} cy={-14} rx={10} ry={13.5} transform="rotate(26 30 -14)" fill={fill} />
    </g>
  );
}

interface ShootingStarSwooshProps {
  x: number;
  y: number;
  fill: string;
  scale?: number;
}

/**
 * Playful shooting-star sparkle and double curved swoosh for the upper-right headline accent.
 */
export function ShootingStarSwoosh({
  x,
  y,
  fill,
  scale = 1,
}: ShootingStarSwooshProps) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* 4-point sparkle star */}
      <path
        d="M 0 -15 Q 2 -2 15 0 Q 2 2 0 15 Q -2 2 -15 0 Q -2 -2 0 -15 Z"
        fill={fill}
      />
      {/* Outer sweeping crescent arc */}
      <path
        d="M 16 -2 C 74 -4 128 18 128 50 C 128 69 114 82 95 88 C 110 78 119 65 118 49 C 116 21 68 3 16 -2 Z"
        fill={fill}
      />
      {/* Inner sweeping crescent arc */}
      <path
        d="M 15 4 C 62 7 109 27 108 55 C 107 70 96 81 80 87 C 93 78 100 66 99 53 C 97 30 57 12 15 4 Z"
        fill={fill}
      />
    </g>
  );
}

interface ServiceVectorIconProps {
  iconId: ServiceIconId;
  primary: string;
  accent: string;
  accentSoft: string;
  paperFill: string;
}

/**
 * Crisp 32x32 flat vector service icon suitable for both the printable SVG sheet and UI selector.
 */
export function ServiceVectorIcon({
  iconId,
  primary,
  accent,
  accentSoft,
  paperFill,
}: ServiceVectorIconProps) {
  switch (iconId) {
    case 'dryer':
      return (
        <g>
          {/* Hair dryer barrel */}
          <path
            d="M 7 8 C 7 5.5 9.5 4 13.5 4 L 24 6.2 C 25.5 6.5 26.5 7.7 26.5 9.2 L 26.5 12.8 C 26.5 14.3 25.5 15.5 24 15.8 L 13.5 18 C 9.5 18 7 16.5 7 14 Z"
            fill={primary}
          />
          {/* Nozzle vent */}
          <rect x={26.5} y={6.8} width={2.8} height={8.4} rx={1.1} fill={accent} />
          {/* Rear intake circle */}
          <circle cx={11.5} cy={11} r={2.3} fill={paperFill} />
          {/* Handle */}
          <path
            d="M 11.5 16.5 L 16.5 16.5 L 15.3 25.2 C 15.1 26.3 14.1 27 13 27 L 12.4 27 C 11.3 27 10.5 26.1 10.7 25 Z"
            fill={primary}
          />
          {/* Curled cord */}
          <path
            d="M 13 27 C 13 29 15.8 29.3 15.8 30.6 C 15.8 31.4 14.8 31.7 13.8 31.5"
            fill="none"
            stroke={primary}
            strokeWidth={1.3}
            strokeLinecap="round"
          />
        </g>
      );

    case 'vet-cross':
      return (
        <g>
          {/* Medical cross */}
          <rect x={10} y={3.5} width={10} height={23} rx={3} fill={primary} />
          <rect x={3.5} y={10} width={23} height={10} rx={3} fill={primary} />
          {/* Paw overlay at bottom-right */}
          <g transform="translate(21.5, 22.2)">
            <circle cx={0} cy={1.8} r={4.2} fill={accent} />
            <circle cx={-4.6} cy={-2.2} r={1.8} fill={accent} />
            <circle cx={-1.7} cy={-4.4} r={1.9} fill={accent} />
            <circle cx={1.9} cy={-4.2} r={1.9} fill={accent} />
            <circle cx={4.7} cy={-1.8} r={1.8} fill={accent} />
          </g>
        </g>
      );

    case 'bowl':
      return (
        <g>
          {/* Kibble mound */}
          <ellipse cx={16} cy={16} rx={10.5} ry={5.5} fill={accentSoft} />
          <circle cx={11} cy={14.5} r={1.8} fill={accent} />
          <circle cx={15.5} cy={13.2} r={1.9} fill={accent} />
          <circle cx={20.2} cy={14.4} r={1.7} fill={accent} />
          <circle cx={13.3} cy={16.1} r={1.5} fill={primary} />
          <circle cx={18.2} cy={16} r={1.5} fill={primary} />
          {/* Trapezoid food bowl */}
          <path
            d="M 5 17.5 L 27 17.5 L 29.5 26.2 C 29.8 27.3 29 28.2 27.8 28.2 L 4.2 28.2 C 3 28.2 2.2 27.3 2.5 26.2 Z"
            fill={primary}
          />
          {/* Bone badge on bowl front */}
          <rect x={12.4} y={21.9} width={7.2} height={2.3} rx={1} fill={paperFill} />
          <circle cx={11.8} cy={22} r={1.4} fill={paperFill} />
          <circle cx={11.8} cy={24.1} r={1.4} fill={paperFill} />
          <circle cx={20.2} cy={22} r={1.4} fill={paperFill} />
          <circle cx={20.2} cy={24.1} r={1.4} fill={paperFill} />
        </g>
      );

    case 'paw':
      return (
        <g>
          <path
            d="M 8.5 22.2 C 7.8 17.8 11.8 13.8 16 13.8 C 20.2 13.8 24.2 17.8 23.5 22.2 C 23 25.8 19.6 26.6 16 25.2 C 12.4 26.6 9 25.8 8.5 22.2 Z"
            fill={primary}
          />
          <ellipse cx={7.2} cy={13.6} rx={2.8} ry={3.8} transform="rotate(-22 7.2 13.6)" fill={accent} />
          <ellipse cx={12.8} cy={8.8} rx={2.9} ry={4.1} transform="rotate(-8 12.8 8.8)" fill={accent} />
          <ellipse cx={19.2} cy={8.8} rx={2.9} ry={4.1} transform="rotate(8 19.2 8.8)" fill={accent} />
          <ellipse cx={24.8} cy={13.6} rx={2.8} ry={3.8} transform="rotate(22 24.8 13.6)" fill={accent} />
        </g>
      );

    case 'bath':
      return (
        <g>
          {/* Floating soap bubbles */}
          <circle cx={10.5} cy={8.5} r={3.2} fill={accentSoft} stroke={accent} strokeWidth={1.3} />
          <circle cx={17.5} cy={6.8} r={2.4} fill={accentSoft} stroke={accent} strokeWidth={1.3} />
          <circle cx={22.5} cy={10.2} r={2.9} fill={accentSoft} stroke={accent} strokeWidth={1.3} />
          {/* Tub body */}
          <path
            d="M 4 15.5 L 28 15.5 L 26.5 22.8 C 26 25.3 23.9 27 21.3 27 L 10.7 27 C 8.1 27 6 25.3 5.5 22.8 Z"
            fill={primary}
          />
          {/* Tub rim */}
          <rect x={2.5} y={13.8} width={27} height={3} rx={1.5} fill={accent} />
          {/* Tub feet */}
          <rect x={8.5} y={26.5} width={2.8} height={3} rx={1} fill={primary} />
          <rect x={20.7} y={26.5} width={2.8} height={3} rx={1} fill={primary} />
        </g>
      );

    case 'heart':
      return (
        <g>
          <path
            d="M 16 28 C 16 28 4 20.6 4 12.2 C 4 7.7 7.5 4.8 11.4 4.8 C 13.8 4.8 15.4 6.1 16 7.5 C 16.6 6.1 18.2 4.8 20.6 4.8 C 24.5 4.8 28 7.7 28 12.2 C 28 20.6 16 28 16 28 Z"
            fill={primary}
          />
          {/* Mini paw inside heart */}
          <circle cx={16} cy={17.5} r={3.1} fill={paperFill} />
          <circle cx={12.4} cy={14.3} r={1.35} fill={accent} />
          <circle cx={14.8} cy={12.6} r={1.35} fill={accent} />
          <circle cx={17.3} cy={12.6} r={1.35} fill={accent} />
          <circle cx={19.6} cy={14.3} r={1.35} fill={accent} />
        </g>
      );
  }
}

interface StarburstBadgeProps {
  cx: number;
  cy: number;
  outerR: number;
  innerR: number;
  pointsCount?: number;
  fill: string;
  stroke: string;
  textColor: string;
  lines: string[];
  fontFamily: string;
}

/**
 * 14-point jagged starburst call-to-action sticker with crisp bold italic typography.
 */
export function StarburstBadge({
  cx,
  cy,
  outerR,
  innerR,
  pointsCount = 14,
  fill,
  stroke,
  textColor,
  lines,
  fontFamily,
}: StarburstBadgeProps) {
  const vertices: string[] = [];
  const total = pointsCount * 2;
  for (let i = 0; i < total; i += 1) {
    const angle = (Math.PI * 2 * i) / total - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    vertices.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }

  const singleLine = lines.length <= 1;
  const maxLen = Math.max(...lines.map((l) => l.length), 4);
  const fontSize = singleLine
    ? maxLen > 10
      ? 16
      : 21
    : maxLen > 10
      ? 16.5
      : maxLen > 7
        ? 19
        : 22.5;

  return (
    <g>
      <polygon
        points={vertices.join(' ')}
        fill={fill}
        stroke={stroke}
        strokeWidth={2}
        strokeLinejoin="miter"
      />
      <g transform={`rotate(-7 ${cx} ${cy})`}>
        {singleLine ? (
          <text
            x={cx}
            y={cy + fontSize * 0.34}
            fill={textColor}
            fontFamily={fontFamily}
            fontSize={fontSize}
            fontWeight={700}
            fontStyle="italic"
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {lines[0] || 'Book Now'}
          </text>
        ) : (
          <>
            <text
              x={cx}
              y={cy - 3}
              fill={textColor}
              fontFamily={fontFamily}
              fontSize={fontSize}
              fontWeight={700}
              fontStyle="italic"
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {lines[0]}
            </text>
            <text
              x={cx}
              y={cy + fontSize * 0.88}
              fill={textColor}
              fontFamily={fontFamily}
              fontSize={fontSize}
              fontWeight={700}
              fontStyle="italic"
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {lines[1]}
            </text>
          </>
        )}
      </g>
    </g>
  );
}

interface PetCareSceneProps {
  sceneId: IllustrationSceneId;
  x: number;
  y: number;
  scale?: number;
  palette: IllustrationPalette;
}

/**
 * Pure-vector flat illustrations for the 3 switchable pet care scenes.
 * Normalized inside a 340x390 coordinate frame for crisp placement on Letter & A4 sheets.
 */
export function PetCareScene({
  sceneId,
  x,
  y,
  scale = 1,
  palette,
}: PetCareSceneProps) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {sceneId === 'grooming' ? (
        <GroomingScene p={palette} />
      ) : sceneId === 'veterinary' ? (
        <VeterinaryScene p={palette} />
      ) : (
        <DailyCareScene p={palette} />
      )}
    </g>
  );
}

function GroomingScene({ p }: { p: IllustrationPalette }) {
  const outlineStroke = p.isInkSaver ? p.lineStroke : 'none';
  const outlineWidth = p.isInkSaver ? 1.4 : 0;

  return (
    <g>
      {/* Ground shadow */}
      <ellipse cx={210} cy={366} rx={118} ry={13} fill={p.shadowFill} />

      {/* Groomer ponytail behind head */}
      <path
        d="M 244 82 C 276 76 300 96 298 134 C 296 154 307 166 318 175 C 296 183 274 172 266 150 C 260 132 254 112 242 104 Z"
        fill={p.hair}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />
      {/* Hair tie / scrunchie */}
      <ellipse
        cx={250}
        cy={90}
        rx={9}
        ry={15}
        transform="rotate(-24 250 90)"
        fill={p.shirt}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />

      {/* Groomer torso / shirt */}
      <path
        d="M 118 228 C 132 204 166 196 196 196 C 232 196 266 212 280 248 L 298 320 C 301 334 290 342 276 342 L 154 342 C 138 342 126 330 124 312 Z"
        fill={p.shirt}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />
      {/* Shirt collar shadow detail */}
      <path
        d="M 164 198 C 174 214 206 216 222 202"
        fill="none"
        stroke={p.shirtShade}
        strokeWidth={3}
        strokeLinecap="round"
      />
      {/* Lower apron / pants peek on right */}
      <path
        d="M 254 298 L 298 294 L 304 334 C 298 346 278 352 262 346 Z"
        fill={p.primary}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />

      {/* Groomer right ear */}
      <circle
        cx={248}
        cy={158}
        r={15}
        fill={p.skin}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />

      {/* Groomer neck */}
      <rect x={180} y={182} width={28} height={24} rx={10} fill={p.skinShade} />

      {/* Groomer head */}
      <path
        d="M 122 126 C 122 76 154 54 196 56 C 236 58 254 88 254 134 C 254 182 230 208 188 208 C 146 208 122 178 122 126 Z"
        fill={p.skin}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />

      {/* Groomer hair crown & bangs */}
      <path
        d="M 118 134 C 110 88 136 44 194 44 C 242 44 264 76 260 120 C 255 130 248 132 243 130 C 234 114 218 96 196 86 C 174 76 152 82 140 94 C 132 106 128 120 125 136 C 122 138 119 138 118 134 Z"
        fill={p.hair}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />
      {/* Hair shine strokes */}
      <path
        d="M 156 58 C 174 52 198 52 214 60"
        fill="none"
        stroke={p.hairHighlight}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <path
        d="M 184 70 C 202 69 218 76 230 88"
        fill="none"
        stroke={p.hairHighlight}
        strokeWidth={2.5}
        strokeLinecap="round"
      />

      {/* Eyebrows */}
      <path
        d="M 140 122 C 146 116 155 116 161 121"
        fill="none"
        stroke={p.hair}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      <path
        d="M 196 121 C 203 116 212 117 218 123"
        fill="none"
        stroke={p.hair}
        strokeWidth={3.2}
        strokeLinecap="round"
      />

      {/* Happy closed eyes (^ ^) */}
      <path
        d="M 145 148 C 147 136 161 136 164 148"
        fill="none"
        stroke={p.hair}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
      <path
        d="M 194 148 C 197 136 211 136 214 148"
        fill="none"
        stroke={p.hair}
        strokeWidth={4.5}
        strokeLinecap="round"
      />

      {/* Rosy blush cheeks */}
      <ellipse cx={142} cy={168} rx={15} ry={10} fill={p.blush} opacity={p.isInkSaver ? 0.35 : 0.72} />
      <ellipse cx={218} cy={168} rx={15} ry={10} fill={p.blush} opacity={p.isInkSaver ? 0.35 : 0.72} />

      {/* Cute nose & smile */}
      <polygon points="178,162 174,170 182,170" fill={p.primary} />
      <path
        d="M 171 182 C 175 190 185 190 189 182"
        fill="none"
        stroke={p.primary}
        strokeWidth={3.5}
        strokeLinecap="round"
      />

      {/* Blow-dryer power cord */}
      <path
        d="M 72 246 C 56 266 56 292 70 302"
        fill="none"
        stroke={p.dryerBody}
        strokeWidth={3.5}
        strokeLinecap="round"
      />

      {/* Blow-dryer held in groomer's left hand */}
      <g transform="rotate(-24 102 224)">
        {/* Dryer handle */}
        <rect
          x={66}
          y={216}
          width={19}
          height={34}
          rx={8}
          fill={p.dryerBody}
        />
        {/* Dryer body */}
        <path
          d="M 64 202 C 64 190 78 184 98 186 L 138 190 C 145 191 150 197 150 205 L 150 218 C 150 225 145 230 138 231 L 98 234 C 78 235 64 228 64 216 Z"
          fill={p.dryerBody}
        />
        {/* Nozzle highlight ring */}
        <rect x={144} y={193} width={6} height={34} rx={2.5} fill={p.hairHighlight} />
      </g>

      {/* Groomer hand gripping dryer */}
      <ellipse
        cx={92}
        cy={240}
        rx={22}
        ry={16}
        transform="rotate(-20 92 240)"
        fill={p.skin}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />
      <path
        d="M 76 234 C 82 226 98 228 104 238"
        fill="none"
        stroke={p.skinShade}
        strokeWidth={2.2}
        strokeLinecap="round"
      />

      {/* Warm air stream lines from dryer */}
      <line x1={146} y1={242} x2={166} y2={268} stroke={p.foamFill} strokeWidth={3.8} strokeLinecap="round" />
      <line x1={160} y1={236} x2={186} y2={264} stroke={p.foamFill} strokeWidth={3.8} strokeLinecap="round" />
      <line x1={174} y1={232} x2={204} y2={256} stroke={p.foamFill} strokeWidth={3.8} strokeLinecap="round" />

      {/* Groomer second hand gently patting dog's fluffy back */}
      <ellipse
        cx={224}
        cy={276}
        rx={24}
        ry={14}
        transform="rotate(14 224 276)"
        fill={p.skin}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />

      {/* Puppy wagging tail */}
      <path
        d="M 278 312 C 296 310 314 316 322 325 C 308 332 292 332 276 325 Z"
        fill={p.dogFur}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />

      {/* Puppy 4 stubby legs */}
      <path
        d="M 122 332 L 154 332 L 150 364 C 148 368 122 368 118 362 Z"
        fill={p.dogFurDark}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />
      <path
        d="M 150 334 L 182 334 L 178 365 C 176 369 148 369 145 364 Z"
        fill={p.dogFur}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />
      <path
        d="M 206 332 L 238 332 L 235 364 C 232 368 205 368 202 362 Z"
        fill={p.dogFurDark}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />
      <path
        d="M 232 332 L 266 332 L 261 364 C 258 369 230 369 228 364 Z"
        fill={p.dogFur}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />

      {/* Fluffy billowy white soap-foam / fur body cloud */}
      <g>
        {/* Outer subtle foam contour */}
        <path
          d="M 100 288
             C 96 270 114 256 134 260
             C 146 248 168 248 180 258
             C 194 248 220 250 232 264
             C 250 262 268 274 268 292
             C 282 298 286 318 274 330
             C 276 346 258 358 240 352
             C 228 362 204 362 192 352
             C 178 362 154 360 144 350
             C 126 356 106 346 104 330
             C 90 322 88 300 100 288 Z"
          fill={p.foamFill}
          stroke={p.foamStroke}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
      </g>

      {/* Puppy warm-brown head */}
      <path
        d="M 74 270 C 78 248 98 238 118 244 C 138 250 156 270 154 294 C 152 318 128 334 94 334 C 58 334 38 322 38 304 C 38 286 56 276 74 270 Z"
        fill={p.dogFur}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />
      {/* Cute fluffy ear tuft on top of puppy head */}
      <path
        d="M 102 246 L 108 236 L 114 246 L 122 238 L 125 250"
        fill={p.dogFur}
        stroke={p.dogFurDark}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Puppy peaceful closed eyes */}
      <path
        d="M 74 288 C 78 295 88 295 92 288"
        fill="none"
        stroke={p.hair}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      <path
        d="M 108 288 C 112 295 122 295 126 288"
        fill="none"
        stroke={p.hair}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      {/* Puppy rosy cheek */}
      <ellipse cx={132} cy={302} rx={9} ry={6} fill={p.blush} opacity={p.isInkSaver ? 0.35 : 0.72} />
      {/* Puppy cute oval black nose */}
      <ellipse cx={64} cy={307} rx={11} ry={6.5} fill={p.hair} />

      {/* Floating soap bubble rings */}
      {[
        { cx: 30, cy: 280, r: 9 },
        { cx: 56, cy: 356, r: 10 },
        { cx: 314, cy: 266, r: 7.5 },
        { cx: 326, cy: 306, r: 10.5 },
        { cx: 316, cy: 348, r: 9.5 },
      ].map((b, idx) => (
        <g key={idx}>
          <circle
            cx={b.cx}
            cy={b.cy}
            r={b.r}
            fill={p.foamFill}
            stroke={p.bubbleStroke}
            strokeWidth={2.8}
          />
          <path
            d={`M ${(b.cx - b.r * 0.42).toFixed(1)} ${(b.cy - b.r * 0.25).toFixed(1)} A ${(b.r * 0.5).toFixed(1)} ${(b.r * 0.5).toFixed(1)} 0 0 1 ${(b.cx - b.r * 0.08).toFixed(1)} ${(b.cy - b.r * 0.48).toFixed(1)}`}
            fill="none"
            stroke={p.bubbleStroke}
            strokeWidth={1.3}
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

function VeterinaryScene({ p }: { p: IllustrationPalette }) {
  const outlineStroke = p.isInkSaver ? p.lineStroke : 'none';
  const outlineWidth = p.isInkSaver ? 1.4 : 0;

  return (
    <g>
      {/* Ground shadow */}
      <ellipse cx={185} cy={368} rx={128} ry={12} fill={p.shadowFill} />

      {/* Vet hair bun behind head */}
      <circle
        cx={240}
        cy={76}
        r={24}
        fill={p.hair}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />

      {/* Veterinarian white lab coat & inner accent scrub top */}
      <path
        d="M 118 232 C 130 202 162 192 196 192 C 232 192 266 206 276 244 L 284 316 L 116 316 Z"
        fill={p.coat}
        stroke={p.foamStroke}
        strokeWidth={2}
      />
      {/* Inner V-neck scrub shirt */}
      <polygon points="174,194 218,194 196,248" fill={p.shirt} />
      {/* Coat lapels */}
      <path
        d="M 172 194 L 182 246 L 160 226 Z"
        fill={p.coat}
        stroke={p.foamStroke}
        strokeWidth={1.5}
      />
      <path
        d="M 220 194 L 210 246 L 232 226 Z"
        fill={p.coat}
        stroke={p.foamStroke}
        strokeWidth={1.5}
      />
      {/* Medical heart-cross badge on coat */}
      <circle cx={234} cy={246} r={11} fill={p.accentSoft} stroke={p.accent} strokeWidth={1.2} />
      <rect x={232} y={240} width={4} height={12} rx={1} fill={p.primary} />
      <rect x={228} y={244} width={12} height={4} rx={1} fill={p.primary} />

      {/* Vet neck & ears */}
      <circle cx={136} cy={146} r={12} fill={p.skin} stroke={outlineStroke} strokeWidth={outlineWidth} />
      <circle cx={252} cy={146} r={12} fill={p.skin} stroke={outlineStroke} strokeWidth={outlineWidth} />
      <rect x={182} y={178} width={28} height={24} rx={10} fill={p.skinShade} />

      {/* Vet head */}
      <path
        d="M 136 124 C 136 78 160 56 196 56 C 232 56 254 80 254 126 C 254 174 232 198 196 198 C 160 198 136 174 136 124 Z"
        fill={p.skin}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />

      {/* Vet hair bangs */}
      <path
        d="M 134 126 C 130 78 156 46 198 46 C 238 46 260 76 256 124 C 246 112 232 94 210 86 C 190 78 166 86 150 100 C 142 108 138 118 134 126 Z"
        fill={p.hair}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />
      <path
        d="M 166 60 C 184 54 208 55 224 64"
        fill="none"
        stroke={p.hairHighlight}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Vet gentle eyes & smile */}
      <path d="M 158 118 C 164 113 172 113 178 118" fill="none" stroke={p.hair} strokeWidth={2.8} strokeLinecap="round" />
      <path d="M 212 118 C 218 113 226 113 232 118" fill="none" stroke={p.hair} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={168} cy={138} r={4.5} fill={p.hair} />
      <circle cx={222} cy={138} r={4.5} fill={p.hair} />
      <ellipse cx={154} cy={156} rx={12} ry={7.5} fill={p.blush} opacity={p.isInkSaver ? 0.35 : 0.65} />
      <ellipse cx={236} cy={156} rx={12} ry={7.5} fill={p.blush} opacity={p.isInkSaver ? 0.35 : 0.65} />
      <path d="M 183 166 C 189 175 203 175 209 166" fill="none" stroke={p.primary} strokeWidth={3.2} strokeLinecap="round" />

      {/* Stethoscope around neck leading to exam chest-piece */}
      <path
        d="M 164 198 C 164 236 178 248 196 248 C 214 248 228 236 228 198"
        fill="none"
        stroke={p.dryerBody}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path
        d="M 196 248 C 196 276 172 288 156 286"
        fill="none"
        stroke={p.dryerBody}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <circle cx={154} cy={286} r={8} fill={p.foamStroke} stroke={p.dryerBody} strokeWidth={2.2} />

      {/* Exam table top & legs */}
      <rect x={44} y={322} width={274} height={15} rx={7.5} fill={p.coat} stroke={p.foamStroke} strokeWidth={2} />
      <rect x={70} y={337} width={14} height={30} rx={4} fill={p.foamStroke} />
      <rect x={278} y={337} width={14} height={30} rx={4} fill={p.foamStroke} />

      {/* Sitting golden puppy on exam table */}
      <g>
        {/* Puppy wagging tail */}
        <path
          d="M 64 294 C 46 284 42 268 50 262 C 58 260 66 274 72 286 Z"
          fill={p.dogFur}
          stroke={outlineStroke}
          strokeWidth={outlineWidth}
        />
        {/* Puppy torso */}
        <path
          d="M 70 278 C 70 250 92 238 116 240 C 142 242 156 264 156 296 C 156 314 146 322 132 322 L 88 322 C 74 322 70 306 70 278 Z"
          fill={p.dogFur}
          stroke={outlineStroke}
          strokeWidth={outlineWidth}
        />
        {/* Cream chest tuft */}
        <ellipse cx={126} cy={288} rx={16} ry={22} fill={p.foamFill} />
        {/* Puppy legs */}
        <rect x={116} y={292} width={16} height={30} rx={7} fill={p.dogFurDark} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <rect x={135} y={292} width={16} height={30} rx={7} fill={p.dogFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        {/* Collar & tag */}
        <path d="M 96 248 C 110 258 134 258 146 248" fill="none" stroke={p.primary} strokeWidth={6} strokeLinecap="round" />
        <circle cx={128} cy={260} r={5} fill={p.accent} />
        {/* Floppy ears */}
        <ellipse cx={84} cy={214} rx={13} ry={24} transform="rotate(14 84 214)" fill={p.dogFurDark} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <ellipse cx={154} cy={214} rx={13} ry={24} transform="rotate(-14 154 214)" fill={p.dogFurDark} stroke={outlineStroke} strokeWidth={outlineWidth} />
        {/* Puppy head */}
        <circle cx={119} cy={210} r={34} fill={p.dogFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        {/* Muzzle */}
        <ellipse cx={122} cy={222} rx={18} ry={13} fill={p.foamFill} />
        {/* Puppy happy eyes & nose */}
        <circle cx={106} cy={205} r={4} fill={p.hair} />
        <circle cx={134} cy={205} r={4} fill={p.hair} />
        <ellipse cx={122} cy={216} rx={6.5} ry={4.5} fill={p.hair} />
        <path d="M 114 225 C 118 230 126 230 130 225" fill="none" stroke={p.hair} strokeWidth={2.2} strokeLinecap="round" />
      </g>

      {/* Vet gentle hand reassuring puppy */}
      <ellipse cx={166} cy={284} rx={17} ry={11} transform="rotate(-12 166 284)" fill={p.skin} stroke={outlineStroke} strokeWidth={outlineWidth} />

      {/* Curious tabby kitten sitting on right side of exam table */}
      <g>
        <path d="M 278 308 C 296 302 308 286 304 274 C 298 272 292 284 278 294 Z" fill={p.catFurAccent} />
        <ellipse cx={256} cy={302} rx={24} ry={20} fill={p.catFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        {/* Cat ears */}
        <polygon points="236,274 242,250 256,266" fill={p.catFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <polygon points="276,274 270,250 256,266" fill={p.catFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <polygon points="241,270 244,257 252,266" fill={p.blush} />
        <polygon points="271,270 268,257 260,266" fill={p.blush} />
        {/* Cat head */}
        <ellipse cx={256} cy={278} rx={22} ry={18} fill={p.catFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        {/* Cat eyes, nose & whiskers */}
        <path d="M 244 276 C 246 272 250 272 252 276" fill="none" stroke={p.hair} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M 260 276 C 262 272 266 272 268 276" fill="none" stroke={p.hair} strokeWidth={2.2} strokeLinecap="round" />
        <polygon points="256,281 253,285 259,285" fill={p.primary} />
        <line x1={230} y1={281} x2={242} y2={282} stroke={p.hair} strokeWidth={1.3} strokeLinecap="round" />
        <line x1={230} y1={286} x2={242} y2={285} stroke={p.hair} strokeWidth={1.3} strokeLinecap="round" />
        <line x1={270} y1={282} x2={282} y2={281} stroke={p.hair} strokeWidth={1.3} strokeLinecap="round" />
        <line x1={270} y1={285} x2={282} y2={286} stroke={p.hair} strokeWidth={1.3} strokeLinecap="round" />
      </g>

      {/* Care hearts floating above */}
      <path
        d="M 88 158 C 88 158 76 150 76 142 C 76 137 80 134 84 134 C 86.5 134 88 136 88 138 C 88 136 89.5 134 92 134 C 96 134 100 137 100 142 C 100 150 88 158 88 158 Z"
        fill={p.accent}
      />
      <path
        d="M 294 176 Q 296 184 304 186 Q 296 188 294 196 Q 292 188 284 186 Q 292 184 294 176 Z"
        fill={p.accent}
      />
    </g>
  );
}

function DailyCareScene({ p }: { p: IllustrationPalette }) {
  const outlineStroke = p.isInkSaver ? p.lineStroke : 'none';
  const outlineWidth = p.isInkSaver ? 1.4 : 0;

  return (
    <g>
      {/* Cozy pet mat / ground shadow */}
      <ellipse cx={186} cy={360} rx={138} ry={22} fill={p.shadowFill} />

      {/* Caregiver sweater & torso */}
      <path
        d="M 116 232 C 128 202 162 192 196 192 C 232 192 266 208 278 246 L 288 340 C 288 352 276 358 262 358 L 136 358 C 122 358 112 346 112 332 Z"
        fill={p.shirt}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />
      {/* Sweater ribbed neckline */}
      <path
        d="M 168 194 C 180 212 212 212 224 194"
        fill="none"
        stroke={p.coat}
        strokeWidth={5}
        strokeLinecap="round"
      />

      {/* Caregiver hair back */}
      <path
        d="M 128 118 C 122 72 154 44 196 44 C 242 44 268 74 264 128 C 262 154 252 174 242 182 L 146 182 C 134 170 130 144 128 118 Z"
        fill={p.hair}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />

      {/* Caregiver neck & ears */}
      <circle cx={138} cy={146} r={12} fill={p.skin} stroke={outlineStroke} strokeWidth={outlineWidth} />
      <circle cx={254} cy={146} r={12} fill={p.skin} stroke={outlineStroke} strokeWidth={outlineWidth} />
      <rect x={182} y={178} width={28} height={22} rx={9} fill={p.skinShade} />

      {/* Caregiver head */}
      <path
        d="M 138 124 C 138 80 162 58 196 58 C 230 58 254 80 254 126 C 254 172 230 196 196 196 C 162 196 138 172 138 124 Z"
        fill={p.skin}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />

      {/* Wavy front bangs */}
      <path
        d="M 136 122 C 144 92 164 78 188 80 C 202 82 214 92 228 96 C 240 99 250 108 256 122 C 256 76 232 48 196 48 C 158 48 134 76 136 122 Z"
        fill={p.hair}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
      />
      <path d="M 164 62 C 184 55 210 56 226 66" fill="none" stroke={p.hairHighlight} strokeWidth={3} strokeLinecap="round" />

      {/* Cheerful face */}
      <path d="M 160 138 C 164 128 176 128 180 138" fill="none" stroke={p.hair} strokeWidth={4} strokeLinecap="round" />
      <path d="M 212 138 C 216 128 228 128 232 138" fill="none" stroke={p.hair} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={156} cy={156} rx={12} ry={8} fill={p.blush} opacity={p.isInkSaver ? 0.35 : 0.7} />
      <ellipse cx={236} cy={156} rx={12} ry={8} fill={p.blush} opacity={p.isInkSaver ? 0.35 : 0.7} />
      <path d="M 184 164 C 190 174 202 174 208 164" fill="none" stroke={p.primary} strokeWidth={3.5} strokeLinecap="round" />

      {/* Playful toy ball held by caregiver */}
      <circle cx={96} cy={222} r={16} fill={p.accent} stroke={outlineStroke} strokeWidth={outlineWidth} />
      <path d="M 85 214 C 92 220 98 226 108 230" fill="none" stroke={p.coat} strokeWidth={2.5} strokeLinecap="round" />
      <ellipse cx={112} cy={236} rx={16} ry={12} transform="rotate(-16 112 236)" fill={p.skin} stroke={outlineStroke} strokeWidth={outlineWidth} />

      {/* Happy fluffy dog sitting on the left */}
      <g>
        {/* Tail */}
        <path d="M 52 324 C 34 312 30 294 39 288 C 47 286 55 302 62 316 Z" fill={p.dogFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        {/* Body */}
        <path
          d="M 56 306 C 56 278 78 262 106 264 C 134 266 150 288 150 322 C 150 344 138 358 118 358 L 80 358 C 64 358 56 340 56 306 Z"
          fill={p.dogFur}
          stroke={outlineStroke}
          strokeWidth={outlineWidth}
        />
        <ellipse cx={114} cy={322} rx={18} ry={24} fill={p.foamFill} />
        {/* Paws */}
        <ellipse cx={96} cy={354} rx={12} ry={8} fill={p.dogFurDark} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <ellipse cx={128} cy={354} rx={12} ry={8} fill={p.dogFurDark} stroke={outlineStroke} strokeWidth={outlineWidth} />
        {/* Collar */}
        <path d="M 84 276 C 100 286 122 286 136 276" fill="none" stroke={p.primary} strokeWidth={6} strokeLinecap="round" />
        {/* Ears */}
        <ellipse cx={72} cy={246} rx={13} ry={22} transform="rotate(18 72 246)" fill={p.dogFurDark} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <ellipse cx={142} cy={246} rx={13} ry={22} transform="rotate(-18 142 246)" fill={p.dogFurDark} stroke={outlineStroke} strokeWidth={outlineWidth} />
        {/* Head */}
        <circle cx={107} cy={242} r={33} fill={p.dogFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <ellipse cx={108} cy={254} rx={17} ry={13} fill={p.foamFill} />
        {/* Eyes, nose & happy tongue */}
        <circle cx={94} cy={236} r={4} fill={p.hair} />
        <circle cx={121} cy={236} r={4} fill={p.hair} />
        <ellipse cx={108} cy={247} rx={6.5} ry={4.5} fill={p.hair} />
        <path d="M 103 257 C 103 266 113 266 113 257 Z" fill={p.blush} />
        <path d="M 98 255 C 103 260 113 260 118 255" fill="none" stroke={p.hair} strokeWidth={2.2} strokeLinecap="round" />
      </g>

      {/* Cozy cat sitting on the right */}
      <g>
        <path d="M 294 344 C 314 338 324 318 318 302 C 310 300 304 318 290 330 Z" fill={p.catFurAccent} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <ellipse cx={268} cy={328} rx={30} ry={28} fill={p.catFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <ellipse cx={268} cy={334} rx={14} ry={17} fill={p.foamFill} />
        {/* Ears */}
        <polygon points="244,296 250,268 266,288" fill={p.catFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <polygon points="292,296 286,268 270,288" fill={p.catFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <polygon points="249,292 253,276 262,288" fill={p.blush} />
        <polygon points="287,292 283,276 274,288" fill={p.blush} />
        {/* Head */}
        <ellipse cx={268} cy={300} rx={26} ry={22} fill={p.catFur} stroke={outlineStroke} strokeWidth={outlineWidth} />
        <path d="M 254 298 C 257 293 262 293 265 298" fill="none" stroke={p.hair} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M 272 298 C 275 293 280 293 283 298" fill="none" stroke={p.hair} strokeWidth={2.4} strokeLinecap="round" />
        <polygon points="268,303 265,308 271,308" fill={p.primary} />
        <line x1={238} y1={303} x2={252} y2={304} stroke={p.hair} strokeWidth={1.4} strokeLinecap="round" />
        <line x1={238} y1={309} x2={252} y2={308} stroke={p.hair} strokeWidth={1.4} strokeLinecap="round" />
        <line x1={284} y1={304} x2={298} y2={303} stroke={p.hair} strokeWidth={1.4} strokeLinecap="round" />
        <line x1={284} y1={308} x2={298} y2={309} stroke={p.hair} strokeWidth={1.4} strokeLinecap="round" />
      </g>

      {/* Foreground food bowl */}
      <g transform="translate(158, 336)">
        <ellipse cx={30} cy={10} rx={22} ry={7} fill={p.accentSoft} />
        <path d="M 6 12 L 54 12 L 60 28 C 60 30 58 32 55 32 L 5 32 C 2 32 0 30 0 28 Z" fill={p.primary} />
        <rect x={22} y={20} width={16} height={4.5} rx={2} fill={p.coat} />
        <circle cx={21} cy={20.5} r={2.6} fill={p.coat} />
        <circle cx={21} cy={24.5} r={2.6} fill={p.coat} />
        <circle cx={39} cy={20.5} r={2.6} fill={p.coat} />
        <circle cx={39} cy={24.5} r={2.6} fill={p.coat} />
      </g>

      {/* Floating hearts */}
      <path
        d="M 88 168 C 88 168 77 161 77 154 C 77 150 80.5 147 84 147 C 86.2 147 88 148.5 88 150.5 C 88 148.5 89.8 147 92 147 C 95.5 147 99 150 99 154 C 99 161 88 168 88 168 Z"
        fill={p.accent}
      />
      <path
        d="M 300 184 Q 302 192 310 194 Q 302 196 300 204 Q 298 196 290 194 Q 298 192 300 184 Z"
        fill={p.accent}
      />
    </g>
  );
}
