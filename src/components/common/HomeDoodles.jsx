import { useEffect, useRef } from "react";
import { DoodleGunHeart } from "./DoodleGunHeart";
import { DoodleEcho } from "./DoodleEcho";
import { DoodleStomp } from "./DoodleStomp";
import { DoodleStudio } from "./DoodleStudio";
import { DoodleTiger } from "./DoodleTiger";
import "./HomeDoodles.css";

// Dibujos a birome de los homes: puro adorno, sin función (ADR 0006, revisión 2026-12-14).
// Dragón que cruza, ojo que sigue el puntero, calavera, sol/luna/planetas, alquimia,
// Sri Yantra, mano que recibe y espiral. El trazo "tiembla" cambiando la semilla del ruido.
//
// Rendimiento: el temblor (filtro de ruido) va en grupos chicos, nunca sobre todo el SVG;
// el dragón y lo que gira van sin filtro porque recorren mucha superficie. Y todo se pausa cuando el home
// no está a la vista (otra pestaña, o el SVG fuera de pantalla).

const BOIL_MS = 130;
const BOIL = "url(#hd-boil)";

export const HomeDoodles = () => {
  const turbulence = useRef(null);
  const pupil = useRef(null);
  const eye = useRef(null);
  const svgRef = useRef(null);

  useEffect(() => {
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (still) return undefined;

    const svg = svgRef.current;
    let onScreen = true;
    let paused = false;
    const sync = () => {
      const shouldPause = document.hidden || !onScreen;
      if (shouldPause === paused) return;
      paused = shouldPause;
      svg?.classList.toggle("hd-paused", paused);
      // Las animaciones SVG (animateMotion del dragón y la bala) no las frena el CSS.
      if (paused) svg?.pauseAnimations?.();
      else svg?.unpauseAnimations?.();
    };
    document.addEventListener("visibilitychange", sync);
    const io =
      typeof IntersectionObserver === "function" && svg
        ? new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            sync();
          })
        : null;
    io?.observe(svg);

    let seed = 1;
    const boil = setInterval(() => {
      if (paused) return;
      seed = (seed % 5) + 1;
      turbulence.current?.setAttribute("seed", String(seed));
    }, BOIL_MS);

    const look = (dx, dy) => {
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(22, Math.hypot(dx, dy) / 8);
      pupil.current?.setAttribute(
        "transform",
        `translate(${(Math.cos(angle) * dist).toFixed(1)} ${(Math.sin(angle) * dist * 0.6).toFixed(1)})`,
      );
    };
    const onMove = (e) => {
      const r = eye.current?.getBoundingClientRect();
      if (!r) return;
      look(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
    };
    window.addEventListener("pointermove", onMove);

    // Sin mouse (celular), el ojo mira para cualquier lado solo.
    const wander = window.matchMedia?.("(hover: none)").matches
      ? setInterval(() => look(Math.random() * 200 - 100, Math.random() * 120 - 60), 1400)
      : null;

    return () => {
      document.removeEventListener("visibilitychange", sync);
      io?.disconnect();
      clearInterval(boil);
      if (wander) clearInterval(wander);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className="home-doodles"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      data-testid="home-doodles"
    >
      <filter id="hd-boil">
        <feTurbulence ref={turbulence} type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="1" />
        <feDisplacementMap in="SourceGraphic" scale="4" />
      </filter>

      <g>
        {/* Sol, luna y planetas: arriba a la izquierda (con temblor) */}
        <g filter={BOIL}>
        <g transform="translate(110 150)">
          <circle r="26" className="hd-ln hd-acc hd-draw" style={{ "--l": 180 }} />
          <path className="hd-ln hd-acc hd-draw" style={{ "--l": 260, "--d": ".5s" }} d="M0 -36 l0 -14 M25 -25 l10 -10 M36 0 l14 0 M25 25 l10 10 M0 36 l0 14 M-25 25 l-10 10 M-36 0 l-14 0 M-25 -25 l-10 -10" />
        </g>
        <path className="hd-ln hd-draw" style={{ "--l": 220, "--d": "1.4s" }} d="M260 110 a30 30 0 1 0 20 54 a23 23 0 1 1 -20 -54 Z" />
        <path className="hd-ln hd-draw" style={{ "--l": 120, "--d": "2.2s" }} d="M370 180 l5 14 l15 0 l-12 9 l5 14 l-13 -9 l-13 9 l5 -14 l-12 -9 l15 0 Z" />
        <path className="hd-ln hd-acc hd-draw" style={{ "--l": 200, "--d": "3s" }} d="M200 260 a12 12 0 1 0 1 0 M180 272 c18 -8 26 -8 42 0" />
        </g>

        {/* Sri Yantra: chiquito, arriba al centro, girando lento */}
        <g className="hd-desktop" transform="translate(560 110) scale(.2)">
          <g className="hd-spin">
            <circle r="70" className="hd-ln hd-draw" style={{ "--l": 450 }} />
            <circle r="62" className="hd-ln hd-acc hd-draw" style={{ "--l": 400, "--d": ".4s" }} />
            <path className="hd-ln hd-draw" style={{ "--l": 400, "--d": ".8s" }} d="M0 -54 L47 27 L-47 27 Z" />
            <path className="hd-ln hd-draw" style={{ "--l": 400, "--d": "1.2s" }} d="M0 54 L47 -27 L-47 -27 Z" />
            <path className="hd-ln hd-acc hd-draw" style={{ "--l": 240, "--d": "1.6s" }} d="M0 -30 L26 15 L-26 15 Z" />
            <path className="hd-ln hd-draw" style={{ "--l": 240, "--d": "2s" }} d="M0 30 L26 -15 L-26 -15 Z" />
            <circle r="3" className="hd-dot" />
          </g>
        </g>

        {/* Calavera */}
        <path filter={BOIL} className="hd-ln hd-draw hd-desktop" style={{ "--l": 330, "--d": "2.5s" }} transform="translate(200 50)" d="M560 300 c-30 0 -46 26 -40 52 c4 16 18 20 18 34 l40 0 c0 -14 14 -18 18 -34 c6 -26 -10 -52 -36 -52 Z M548 344 a8 8 0 1 0 1 0 M584 344 a8 8 0 1 0 1 0 M562 390 l0 10 M574 390 l0 10" />

        {/* Alquimia: arriba, entre el Sri Yantra y el ojo (la derecha es del revólver y el corazón) */}
        <g filter={BOIL} className="hd-desktop" transform="translate(-40 -190) scale(.8)">
        <path className="hd-ln hd-draw" style={{ "--l": 200, "--d": "1s" }} d="M960 330 l-22 40 l44 0 Z M946 356 l28 0" />
        <path className="hd-ln hd-acc hd-draw" style={{ "--l": 200, "--d": "2s" }} d="M1040 370 l-22 -40 l44 0 Z" />
        <path className="hd-ln hd-draw" style={{ "--l": 200, "--d": "3s" }} d="M1120 330 a15 15 0 1 0 1 0 M1120 360 l0 26 M1108 374 l24 0 M1106 322 c5 -9 23 -9 28 0" />
        <path className="hd-ln hd-draw" style={{ "--l": 200, "--d": "4s" }} d="M980 450 a17 17 0 1 0 1 0 M988 432 l13 -13 m-9 0 l9 0 l0 9" />
        <path className="hd-ln hd-acc hd-draw" style={{ "--l": 200, "--d": "5s" }} d="M1080 460 a16 16 0 1 0 1 0 M1080 460 m0 16 a3 3 0 1 0 1 0" />
        </g>

        <DoodleGunHeart filter={BOIL} />
        <DoodleEcho filter={BOIL} />
        <DoodleStomp />
        <DoodleStudio />
        <DoodleTiger />

        {/* Mano que recibe: la estrella aparece cuando la mano ya está dibujada y se va con ella */}
        <g filter={BOIL} className="hd-desktop" transform="translate(830 400) scale(.75)">
          <path className="hd-ln hd-draw" style={{ "--l": 500, "--d": "1.5s" }} d="M-70 170 c0 -40 10 -60 20 -80 l0 -50 c0 -10 16 -10 16 0 l0 46 l0 -60 c0 -10 16 -10 16 0 l0 58 l0 -54 c0 -10 16 -10 16 0 l0 56 l0 -44 c0 -10 16 -10 16 0 l0 70 l14 -24 c6 -10 20 -4 16 6 l-20 50 c-8 24 -20 40 -20 76" />
          <path className="hd-ln hd-acc hd-hand-star" style={{ "--d": "1.5s" }} transform="translate(-10 -40)" d="M0 -18 l5 13 l14 0 l-11 8 l4 14 l-12 -8 l-12 8 l4 -14 l-11 -8 l14 0 Z" />
        </g>

        {/* Espiral: muy chiquita */}
        <g className="hd-desktop" transform="translate(470 300) scale(.25)">
          <g className="hd-spin hd-spin-fast">
            <path className="hd-ln hd-acc hd-draw" style={{ "--l": 700, "--d": ".7s" }} d="M0 0 c4 -6 12 -2 10 6 c-2 12 -20 12 -24 -2 c-6 -20 18 -32 34 -22 c24 14 14 48 -14 52 c-36 6 -56 -34 -36 -62 c24 -32 76 -26 88 12 c12 42 -26 76 -68 72" />
          </g>
        </g>

        {/* Ojo suelto que sigue el puntero */}
        <g filter={BOIL} transform="translate(1010 170)" ref={eye}>
          <path className="hd-ln" d="M-70 0 C-35 -46 35 -46 70 0 C35 46 -35 46 -70 0 Z" />
          <g ref={pupil}>
            <circle r="18" className="hd-ln" />
            <circle r="8" className="hd-dot" />
          </g>
          <path className="hd-ln" d="M-58 -20 l-12 -16 M-24 -34 l-5 -18 M12 -36 l2 -18 M46 -26 l12 -16" />
        </g>

        {/* Solo celular: lunita, calavera y manito en la franja del medio, lejos del encabezado
            y del menú. En celular la pantalla muestra solo la franja central (x ≈ 450-750). */}
        <g filter={BOIL} className="hd-mobile">
          <path className="hd-ln hd-acc hd-draw" style={{ "--l": 160 }} transform="translate(500 150) scale(.7)" d="M0 0 a30 30 0 1 0 20 54 a23 23 0 1 1 -20 -54 Z" />
          <path className="hd-ln hd-draw" style={{ "--l": 330, "--d": "1s" }} transform="translate(600 175) scale(.75) translate(-560 -60)" d="M560 60 c-30 0 -46 26 -40 52 c4 16 18 20 18 34 l40 0 c0 -14 14 -18 18 -34 c6 -26 -10 -52 -36 -52 Z M548 104 a8 8 0 1 0 1 0 M584 104 a8 8 0 1 0 1 0 M562 150 l0 10 M574 150 l0 10" />
          <g transform="translate(690 230) scale(.5)">
            <path className="hd-ln hd-draw" style={{ "--l": 500, "--d": "2s" }} d="M-70 170 c0 -40 10 -60 20 -80 l0 -50 c0 -10 16 -10 16 0 l0 46 l0 -60 c0 -10 16 -10 16 0 l0 58 l0 -54 c0 -10 16 -10 16 0 l0 56 l0 -44 c0 -10 16 -10 16 0 l0 70 l14 -24 c6 -10 20 -4 16 6 l-20 50 c-8 24 -20 40 -20 76" />
            <path className="hd-ln hd-acc hd-hand-star" style={{ "--d": "2s" }} transform="translate(-10 -40)" d="M0 -18 l5 13 l14 0 l-11 8 l4 14 l-12 -8 l-12 8 l4 -14 l-11 -8 l14 0 Z" />
          </g>
        </g>

        {/* Dragón que cruza y tira fuego */}
        {/* animateMotion y no offset-path: sigue el camino en unidades del SVG, así no se desvía al escalar. */}
        <g className="hd-dragon">
          <animateMotion
            dur="14s"
            repeatCount="indefinite"
            rotate="auto"
            path="M-200 290 C 200 200, 420 380, 700 270 S 1100 220, 1400 300"
          />
          <g transform="translate(-78 -39) scale(1.3)">
            <path className="hd-ln" d="M0 34 C20 30 40 40 60 32 C78 26 92 30 104 22 L118 18 L112 28 L122 32 L106 36 C96 44 76 46 60 44 C40 44 22 42 0 34 Z" />
            <path className="hd-ln" d="M0 34 C-20 30 -34 44 -52 36 C-62 32 -70 40 -78 34 M-78 34 l-8 -8 M-78 34 l-10 4" />
            <circle cx="108" cy="25" r="1.8" className="hd-dot" />
            <path className="hd-ln" d="M112 18 l2 -10 M106 20 l-2 -9 M36 44 l-4 12 l-6 2 M62 44 l2 12 l6 2 M20 32 l4 -6 l6 4 l5 -7 l6 5 l6 -6 l6 5" />
            <g className="hd-wing">
              <path className="hd-ln" d="M70 32 C76 2 52 -22 26 -34 C30 -14 16 -12 20 4 C8 0 4 12 12 22 C22 26 46 28 62 32" />
            </g>
            <g className="hd-fire">
              <path className="hd-ln hd-acc" d="M124 30 c14 -6 22 4 34 -4 c-6 10 6 12 18 6 c-8 12 -24 14 -34 8 c-6 6 -14 4 -18 -10" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};
