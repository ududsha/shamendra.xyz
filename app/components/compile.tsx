"use client";
import { useEffect, useRef } from "react";
import "../compile.css";

const GL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}=#*01";
const ROLES = ["an architect", "a team leader", "an engineer", "an entrepreneur", "an author"];
const TAPE = ["Ship fast", "→", "Run lean", "→", "Cut waste", "→", "Scale", "→"];
const LINKS = [
	["LinkedIn", "https://www.linkedin.com/in/shamendrasiri/"],
	["GitHub", "https://github.com/ududsha"],
	["X / Twitter", "https://twitter.com/ududsha"],
];
const CODE = `<b>const</b> siri = {
  role: [<b>"architect"</b>, <b>"team lead"</b>],
  stack: [<b>"TypeScript"</b>, <b>"Python"</b>, <b>"Cloud"</b>],
  ship: () => design().build().measure(),
};
siri.ship(); <b>// then make it faster</b>`;
const rand = () => GL[Math.floor(Math.random() * GL.length)];

function Arch() {
	const a = "M72 110 H180 C197 110 197 56 214 56 H302 C315 56 315 100 324 104";
	const b = "M72 110 H180 C197 110 197 164 214 164 H302 C315 164 315 120 324 116";
	return (
		<svg className="full" viewBox="0 0 400 220" role="img" aria-label="Requests flowing from client through a gateway and two services to data">
			<g fill="none" stroke="currentColor" strokeWidth="1.5">
				<rect x="8" y="90" width="64" height="40" />
				<rect x="100" y="90" width="80" height="40" />
				<rect x="214" y="36" width="88" height="40" />
				<rect x="214" y="144" width="88" height="40" />
				<path d="M324 92 v36 a30 8 0 0 0 60 0 v-36" />
				<ellipse cx="354" cy="92" rx="30" ry="8" />
				<path d="M72 110 H100 M180 110 C197 110 197 56 214 56 M302 56 C315 56 315 100 324 104 M180 110 C197 110 197 164 214 164 M302 164 C315 164 315 120 324 116" />
			</g>
			<circle r="5" fill="#ff4a1c"><animateMotion dur="2.4s" repeatCount="indefinite" path={a} /></circle>
			<circle r="5" fill="#ff4a1c"><animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" path={b} /></circle>
			<g fontSize="12" fontWeight="600" fill="currentColor" textAnchor="middle" style={{ paintOrder: "stroke", stroke: "var(--bg)", strokeWidth: 4 }}>
				<text x="40" y="114">Client</text>
				<text x="140" y="114">Gateway</text>
				<text x="258" y="60">Service A</text>
				<text x="258" y="168">Service B</text>
				<text x="354" y="122">Data</text>
			</g>
		</svg>
	);
}

const PANELS: [string, string, string, JSX.Element][] = [
	["Design", "Architect", "I design software architectures. I try to keep the boundaries clear and think about how things can fail before they are built.", <Arch key="a" />],
	["Lead", "Leader", "I lead engineering teams. I try to give clear direction, keep feedback loops short and leave people room to do their best work.",
		<div className="grid" data-grid key="g">{Array.from({ length: 48 }, (_, i) => <i key={i} />)}</div>],
	["Code", "Engineer", "I still write code most weeks, mostly TypeScript and Python, and use AI tools where they are useful.", <pre className="code" data-typer key="c" />],
	["Build", "Entrepreneur", "I like starting things: finding a real problem, building the smallest useful version and improving it from there.",
		<svg className="full" viewBox="0 0 400 220" preserveAspectRatio="none" key="m"><path data-mass fill="currentColor" /></svg>],
	["Write", "Author", "I write books. The latest is The Draft Method. Writing helps me work out what I actually think.",
		<div className="bookw" key="b"><div className="book"><small>Siri Shamendra</small><b>The<br />Draft<br />Method</b><small>A book</small></div></div>],
	["Play", "Badminton", "I play badminton most weeks. It is my favourite way to switch off.",
		<svg className="full" viewBox="0 0 400 220" key="s">
			<line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="2" />
			<rect x="198" y="110" width="4" height="90" fill="currentColor" />
			<path data-arc d="M30 170 Q200 -60 370 170" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
			<g data-sh><circle r="7" fill="currentColor" /><path d="M-4 -5 L-26 -13 Q-29 0 -26 13 L-4 5Z" fill="none" stroke="currentColor" strokeWidth="2" /></g>
		</svg>],
];

export function Compile({ fontClass }: { fontClass: string }) {
	const root = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = root.current;
		if (!el) return;
		const q = <T extends Element>(s: string) => el.querySelector(s) as T;
		const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
		const timers: number[] = [];
		const cleanups: (() => void)[] = [];
		let alive = true;
		const every = (fn: () => void, ms: number) => timers.push(window.setInterval(fn, ms));
		const after = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
		const on = (t: EventTarget, ev: string, fn: EventListener, o?: AddEventListenerOptions) => {
			t.addEventListener(ev, fn, o);
			cleanups.push(() => t.removeEventListener(ev, fn));
		};

		/* growth mass: drawn once at rest, grows with scroll below */
		const mass = q<SVGPathElement>("[data-mass]");
		const drawMass = (k: number) => {
			let d = "M0 220";
			for (let x = 0; x <= 400; x += 20) d += ` L${x} ${(210 - (x / 400) ** 2.2 * 190 * k - Math.sin(x * 0.07) * 6 * k).toFixed(1)}`;
			mass.setAttribute("d", `${d} L400 220Z`);
		};
		drawMass(1);

		/* shuttle in flight */
		const arc = q<SVGPathElement>("[data-arc]");
		const sh = q<SVGGElement>("[data-sh]");
		const AL = arc.getTotalLength();
		let st = 0.5;
		let dir = 1;
		const placeSh = () => {
			const p = arc.getPointAtLength(st * AL);
			const n = arc.getPointAtLength(Math.min(AL, st * AL + 1));
			const ang = (Math.atan2(n.y - p.y, n.x - p.x) * 180) / Math.PI;
			sh.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${dir > 0 ? ang : ang + 180})`);
		};
		placeSh();

		/* formation of dots */
		const dots = Array.from(el.querySelectorAll<HTMLElement>("[data-grid] i"));
		let form = 0;
		const formation = () => {
			form ^= 1;
			dots.forEach((d, i) => {
				const c = i % 12;
				const r = Math.floor(i / 12);
				const arrow = Math.abs(r - 1.5) * 1.6 >= c - 2 && c < 9;
				d.style.transform = form ? `scale(${arrow ? 1.25 : 0.35})` : `translate(${Math.round(Math.sin(i * 12.9) * 30)}px,${Math.round(Math.cos(i * 7.3) * 24)}px) scale(.8)`;
			});
		};
		formation();

		const typer = q<HTMLPreElement>("[data-typer]");
		if (reduce) {
			typer.innerHTML = CODE;
			return;
		}

		/* name: scramble in, then weight follows the cursor */
		const chs = Array.from(el.querySelectorAll<HTMLElement>(".name .ch"));
		chs.forEach((s, i) => {
			let n = 0;
			const id = window.setInterval(() => {
				s.textContent = rand();
				if (++n > 8 + i * 1.6) {
					clearInterval(id);
					s.textContent = s.dataset.c ?? "";
				}
			}, 40);
			timers.push(id);
		});
		let raf = 0;
		let mx = -1e4;
		let my = -1e4;
		const weigh = () => {
			raf = 0;
			for (const s of chs) {
				const r = s.getBoundingClientRect();
				const k = Math.max(0, 1 - Math.hypot(r.left + r.width / 2 - mx, r.top + r.height / 2 - my) / 360);
				s.style.fontVariationSettings = `"wght" ${Math.round(800 - k * 700)}`;
			}
		};
		on(window, "pointermove", (e) => {
			mx = (e as PointerEvent).clientX;
			my = (e as PointerEvent).clientY;
			if (!raf) raf = requestAnimationFrame(weigh);
		}, { passive: true });
		on(document, "pointerleave", () => {
			mx = my = -1e4;
			weigh();
		});

		/* role line scrambles between roles */
		const roleEl = q<HTMLElement>("[data-role]");
		let ri = 0;
		every(() => {
			ri = (ri + 1) % ROLES.length;
			const txt = ROLES[ri];
			const L = Math.max(roleEl.textContent?.length ?? 0, txt.length);
			let f = 0;
			const id = window.setInterval(() => {
				f++;
				roleEl.textContent = Array.from({ length: L }, (_, i) => (i < f / 2 ? txt[i] ?? "" : i < txt.length ? rand().toLowerCase() : "")).join("");
				if (f / 2 >= L) {
					clearInterval(id);
					roleEl.textContent = txt;
				}
			}, 30);
			timers.push(id);
		}, 2600);

		/* code that types itself */
		let ci = 0;
		const step = () => {
			if (!alive) return;
			ci = Math.min(CODE.length, ci + 2);
			let s = CODE.slice(0, ci);
			const open = (s.match(/<b>/g) || []).length - (s.match(/<\/b>/g) || []).length;
			if (s.lastIndexOf("<") > s.lastIndexOf(">")) s = s.slice(0, s.lastIndexOf("<"));
			typer.innerHTML = `${s}${open > 0 ? "</b>" : ""}▍`;
			if (ci < CODE.length) after(step, 24);
			else after(() => { ci = 0; step(); }, 3200);
		};
		step();
		every(formation, 2400);

		/* pinned sideways reel, tape that leans with scroll speed, shuttle loop */
		const reel = q<HTMLElement>(".reel");
		const track = q<HTMLElement>(".track");
		const tape = q<HTMLElement>(".tape .tr");
		const wide = matchMedia("(min-width:761px)");
		let dist = 0;
		const sizeReel = () => {
			dist = wide.matches ? Math.max(0, track.scrollWidth - window.innerWidth) : 0;
			reel.style.height = wide.matches ? `${dist + window.innerHeight}px` : "";
		};
		sizeReel();
		const ro = new ResizeObserver(sizeReel);
		ro.observe(track);
		on(window, "resize", sizeReel);
		cleanups.push(() => ro.disconnect());

		let lastY = window.scrollY;
		let tx = 0;
		let skew = 0;
		let loopId = 0;
		const tick = () => {
			const y = window.scrollY;
			const v = y - lastY;
			lastY = y;
			if (dist) {
				const p = Math.min(1, Math.max(0, -reel.getBoundingClientRect().top / dist));
				track.style.transform = `translateX(${-p * dist}px)`;
			}
			const rr = reel.getBoundingClientRect();
			drawMass(0.3 + 0.7 * Math.min(1, Math.max(0, (window.innerHeight - rr.top) / (rr.height + window.innerHeight)) * 2));
			tx -= 1 + Math.abs(v) / 6;
			const half = tape.scrollWidth / 2;
			if (-tx > half) tx += half;
			skew += (Math.max(-12, Math.min(12, v / 2)) - skew) * 0.1;
			tape.style.transform = `translateX(${tx}px) skewX(${-skew}deg)`;
			st += 0.008 * dir;
			if (st >= 1 || st <= 0) {
				dir *= -1;
				st = Math.max(0, Math.min(1, st));
			}
			placeSh();
			loopId = requestAnimationFrame(tick);
		};
		loopId = requestAnimationFrame(tick);

		return () => {
			alive = false;
			cancelAnimationFrame(loopId);
			cancelAnimationFrame(raf);
			timers.forEach((t) => { clearInterval(t); clearTimeout(t); });
			cleanups.forEach((c) => c());
		};
	}, []);

	const letters = (w: string) =>
		w.split("").map((c, i) => <span className="ch" aria-hidden="true" data-c={c} key={i}>{c}</span>);

	return (
		<div className={`cmp ${fontClass}`} ref={root}>
			<nav className="gut">
				<a href="#top"><span className="dot" />shamendra.xyz</a>
				<ul>
					<li className="x"><a href="#reel">Roles</a></li>
					<li className="x"><a href="https://www.linkedin.com/in/shamendrasiri/">LinkedIn</a></li>
					<li><a href="#contact">Contact</a></li>
				</ul>
			</nav>

			<header className="hero gut" id="top">
				<h1 className="name cond" aria-label="Siri Shamendra">
					<span className="ln">{letters("Siri")}</span>
					<span className="ln">{letters("Shamendra")}</span>
				</h1>
				<div className="sub">
					<p className="is">Siri is <span className="role" data-role>{ROLES[0]}</span>,<br />who likes to ship often and keep things simple.</p>
					<p className="about">I design software, lead engineering teams, start things and write books. I care about shipping steadily and keeping systems simple.</p>
				</div>
			</header>

			<div className="tape" aria-hidden="true">
				<div className="tr">{Array.from({ length: 6 }, () => TAPE).flat().map((w, i) => <span key={i}>{w}</span>)}</div>
			</div>

			<section className="reel" id="reel">
				<div className="pin">
					<div className="track">
						{PANELS.map(([h, tg, p, m]) => (
							<article className="panel" key={h}>
								<div className="top"><h2 className="cond">{h}</h2><span className="tg">{tg}</span></div>
								<div className="mach">{m}</div>
								<p>{p}</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="outro gut" id="contact">
				<h2 className="cond">Let&apos;s<br />build.</h2>
				<div className="ls">
					{LINKS.map(([l, h]) => <a href={h} key={l}>{l} <span>↗</span></a>)}
				</div>
			</section>
			<footer className="gut"><span>© {new Date().getFullYear()} Siri Shamendra</span><span>shamendra.xyz</span></footer>
		</div>
	);
}
