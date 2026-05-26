"use client";

import { useEffect, useRef } from "react";

const BN: [number, number][] = [
  [294.3, 246.8], [345.1, 268.0], [301.0, 260.8], [267.7, 257.1], [320.7, 237.4],
  [283.7, 215.2], [352.3, 250.2], [280.3, 234.9], [260.3, 236.2], [332.8, 210.5],
  [321.2, 262.5], [308.4, 205.6], [366.8, 281.3], [294.8, 226.1], [312.3, 225.3],
  [360.6, 228.3], [347.6, 211.3], [349.5, 284.2], [338.0, 254.2], [359.4, 266.0],
  [375.9, 251.7], [334.5, 282.5], [336.5, 236.2], [306.7, 277.3], [292.1, 276.6],
  [341.7, 299.0],
];

const BE: [number, number][] = [
  [0,2],[0,3],[0,7],[0,13],[0,24],[1,6],[1,12],[1,17],[1,18],[1,19],[1,21],[2,10],[2,23],[2,24],
  [3,7],[3,8],[4,14],[4,18],[4,22],[5,7],[5,8],[5,11],[5,13],[6,15],[6,18],[6,19],[6,20],[6,22],
  [7,8],[7,13],[9,11],[9,14],[9,16],[10,18],[10,23],[11,13],[11,14],[12,17],[12,19],[12,25],
  [13,14],[15,16],[15,20],[15,22],[16,22],[17,21],[17,25],[18,22],[19,20],[21,25],[23,24],
];

export default function NeuralMesh() {
  const svgRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const mesh = svgRef.current;
    if (!mesh) return;

    const NS = "http://www.w3.org/2000/svg";
    const nodes = BN.map(p => ({ x: p[0], y: p[1], flash: 0, el: null as SVGCircleElement | null }));

    BE.forEach(e => {
      const l = document.createElementNS(NS, "line");
      l.setAttribute("class", "syn");
      l.setAttribute("x1", nodes[e[0]].x.toFixed(1));
      l.setAttribute("y1", nodes[e[0]].y.toFixed(1));
      l.setAttribute("x2", nodes[e[1]].x.toFixed(1));
      l.setAttribute("y2", nodes[e[1]].y.toFixed(1));
      mesh.appendChild(l);
    });

    nodes.forEach(n => {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("class", "nrn");
      c.setAttribute("cx", n.x.toFixed(1));
      c.setAttribute("cy", n.y.toFixed(1));
      c.setAttribute("r", "2.0");
      mesh.appendChild(c);
      n.el = c;
    });

    interface Signal {
      el: SVGCircleElement;
      a: number;
      b: number;
      t: number;
      speed: number;
    }

    const signals: Signal[] = [];

    function spawn(s: Signal) {
      const e = BE[(Math.random() * BE.length) | 0];
      if (Math.random() < 0.5) { s.a = e[0]; s.b = e[1]; } else { s.a = e[1]; s.b = e[0]; }
      s.t = 0;
      s.speed = 0.006 + Math.random() * 0.014;
    }

    for (let i = 0; i < 16; i++) {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("class", "sig");
      c.setAttribute("r", "2.2");
      mesh.appendChild(c);
      const s: Signal = { el: c, a: 0, b: 0, t: 0, speed: 0 };
      spawn(s);
      s.t = Math.random();
      // Position immediately so the circle never sits at SVG origin (0,0)
      const A0 = nodes[s.a], B0 = nodes[s.b];
      c.setAttribute("cx", (A0.x + (B0.x - A0.x) * s.t).toFixed(1));
      c.setAttribute("cy", (A0.y + (B0.y - A0.y) * s.t).toFixed(1));
      signals.push(s);
    }

    let rafId: number;

    function frame(ts: number) {
      for (let i = 0; i < signals.length; i++) {
        const s = signals[i];
        s.t += s.speed;
        if (s.t >= 1) { nodes[s.b].flash = ts + 520; spawn(s); }
        const A = nodes[s.a], B = nodes[s.b];
        s.el.setAttribute("cx", (A.x + (B.x - A.x) * s.t).toFixed(1));
        s.el.setAttribute("cy", (A.y + (B.y - A.y) * s.t).toFixed(1));
      }
      for (let k = 0; k < nodes.length; k++) {
        const n = nodes[k];
        const f = Math.max(0, (n.flash - ts) / 520);
        if (n.el) {
          n.el.setAttribute("r", (2.0 + f * 3.0).toFixed(2));
          n.el.style.opacity = (0.5 + 0.5 * Math.min(1, 0.3 + f)).toFixed(2);
        }
      }
      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return <g id="brain-mesh" ref={svgRef} />;
}
