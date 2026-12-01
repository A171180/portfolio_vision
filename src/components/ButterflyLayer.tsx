import { useEffect, useRef, type CSSProperties } from "react";

type Palette = {
  wing: string;
  accent: string;
  body: string;
};

const butterflies: {
  palette: Palette;
  desktop: [number, number];
  mobile: [number, number];
  size: number;
  phase: number;
  speed: number;
  amplitudeX: number;
  amplitudeY: number;
  follow: number;
  orbitRadius: number;
  orbitSpeed: number;
  scrollFactor: number;
  flapSpeed: number;
}[] = [
  {
    palette: { wing: "#5e8980", accent: "#d0ad66", body: "#384f49" },
    desktop: [0.14, 0.7],
    mobile: [0.13, 0.72],
    size: 1,
    phase: 0.2,
    speed: 0.62,
    amplitudeX: 28,
    amplitudeY: 23,
    follow: 0.025,
    orbitRadius: 76,
    orbitSpeed: 0.72,
    scrollFactor: 0.22,
    flapSpeed: 1.08,
  },
  {
    palette: { wing: "#b86f58", accent: "#e1b58a", body: "#69493d" },
    desktop: [0.3, 0.62],
    mobile: [0.39, 0.81],
    size: 0.82,
    phase: 1.4,
    speed: 0.81,
    amplitudeX: 35,
    amplitudeY: 29,
    follow: 0.035,
    orbitRadius: 64,
    orbitSpeed: 0.93,
    scrollFactor: 0.3,
    flapSpeed: 0.94,
  },
  {
    palette: { wing: "#718ca1", accent: "#c5d0ca", body: "#465865" },
    desktop: [0.38, 0.79],
    mobile: [0.23, 0.56],
    size: 0.68,
    phase: 2.7,
    speed: 0.49,
    amplitudeX: 22,
    amplitudeY: 34,
    follow: 0.045,
    orbitRadius: 88,
    orbitSpeed: 0.58,
    scrollFactor: 0.38,
    flapSpeed: 1.2,
  },
  {
    palette: { wing: "#c39a4e", accent: "#e7c982", body: "#6b5834" },
    desktop: [0.1, 0.5],
    mobile: [0.13, 0.72],
    size: 0.56,
    phase: 3.6,
    speed: 0.94,
    amplitudeX: 32,
    amplitudeY: 20,
    follow: 0.05,
    orbitRadius: 72,
    orbitSpeed: 0.84,
    scrollFactor: 0.46,
    flapSpeed: 0.9,
  },
  {
    palette: { wing: "#a27b9a", accent: "#d7b6c4", body: "#5e4d5b" },
    desktop: [0.27, 0.83],
    mobile: [0.39, 0.81],
    size: 0.92,
    phase: 4.8,
    speed: 0.68,
    amplitudeX: 26,
    amplitudeY: 26,
    follow: 0.055,
    orbitRadius: 96,
    orbitSpeed: 0.67,
    scrollFactor: 0.54,
    flapSpeed: 1.14,
  },
  {
    palette: { wing: "#809171", accent: "#c0bd82", body: "#4b5c45" },
    desktop: [0.42, 0.55],
    mobile: [0.23, 0.56],
    size: 0.74,
    phase: 5.7,
    speed: 0.56,
    amplitudeX: 38,
    amplitudeY: 31,
    follow: 0.06,
    orbitRadius: 82,
    orbitSpeed: 1.02,
    scrollFactor: 0.6,
    flapSpeed: 0.98,
  },
];

function ButterflySvg({ palette }: { palette: Palette }) {
  return (
    <svg className="butterfly-layer__art" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <g className="butterfly-layer__wing butterfly-layer__wing--left">
        <path d="M31 31C24 14 10 11 8 19c-3 10 7 19 22 17 2-1 3-3 1-5Z" fill={palette.wing} />
        <path
          d="M30 35C20 29 11 32 13 40c2 7 11 10 18 2 2-2 1-5-1-7Z"
          fill={palette.accent}
          fillOpacity=".86"
        />
        <circle cx="17" cy="23" r="2.2" fill={palette.accent} fillOpacity=".8" />
      </g>
      <g className="butterfly-layer__wing butterfly-layer__wing--right">
        <path d="M33 31c7-17 21-20 23-12 3 10-7 19-22 17-2-1-3-3-1-5Z" fill={palette.wing} />
        <path
          d="M34 35c10-6 19-3 17 5-2 7-11 10-18 2-2-2-1-5 1-7Z"
          fill={palette.accent}
          fillOpacity=".86"
        />
        <circle cx="47" cy="23" r="2.2" fill={palette.accent} fillOpacity=".8" />
      </g>
      <path d="M32 29v17" stroke={palette.body} strokeWidth="2.4" strokeLinecap="round" />
      <path d="m31 30-5-6m7 6 5-6" stroke={palette.body} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ButterflyLayer({ reduced }: { reduced: boolean }) {
  const butterflyRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (reduced) return;

    const nodes = butterflyRefs.current;
    const positions = butterflies.map(() => ({ x: Number.NaN, y: Number.NaN }));
    const scrollOffsets = butterflies.map(() => ({ position: 0, velocity: 0 }));
    const canFollow = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let pointerX = 0;
    let pointerY = 0;
    let pointerTime = 0;
    let hasPointer = false;
    let pendingScroll = 0;
    let previousScroll = window.scrollY;
    let previousFrame = performance.now();
    let frameId = 0;
    let isVisible = document.visibilityState === "visible";

    const onMouseMove = (event: MouseEvent) => {
      if (!canFollow) return;
      const hero = document.getElementById("home");
      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;
      pointerTime = performance.now();
      hasPointer = true;
    };

    const onScroll = () => {
      const currentScroll = window.scrollY;
      pendingScroll += currentScroll - previousScroll;
      previousScroll = currentScroll;
    };

    const animate = (now: number) => {
      const deltaSeconds = Math.min((now - previousFrame) / 1000, 0.05);
      previousFrame = now;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const mobile = width < 640;
      const pointerActive = canFollow && hasPointer && now - pointerTime < 2000;
      const scrollDelta = pendingScroll;
      pendingScroll = 0;

      butterflies.forEach((butterfly, index) => {
        const node = nodes[index];
        if (!node) return;

        const home = mobile ? butterfly.mobile : butterfly.desktop;
        node.style.left = "0px";
        node.style.top = "0px";
        const seconds = (now / 1000) * butterfly.speed;
        const idleX = home[0] * width + Math.sin(seconds + butterfly.phase) * butterfly.amplitudeX;
        const idleY =
          home[1] * height + Math.cos(seconds * 0.82 + butterfly.phase) * butterfly.amplitudeY;
        const previous = positions[index];
        const currentX = Number.isFinite(previous.x) ? previous.x : idleX;
        const currentY = Number.isFinite(previous.y) ? previous.y : idleY;
        const distanceToPointer = Math.hypot(currentX - pointerX, currentY - pointerY);
        const following = pointerActive && distanceToPointer < 300;
        let targetX = idleX;
        let targetY = idleY;

        if (following) {
          const angle = seconds * butterfly.orbitSpeed + butterfly.phase;
          targetX = pointerX + Math.cos(angle) * butterfly.orbitRadius;
          targetY = pointerY + Math.sin(angle) * butterfly.orbitRadius;
          targetX = Math.max(18, Math.min(width - 18, targetX));
          targetY = Math.max(42, Math.min(height - 22, targetY));

          if (Math.hypot(targetX - pointerX, targetY - pointerY) < butterfly.orbitRadius) {
            const centerAngle = Math.atan2(height / 2 - pointerY, width / 2 - pointerX);
            targetX = pointerX + Math.cos(centerAngle) * butterfly.orbitRadius;
            targetY = pointerY + Math.sin(centerAngle) * butterfly.orbitRadius;
          }
        }

        targetX = Math.max(18, Math.min(width - 18, targetX));
        targetY = Math.max(42, Math.min(height - 22, targetY));

        const spring = scrollOffsets[index];
        spring.position = Math.max(
          -115,
          Math.min(115, spring.position + scrollDelta * butterfly.scrollFactor),
        );
        spring.velocity += -spring.position * 18 * deltaSeconds;
        spring.velocity *= Math.exp(-6 * deltaSeconds);
        spring.position = Math.max(
          -115,
          Math.min(115, spring.position + spring.velocity * deltaSeconds),
        );
        targetY = Math.max(22, Math.min(height - 18, targetY + spring.position));

        const easing = following
          ? 1 - Math.pow(1 - butterfly.follow, deltaSeconds * 60)
          : 1 - Math.pow(0.08, deltaSeconds * 60);
        const x = currentX + (targetX - currentX) * easing;
        const y = currentY + (targetY - currentY) * easing;
        const dx = x - currentX;
        const dy = y - currentY;
        const speed = deltaSeconds > 0 ? Math.hypot(dx, dy) / deltaSeconds : 0;
        const angle = speed > 1 ? (Math.atan2(dy, dx) * 180) / Math.PI + 90 : 0;
        const flapSpeed = Math.max(0.44, 1.3 - Math.min(speed / 650, 1) * 0.78);

        node.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) translate(-50%, -50%)`;
        node.style.setProperty("--flap-speed", `${flapSpeed}s`);
        positions[index] = { x, y };
      });

      frameId = requestAnimationFrame(animate);
    };

    const onVisibilityChange = () => {
      isVisible = document.visibilityState === "visible";
      if (isVisible) {
        previousFrame = performance.now();
        frameId = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(frameId);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    if (isVisible) frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [reduced]);

  return (
    <div
      className={`butterfly-layer${reduced ? " butterfly-layer--reduced" : ""}`}
      aria-hidden="true"
    >
      {butterflies.map((butterfly, index) => (
        <div
          key={index}
          ref={(node) => {
            butterflyRefs.current[index] = node;
          }}
          className="butterfly-layer__item"
          style={
            {
              "--home-x": `${butterfly.desktop[0] * 100}%`,
              "--home-y": `${butterfly.desktop[1] * 100}%`,
              "--butterfly-size": butterfly.size,
              "--flap-speed": `${butterfly.flapSpeed}s`,
              "--arrival-delay": `${index * 150}ms`,
            } as CSSProperties
          }
        >
          <ButterflySvg palette={butterfly.palette} />
        </div>
      ))}
    </div>
  );
}
