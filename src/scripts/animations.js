import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();

motion.add("(prefers-reduced-motion: no-preference)", () => {
	const homeIntro = document.querySelector(".home-intro");
	if (homeIntro) {
		const introItems = homeIntro.querySelectorAll(
			".hero .eyebrow, .hero-title, .hero-description, .hero-actions, .hero-note",
		);
		const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
		timeline.from(introItems, { y: 24, autoAlpha: 0, duration: 0.75, stagger: 0.1 });
		timeline.from(".hero-art", { x: 24, autoAlpha: 0, duration: 0.9 }, "-=0.55");
	}

	const pageHeader = document.querySelector(".page-header");
	if (pageHeader) {
		gsap.from(pageHeader.querySelectorAll(".eyebrow, .page-title, p, .breadcrumb"), {
			y: 20,
			autoAlpha: 0,
			duration: 0.7,
			stagger: 0.1,
			ease: "power2.out",
		});
	}

	gsap.utils.toArray(".reveal").forEach((element) => {
		gsap.from(element, {
			y: 26,
			autoAlpha: 0,
			duration: 0.7,
			ease: "power2.out",
			scrollTrigger: {
				trigger: element,
				start: "top 88%",
				once: true,
			},
		});
	});

	const progressBar = document.querySelector("#reading-progress");
	if (progressBar && document.documentElement.scrollHeight > window.innerHeight) {
		gsap.to(progressBar, {
			scaleX: 1,
			ease: "none",
			scrollTrigger: {
				trigger: document.documentElement,
				start: "top top",
				end: "bottom bottom",
				scrub: 0.2,
			},
		});
	}
});
