import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowDownRight, Download, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { CORRIDOR_IMAGES, PROFILE } from '../data/portfolio';
import {
  buildHarshCutoutPlate,
  buildPortfolioLetters,
  createBrushedMetalTextures,
} from './metalLetters';

interface CinematicIntroProps {
  replayTrigger: number;
  onIntroStateChange?: (settled: boolean) => void;
}

const COMIC_BEATS = [
  {
    src: '/assets/comic-eyes.webp',
    start: 0.0,
    end: 1.55,
    fromScale: 1.38,
    toScale: 1.04,
    fromX: 0,
    toX: 0,
    fromRot: -1.2,
    toRot: 0,
    sfx: '',
    sfxStyle: {},
  },
  {
    src: '/assets/comic-headphones.webp',
    start: 1.2,
    end: 2.85,
    fromScale: 1.24,
    toScale: 1.03,
    fromX: 3,
    toX: -1,
    fromRot: 2.4,
    toRot: -0.6,
    sfx: '',
    sfxStyle: {},
  },
  {
    src: '/assets/comic-hands.webp',
    start: 2.5,
    end: 4.15,
    fromScale: 1.22,
    toScale: 1.02,
    fromX: -3,
    toX: 1,
    fromRot: -1.8,
    toRot: 0.5,
    sfx: 'CLACK!',
    sfxStyle: { top: '18%', right: '8%', transform: 'rotate(-8deg)' },
  },
  {
    src: '/assets/comic-coffee.webp',
    start: 3.8,
    end: 5.4,
    fromScale: 1.28,
    toScale: 1.04,
    fromX: 2,
    toX: 0,
    fromRot: 2.2,
    toRot: -0.5,
    sfx: 'THUD!',
    sfxStyle: { top: '16%', left: '8%', transform: 'rotate(7deg)' },
  },
  {
    src: '/assets/comic-cables.webp',
    start: 5.05,
    end: 6.75,
    fromScale: 1.3,
    toScale: 1.04,
    fromX: 0,
    toX: 0,
    fromRot: -2.0,
    toRot: 0.4,
    sfx: 'ZAP!',
    sfxStyle: { top: '14%', right: '11%', transform: 'rotate(-10deg)' },
  },
  {
    src: '/assets/comic-lastkey.webp',
    start: 6.4,
    end: 8.2,
    fromScale: 1.32,
    toScale: 1.05,
    fromX: 0,
    toX: 0,
    fromRot: 1.6,
    toRot: 0,
    sfx: 'SHIP!',
    sfxStyle: { top: '14%', left: '10%', transform: 'rotate(-6deg)' },
  },
];

// Total timeline duration in seconds
const T_COMIC_END = 7.95;
const T_MONITOR_START = 7.55;
const T_MONITOR_END = 9.95;
const T_CORRIDOR_START = 9.15;
const T_TITLE_LAND = 14.35;
const T_HERO_REVEAL = 15.15;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
}

function easeInOutQuart(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

export default function CinematicIntro({
  replayTrigger,
  onIntroStateChange,
}: CinematicIntroProps) {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const crimsonRef = useRef<HTMLDivElement>(null);
  const comicLayerRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sfxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flashRef = useRef<HTMLDivElement>(null);
  const monitorRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const progressLabelRef = useRef<HTMLDivElement>(null);

  const [settled, setSettled] = useState(false);
  const [letterboxOpen, setLetterboxOpen] = useState(false);
  const [mouseNorm, setMouseNorm] = useState({ x: 0, y: 0 });
  const [soundEnabled, setSoundEnabled] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const skipRequestedRef = useRef(false);
  const seekTimeRef = useRef<number | null>(null);
  const clockStartRef = useRef<number>(0);

  const toggleSound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (soundEnabled) {
      audio.pause();
      setSoundEnabled(false);
    } else {
      const elapsed = (performance.now() - clockStartRef.current) / 1000;
      if (elapsed >= 0 && elapsed < T_HERO_REVEAL + 2.0) {
        audio.currentTime = Math.min(elapsed, 17.4);
      } else {
        audio.currentTime = 0;
      }
      audio.play().catch(() => {});
      setSoundEnabled(true);
    }
  };

  // Sync audio cleanly on Replay / Skip
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (soundEnabled && !settled) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    } else if (settled) {
      audio.pause();
    }
  }, [replayTrigger, settled, soundEnabled]);

  // Track mouse for live specular sheen after title lands
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMouseNorm({ x, y });
      if (stageRef.current) {
        stageRef.current.style.setProperty('--mx', `${(e.clientX / window.innerWidth) * 100}%`);
        stageRef.current.style.setProperty('--my', `${(e.clientY / window.innerHeight) * 100}%`);
        stageRef.current.style.setProperty('--sheen-x', `${(e.clientX / window.innerWidth) * 100}%`);
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Lock body scroll briefly while intro plays, unlock once settled
  useEffect(() => {
    if (!settled) {
      document.body.classList.add('intro-locked');
    } else {
      document.body.classList.remove('intro-locked');
    }
    onIntroStateChange?.(settled);
    return () => document.body.classList.remove('intro-locked');
  }, [settled, onIntroStateChange]);

  // Main Three.js + Timeline Orchestrator
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    skipRequestedRef.current = false;
    seekTimeRef.current = null;
    setSettled(false);
    setLetterboxOpen(false);

    // Three.js Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 16 / 9, 0.1, 180);

    // Procedural brushed silver metal materials
    const { map: metalMap, roughnessMap, bumpMap } = createBrushedMetalTextures();
    const frontMetal = new THREE.MeshStandardMaterial({
      map: metalMap,
      roughnessMap,
      bumpMap,
      bumpScale: 0.025,
      metalness: 0.88,
      roughness: 0.24,
      color: new THREE.Color('#eef1f6'),
    });
    const sideMetal = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#8e1e24'),
      metalness: 0.82,
      roughness: 0.34,
      emissive: new THREE.Color('#2a0407'),
      emissiveIntensity: 0.45,
    });

    // Build 3D Title Assembly: HARSH cutout plate + PORTFOLIO solid metal letters
    const titleGroup = new THREE.Group();
    const harshPlate = buildHarshCutoutPlate(frontMetal, sideMetal);
    const portfolioObj = buildPortfolioLetters(frontMetal, sideMetal, harshPlate.plateHeight);

    const spacing = 1.05;
    const totalW = harshPlate.plateWidth + spacing + portfolioObj.totalWidth;
    harshPlate.group.position.x = -totalW / 2 + harshPlate.plateWidth / 2;
    portfolioObj.group.position.x =
      harshPlate.group.position.x + harshPlate.plateWidth / 2 + spacing;

    titleGroup.add(harshPlate.group);
    titleGroup.add(portfolioObj.group);
    scene.add(titleGroup);

    // Deep Project-Lined Corridor directly behind the center plate opening
    const corridorGroup = new THREE.Group();
    const corridorLen = 44;
    const corrW = 5.4;
    const corrH = 3.85;
    const corrCenterX = harshPlate.group.position.x + harshPlate.centerCorridorX * 0.2;

    // Glossy dark corridor floor reflecting glowing project panels
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x09090d,
      metalness: 0.9,
      roughness: 0.14,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(corrW * 2.2, corridorLen + 6), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(corrCenterX, -corrH / 2 - 0.08, -corridorLen / 2 - 2.0);
    corridorGroup.add(floor);

    // Subtle crimson floor centerline strip
    const floorGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.18, corridorLen),
      new THREE.MeshBasicMaterial({ color: 0xd4121a, transparent: true, opacity: 0.45 })
    );
    floorGlow.rotation.x = -Math.PI / 2;
    floorGlow.position.set(corrCenterX, -corrH / 2 - 0.06, -corridorLen / 2 - 2.0);
    corridorGroup.add(floorGlow);

    // Dark corridor side backings & ceiling
    const darkWallMat = new THREE.MeshStandardMaterial({
      color: 0x0b0709,
      roughness: 0.85,
      metalness: 0.25,
    });
    const leftBacking = new THREE.Mesh(new THREE.PlaneGeometry(corridorLen + 6, corrH * 1.6), darkWallMat);
    leftBacking.rotation.y = Math.PI / 2;
    leftBacking.position.set(corrCenterX - corrW / 2 - 0.1, 0, -corridorLen / 2 - 2);
    corridorGroup.add(leftBacking);

    const rightBacking = new THREE.Mesh(new THREE.PlaneGeometry(corridorLen + 6, corrH * 1.6), darkWallMat);
    rightBacking.rotation.y = -Math.PI / 2;
    rightBacking.position.set(corrCenterX + corrW / 2 + 0.1, 0, -corridorLen / 2 - 2);
    corridorGroup.add(rightBacking);

    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(corrW * 2.2, corridorLen + 6), darkWallMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(corrCenterX, corrH / 2 + 0.12, -corridorLen / 2 - 2.0);
    corridorGroup.add(ceil);

    // Glowing far-end golden portal wall (sits deep down the corridor)
    const endWallMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ffd97d'),
    });
    const endWall = new THREE.Mesh(new THREE.PlaneGeometry(corrW * 1.25, corrH * 1.25), endWallMat);
    endWall.position.set(corrCenterX, 0, -corridorLen - 2.0);
    corridorGroup.add(endWall);

    // Load project textures & mount them glowing inside BOTH corridor walls!
    const loader = new THREE.TextureLoader();
    const corridorList = [...CORRIDOR_IMAGES, ...CORRIDOR_IMAGES.slice(0, 3)];

    corridorList.forEach((url, idx) => {
      const tex = loader.load(url);
      tex.colorSpace = THREE.SRGBColorSpace;
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.96,
      });

      const side = idx % 2 === 0 ? -1 : 1;
      const slot = Math.floor(idx / 2);
      const pw = 5.2;
      const ph = 2.95;
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), mat);
      panel.position.set(
        corrCenterX + side * (corrW / 2 - 0.04),
        slot % 2 === 0 ? 0.06 : -0.06,
        -6.5 - slot * 6.4
      );
      panel.rotation.y = side === -1 ? Math.PI / 2 : -Math.PI / 2;
      corridorGroup.add(panel);

      // Thin golden-crimson glow frame behind each artwork
      const frame = new THREE.Mesh(
        new THREE.PlaneGeometry(pw + 0.22, ph + 0.22),
        new THREE.MeshBasicMaterial({
          color: idx % 2 === 0 ? 0xf5a623 : 0xd4121a,
          transparent: true,
          opacity: 0.42,
        })
      );
      frame.position.copy(panel.position);
      frame.position.x -= side * 0.025;
      frame.rotation.copy(panel.rotation);
      corridorGroup.add(frame);
    });

    scene.add(corridorGroup);

    // Rich Crimson Backdrop Plane (#D4121A radial gradient rendered onto canvas texture)
    const bgCanvas = document.createElement('canvas');
    bgCanvas.width = 1024;
    bgCanvas.height = 512;
    const bctx = bgCanvas.getContext('2d')!;
    const bgrad = bctx.createRadialGradient(480, 256, 40, 512, 256, 680);
    bgrad.addColorStop(0.0, '#f0222b');
    bgrad.addColorStop(0.5, '#d4121a');
    bgrad.addColorStop(0.88, '#8f0a10');
    bgrad.addColorStop(1.0, '#4d0407');
    bctx.fillStyle = bgrad;
    bctx.fillRect(0, 0, 1024, 512);
    const bgTex = new THREE.CanvasTexture(bgCanvas);
    bgTex.colorSpace = THREE.SRGBColorSpace;
    const backdropMat = new THREE.MeshBasicMaterial({
      map: bgTex,
      transparent: true,
      opacity: 0,
    });
    const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(140, 120), backdropMat);
    backdrop.position.set(0, 0, -5.0);
    scene.add(backdrop);

    // Cinema Lighting Rig — bright even front fill so H-A-R-S-H & bevels read crystal clear
    const ambient = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(2, 5, 22);
    scene.add(keyLight);

    // Subtle crimson inner bounce lights placed evenly behind both left H and right PORTFOLIO
    const redRimL = new THREE.PointLight(0xff2b33, 24, 48);
    redRimL.position.set(-12, 0, -2.5);
    scene.add(redRimL);

    const redRimC = new THREE.PointLight(0xff222a, 18, 42);
    redRimC.position.set(-4, 0, -2.0);
    scene.add(redRimC);

    const redRimR = new THREE.PointLight(0xff2b33, 18, 46);
    redRimR.position.set(14, 2, 3);
    scene.add(redRimR);

    // Sweeping specular gleam light that drags across the metal face
    const sweepLight = new THREE.PointLight(0xfff1cc, 30, 48);
    sweepLight.position.set(-18, 2, 12);
    scene.add(sweepLight);

    // Helper: compute exact camera Z so title ALWAYS fits with clean margin on ANY device/aspect
    const getResponsiveLayout = () => {
      const aspect = Math.max(0.35, camera.aspect || 16 / 9);
      const isPortrait = aspect < 1.05;
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const tanHalfFov = Math.tan(vFovRad / 2);

      // Horizontal lockup on desktop/landscape; stacked bold lockup on portrait Android!
      const lockupW = isPortrait
        ? Math.max(harshPlate.plateWidth, portfolioObj.totalWidth)
        : totalW;
      const lockupH = isPortrait ? harshPlate.plateHeight * 2.55 : harshPlate.plateHeight;

      const margin = isPortrait ? 0.88 : 0.86;
      const zForW = lockupW / 2 / (tanHalfFov * aspect * margin);
      const zForH = lockupH / 2 / (tanHalfFov * 0.65);
      const landZ = Math.max(26.2, zForW, zForH);

      return { isPortrait, landZ };
    };

    const layoutTitleAt = (isPortrait: boolean) => {
      if (isPortrait) {
        harshPlate.group.position.set(0, harshPlate.plateHeight * 0.68, 0);
        portfolioObj.group.position.set(
          -portfolioObj.totalWidth / 2,
          -harshPlate.plateHeight * 0.68,
          0
        );
      } else {
        harshPlate.group.position.set(-totalW / 2 + harshPlate.plateWidth / 2, 0, 0);
        portfolioObj.group.position.set(
          harshPlate.group.position.x + harshPlate.plateWidth / 2 + spacing,
          0,
          0
        );
      }
    };

    const buildSplines = (landZ: number) => ({
      cam: new THREE.CatmullRomCurve3([
        new THREE.Vector3(corrCenterX, 0.0, -3.0),     // inside mouth looking straight down corridor
        new THREE.Vector3(corrCenterX, 0.05, -20.0),   // flying deep past glowing project walls
        new THREE.Vector3(corrCenterX, 0.15, -9.0),    // pulling back out toward bevels
        new THREE.Vector3(corrCenterX * 0.25, 2.0, Math.min(8.5, landZ * 0.28)),
        new THREE.Vector3(0.0, 0.4, landZ * 0.72),     // tilting straight onto full title
        new THREE.Vector3(0.0, 0.0, landZ),            // responsive centered landed frame!
      ]),
      look: new THREE.CatmullRomCurve3([
        new THREE.Vector3(corrCenterX, 0.0, -38.0),
        new THREE.Vector3(corrCenterX, 0.0, -44.0),
        new THREE.Vector3(corrCenterX, 0.0, -28.0),
        new THREE.Vector3(0.0, -0.1, -2.0),
        new THREE.Vector3(0.0, 0.0, -1.0),
        new THREE.Vector3(0.0, 0.0, -1.0),
      ]),
    });

    let layout = getResponsiveLayout();
    let splines = buildSplines(layout.landZ);

    // Resize handler — recalculates layout & camera Z cleanly on rotation/resize!
    const resize = () => {
      if (!stageRef.current) return;
      const w = stageRef.current.clientWidth;
      const h = stageRef.current.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      layout = getResponsiveLayout();
      splines = buildSplines(layout.landZ);
      layoutTitleAt(layout.isPortrait);
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let disposed = false;
    clockStartRef.current = performance.now();

    const applyTimelineAt = (t: number) => {
      // Progress HUD
      if (progressFillRef.current) {
        const pct = Math.min(100, (t / T_HERO_REVEAL) * 100);
        progressFillRef.current.style.width = `${pct}%`;
      }
      if (progressLabelRef.current) {
        if (t < T_MONITOR_START) progressLabelRef.current.textContent = 'ACT I · ORIGIN';
        else if (t < T_CORRIDOR_START) progressLabelRef.current.textContent = 'ACT II · PORTAL';
        else if (t < T_TITLE_LAND) progressLabelRef.current.textContent = 'ACT III · TITLE';
        else progressLabelRef.current.textContent = 'ACT IV · REVEAL';
      }

      // ─── ACT I: COMIC PANELS + GOLDEN LIGHT MELTS ───
      const comicVisible = t < T_COMIC_END + 0.3;
      if (comicLayerRef.current) {
        comicLayerRef.current.style.opacity = comicVisible ? `${1 - smoothstep(T_MONITOR_START, T_COMIC_END, t)}` : '0';
        comicLayerRef.current.style.display = comicVisible ? 'block' : 'none';
      }

      let flashPeak = 0;
      COMIC_BEATS.forEach((beat, idx) => {
        const el = panelRefs.current[idx];
        const sfxEl = sfxRefs.current[idx];
        if (!el) return;

        if (t < beat.start - 0.1 || t > beat.end + 0.1) {
          el.style.opacity = '0';
          if (sfxEl) sfxEl.style.opacity = '0';
          return;
        }

        const p = (t - beat.start) / (beat.end - beat.start);
        const fadeIn = smoothstep(0, 0.18, p);
        const fadeOut = 1 - smoothstep(0.76, 1.0, p);
        const opacity = fadeIn * fadeOut;

        const scale = beat.fromScale + (beat.toScale - beat.fromScale) * easeOutCubic(p);
        const tx = beat.fromX + (beat.toX - beat.fromX) * easeOutCubic(p);
        const rot = beat.fromRot + (beat.toRot - beat.fromRot) * easeOutCubic(p);

        el.style.opacity = `${opacity}`;
        el.style.transform = `translate3d(${tx}%, 0, 0) scale(${scale}) rotate(${rot}deg)`;

        // Add micro punch shake on action beats
        if (sfxEl && beat.sfx) {
          const sfxIn = smoothstep(0.12, 0.24, p);
          const sfxOut = 1 - smoothstep(0.68, 0.92, p);
          const sfxPop = 0.6 + 0.52 * easeOutCubic(Math.min(1, p * 4));
          sfxEl.style.opacity = `${sfxIn * sfxOut}`;
          sfxEl.style.transform = `${(beat.sfxStyle as any).transform || ''} scale(${sfxPop})`;
        }

        // Golden flash right at panel boundary melts
        if (idx > 0 && Math.abs(t - beat.start) < 0.26) {
          const d = 1 - Math.abs(t - beat.start) / 0.26;
          flashPeak = Math.max(flashPeak, d * d * 0.85);
        }
      });

      // Extra golden burst right as monitor screen opens
      if (Math.abs(t - T_MONITOR_START) < 0.35) {
        flashPeak = Math.max(flashPeak, (1 - Math.abs(t - T_MONITOR_START) / 0.35) * 0.72);
      }

      if (flashRef.current) {
        flashRef.current.style.opacity = `${flashPeak}`;
        flashRef.current.style.transform = `scale(${1 + flashPeak * 0.18})`;
      }

      // ─── ACT II: OVER-THE-SHOULDER MONITOR GLIDE ───
      if (monitorRef.current) {
        if (t >= T_MONITOR_START - 0.1 && t <= T_MONITOR_END + 0.1) {
          const mp = (t - T_MONITOR_START) / (T_MONITOR_END - T_MONITOR_START);
          const mIn = smoothstep(0, 0.16, mp);
          const mOut = 1 - smoothstep(0.76, 1.0, mp);
          const mScale = 1 + Math.pow(Math.max(0, mp), 2.15) * 3.85;
          monitorRef.current.style.display = 'flex';
          monitorRef.current.style.opacity = `${mIn * mOut}`;
          monitorRef.current.style.transform = `scale(${mScale})`;
        } else {
          monitorRef.current.style.display = 'none';
          monitorRef.current.style.opacity = '0';
        }
      }

      // ─── ACT III: THREE.JS CORRIDOR & EXTRUDED TITLE SPLINE FLIGHT ───
      const flightP =
        t < T_CORRIDOR_START
          ? 0.02 + Math.max(0, t - T_MONITOR_START) * 0.04
          : Math.min(1, (t - T_CORRIDOR_START) / (T_TITLE_LAND - T_CORRIDOR_START));
      const easedFlight = easeInOutQuart(flightP);

      const camPos = splines.cam.getPoint(easedFlight);
      const lookTarget = splines.look.getPoint(easedFlight);
      camera.position.copy(camPos);
      camera.lookAt(lookTarget);

      // Gentle drift of far corridor golden wall dimming as camera approaches
      const endFade = 1 - smoothstep(0.18, 0.62, easedFlight);
      endWallMat.color.set('#ffeab0').multiplyScalar(0.35 + endFade * 1.15);

      // Corridor fades cleanly away once camera exits past the HARSH plate
      const showCorridor = easedFlight < 0.72;
      corridorGroup.visible = showCorridor;

      // Backdrop turns smoothly from black corridor -> rich #D4121A crimson!
      const redReveal = smoothstep(0.42, 0.86, easedFlight);
      backdropMat.opacity = redReveal;

      // Dynamic light sweep across brushed silver metal face right as title lands
      const sweepP = smoothstep(T_TITLE_LAND - 1.5, T_TITLE_LAND + 0.5, t);
      sweepLight.position.x = -18 + sweepP * 36;
      sweepLight.position.y = 2.5 + Math.sin(sweepP * Math.PI) * 3.0;

      // Always keep base layout aligned to current viewport orientation
      layoutTitleAt(layout.isPortrait);

      // ─── ACT IV: HERO REVEAL CHOREOGRAPHY ───
      const revealP = smoothstep(T_TITLE_LAND + 0.15, T_HERO_REVEAL + 0.4, t);
      if (revealP > 0) {
        // Gently scale & lift HARSH upward WITHOUT pushing left H off-screen!
        const baseY = layout.isPortrait ? harshPlate.plateHeight * 0.68 : 0;
        const baseX = layout.isPortrait ? 0 : -totalW / 2 + harshPlate.plateWidth / 2;
        harshPlate.group.position.y = baseY + revealP * 3.8;
        harshPlate.group.position.x = baseX * (1 - revealP * 0.25);
        harshPlate.group.scale.setScalar(1 - revealP * 0.48);
        frontMetal.opacity = 1;

        // Swing PORTFOLIO letters shut one by one behind Harsh!
        portfolioObj.letterGroups.forEach((lg, i) => {
          const lp = smoothstep(i * 0.06, i * 0.06 + 0.45, revealP);
          lg.rotation.y = lp * (Math.PI / 2);
          lg.scale.setScalar(Math.max(0.001, 1 - lp));
        });

        // Fade out WebGL crimson plane seamlessly as DOM crimson hero takes over
        if (crimsonRef.current) {
          crimsonRef.current.style.opacity = `${revealP}`;
        }
        titleGroup.visible = revealP < 0.99;
        backdrop.visible = revealP < 0.99;
      } else {
        harshPlate.group.scale.setScalar(1);
        portfolioObj.letterGroups.forEach((lg) => {
          lg.rotation.y = 0;
          lg.scale.setScalar(1);
        });
        titleGroup.visible = true;
        backdrop.visible = true;
        if (crimsonRef.current) crimsonRef.current.style.opacity = '0';
      }

      // Open widescreen letterbox bars & unlock hero overlay
      if (t >= T_TITLE_LAND + 0.25) {
        setLetterboxOpen(true);
      }
      if (t >= T_HERO_REVEAL - 0.1) {
        setSettled(true);
      }

      // Render Three.js frame
      renderer.render(scene, camera);
    };

    // Expose deterministic seek hook for testing/keyframe verification
    (window as any).__CINEMA_SEEK__ = (t: number) => {
      seekTimeRef.current = t;
      applyTimelineAt(t);
    };

    if (reducedMotion) {
      applyTimelineAt(T_HERO_REVEAL + 2);
      setLetterboxOpen(true);
      setSettled(true);
    } else {
      const tick = (now: number) => {
        if (disposed) return;

        if (skipRequestedRef.current) {
          applyTimelineAt(T_HERO_REVEAL + 2);
          setLetterboxOpen(true);
          setSettled(true);
          return;
        }

        const t =
          seekTimeRef.current !== null
            ? seekTimeRef.current
            : (now - clockStartRef.current) / 1000;

        applyTimelineAt(t);

        if (t < T_HERO_REVEAL + 1.8) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      delete (window as any).__CINEMA_SEEK__;
      renderer.dispose();
      metalMap.dispose();
      roughnessMap.dispose();
      bumpMap.dispose();
      bgTex.dispose();
    };
  }, [replayTrigger]);

  const handleSkip = () => {
    skipRequestedRef.current = true;
    setLetterboxOpen(true);
    setSettled(true);
  };

  const titleWords = ['FULL', 'STACK', 'WEB', 'DEVELOPER'];

  return (
    <section id="hero" ref={stageRef} className="cinema-stage" aria-label="Harsh Upadhyay Cinematic Intro">
      {/* Live Crimson Atmospheric Wall (takes over seamlessly in Act IV) */}
      <div ref={crimsonRef} className="cinema-crimson-bg" />

      {/* Three.js 3D Extruded Metal Title & Corridor Canvas */}
      <canvas ref={canvasRef} className="cinema-webgl" />

      {/* Act II: Over-the-Shoulder Monitor Layer with punched transparent window */}
      <div ref={monitorRef} className="monitor-layer">
        <div className="monitor-glow-rim" />
        <img src="/assets/comic-monitor-fg.png" alt="Harsh looking into glowing monitor" />
      </div>

      {/* Act I: Comic Book Opening Panels */}
      <div ref={comicLayerRef} className="comic-layer">
        {COMIC_BEATS.map((beat, idx) => (
          <div
            key={beat.src}
            ref={(el) => {
              panelRefs.current[idx] = el;
            }}
            className="comic-panel"
          >
            <img src={beat.src} alt="" />
          </div>
        ))}
        {COMIC_BEATS.map((beat, idx) =>
          beat.sfx ? (
            <div
              key={beat.sfx}
              ref={(el) => {
                sfxRefs.current[idx] = el;
              }}
              className="comic-sfx"
              style={beat.sfxStyle}
            >
              {beat.sfx}
            </div>
          ) : null
        )}
      </div>

      {/* Golden light melt flash */}
      <div ref={flashRef} className="gold-flash" />

      {/* Subtle cinema grain & vignette */}
      <div className="cinema-vignette" />
      <div className="cinema-grain" />

      {/* Widescreen Letterbox Bars (slide away once title lands!) */}
      <div className={`letterbox letterbox-top ${letterboxOpen ? 'open' : ''}`} />
      <div className={`letterbox letterbox-bottom ${letterboxOpen ? 'open' : ''}`} />

      {/* Act IV: Settled Real-Harsh Hero Reveal */}
      <div className={`hero-overlay ${settled ? 'active' : ''}`}>
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            <span>{PROFILE.name} · {PROFILE.education}</span>
          </div>

          <h1 className="hero-metal-title">
            {titleWords.map((word, idx) => (
              <span
                key={word}
                className="hero-metal-word"
                style={{
                  transitionDelay: `${0.08 + idx * 0.1}s`,
                  display: idx === 1 ? 'inline-block' : 'inline-block',
                }}
              >
                {word}
                {idx === 1 ? <br /> : null}
              </span>
            ))}
          </h1>

          <p className="hero-tagline">
            {PROFILE.tagline} Building fast, reliable React, Next.js 15, Node.js &amp; MongoDB products people actually open and use.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowDownRight size={17} />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-glass"
            >
              <Download size={16} />
              <span>View Resume</span>
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'r' }))}
              className="btn btn-glass"
              title="Replay cinematic film intro"
            >
              <RotateCcw size={15} />
              <span>Replay Intro</span>
            </button>
          </div>

          <div className="hero-meta-strip">
            <span><Sparkles size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />{PROFILE.status}</span>
            <span>Press <kbd>R</kbd> to replay · <kbd>Ctrl+K</kbd> command palette</span>
          </div>
        </div>

        <div className="hero-subject-col">
          <div className="hero-subject-shadow" />
          <img
            src="/assets/hero-harsh.webp"
            alt="Harsh Upadhyay standing in a black bomber jacket"
            className="hero-subject-img"
            style={{
              transform: settled
                ? `translate3d(${mouseNorm.x * -10}px, ${mouseNorm.y * -4}px, 0) scale(1)`
                : undefined,
            }}
          />
        </div>
      </div>

      {/* Smooth dark gradient transition into the rest of the portfolio */}
      <div className="hero-bottom-fade" style={{ opacity: settled ? 1 : 0, transition: 'opacity 0.6s ease' }} />

      {/* Synchronized cinematic soundtrack (user-toggled for browser autoplay compliance) */}
      <audio ref={audioRef} src="/assets/cinema-intro.mp3" preload="auto" />

      {/* Progress & Skip/Sound Controls during Intro */}
      {!settled && (
        <>
          <div className="intro-progress-wrap">
            <span ref={progressLabelRef} className="intro-progress-label">ACT I · ORIGIN</span>
            <div className="intro-progress-bar">
              <div ref={progressFillRef} className="intro-progress-fill" style={{ width: '0%' }} />
            </div>
          </div>
          <div style={{ position: 'absolute', right: 'clamp(18px, 3vw, 38px)', bottom: 'clamp(14px, 2.6vh, 30px)', zIndex: 25, display: 'flex', gap: 10 }}>
            <button
              type="button"
              onClick={toggleSound}
              className="skip-intro-btn"
              style={{ position: 'static', display: 'inline-flex', alignItems: 'center', gap: 7 }}
              aria-label={soundEnabled ? 'Mute intro audio' : 'Enable intro audio'}
            >
              {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span>{soundEnabled ? 'Sound on' : 'Sound'}</span>
            </button>
            <button type="button" onClick={handleSkip} className="skip-intro-btn" style={{ position: 'static' }}>
              Skip intro
            </button>
          </div>
        </>
      )}
    </section>
  );
}
