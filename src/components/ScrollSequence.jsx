import { useEffect, useRef, useCallback } from 'react';

import f01 from '../assets/Postcards/Vice_City/Vice_City_Postcard_ultrawide.jpg';
import f02 from '../assets/Postcards/Ambrosia/Ambrosia_Postcard_ultrawide.jpg';
import f03 from '../assets/Postcards/Grassrivers/Grassrivers_Postcard_ultrawide.jpg';
import f04 from '../assets/Postcards/Leonida_Keys/Leonida_Keys_Postcard_ultrawide.jpg';
import f05 from '../assets/Postcards/Mount_Kalaga_National_Park/Mount_Kalaga_National_Park_Postcard_ultrawide.jpg';
import f06 from '../assets/Postcards/Port_Gellhorn/Port_Gellhorn_Postcard_ultrawide.jpg';
import f07 from '../assets/Jason_and_Lucia_01/Jason_and_Lucia_01_ultrawide.jpg';
import f08 from '../assets/Jason_and_Lucia_02/Jason_and_Lucia_02_ultrawide.jpg';
import f09 from '../assets/Jason_Lucia_Motel/Jason_and_Lucia_Motel_ultrawide.jpg';
import f10 from '../assets/Boobie_Ike/Boobie_Ike_ultrawide.jpg';
import f11 from '../assets/Brian_Heder/Brian_Heder_ultrawide.jpg';
import f12 from '../assets/Cal_Hampton/Cal_Hampton_ultrawide.jpg';
import f13 from '../assets/DreQuan_Priest/DreQuan_Priest_ultrawide.jpg';
import f14 from '../assets/Raul_Bautista/Raul_Bautista_ultrawide.jpg';
import f15 from '../assets/Real_Dimez/Real_Dimez_ultrawide.jpg';

const FRAMES = [f01, f02, f03, f04, f05, f06, f07, f08, f09, f10, f11, f12, f13, f14, f15];

const OVERLAYS = [
    { at: 0.00, label: 'THE WORLD OF LEONIDA', title: 'Vice City', sub: 'A place where the sun always shines and the money never stops.' },
    { at: 0.08, label: 'LEONIDA STATE', title: 'Ambrosia', sub: 'Paradise has a price.' },
    { at: 0.16, label: 'LEONIDA STATE', title: 'Grass Rivers', sub: 'Wide open land. Endless opportunity.' },
    { at: 0.24, label: 'LEONIDA STATE', title: 'Leonida Keys', sub: 'Where the ocean meets ambition.' },
    { at: 0.32, label: 'LEONIDA STATE', title: 'Mount Kalaga', sub: 'The wilderness awaits.' },
    { at: 0.40, label: 'LEONIDA STATE', title: 'Port Gellhorn', sub: 'The heart of commerce and corruption.' },
    { at: 0.50, label: 'THE PROTAGONISTS', title: 'Jason & Lucia', sub: 'Two lives. One chance at freedom.' },
    { at: 0.58, label: 'THE PROTAGONISTS', title: 'The Partnership', sub: 'Trust nobody. Rely on each other.' },
    { at: 0.66, label: 'THE PROTAGONISTS', title: 'The Last Job', sub: 'They say one last score changes everything.' },
    { at: 0.75, label: 'THE WORLD', title: 'Meet The Players', sub: 'Every empire has its court.' },
    { at: 1.00, label: 'COMING 2025', title: 'Grand Theft Auto VI', sub: 'Return to Vice City. The biggest, most immersive experience ever created.' },
];

function getActiveOverlay(progress) {
    let active = OVERLAYS[0];
    for (const o of OVERLAYS) {
        if (progress >= o.at) active = o;
        else break;
    }
    return active;
}

function drawImageCover(ctx, img, cw, ch, alpha = 1) {
    if (!img || !img.complete || !img.naturalWidth) return;
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const sw = img.naturalWidth * scale;
    const sh = img.naturalHeight * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, sx, sy, sw, sh);
    ctx.globalAlpha = 1;
}

export default function ScrollSequence() {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const imagesRef = useRef([]);
    const rafRef = useRef(null);
    const targetProgressRef = useRef(0);
    const currentProgressRef = useRef(0);
    const overlayRefs = useRef({});
    const lastOverlayRef = useRef(null);
    const vignetteRef = useRef(null);
    const gradRef = useRef(null);

    useEffect(() => {
        imagesRef.current = FRAMES.map((src) => {
            const img = new Image();
            img.src = src;
            return img;
        });
    }, []);

    const buildOverlays = useCallback((ctx, cw, ch) => {
        const v = ctx.createRadialGradient(cw / 2, ch / 2, ch * 0.15, cw / 2, ch / 2, ch * 0.9);
        v.addColorStop(0, 'rgba(0,0,0,0)');
        v.addColorStop(1, 'rgba(0,0,0,0.7)');
        vignetteRef.current = v;

        const g = ctx.createLinearGradient(0, ch * 0.5, 0, ch);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(1, 'rgba(0,0,0,0.9)');
        gradRef.current = g;
    }, []);

    const resizeCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        buildOverlays(canvas.getContext('2d'), canvas.width, canvas.height);
    }, [buildOverlays]);

    const tick = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const cw = canvas.width;
        const ch = canvas.height;
        const images = imagesRef.current;

        const target = targetProgressRef.current;
        const current = currentProgressRef.current;

        const smoothed = current + (target - current) * 0.12;
        currentProgressRef.current = Math.abs(target - smoothed) < 0.0001 ? target : smoothed;

        const progress = currentProgressRef.current;

        const exactFrame = progress * (FRAMES.length - 1);
        const frameA = Math.floor(exactFrame);
        const frameB = Math.min(frameA + 1, FRAMES.length - 1);
        const blend = exactFrame - frameA;

        ctx.clearRect(0, 0, cw, ch);

        drawImageCover(ctx, images[frameA], cw, ch, 1);

        if (blend > 0 && frameB !== frameA) {
            drawImageCover(ctx, images[frameB], cw, ch, blend);
        }

        if (vignetteRef.current) {
            ctx.globalAlpha = 1;
            ctx.fillStyle = vignetteRef.current;
            ctx.fillRect(0, 0, cw, ch);
        }
        if (gradRef.current) {
            ctx.fillStyle = gradRef.current;
            ctx.fillRect(0, 0, cw, ch);
        }

        const displayFrame = Math.round(exactFrame);
        const numEl = document.getElementById('ss-frame-num');
        if (numEl) numEl.textContent = String(displayFrame + 1).padStart(2, '0');

        const bar = document.getElementById('ss-progress-fill');
        if (bar) bar.style.transform = `scaleX(${progress})`;

        if (progress > 0.015) {
            const hint = document.getElementById('ss-scroll-hint');
            if (hint) hint.style.opacity = '0';
        }

        const overlay = getActiveOverlay(progress);
        if (overlay !== lastOverlayRef.current) {
            lastOverlayRef.current = overlay;
            Object.values(overlayRefs.current).forEach(el => {
                if (el) {
                    el.style.opacity = '0';
                    el.style.transform = 'translateY(18px)';
                }
            });
            const el = overlayRefs.current[overlay.at];
            if (el) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        }

        rafRef.current = requestAnimationFrame(tick);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const container = containerRef.current;
            if (!container) return;
            const rect = container.getBoundingClientRect();
            const totalScroll = container.offsetHeight - window.innerHeight;
            const scrolled = -rect.top;
            targetProgressRef.current = Math.max(0, Math.min(1, scrolled / totalScroll));
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        rafRef.current = requestAnimationFrame(tick);

        const first = OVERLAYS[0];
        const el = overlayRefs.current[first.at];
        if (el) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
        lastOverlayRef.current = first;

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [resizeCanvas, tick]);

    return (
        <div ref={containerRef} className="ss-container">
            <div className="ss-sticky">
                <canvas ref={canvasRef} className="ss-canvas" />

                <div className="ss-progress-track">
                    <div
                        className="ss-progress-fill"
                        style={{ transform: 'scaleX(0)' }}
                        id="ss-progress-fill"
                    />
                </div>

                {OVERLAYS.map((o, i) => (
                    <div
                        key={o.at}
                        ref={el => overlayRefs.current[o.at] = el}
                        className="ss-overlay"
                    >
                        <span className="ss-label">{o.label}</span>
                        <h2 className="ss-title">{o.title}</h2>
                        <p className="ss-sub">{o.sub}</p>

                        {i === OVERLAYS.length - 1 && (
                            <a href="/games/gta-vi" className="ss-cta">
                                Explore the World
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </a>
                        )}
                    </div>
                ))}

                <div className="ss-counter" id="ss-counter">
                    <span id="ss-frame-num">01</span>
                    <span className="ss-counter-sep">/</span>
                    <span>{String(FRAMES.length).padStart(2, '0')}</span>
                </div>

                <div className="ss-scroll-hint" id="ss-scroll-hint">
                    <div className="ss-scroll-mouse">
                        <div className="ss-scroll-wheel" />
                    </div>
                    <span>Scroll to explore</span>
                </div>
            </div>

            <style>{`
                .ss-container {
                    position: relative;
                    height: 600vh;
                    background: #000;
                }

                .ss-sticky {
                    position: sticky;
                    top: 0;
                    width: 100%;
                    height: 100vh;
                    overflow: hidden;
                    will-change: transform;
                }

                .ss-canvas {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    display: block;
                    transform: translateZ(0);
                    backface-visibility: hidden;
                }

                .ss-progress-track {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 2px;
                    background: rgba(255,255,255,0.12);
                    z-index: 10;
                }
                .ss-progress-fill {
                    height: 100%;
                    background: linear-gradient(90deg, #f5c518, #fff);
                    transform-origin: left;
                    transform: scaleX(0);
                    will-change: transform;
                }

                .ss-overlay {
                    position: absolute;
                    bottom: 10vh;
                    left: 0;
                    right: 0;
                    padding: 0 6vw;
                    z-index: 20;
                    opacity: 0;
                    transform: translateY(18px);
                    transition: opacity 0.65s cubic-bezier(0.16,1,0.3,1),
                                transform 0.65s cubic-bezier(0.16,1,0.3,1);
                    pointer-events: none;
                    will-change: opacity, transform;
                }
                .ss-overlay:last-of-type {
                    pointer-events: auto;
                }

                .ss-label {
                    display: inline-block;
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: clamp(0.65rem, 1.2vw, 0.8rem);
                    letter-spacing: 0.3em;
                    color: #f5c518;
                    margin-bottom: 0.6rem;
                    opacity: 0.9;
                }

                .ss-title {
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: clamp(3.5rem, 9vw, 8rem);
                    line-height: 0.9;
                    color: #fff;
                    text-shadow: 0 4px 40px rgba(0,0,0,0.8);
                    margin: 0 0 1rem;
                    letter-spacing: 0.02em;
                }

                .ss-sub {
                    font-size: clamp(0.9rem, 1.8vw, 1.15rem);
                    color: rgba(255,255,255,0.72);
                    max-width: 520px;
                    line-height: 1.55;
                    margin: 0;
                    font-weight: 300;
                }

                .ss-cta {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.6rem;
                    margin-top: 1.8rem;
                    padding: 0.75rem 1.8rem;
                    background: #f5c518;
                    color: #000;
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: 1rem;
                    letter-spacing: 0.12em;
                    border-radius: 3px;
                    text-decoration: none;
                    transition: background 0.25s, transform 0.25s;
                }
                .ss-cta:hover {
                    background: #d4a800;
                    transform: translateY(-2px);
                }

                .ss-counter {
                    position: absolute;
                    top: calc(var(--nav-height, 70px) + 1.5rem);
                    right: 2.5rem;
                    z-index: 20;
                    display: flex;
                    align-items: center;
                    gap: 0.3rem;
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: 0.95rem;
                    letter-spacing: 0.12em;
                    color: rgba(255,255,255,0.5);
                }
                .ss-counter-sep { color: rgba(255,255,255,0.25); }

                .ss-scroll-hint {
                    position: absolute;
                    bottom: 3rem;
                    right: 2.5rem;
                    z-index: 20;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.5rem;
                    color: rgba(255,255,255,0.45);
                    font-size: 0.65rem;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    transition: opacity 0.5s;
                }
                .ss-scroll-mouse {
                    width: 22px;
                    height: 36px;
                    border: 1.5px solid rgba(255,255,255,0.35);
                    border-radius: 11px;
                    display: flex;
                    justify-content: center;
                    padding-top: 6px;
                }
                .ss-scroll-wheel {
                    width: 3px;
                    height: 8px;
                    background: rgba(255,255,255,0.6);
                    border-radius: 2px;
                    animation: ss-wheel 1.4s ease-in-out infinite;
                }
                @keyframes ss-wheel {
                    0%   { transform: translateY(0); opacity: 1; }
                    80%  { transform: translateY(10px); opacity: 0; }
                    100% { transform: translateY(0); opacity: 0; }
                }

                @media (max-width: 768px) {
                    .ss-title { font-size: clamp(2.8rem, 12vw, 5rem); }
                    .ss-overlay { bottom: 8vh; padding: 0 1.5rem; }
                    .ss-counter { right: 1.25rem; }
                    .ss-scroll-hint { display: none; }
                }
            `}</style>
        </div>
    );
}
