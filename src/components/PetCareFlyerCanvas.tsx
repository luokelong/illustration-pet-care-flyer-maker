import React from 'react';
import type {
  HostTier,
  PaperConfig,
  PetCareFlyerFormState,
  ThemeId,
  ThemeOption,
} from '../types/print';
import {
  PawWatermark,
  PetCareScene,
  ServiceVectorIcon,
  ShootingStarSwoosh,
  StarburstBadge,
  type IllustrationPalette,
} from './PetCareIllustrations';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Clean monochrome line-art for low-ink home printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1F242B]', 'bg-[#94A3B8]'],
  },
  {
    id: 'peach-berry',
    name: 'Peach & Berry',
    description: 'Warm ivory paper with terracotta peach & burgundy accents',
    isPro: true,
    swatchClasses: ['bg-[#FFFBF7]', 'bg-[#7E2A45]', 'bg-[#E39272]'],
  },
  {
    id: 'sage-clinic',
    name: 'Sage Clinic',
    description: 'Botanical ivory with deep pine & calming sage green',
    isPro: true,
    swatchClasses: ['bg-[#F7FBF8]', 'bg-[#1F4E42]', 'bg-[#6EA38C]'],
  },
  {
    id: 'sunny-cream',
    name: 'Sunny Cream',
    description: 'Warm cream studio with espresso cocoa & honey gold',
    isPro: true,
    swatchClasses: ['bg-[#FFFDF4]', 'bg-[#5C3A21]', 'bg-[#DF9E32]'],
  },
];

interface FlyerThemePalette {
  isInkSaver: boolean;
  pageFill: string;
  primary: string;
  accent: string;
  accentSoft: string;
  bodyText: string;
  mutedText: string;
  pawFill: string;
  waveFill: string;
  waveStroke: string;
  pillFill: string;
  pillStroke: string;
  pillText: string;
  ribbonFill: string;
  ribbonStroke: string;
  ribbonText: string;
  starburstFill: string;
  starburstStroke: string;
  starburstText: string;
  serifFont: string;
  bodyFont: string;
  illustration: IllustrationPalette;
}

const FLYER_PALETTES: Record<ThemeId, FlyerThemePalette> = {
  'ink-saver': {
    isInkSaver: true,
    pageFill: '#FFFFFF',
    primary: '#1E2228',
    accent: '#424954',
    accentSoft: '#E5E7EB',
    bodyText: '#22262C',
    mutedText: '#59606B',
    pawFill: '#EFEFEF',
    waveFill: '#F6F7F8',
    waveStroke: '#D5D9DF',
    pillFill: '#FFFFFF',
    pillStroke: '#1E2228',
    pillText: '#1E2228',
    ribbonFill: '#FFFFFF',
    ribbonStroke: '#1E2228',
    ribbonText: '#1E2228',
    starburstFill: '#FFFFFF',
    starburstStroke: '#1E2228',
    starburstText: '#1E2228',
    serifFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    illustration: {
      isInkSaver: true,
      primary: '#1E2228',
      accent: '#59606B',
      accentSoft: '#E5E7EB',
      hair: '#262A30',
      hairHighlight: '#555C66',
      skin: '#F3F4F6',
      skinShade: '#E2E5E9',
      blush: '#C6CBD2',
      shirt: '#E8EAEE',
      shirtShade: '#C8CDD5',
      coat: '#FFFFFF',
      dogFur: '#D4D8DE',
      dogFurDark: '#AEB4BD',
      catFur: '#E5E7EB',
      catFurAccent: '#B8BEC7',
      foamFill: '#FFFFFF',
      foamStroke: '#59606B',
      bubbleStroke: '#7E8691',
      dryerBody: '#323740',
      shadowFill: '#E5E7EB',
      lineStroke: '#262A30',
    },
  },
  'peach-berry': {
    isInkSaver: false,
    pageFill: '#FFFBF7',
    primary: '#7E2A45',
    accent: '#E39272',
    accentSoft: '#F6D7C5',
    bodyText: '#5E2438',
    mutedText: '#8A5667',
    pawFill: '#F7EAE3',
    waveFill: '#F4CFB9',
    waveStroke: 'none',
    pillFill: '#E39272',
    pillStroke: 'none',
    pillText: '#FFFFFF',
    ribbonFill: '#7E2A45',
    ribbonStroke: 'none',
    ribbonText: '#FFFFFF',
    starburstFill: '#FFFFFF',
    starburstStroke: '#7E2A45',
    starburstText: '#7E2A45',
    serifFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    illustration: {
      isInkSaver: false,
      primary: '#7E2A45',
      accent: '#E39272',
      accentSoft: '#F6D7C5',
      hair: '#2B1F21',
      hairHighlight: '#4E393C',
      skin: '#F8CEAE',
      skinShade: '#EAB48E',
      blush: '#F0988A',
      shirt: '#DD5569',
      shirtShade: '#BA3C50',
      coat: '#FFFFFF',
      dogFur: '#9E7343',
      dogFurDark: '#825B32',
      catFur: '#EBB687',
      catFurAccent: '#CF8F5C',
      foamFill: '#FFFFFF',
      foamStroke: '#B9C7D4',
      bubbleStroke: '#A4B5C4',
      dryerBody: '#2D2A2C',
      shadowFill: '#DEC0B2',
      lineStroke: '#2B1F21',
    },
  },
  'sage-clinic': {
    isInkSaver: false,
    pageFill: '#F7FBF8',
    primary: '#1F4E42',
    accent: '#6EA38C',
    accentSoft: '#D8EBE1',
    bodyText: '#23443B',
    mutedText: '#55786E',
    pawFill: '#E6F2EC',
    waveFill: '#D4E7DE',
    waveStroke: 'none',
    pillFill: '#6EA38C',
    pillStroke: 'none',
    pillText: '#FFFFFF',
    ribbonFill: '#1F4E42',
    ribbonStroke: 'none',
    ribbonText: '#FFFFFF',
    starburstFill: '#FFFFFF',
    starburstStroke: '#1F4E42',
    starburstText: '#1F4E42',
    serifFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    illustration: {
      isInkSaver: false,
      primary: '#1F4E42',
      accent: '#6EA38C',
      accentSoft: '#D8EBE1',
      hair: '#24302C',
      hairHighlight: '#435750',
      skin: '#F6CCA8',
      skinShade: '#E5B38B',
      blush: '#EFA096',
      shirt: '#54967E',
      shirtShade: '#3D7862',
      coat: '#FFFFFF',
      dogFur: '#A77C4D',
      dogFurDark: '#896238',
      catFur: '#E4B888',
      catFurAccent: '#C99563',
      foamFill: '#FFFFFF',
      foamStroke: '#A8C4B8',
      bubbleStroke: '#8FB2A3',
      dryerBody: '#2A3330',
      shadowFill: '#BED6CA',
      lineStroke: '#24302C',
    },
  },
  'sunny-cream': {
    isInkSaver: false,
    pageFill: '#FFFDF4',
    primary: '#5C3A21',
    accent: '#DF9E32',
    accentSoft: '#FBE6B8',
    bodyText: '#52341E',
    mutedText: '#87684F',
    pawFill: '#F7ECD3',
    waveFill: '#F8E2B0',
    waveStroke: 'none',
    pillFill: '#DF9E32',
    pillStroke: 'none',
    pillText: '#FFFFFF',
    ribbonFill: '#5C3A21',
    ribbonStroke: 'none',
    ribbonText: '#FFFFFF',
    starburstFill: '#FFFFFF',
    starburstStroke: '#5C3A21',
    starburstText: '#5C3A21',
    serifFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    illustration: {
      isInkSaver: false,
      primary: '#5C3A21',
      accent: '#DF9E32',
      accentSoft: '#FBE6B8',
      hair: '#2E2019',
      hairHighlight: '#553E32',
      skin: '#F7CBA7',
      skinShade: '#E7B38B',
      blush: '#F09B85',
      shirt: '#E2873A',
      shirtShade: '#C26C25',
      coat: '#FFFFFF',
      dogFur: '#A87846',
      dogFurDark: '#875D33',
      catFur: '#EDC084',
      catFurAccent: '#D29B59',
      foamFill: '#FFFFFF',
      foamStroke: '#C9BEA7',
      bubbleStroke: '#B8AC92',
      dryerBody: '#332A24',
      shadowFill: '#E5D1A8',
      lineStroke: '#2E2019',
    },
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function wrapText(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) {
    return [];
  }

  const words = normalized.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word.length > maxCharsPerLine ? word.slice(0, maxCharsPerLine) : word;
      continue;
    }

    if (current.length + 1 + word.length <= maxCharsPerLine) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      if (lines.length >= maxLines) {
        break;
      }
      current = word.length > maxCharsPerLine ? word.slice(0, maxCharsPerLine) : word;
    }
  }

  if (lines.length < maxLines && current) {
    lines.push(current);
  }

  if (lines.length === maxLines) {
    const consumedWords = lines.join(' ').split(' ').length;
    if (consumedWords < words.length) {
      lines[maxLines - 1] = clampText(lines[maxLines - 1], maxCharsPerLine);
    }
  }

  return lines;
}

function splitCtaLines(text: string): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) {
    return [];
  }
  const words = cleaned.split(' ');
  if (words.length === 1) {
    return [clampText(cleaned, 12)];
  }
  if (words.length === 2) {
    return [clampText(words[0], 11), clampText(words[1], 11)];
  }
  const mid = Math.ceil(words.length / 2);
  return [
    clampText(words.slice(0, mid).join(' '), 12),
    clampText(words.slice(mid).join(' '), 12),
  ];
}

function computeHeadlineFontSize(text: string, availableWidth: number): number {
  const len = Math.max(text.length, 4);
  if (len <= 9) {
    return Math.min(86, availableWidth / 5.4);
  }
  if (len <= 13) {
    return Math.min(68, availableWidth / (len * 0.54));
  }
  if (len <= 18) {
    return Math.min(54, availableWidth / (len * 0.53));
  }
  return Math.max(36, Math.min(44, availableWidth / (len * 0.53)));
}

export interface PetCareFlyerCanvasProps {
  flyer: PetCareFlyerFormState;
  paper: PaperConfig;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function PetCareFlyerCanvas({
  flyer,
  paper,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: PetCareFlyerCanvasProps) {
  const palette = FLYER_PALETTES[flyer.themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === flyer.themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt } = paper;
  const yScale = heightPt / 792;
  const xInset = 46;
  const rightEdge = widthPt - 46;

  // Header promo pill & top rule
  const promoText = clampText(flyer.promoBadge, 28);
  const showPromoPill = promoText.length > 0;
  const promoPillY = 46 * yScale;
  const promoPillH = 29;
  const promoPillW = Math.min(242, Math.max(122, promoText.length * 7.4 + 34));
  const topLineX1 = showPromoPill ? Math.max(296, xInset + promoPillW + 24) : xInset;
  const topLineY = promoPillY + promoPillH / 2;

  // Display hero headline
  const displayHeadline = clampText(flyer.headline || 'Pet Care', 26);
  const headlineFontSize = computeHeadlineFontSize(displayHeadline, widthPt - 132);
  const headlineY = 188 * yScale;
  const headlineCenterX = widthPt * 0.458;

  // About section
  const aboutHeading = clampText(flyer.aboutHeading || 'About Our Pet Shop', 34);
  const aboutLines = wrapText(
    flyer.aboutBody ||
      "You'll find everything from nutritious food and fun toys to professional grooming and expert veterinary services.",
    39,
    4
  );
  const aboutHeadingY = 266 * yScale;

  // Services section
  const servicesHeading = clampText(flyer.servicesHeading || 'About Our Service', 32);
  const servicesSubheading = clampText(flyer.servicesSubheading, 26);
  const servicesHeadingY = 382 * yScale;
  const visibleServices = flyer.services.slice(0, 4);
  const serviceRowGap = (visibleServices.length >= 4 ? 36 : 44) * yScale;
  const serviceListStartY =
    servicesHeadingY + (servicesSubheading ? 56 : 36) * yScale;

  // Address ribbon
  const addressLines = wrapText(
    flyer.address || '123 Maple Street, Suite B, Portland, OR 97205',
    26,
    2
  );
  const ribbonY = 588 * yScale;
  const ribbonH = 54;
  const ribbonRightX = Math.min(252, widthPt * 0.415);

  // Contact section
  const contactHeading = clampText(flyer.contactHeading || 'More Information:', 30);
  const contactPhone = clampText(flyer.contactPhone || '(555) 234-5678', 34);
  const contactExtra = clampText(flyer.contactExtra, 40);
  const contactHeadingY = 688 * yScale;

  // CTA Starburst
  const ctaLines = splitCtaLines(flyer.ctaBadgeText);
  const showStarburst = ctaLines.length > 0;

  // Illustration placement (anchored in bottom-right with generous clearance from left column)
  const sceneScale = paper.id === 'a4' ? 0.94 : 0.97;
  const sceneX = widthPt - 332 * sceneScale - 14;
  const sceneY = heightPt - 392 * sceneScale - 18;

  // Organic corner wave coordinates
  const waveStartX = widthPt * 0.43;
  const waveTopY = heightPt * 0.51;
  const wavePath = [
    `M ${waveStartX.toFixed(1)} ${heightPt}`,
    `C ${(waveStartX + 38).toFixed(1)} ${(heightPt - 48).toFixed(1)} ${(waveStartX + 54).toFixed(1)} ${(heightPt - 88).toFixed(1)} ${(widthPt * 0.62).toFixed(1)} ${(heightPt - 92).toFixed(1)}`,
    `C ${(widthPt * 0.78).toFixed(1)} ${(heightPt - 96).toFixed(1)} ${(widthPt * 0.76).toFixed(1)} ${(waveTopY + 95).toFixed(1)} ${(widthPt * 0.87).toFixed(1)} ${(waveTopY + 42).toFixed(1)}`,
    `C ${(widthPt * 0.93).toFixed(1)} ${(waveTopY + 12).toFixed(1)} ${(widthPt * 0.97).toFixed(1)} ${(waveTopY + 4).toFixed(1)} ${widthPt} ${waveTopY.toFixed(1)}`,
    `L ${widthPt} ${heightPt}`,
    'Z',
  ].join(' ');

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayHeadline} printable pet care flyer`}
      >
        {/* Full-bleed flat sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Subtle background paw print watermarks */}
        <PawWatermark
          x={52}
          y={104 * yScale}
          scale={1.82}
          rotate={-22}
          fill={palette.pawFill}
        />
        <PawWatermark
          x={widthPt - 166}
          y={300 * yScale}
          scale={0.56}
          rotate={-16}
          fill={palette.pawFill}
        />
        <PawWatermark
          x={widthPt - 102}
          y={280 * yScale}
          scale={0.76}
          rotate={12}
          fill={palette.pawFill}
        />
        <PawWatermark
          x={8}
          y={506 * yScale}
          scale={0.72}
          rotate={24}
          fill={palette.pawFill}
        />

        {/* Soft organic corner wave backdrop behind bottom-right illustration */}
        <path
          d={wavePath}
          fill={palette.waveFill}
          stroke={palette.waveStroke}
          strokeWidth={palette.isInkSaver ? 1 : 0}
        />

        {/* Top Row: Optional Promo Pill + Right Accent Rule */}
        {showPromoPill ? (
          <g>
            <rect
              x={xInset}
              y={promoPillY}
              width={promoPillW}
              height={promoPillH}
              rx={promoPillH / 2}
              fill={palette.pillFill}
              stroke={palette.pillStroke}
              strokeWidth={palette.isInkSaver ? 1.3 : 0}
            />
            <text
              x={xInset + promoPillW / 2}
              y={promoPillY + promoPillH / 2 + 4.3}
              fill={palette.pillText}
              fontFamily={palette.bodyFont}
              fontSize={12.5}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {promoText}
            </text>
          </g>
        ) : null}

        <line
          x1={topLineX1}
          y1={topLineY}
          x2={rightEdge}
          y2={topLineY}
          stroke={palette.primary}
          strokeWidth={2.2}
          strokeLinecap="round"
        />

        {/* Upper-Right Shooting Star Swoosh */}
        <ShootingStarSwoosh
          x={widthPt - 162}
          y={114 * yScale}
          fill={palette.accent}
          scale={0.94}
        />

        {/* Hero Italic Serif Display Title */}
        <text
          x={headlineCenterX}
          y={headlineY}
          fill={palette.primary}
          fontFamily={palette.serifFont}
          fontSize={headlineFontSize}
          fontWeight={700}
          fontStyle="italic"
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displayHeadline}
        </text>

        {/* Left Column: About Our Pet Shop */}
        <g>
          <text
            x={xInset}
            y={aboutHeadingY}
            fill={palette.accent}
            fontFamily={palette.serifFont}
            fontSize={18.5}
            fontWeight={700}
            dominantBaseline="alphabetic"
          >
            {aboutHeading}
          </text>
          {aboutLines.map((line, idx) => (
            <text
              key={idx}
              x={xInset}
              y={aboutHeadingY + 27 + idx * 19.5}
              fill={palette.bodyText}
              fontFamily={palette.bodyFont}
              fontSize={12.4}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}
        </g>

        {/* Left Column: Services Heading + 3-4 Vector Icon Rows */}
        <g>
          <text
            x={xInset}
            y={servicesHeadingY}
            fill={palette.accent}
            fontFamily={palette.serifFont}
            fontSize={18.5}
            fontWeight={700}
            dominantBaseline="alphabetic"
          >
            {servicesHeading}
          </text>
          {servicesSubheading ? (
            <text
              x={xInset}
              y={servicesHeadingY + 22}
              fill={palette.accent}
              fontFamily={palette.serifFont}
              fontSize={18.5}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              {servicesSubheading}
            </text>
          ) : null}

          {visibleServices.map((service, idx) => {
            const rowBaselineY = serviceListStartY + idx * serviceRowGap;
            const label = clampText(service.label || `Service ${idx + 1}`, 28);
            return (
              <g key={service.id}>
                <g transform={`translate(${xInset}, ${(rowBaselineY - 21).toFixed(1)}) scale(0.92)`}>
                  <ServiceVectorIcon
                    iconId={service.iconId}
                    primary={palette.primary}
                    accent={palette.accent}
                    accentSoft={palette.accentSoft}
                    paperFill={palette.pageFill}
                  />
                </g>
                <text
                  x={xInset + 40}
                  y={rowBaselineY}
                  fill={palette.bodyText}
                  fontFamily={palette.bodyFont}
                  fontSize={12.8}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {label}
                </text>
              </g>
            );
          })}
        </g>

        {/* Left-Anchored Rounded Address Ribbon */}
        <g>
          {palette.isInkSaver ? (
            <rect
              x={36}
              y={ribbonY}
              width={ribbonRightX - 36}
              height={ribbonH}
              rx={14}
              fill={palette.ribbonFill}
              stroke={palette.ribbonStroke}
              strokeWidth={1.4}
            />
          ) : (
            <rect
              x={-28}
              y={ribbonY}
              width={ribbonRightX + 28}
              height={ribbonH}
              rx={ribbonH / 2}
              fill={palette.ribbonFill}
            />
          )}

          {addressLines.length <= 1 ? (
            <text
              x={xInset}
              y={ribbonY + ribbonH / 2 + 4.5}
              fill={palette.ribbonText}
              fontFamily={palette.bodyFont}
              fontSize={12.4}
              fontWeight={500}
              dominantBaseline="alphabetic"
            >
              {addressLines[0] || ''}
            </text>
          ) : (
            <>
              <text
                x={xInset}
                y={ribbonY + 22.5}
                fill={palette.ribbonText}
                fontFamily={palette.bodyFont}
                fontSize={12.2}
                fontWeight={500}
                dominantBaseline="alphabetic"
              >
                {addressLines[0]}
              </text>
              <text
                x={xInset}
                y={ribbonY + 40.5}
                fill={palette.ribbonText}
                fontFamily={palette.bodyFont}
                fontSize={12.2}
                fontWeight={500}
                dominantBaseline="alphabetic"
              >
                {addressLines[1]}
              </text>
            </>
          )}
        </g>

        {/* Bottom-Left Contact Information */}
        <g>
          <text
            x={xInset}
            y={contactHeadingY}
            fill={palette.accent}
            fontFamily={palette.serifFont}
            fontSize={17.5}
            fontWeight={700}
            dominantBaseline="alphabetic"
          >
            {contactHeading}
          </text>
          <text
            x={xInset}
            y={contactHeadingY + 25}
            fill={palette.bodyText}
            fontFamily={palette.bodyFont}
            fontSize={13.4}
            fontWeight={600}
            dominantBaseline="alphabetic"
          >
            {contactPhone}
          </text>
          {contactExtra ? (
            <text
              x={xInset}
              y={contactHeadingY + 43}
              fill={palette.mutedText}
              fontFamily={palette.bodyFont}
              fontSize={10.8}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {contactExtra}
            </text>
          ) : null}
        </g>

        {/* Bottom-Right Switchable Pure-Vector Pet Care Scene */}
        <PetCareScene
          sceneId={flyer.sceneId}
          x={sceneX}
          y={sceneY}
          scale={sceneScale}
          palette={palette.illustration}
        />

        {/* Overlapping Starburst Callout Sticker */}
        {showStarburst ? (
          <StarburstBadge
            cx={widthPt - 102}
            cy={heightPt - 236 * yScale}
            outerR={58}
            innerR={43}
            pointsCount={14}
            fill={palette.starburstFill}
            stroke={palette.starburstStroke}
            textColor={palette.starburstText}
            lines={ctaLines}
            fontFamily={palette.serifFont}
          />
        ) : null}

        {/* Conditional Free-Tier Centered Footer Watermark (Ink Saver + Free tier ONLY) */}
        {showFreeWatermark ? (
          <text
            x={widthPt / 2}
            y={heightPt - 15}
            fill="#8E949E"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
