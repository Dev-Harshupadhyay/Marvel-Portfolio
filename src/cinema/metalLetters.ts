import * as THREE from 'three';

/**
 * Generates a realistic horizontal brushed-silver stainless-steel texture
 * + matching roughness/bump map procedurally on an offscreen canvas.
 */
export function createBrushedMetalTextures(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const w = 1024;
  const h = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rctx = roughCanvas.getContext('2d')!;

  // Base vertical silver gradient (matches Notion 6-title.png metal tone)
  const grad = cctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, '#eef1f6');
  grad.addColorStop(0.28, '#d4d9e1');
  grad.addColorStop(0.55, '#b6bcc7');
  grad.addColorStop(0.82, '#c8cdd6');
  grad.addColorStop(1.0, '#9ba2ae');
  cctx.fillStyle = grad;
  cctx.fillRect(0, 0, w, h);

  rctx.fillStyle = '#484848';
  rctx.fillRect(0, 0, w, h);

  // Horizontal brushed grain streaks
  for (let i = 0; i < 3800; i++) {
    const y = Math.random() * h;
    const x = Math.random() * w;
    const len = 80 + Math.random() * 480;
    const light = Math.random() > 0.48;
    const alpha = 0.03 + Math.random() * 0.085;
    cctx.fillStyle = light ? `rgba(255,255,255,${alpha})` : `rgba(38,42,50,${alpha})`;
    cctx.fillRect(x, y, len, 1 + Math.random() * 1.1);

    const rv = light ? 'rgba(95,95,95,0.16)' : 'rgba(35,35,35,0.16)';
    rctx.fillStyle = rv;
    rctx.fillRect(x, y, len, 1);
  }

  // Subtle broad metallic bands
  for (let i = 0; i < 18; i++) {
    const y = Math.random() * h;
    const bh = 8 + Math.random() * 28;
    const bg = cctx.createLinearGradient(0, y, 0, y + bh);
    bg.addColorStop(0, 'rgba(255,255,255,0)');
    bg.addColorStop(0.5, i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(25,28,34,0.05)');
    bg.addColorStop(1, 'rgba(255,255,255,0)');
    cctx.fillStyle = bg;
    cctx.fillRect(0, y, w, bh);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(roughCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, roughnessMap, bumpMap };
}

/** Simple normalized rectangle helper returning a THREE.Path (CCW or CW). */
function rectPath(x0: number, y0: number, x1: number, y1: number): THREE.Path {
  const p = new THREE.Path();
  p.moveTo(x0, y0);
  p.lineTo(x1, y0);
  p.lineTo(x1, y1);
  p.lineTo(x0, y1);
  p.closePath();
  return p;
}

function polyPath(pts: [number, number][]): THREE.Path {
  const p = new THREE.Path();
  p.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]);
  p.closePath();
  return p;
}

function polyShape(pts: [number, number][]): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
  s.closePath();
  return s;
}

function rectShape(x0: number, y0: number, x1: number, y1: number): THREE.Shape {
  return polyShape([
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
  ]);
}

/**
 * Generates clean chunky display glyph paths (normalized: x in [0, w], y in [0, 1])
 * for cutting out H-A-R-S-H from the brushed-silver plate as REAL deep holes!
 */
export function buildHarshCutoutPlate(
  frontMaterial: THREE.Material,
  sideMaterial: THREE.Material
): {
  group: THREE.Group;
  plateMesh: THREE.Mesh;
  plateWidth: number;
  plateHeight: number;
  depth: number;
  centerCorridorX: number;
} {
  const group = new THREE.Group();

  const letterH = 3.25;
  const padX = 0.62;
  const padY = 0.64;
  const gap = 0.34;
  const depth = 6.2;

  const glyphWidths: Record<string, number> = {
    H: 2.0,
    A: 2.15,
    R: 2.05,
    S: 1.95,
  };
  const word = 'HARSH';
  const totalLettersW =
    word.split('').reduce((acc, ch) => acc + glyphWidths[ch], 0) + gap * (word.length - 1);
  const plateWidth = totalLettersW + padX * 2;
  const plateHeight = letterH + padY * 2;

  const xStart = -plateWidth / 2;
  const yStart = -plateHeight / 2;

  const plateShape = rectShape(xStart, yStart, xStart + plateWidth, yStart + plateHeight);

  // Add each letter as a crisp cutout hole inside the metal plate
  let cursorX = xStart + padX;
  const by = yStart + padY;
  const ty = by + letterH;
  const t = 0.56; // stroke thickness

  // Track center of "A" or "R" — actually middle letter "R" sits right near X=0!
  let centerCorridorX = 0;

  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const w = glyphWidths[ch];
    const x0 = cursorX;
    const x1 = cursorX + w;

    if (ch === 'H') {
      const midY0 = by + letterH * 0.41;
      const midY1 = midY0 + t * 0.92;
      plateShape.holes.push(
        polyPath([
          [x0, by],
          [x0 + t, by],
          [x0 + t, midY0],
          [x1 - t, midY0],
          [x1 - t, by],
          [x1, by],
          [x1, ty],
          [x1 - t, ty],
          [x1 - t, midY1],
          [x0 + t, midY1],
          [x0 + t, ty],
          [x0, ty],
        ])
      );
    } else if (ch === 'A') {
      const mid = (x0 + x1) / 2;
      const topHalf = 0.48;
      // Outer A silhouette as a hole
      plateShape.holes.push(
        polyPath([
          [x0, by],
          [x0 + t, by],
          [x0 + t + 0.14, by + 0.85],
          [x1 - t - 0.14, by + 0.85],
          [x1 - t, by],
          [x1, by],
          [mid + topHalf, ty],
          [mid - topHalf, ty],
        ])
      );
    } else if (ch === 'R') {
      centerCorridorX = (x0 + x1) / 2;
      // Crisp blocky R outer cutout
      plateShape.holes.push(
        polyPath([
          [x0, by],
          [x0 + t, by],
          [x0 + t, by + 1.38],
          [x0 + 0.95, by + 1.38],
          [x1 - 0.56, by],
          [x1 + 0.04, by],
          [x1 - 0.42, by + 1.46],
          [x1 - 0.04, by + 1.78],
          [x1 - 0.04, ty - 0.25],
          [x1 - 0.34, ty],
          [x0, ty],
        ])
      );
    } else if (ch === 'S') {
      plateShape.holes.push(
        polyPath([
          [x0, by],
          [x1, by],
          [x1, by + 1.76],
          [x0 + t, by + 1.76],
          [x0 + t, ty - t],
          [x1, ty - t],
          [x1, ty],
          [x0, ty],
          [x0, by + 1.28],
          [x1 - t, by + 1.28],
          [x1 - t, by + t],
          [x0, by + t],
        ])
      );
    }

    cursorX += w + gap;
  }

  const geo = new THREE.ExtrudeGeometry(plateShape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.11,
    bevelSize: 0.055,
    bevelSegments: 3,
    curveSegments: 8,
  });

  // Normalize front UVs across plate width/height for horizontal brushed metal grain
  const uv = geo.attributes.uv;
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    const pz = pos.getZ(i);
    if (pz > depth - 0.05 || pz < 0.05) {
      uv.setXY(i, (px - xStart) / plateWidth, (py - yStart) / plateHeight);
    } else {
      uv.setXY(i, pz / depth, (py - yStart) / plateHeight);
    }
  }
  uv.needsUpdate = true;
  geo.computeVertexNormals();

  // Put front face at z = 0, extruding backward to z = -depth
  geo.translate(0, 0, -depth);

  const plateMesh = new THREE.Mesh(geo, [frontMaterial, sideMaterial]);
  plateMesh.castShadow = true;
  plateMesh.receiveShadow = true;
  group.add(plateMesh);

  // Add subtle inner solid counter blocks inside A and R holes so they read like REAL stencil letters!
  const addCounterBlock = (x: number, y: number, w: number, h: number) => {
    const cg = new THREE.BoxGeometry(w, h, depth + 0.04);
    const cm = new THREE.Mesh(cg, [sideMaterial, sideMaterial, sideMaterial, sideMaterial, frontMaterial, sideMaterial]);
    cm.position.set(x, y, -depth / 2);
    group.add(cm);
  };

  // Counter for A (letter index 1)
  const aStart = xStart + padX + glyphWidths.H + gap;
  const aMid = aStart + glyphWidths.A / 2;
  addCounterBlock(aMid, by + 2.02, 0.56, 0.88);

  // Counter for R (letter index 2)
  const rStart = aStart + glyphWidths.A + gap;
  addCounterBlock(rStart + 1.0, by + 2.28, 0.72, 0.76);

  return { group, plateMesh, plateWidth, plateHeight, depth, centerCorridorX };
}

/**
 * Builds solid extruded brushed-metal letters for "PORTFOLIO"
 * sitting beside the HARSH plate at the exact same height.
 */
export function buildPortfolioLetters(
  frontMaterial: THREE.Material,
  sideMaterial: THREE.Material,
  totalHeight: number
): { group: THREE.Group; letterGroups: THREE.Group[]; totalWidth: number } {
  const group = new THREE.Group();
  const letterGroups: THREE.Group[] = [];

  const H = totalHeight;
  const W = 1.14;
  const t = 0.285;
  const depth = 1.35;
  const gap = 0.24;

  const letters = 'PORTFOLIO'.split('');
  let x = 0;

  const extrudeOpts: THREE.ExtrudeGeometryOptions = {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.03,
    bevelSegments: 2,
  };

  const makeLetterMesh = (shape: THREE.Shape, widthUsed: number) => {
    const geo = new THREE.ExtrudeGeometry(shape, extrudeOpts);
    geo.translate(-widthUsed / 2, -H / 2, -depth / 2);
    const mesh = new THREE.Mesh(geo, [frontMaterial, sideMaterial]);
    const lg = new THREE.Group();
    lg.add(mesh);
    lg.position.set(x + widthUsed / 2, 0, -depth / 2 + 0.1);
    letterGroups.push(lg);
    group.add(lg);
    x += widthUsed + gap;
  };

  for (const ch of letters) {
    if (ch === 'I') {
      makeLetterMesh(rectShape(0, 0, t * 1.18, H), t * 1.18);
    } else if (ch === 'L') {
      const w = W * 0.88;
      makeLetterMesh(
        polyShape([
          [0, 0],
          [w, 0],
          [w, t * 1.05],
          [t, t * 1.05],
          [t, H],
          [0, H],
        ]),
        w
      );
    } else if (ch === 'T') {
      const w = W * 1.02;
      makeLetterMesh(
        polyShape([
          [w / 2 - t / 2, 0],
          [w / 2 + t / 2, 0],
          [w / 2 + t / 2, H - t * 1.05],
          [w, H - t * 1.05],
          [w, H],
          [0, H],
          [0, H - t * 1.05],
          [w / 2 - t / 2, H - t * 1.05],
        ]),
        w
      );
    } else if (ch === 'F') {
      const w = W * 0.9;
      makeLetterMesh(
        polyShape([
          [0, 0],
          [t, 0],
          [t, H * 0.44],
          [w * 0.86, H * 0.44],
          [w * 0.86, H * 0.44 + t * 0.9],
          [t, H * 0.44 + t * 0.9],
          [t, H - t * 1.02],
          [w, H - t * 1.02],
          [w, H],
          [0, H],
        ]),
        w
      );
    } else if (ch === 'O') {
      const s = rectShape(0, 0, W, H);
      s.holes.push(rectPath(t, t * 1.05, W - t, H - t * 1.05));
      makeLetterMesh(s, W);
    } else if (ch === 'P') {
      const s = polyShape([
        [0, 0],
        [t, 0],
        [t, H * 0.44],
        [W, H * 0.44],
        [W, H],
        [0, H],
      ]);
      s.holes.push(rectPath(t, H * 0.44 + t * 0.85, W - t, H - t * 0.95));
      makeLetterMesh(s, W);
    } else if (ch === 'R') {
      const s = polyShape([
        [0, 0],
        [t, 0],
        [t, H * 0.44],
        [W * 0.48, H * 0.44],
        [W - t * 0.25, 0],
        [W + 0.04, 0],
        [W * 0.72, H * 0.46],
        [W, H * 0.48],
        [W, H],
        [0, H],
      ]);
      s.holes.push(rectPath(t, H * 0.48 + t * 0.82, W - t, H - t * 0.95));
      makeLetterMesh(s, W);
    }
  }

  return { group, letterGroups, totalWidth: x - gap };
}
