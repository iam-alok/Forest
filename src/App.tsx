import React, { useState, useEffect, useRef } from 'react';

// Custom hook to detect mobile screen width
const useIsMobile = (): boolean => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const listener = () => setIsMobile(media.matches);
    setIsMobile(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);
  return isMobile;
};

// Helper functions as requested
const easeInOut = (t: number): number => {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
};

const lerp = (a: number, b: number, t: number): number => {
  return a + (b - a) * t;
};

const clamp = (val: number, min: number, max: number): number => {
  return Math.min(Math.max(val, min), max);
};

// Image assets (exactly as requested)
const PORTAL_BG = "/portal_bg.png";
const CURTAIN_LEFT = "/curtain_left.png";
const CURTAIN_RIGHT = "/curtain_right.png";
const WORLD_BG = "/world_bg.jpg";
const ALOK_A = "/alok_a.png";
const ALOK_LOK = "/alok_lok.png";


const CARD_IMAGES = [
  "/card_image_0.jpg",
  "/card_image_1.jpg",
  "/card_image_2.jpg"
];

// Cards data for Scene 2
interface CardData {
  title: string;
  desc: string;
  color: string;
}

const CARDS_DATA: CardData[] = [
  { title: 'Hidden Realms', desc: 'Luminous sanctuaries unseen by wandering eyes', color: '#f3cdd6' },
  { title: 'Wild Solitudes', desc: 'Dissolve into untamed horizons and deep calm', color: '#dcedc2' },
  { title: 'Silent Havens', desc: 'Remote escapes far beyond ordinary reach', color: '#c3e3f4' },
  { title: 'Bespoke Quests', desc: 'Journeys shaped around your vision and soul', color: '#f0e4c0' },
  { title: 'Vivid Drifts', desc: 'Surreal passages through breathtaking terrain', color: '#dcd2f2' },
  { title: 'Mystic Crests', desc: 'Timeless ridgelines wrapped in cloud and myth', color: '#f3cdd6' },
  { title: 'Deep Currents', desc: 'Glowing depths alive with uncharted wonder', color: '#c3e3f4' },
  { title: 'Gilded Dusk', desc: 'Amber horizons that stretch past all reason', color: '#f0e4c0' },
  { title: 'Glassy Tides', desc: 'Calm waters holding skies of pure stillness', color: '#dcedc2' }
];

// Navigation Links Style
const navLinkStyle: React.CSSProperties = {
  fontFamily: "'Imprima', sans-serif",
  fontSize: '12px',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: '#fff',
  opacity: 0.9,
  textDecoration: 'none',
  cursor: 'pointer',
  transition: 'opacity 0.2s ease',
};

// Inline SVG Components
const StarLogo = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ cursor: 'pointer' }}>
    <path d="M14 2l2.09 6.42H23l-5.45 3.96 2.09 6.42L14 14.84l-5.64 4.06 2.09-6.42L4.96 8.42h6.95L14 2z" fill="white" opacity="0.9" />
    <circle cx="14" cy="24" r="1.5" fill="white" opacity="0.6" />
    <circle cx="6" cy="6" r="1" fill="white" opacity="0.4" />
    <circle cx="22" cy="6" r="1" fill="white" opacity="0.4" />
  </svg>
);

const ScrollChevron = () => (
  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 1L5 5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PlayIcon = ({ size = 8 }: { size?: number }) => (
  <svg width={size} height={size + 2} viewBox="0 0 8 10" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 1V9L7 5L0 1Z" fill="#000000" />
  </svg>
);

// Arc Card Slider Component
interface ArcCardSliderProps {
  cards: CardData[];
  rotationOffset: number;
  isMobile: boolean;
}

const ArcCardSlider: React.FC<ArcCardSliderProps> = ({ cards, rotationOffset, isMobile }) => {
  const cardSpacingDeg = isMobile ? 12 : 9;
  const centerIndex = Math.floor(cards.length / 2);
  const arcRadius = isMobile ? 700 : 1100;
  const cardW = isMobile ? 160 : 220;
  const cardH = isMobile ? 175 : 230;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'visible',
      }}
    >
      {cards.map((card, i) => {
        const baseDeg = (i - centerIndex) * cardSpacingDeg;
        const deg = baseDeg - rotationOffset + (centerIndex * cardSpacingDeg);
        const rad = (deg * Math.PI) / 180;
        const x = Math.sin(rad) * arcRadius;
        const y = arcRadius - Math.cos(rad) * arcRadius;

        const bottomOffset = -y + (isMobile ? 140 : 200);
        const leftOffset = `calc(50% + ${x}px - ${cardW / 2}px)`;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              bottom: `${bottomOffset}px`,
              left: leftOffset,
              width: `${cardW}px`,
              height: `${cardH}px`,
              borderRadius: isMobile ? '18px' : '26px',
              backgroundColor: card.color,
              boxShadow: '0 8px 40px rgba(80,40,60,0.18)',
              transform: `rotate(${deg}deg)`,
              transformOrigin: `${cardW / 2}px ${arcRadius}px`,
              padding: isMobile ? '16px' : '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              userSelect: 'none',
              transition: 'none', // Direct scroll mapping
            }}
          >
            {/* Top Right: Numbered circle */}
            <div
              style={{
                alignSelf: 'flex-end',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                border: '1.5px solid rgba(80,50,60,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'rgba(80,50,60,0.6)',
                fontSize: '10px',
                fontFamily: "'Imprima', sans-serif",
                fontWeight: 'bold',
              }}
            >
              {(i + 1).toString().padStart(2, '0')}
            </div>

            {/* Bottom Content: Title & Desc */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: isMobile ? '4px' : '8px',
                textAlign: 'left',
              }}
            >
              <h4
                style={{
                  fontFamily: "'Viaoda Libre', serif",
                  fontSize: isMobile ? '22px' : '30px',
                  color: '#3a2530',
                  margin: 0,
                  fontWeight: 400,
                  lineHeight: 1.1,
                }}
              >
                {card.title}
              </h4>
              <p
                style={{
                  fontFamily: "'Imprima', sans-serif",
                  fontSize: isMobile ? '12px' : '15px',
                  color: 'rgba(58,37,48,0.65)',
                  margin: 0,
                  lineHeight: 1.3,
                }}
              >
                {card.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Main App Component
export default function App() {
  const isMobile = useIsMobile();
  const [scrollProgress, setScrollProgress] = useState(0);

  // Entrance Timers
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [uiVisible, setUiVisible] = useState(false);
  const [entranceDone, setEntranceDone] = useState(false);

  // Refs for direct DOM parallax transitions
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll to ALOK section (bottom of page)
  const scrollToAlok = () => {
    if (containerRef.current) {
      const totalHeight = containerRef.current.scrollHeight - window.innerHeight;
      window.scrollTo({ top: totalHeight, behavior: 'smooth' });
    }
  };
  const worldRef = useRef<HTMLDivElement>(null);

  const portalRef = useRef<HTMLDivElement>(null);
  const curtainLRef = useRef<HTMLImageElement>(null);
  const curtainRRef = useRef<HTMLImageElement>(null);

  // Mouse State
  const mouseRef = useRef({ x: 0, y: 0 });
  const smoothMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // 1. Entrance timeline
    const t1 = setTimeout(() => setCurtainsOpen(true), 100);
    const t2 = setTimeout(() => setUiVisible(true), 600);
    const t3 = setTimeout(() => setEntranceDone(true), 2200);

    // 2. Mouse Move handler
    const handleMouseMove = (e: MouseEvent) => {
      // Mouse coordinates mapped -1 to 1
      const targetX = (e.clientX / window.innerWidth) * 2 - 1;
      const targetY = (e.clientY / window.innerHeight) * 2 - 1;
      mouseRef.current = { x: targetX, y: targetY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // requestAnimationFrame Parallax Loop
  useEffect(() => {
    let frameId: number;

    const tick = () => {
      const isMobileScreen = window.innerWidth < 768;
      const target = mouseRef.current;
      const smooth = smoothMouseRef.current;

      // Mouse smoothing (lerp at 0.07 speed)
      const targetX = isMobileScreen ? 0 : target.x;
      const targetY = isMobileScreen ? 0 : target.y;
      smooth.x += (targetX - smooth.x) * 0.07;
      smooth.y += (targetY - smooth.y) * 0.07;

      // Read current scroll progress
      let sp = 0;
      if (containerRef.current) {
        const scrollHeight = containerRef.current.scrollHeight;
        const totalHeight = scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
          sp = window.scrollY / totalHeight;
          sp = clamp(sp, 0, 1);
        }
      }

      setScrollProgress((prev) => {
        if (Math.abs(prev - sp) < 0.0001) return prev;
        return sp;
      });

      const ep = easeInOut(sp);

      // Layer 1: World Background (z-index: 0, scale 1 -> 1.18, MAG: 6)
      if (worldRef.current) {
        const ox = -smooth.x * 6;
        const oy = -smooth.y * 6;
        const scaleVal = lerp(1, 1.18, ep);
        worldRef.current.style.transform = `translate(${ox}px, ${oy}px) scale(${scaleVal})`;
      }



      // Layer 3: Portal Frame (z-index: 15, scale 1 -> 7.5, MAG: 7, fades to 0 between 0.65 -> 0.85)
      if (portalRef.current) {
        const ox = -smooth.x * 7;
        const oy = -smooth.y * 7;
        const scaleVal = lerp(1, 7.5, ep);
        const portalOpacity = 1 - clamp((sp - 0.65) / 0.20, 0, 1);
        portalRef.current.style.transform = `translate(${ox}px, ${oy}px) scale(${scaleVal})`;
        portalRef.current.style.opacity = String(portalOpacity);
      }

      // Layer 4L: Curtain Left (z-index: 16, trans left strictly on scroll, scale 1 -> 1.3, MAG: 14, Y dampened to 0.3x)
      // Layer 4L: Curtain Left (z-index: 16, slides in from left on mount, shifts left strictly on scroll, scale 1 -> 1.3, MAG: 14, Y dampened to 0.3x)
      if (curtainLRef.current) {
        curtainLRef.current.style.transition = entranceDone ? 'none' : 'transform 1.8s cubic-bezier(0.16, 1, 0.3, 1)';
        const baseLeftShift = curtainsOpen ? 0 : -100;
        const scrollLeftShift = -lerp(0, 100, ep);
        const ox = -smooth.x * 14;
        const oy = -smooth.y * 14 * 0.3;
        const scaleVal = lerp(1, 1.3, ep);
        curtainLRef.current.style.transform = `translate(calc(${baseLeftShift}% + ${scrollLeftShift}% + ${ox}px), ${oy}px) scale(${scaleVal})`;
      }

      // Layer 4R: Curtain Right (z-index: 16, slides in from right on mount, shifts right strictly on scroll)
      if (curtainRRef.current) {
        curtainRRef.current.style.transition = entranceDone ? 'none' : 'transform 1.8s cubic-bezier(0.16, 1, 0.3, 1)';
        const baseRightShift = curtainsOpen ? 0 : 100;
        const scrollRightShift = lerp(0, 100, ep);
        const ox = -smooth.x * 14;
        const oy = -smooth.y * 14 * 0.3;
        const scaleVal = lerp(1, 1.3, ep);
        curtainRRef.current.style.transform = `translate(calc(${baseRightShift}% + ${scrollRightShift}% + ${ox}px), ${oy}px) scale(${scaleVal})`;
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [curtainsOpen, entranceDone]);

  // Compute Scene opacities and slider rotation
  const scene1Opacity = clamp(1 - scrollProgress / 0.22, 0, 1);
  // Scene 2 fades in at 0.68, fully visible by 0.84, then fades out for ALOK at 0.85-0.92
  const scene2FadeIn = clamp((scrollProgress - 0.68) / 0.16, 0, 1);
  const scene2FadeOut = clamp(1 - (scrollProgress - 0.85) / 0.07, 0, 1);
  const scene2Opacity = scene2FadeIn * scene2FadeOut;

  // Rotation math for the Arc Slider
  const totalCards = CARDS_DATA.length;
  const arcSweepDeg = (totalCards - 1) * 10;
  const rotationOffset = lerp(0, arcSweepDeg, clamp((scrollProgress - 0.70) / 0.20, 0, 1));

  // ALOK reveal: fades in from 0.88 to 0.94, stays visible until 1.0
  const alokProgress = clamp((scrollProgress - 0.88) / 0.06, 0, 1);
  const alokOpacity = clamp((scrollProgress - 0.88) / 0.04, 0, 1);
  // "A" slides from far left to center, "LOK" slides from far right to center
  const alokSlideDistance = isMobile ? 60 : 120; // vw units conceptually, px used
  const aSlideX = lerp(-alokSlideDistance, 0, easeInOut(alokProgress));
  const lokSlideX = lerp(alokSlideDistance, 0, easeInOut(alokProgress));

  return (
    <div
      ref={containerRef}
      style={{
        height: '620vh',
        position: 'relative',
        backgroundColor: '#0a0608',
      }}
    >
      {/* Viewport - Sticky Sticky Container */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          backgroundColor: '#0a0608',
        }}
      >
        {/* Layer 1: World Background */}
        <div
          ref={worldRef}
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: '50% 50%',
            zIndex: 0,
          }}
        >
          <img
            src={WORLD_BG}
            alt="World Background"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              imageRendering: '-webkit-optimize-contrast' as any,
              willChange: 'transform',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'translate3d(0,0,0)',
            }}
          />
        </div>

        {/* Layer 2.5: Arc Card Slider */}
        <div
          style={{
            position: 'absolute',
            bottom: isMobile ? '60px' : '80px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            maxWidth: '1200px',
            height: isMobile ? '260px' : '360px',
            zIndex: 9,
            opacity: scene2Opacity,
            pointerEvents: scrollProgress > 0.68 ? 'auto' : 'none',
            transition: 'opacity 0.2s ease',
          }}
        >
          <ArcCardSlider cards={CARDS_DATA} rotationOffset={rotationOffset} isMobile={isMobile} />
        </div>


        {/* Layer 3: Portal Frame */}
        <div
          ref={portalRef}
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: '52% 38%',
            zIndex: 15,
          }}
        >
          <img
            src={PORTAL_BG}
            alt="Portal Frame"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Layer 3.5: Bottom Fade */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '40%',
            background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 16,
          }}
        />

        {/* Layer 4L: Curtain Left */}
        <img
          ref={curtainLRef}
          src={CURTAIN_LEFT}
          alt="Curtain Left"
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: 'left center',
            objectFit: 'contain',
            objectPosition: 'left bottom',
            width: '100%',
            height: '100%',
            zIndex: 16,
          }}
        />

        {/* Layer 4R: Curtain Right */}
        <img
          ref={curtainRRef}
          src={CURTAIN_RIGHT}
          alt="Curtain Right"
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: 'right center',
            objectFit: 'contain',
            objectPosition: 'right bottom',
            width: '100%',
            height: '100%',
            zIndex: 16,
          }}
        />

        {/* Top Fade Gradient */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '42vh',
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 45,
          }}
        />

        {/* NAVIGATION */}
        {/* Mobile Navigation */}
        <nav
          className="md:hidden flex"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '18px 20px',
            zIndex: 50,
          }}
        >
          <div />
          <StarLogo />
          <a style={{ ...navLinkStyle, fontSize: '11px' }} onClick={scrollToAlok}>Connect</a>
        </nav>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '22px 48px',
            zIndex: 50,
          }}
        >
          <div style={{ display: 'flex', gap: '36px' }}>
            <a style={navLinkStyle}>Atelier</a>
            <a style={navLinkStyle}>Immersions</a>
          </div>
          <StarLogo />
          <div style={{ display: 'flex', gap: '36px' }}>
            <a style={navLinkStyle}>Craft</a>
            <a style={navLinkStyle}>Codex</a>
            <a style={navLinkStyle} onClick={scrollToAlok}>Connect</a>
          </div>
        </nav>

        {/* SCENE 1 UI */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 20,
            opacity: scene1Opacity,
            pointerEvents: scrollProgress < 0.22 ? 'auto' : 'none',
            transition: 'opacity 0.2s ease',
          }}
        >
          {/* Mobile layout */}
          <div
            className="md:hidden flex flex-col"
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              width: '100%',
              height: '100%',
              padding: '80px 24px 100px',
              gap: '24px',
              opacity: uiVisible ? 0.9 : 0,
              transform: uiVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s',
            }}
          >
            {/* Heading */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h1
                style={{
                  fontFamily: "'Viaoda Libre', serif",
                  fontSize: 'clamp(26px, 7vw, 42px)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#3b1a0a',
                  margin: 0,
                  fontWeight: 400,
                }}
              >
                FALL <span style={{ color: '#6b2e0e', fontSize: '0.8em', margin: '0 4px' }}>›</span> <i style={{ fontStyle: 'italic' }}>INTO</i>
              </h1>
              <h2
                style={{
                  fontFamily: "'Viaoda Libre', serif",
                  fontSize: 'clamp(52px, 16vw, 80px)',
                  letterSpacing: '-0.02em',
                  textTransform: 'uppercase',
                  color: '#3b1a0a',
                  margin: 0,
                  fontWeight: 400,
                  lineHeight: 0.9,
                }}
              >
                REVERIE
              </h2>
            </div>

            {/* Subtext */}
            <p
              style={{
                fontFamily: "'Imprima', sans-serif",
                fontSize: '15px',
                lineHeight: 1.6,
                color: '#5c2d0e',
                maxWidth: '280px',
                margin: 0,
              }}
            >
              Crafting boundless digital worlds where the edge between AI, vision, and living myth dissolves.
            </p>

            {/* Single Card */}
            <div
              style={{
                width: '140px',
                height: '140px',
                borderRadius: '22px',
                backgroundImage: `url(${CARD_IMAGES[0]})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '60%',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PlayIcon size={6} />
                </div>
                <span
                  style={{
                    fontFamily: "'Imprima', sans-serif",
                    fontSize: '13px',
                    color: '#ffffff',
                    fontWeight: 'normal',
                  }}
                >
                  View Reel
                </span>
              </div>
            </div>
          </div>

          {/* Tablet layout */}
          <div
            className="hidden md:flex xl:hidden flex-col"
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              width: '100%',
              height: '100%',
              padding: '80px 32px 96px',
              gap: '28px',
              opacity: uiVisible ? 0.9 : 0,
              transform: uiVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s',
            }}
          >
            {/* Heading */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h1
                style={{
                  fontFamily: "'Viaoda Libre', serif",
                  fontSize: 'clamp(28px, 5vw, 44px)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#3b1a0a',
                  margin: 0,
                  fontWeight: 400,
                }}
              >
                FALL <span style={{ color: '#6b2e0e', fontSize: '0.8em', margin: '0 6px' }}>›</span> <i style={{ fontStyle: 'italic' }}>INTO</i>
              </h1>
              <h2
                style={{
                  fontFamily: "'Viaoda Libre', serif",
                  fontSize: 'clamp(60px, 12vw, 86px)',
                  letterSpacing: '-0.02em',
                  textTransform: 'uppercase',
                  color: '#3b1a0a',
                  margin: 0,
                  fontWeight: 400,
                  lineHeight: 0.9,
                }}
              >
                REVERIE
              </h2>
            </div>

            {/* Subtext */}
            <p
              style={{
                fontFamily: "'Imprima', sans-serif",
                fontSize: '16px',
                lineHeight: 1.6,
                color: '#5c2d0e',
                maxWidth: '400px',
                margin: 0,
              }}
            >
              Crafting boundless digital worlds where the edge between AI, vision, and living myth dissolves.
            </p>

            {/* Three Cards in a Row */}
            <div style={{ display: 'flex', gap: '14px' }}>
              {/* Card 1 */}
              <div
                style={{
                  width: '140px',
                  height: '140px',
                  borderRadius: '22px',
                  backgroundImage: `url(${CARD_IMAGES[0]})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '60%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '44%',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    borderBottomLeftRadius: '22px',
                    borderBottomRightRadius: '22px',
                    backgroundColor: 'rgba(0,0,0,0.15)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      backgroundColor: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <PlayIcon size={6} />
                  </div>
                  <span
                    style={{
                      fontFamily: "'Imprima', sans-serif",
                      fontSize: '11px',
                      color: '#ffffff',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    View Reel
                  </span>
                </div>
              </div>

              {/* Card 2 */}
              <div
                style={{
                  width: '140px',
                  height: '140px',
                  borderRadius: '22px',
                  backgroundImage: `url(${CARD_IMAGES[1]})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '60%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '44%',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    borderBottomLeftRadius: '22px',
                    borderBottomRightRadius: '22px',
                    backgroundColor: 'rgba(0,0,0,0.15)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    lineHeight: 1,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Viaoda Libre', serif",
                      fontSize: '28px',
                      color: '#ffffff',
                      margin: 0,
                    }}
                  >
                    32
                  </span>
                  <span
                    style={{
                      fontFamily: "'Imprima', sans-serif",
                      fontSize: '9px',
                      color: '#ffffff',
                      opacity: 0.8,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginTop: '1px',
                    }}
                  >
                    World Patrons
                  </span>
                </div>
              </div>

              {/* Card 3 */}
              <div
                style={{
                  width: '140px',
                  height: '140px',
                  borderRadius: '22px',
                  backgroundImage: `url(${CARD_IMAGES[2]})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '60%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '44%',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    borderBottomLeftRadius: '22px',
                    borderBottomRightRadius: '22px',
                    backgroundColor: 'rgba(0,0,0,0.15)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      backgroundColor: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <PlayIcon size={6} />
                  </div>
                  <span
                    style={{
                      fontFamily: "'Imprima', sans-serif",
                      fontSize: '11px',
                      color: '#ffffff',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    View Reel
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop layout */}
          <div className="hidden xl:block" style={{ position: 'absolute', inset: 0 }}>
            {/* Heading block */}
            <div
              style={{
                position: 'absolute',
                top: '46%',
                left: '60px',
                transform: uiVisible ? 'translateY(-50%)' : 'translateY(-40%)',
                maxWidth: '440px',
                textAlign: 'left',
                opacity: uiVisible ? 1 : 0,
                transition: 'opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s',
              }}
            >
              <h1
                style={{
                  fontFamily: "'Viaoda Libre', serif",
                  fontSize: 'clamp(32px, 4.5vw, 54px)',
                  textTransform: 'uppercase',
                  color: '#ffffff',
                  margin: 0,
                  fontWeight: 400,
                  lineHeight: 1.1,
                  letterSpacing: '0.04em',
                  textShadow: '0 2px 24px rgba(0,0,0,0.7), 0 1px 4px rgba(0,0,0,0.9)',
                }}
              >
                FALL <span style={{ color: 'rgba(255,220,180,0.7)' }}>›</span> <i style={{ fontStyle: 'italic' }}>INTO</i>
              </h1>
              <h2
                style={{
                  fontFamily: "'Viaoda Libre', serif",
                  fontSize: 'clamp(50px, 7.5vw, 88px)',
                  textTransform: 'uppercase',
                  color: '#ffffff',
                  margin: '4px 0 16px',
                  fontWeight: 400,
                  lineHeight: 0.9,
                  letterSpacing: '-0.02em',
                  textShadow: '0 2px 24px rgba(0,0,0,0.7), 0 1px 4px rgba(0,0,0,0.9)',
                }}
              >
                REVERIE
              </h2>
              <p
                style={{
                  fontFamily: "'Imprima', sans-serif",
                  fontSize: '18px',
                  lineHeight: 1.7,
                  color: 'rgba(255,245,235,0.88)',
                  maxWidth: '300px',
                  margin: 0,
                  textShadow: '0 1px 12px rgba(0,0,0,0.8)',
                }}
              >
                Crafting boundless digital worlds where the edge between AI, vision, and living myth dissolves.
              </p>
            </div>

            {/* Cards block */}
            <div
              style={{
                position: 'absolute',
                right: '40px',
                top: '50%',
                transform: uiVisible ? 'translateY(-50%)' : 'translateY(-40%)',
                display: 'flex',
                gap: '12px',
                opacity: uiVisible ? 1 : 0,
                transition: 'opacity 0.9s ease 0.55s, transform 0.9s ease 0.55s',
              }}
            >
              {/* Card 1 */}
              <div
                style={{
                  width: '158px',
                  height: '158px',
                  borderRadius: '28px',
                  backgroundImage: `url(${CARD_IMAGES[0]})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.45)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '60%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '44%',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    borderBottomLeftRadius: '28px',
                    borderBottomRightRadius: '28px',
                    backgroundColor: 'rgba(0,0,0,0.15)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      backgroundColor: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    }}
                  >
                    <PlayIcon size={8} />
                  </div>
                  <span
                    style={{
                      fontFamily: "'Imprima', sans-serif",
                      fontSize: '12px',
                      color: '#ffffff',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    View Reel
                  </span>
                </div>
              </div>

              {/* Card 2 */}
              <div
                style={{
                  width: '158px',
                  height: '158px',
                  borderRadius: '28px',
                  backgroundImage: `url(${CARD_IMAGES[1]})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.45)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '60%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '44%',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    borderBottomLeftRadius: '28px',
                    borderBottomRightRadius: '28px',
                    backgroundColor: 'rgba(0,0,0,0.15)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    lineHeight: 1,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Viaoda Libre', serif",
                      fontSize: '36px',
                      color: '#ffffff',
                      margin: 0,
                    }}
                  >
                    32
                  </span>
                  <span
                    style={{
                      fontFamily: "'Imprima', sans-serif",
                      fontSize: '10px',
                      color: '#ffffff',
                      opacity: 0.85,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginTop: '2px',
                    }}
                  >
                    World Patrons
                  </span>
                </div>
              </div>

              {/* Card 3 */}
              <div
                style={{
                  width: '158px',
                  height: '158px',
                  borderRadius: '28px',
                  backgroundImage: `url(${CARD_IMAGES[2]})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.45)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '60%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '44%',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    borderBottomLeftRadius: '28px',
                    borderBottomRightRadius: '28px',
                    backgroundColor: 'rgba(0,0,0,0.15)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      backgroundColor: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    }}
                  >
                    <PlayIcon size={8} />
                  </div>
                  <span
                    style={{
                      fontFamily: "'Imprima', sans-serif",
                      fontSize: '12px',
                      color: '#ffffff',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    View Reel
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Slider Dots */}
          <div
            style={{
              position: 'absolute',
              bottom: isMobile ? '28px' : '40px',
              left: isMobile ? '50%' : '60px',
              transform: isMobile ? 'translateX(-50%)' : 'none',
              display: 'flex',
              gap: '6px',
              opacity: uiVisible ? 1 : 0,
              transition: 'opacity 0.9s ease 0.8s',
            }}
          >
            <div style={{ width: '28px', height: '4px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.9)' }} />
            <div style={{ width: '14px', height: '4px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.35)' }} />
            <div style={{ width: '14px', height: '4px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.35)' }} />
            <div style={{ width: '14px', height: '4px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.35)' }} />
          </div>

          {/* Scroll Cue (desktop only) */}
          <div
            className="hidden xl:flex"
            style={{
              position: 'absolute',
              bottom: '36px',
              left: '50%',
              transform: 'translateX(-50%)',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              opacity: uiVisible ? clamp(1 - scrollProgress / 0.15, 0, 1) : 0,
              transition: 'opacity 0.9s ease 0.9s',
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                fontFamily: "'Imprima', sans-serif",
                fontSize: '10px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              DESCEND
            </span>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                border: '1.5px solid rgba(255,255,255,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'bobUp 1.8s ease-in-out infinite',
              }}
            >
              <ScrollChevron />
            </div>
          </div>
        </div>

        {/* SCENE 2 UI */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 46,
            opacity: scene2Opacity,
            pointerEvents: scrollProgress > 0.68 ? 'auto' : 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingTop: isMobile ? '12vh' : '15vh',
            textAlign: 'center',
            transition: 'opacity 0.2s ease',
          }}
        >
          <h2
            style={{
              fontFamily: "'Viaoda Libre', serif",
              fontSize: isMobile ? 'clamp(28px, 8vw, 44px)' : 'clamp(38px, 6.5vw, 78px)',
              color: '#ffffff',
              letterSpacing: '0.03em',
              lineHeight: 1.05,
              textShadow: '0 2px 20px rgba(0,0,0,0.4)',
              margin: 0,
              fontWeight: 400,
              maxWidth: '90%',
            }}
          >
            FORGE BEYOND THE REAL
          </h2>
          <p
            style={{
              fontFamily: "'Imprima', sans-serif",
              fontSize: isMobile ? '14px' : '20px',
              lineHeight: 1.6,
              letterSpacing: '-0.01em',
              maxWidth: isMobile ? '260px' : '480px',
              color: 'rgba(255,255,255,0.82)',
              marginTop: isMobile ? '8vh' : '12vh',
              padding: '0 20px',
            }}
          >
            Singular voyages to astonishing destinations, shaped for those who seek beauty beyond the ordinary and the known.
          </p>
        </div>

        {/* ALOK REVEAL SECTION */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 55,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: alokOpacity,
            pointerEvents: scrollProgress > 0.88 ? 'auto' : 'none',
            transition: 'opacity 0.15s ease',
          }}
        >
          {/* Dark overlay for contrast */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: `rgba(0, 0, 0, ${lerp(0, 0.55, alokProgress)})`,
              pointerEvents: 'none',
            }}
          />

          {/* ALOK Container - column layout with images + Instagram */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
              gap: isMobile ? '24px' : '36px',
            }}
          >
            {/* Images row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* "A" - Avengers logo sliding from LEFT */}
              <img
                src={ALOK_A}
                alt="A"
                style={{
                  height: isMobile ? '140px' : '280px',
                  width: 'auto',
                  objectFit: 'contain',
                  transform: `translateX(${aSlideX}px)`,
                  opacity: alokProgress,
                  imageRendering: '-webkit-optimize-contrast' as any,
                  willChange: 'transform',
                  backfaceVisibility: 'hidden',
                  filter: `drop-shadow(0 0 ${lerp(0, 30, alokProgress)}px rgba(100, 200, 100, ${lerp(0, 0.4, alokProgress)}))`,
                }}
              />

              {/* "LOK KUMAR" sliding from RIGHT */}
              <img
                src={ALOK_LOK}
                alt="LOK"
                style={{
                  height: isMobile ? '100px' : '200px',
                  width: 'auto',
                  objectFit: 'contain',
                  transform: `translateX(${lokSlideX}px)`,
                  opacity: alokProgress,
                  imageRendering: '-webkit-optimize-contrast' as any,
                  willChange: 'transform',
                  backfaceVisibility: 'hidden',
                  marginLeft: isMobile ? '-30px' : '-60px',
                  filter: `drop-shadow(0 0 ${lerp(0, 30, alokProgress)}px rgba(100, 200, 100, ${lerp(0, 0.4, alokProgress)}))`,
                }}
              />
            </div>

            {/* Instagram Connect Link */}
            <a
              href="https://www.instagram.com/iam.thealok/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontFamily: "'Imprima', sans-serif",
                fontSize: isMobile ? '13px' : '16px',
                letterSpacing: '0.08em',
                color: 'rgba(255,255,255,0.85)',
                textDecoration: 'none',
                padding: isMobile ? '10px 22px' : '12px 32px',
                borderRadius: '40px',
                border: '1px solid rgba(255,255,255,0.25)',
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                opacity: alokProgress,
                transform: `translateY(${lerp(20, 0, easeInOut(alokProgress))}px)`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'transparent';
                (e.currentTarget as HTMLAnchorElement).style.color = '#ffffff';
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 24px rgba(225, 48, 108, 0.5)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.08)';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.25)';
                (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.85)';
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
              }}
            >
              {/* Instagram SVG icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="18" cy="6" r="1.2" fill="currentColor" />
              </svg>
              @iam.thealok
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
