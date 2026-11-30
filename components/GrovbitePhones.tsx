"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// The Grovbite product visual: two phones (front = weekly plan, back = recipe
// detail) rising out of the pine panel over a soft glow + masked grid. Each
// phone floats gently (keyframes in globals.css) and shifts with the pointer
// for a subtle parallax. Client-only because of the pointer handler; the float
// animations self-disable under prefers-reduced-motion via `motion-reduce`.
// The captures are clean status-bar shots with no hardware cutout, so the
// Dynamic Island is drawn over them, sized as a share of the screen.
function DynamicIsland() {
	return (
		<div
			aria-hidden
			className="absolute left-1/2 top-[1.3%] h-[3.9%] w-[28.5%] -translate-x-1/2 rounded-full bg-black"
		/>
	);
}

export function GrovbitePhones() {
	const stageRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const stage = stageRef.current;
		if (!stage) return;
		// Skip parallax on touch devices — there's no hover pointer to track.
		if (window.matchMedia?.("(pointer: coarse)").matches) return;

		const phones = Array.from(
			stage.querySelectorAll<HTMLElement>("[data-depth]"),
		);
		let raf = 0;
		let tx = 0;
		let ty = 0;

		const move = () => {
			raf = 0;
			for (const p of phones) {
				const d = parseFloat(p.dataset.depth ?? "0");
				p.style.transform = `translate(${(-tx * d * 26).toFixed(1)}px, ${(
					-ty *
					d *
					20
				).toFixed(1)}px)`;
			}
		};

		const onMove = (e: MouseEvent) => {
			const r = stage.getBoundingClientRect();
			tx = (e.clientX - r.left) / r.width - 0.5;
			ty = (e.clientY - r.top) / r.height - 0.5;
			if (!raf) raf = requestAnimationFrame(move);
		};

		const onLeave = () => {
			tx = 0;
			ty = 0;
			for (const p of phones) p.style.transform = "translate(0px, 0px)";
		};

		stage.addEventListener("mousemove", onMove);
		stage.addEventListener("mouseleave", onLeave);
		return () => {
			stage.removeEventListener("mousemove", onMove);
			stage.removeEventListener("mouseleave", onLeave);
			if (raf) cancelAnimationFrame(raf);
		};
	}, []);

	return (
		<div
			ref={stageRef}
			className="relative min-h-[480px] overflow-hidden rounded-[14px] border border-ink/8 bg-[linear-gradient(158deg,#26543f_0%,#16352a_100%)] max-md:order-first max-md:min-h-[380px]"
		>
			{/* Soft green glow behind the phones */}
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0"
				style={{
					background:
						"radial-gradient(58% 52% at 50% 34%, rgba(126,206,164,0.30), rgba(0,0,0,0) 72%)",
				}}
			/>
			{/* Faint blueprint grid, radially masked so it fades at the edges */}
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0"
				style={{
					backgroundImage:
						"linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
					backgroundSize: "34px 34px",
					WebkitMaskImage:
						"radial-gradient(72% 72% at 50% 40%, #000, transparent 78%)",
					maskImage:
						"radial-gradient(72% 72% at 50% 40%, #000, transparent 78%)",
				}}
			/>

			{/* Back phone — recipe detail */}
			<div
				data-depth="0.55"
				className="absolute bottom-[-8%] right-[4%] z-[1] w-[clamp(158px,40%,208px)] transition-transform duration-[420ms] ease-[cubic-bezier(.2,.7,.2,1)]"
			>
				<div className="animate-[ngFloatB_7.5s_ease-in-out_infinite] motion-reduce:animate-none">
					<div
						className="rounded-[34px] bg-[#0c0c0c] p-[7px] [transform:rotate(6deg)]"
						style={{
							boxShadow:
								"0 30px 62px rgba(0,0,0,0.46), inset 0 0 0 1px rgba(255,255,255,0.07)",
						}}
					>
						<div className="relative">
							<Image
								src="/images/grovbite-app-recipe.png"
								alt="Grovbite recipe view"
								width={1320}
								height={2868}
								sizes="(max-width: 820px) 40vw, 208px"
								className="block h-auto w-full rounded-[28px]"
							/>
							<DynamicIsland />
						</div>
					</div>
				</div>
			</div>

			{/* Front phone — weekly meal plan */}
			<div
				data-depth="1"
				className="absolute bottom-[-13%] left-[6%] z-[2] w-[clamp(180px,46%,236px)] transition-transform duration-[420ms] ease-[cubic-bezier(.2,.7,.2,1)]"
			>
				<div className="animate-[ngFloatA_6.2s_ease-in-out_infinite] motion-reduce:animate-none">
					<div
						className="rounded-[40px] bg-[#0c0c0c] p-2 [transform:rotate(-4deg)]"
						style={{
							boxShadow:
								"0 42px 84px rgba(0,0,0,0.52), inset 0 0 0 1px rgba(255,255,255,0.09)",
						}}
					>
						<div className="relative">
							<Image
								src="/images/grovbite-app.png"
								alt="Grovbite weekly meal plan"
								width={1320}
								height={2868}
								sizes="(max-width: 820px) 46vw, 236px"
								className="block h-auto w-full rounded-[32px]"
							/>
							<DynamicIsland />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
