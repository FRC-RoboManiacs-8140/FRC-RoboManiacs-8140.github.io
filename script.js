document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(EaselPlugin, ScrollTrigger, TextPlugin);

    const ctx = gsap.context(() => {
        gsap.from("header img", {
            scrollTrigger: "header",
            ease: "power1.inOut",
            scale: 0.85,
            opacity: 0,
            duration: 1,
            delay: 0.5
        });

        gsap.from("header h2, header p", {
            scrollTrigger: "header",
            ease: "power3.inOut",
            y: 50,
            opacity: 0,
            duration: 1,
            delay: 1
        });

        gsap.from(".we-are h2, .we-are p", {
            scrollTrigger: ".we-are",
            ease: "power1.inOut",
            x: -150,
            opacity: 0,
            duration: 0.75
        });

        gsap.from(".we-are img", {
            scrollTrigger: ".we-are",
            ease: "power1.inOut",
            opacity: 0,
            scale: 0.5,
            duration: 1,
            delay: 0.5
        });

        gsap.from(".sponsored-h2", {
            scrollTrigger: ".we-are",
            ease: "power1.inOut",
            opacity: 0,
            y: 25,
            scale: 0.5,
            duration: 1
        });

        gsap.from(".sponsor-us-section h2, .sponsor-us-section p, .sponsor-us-section a", {
            scrollTrigger: ".sponsor-us-section",
            ease: "power1.inOut",
            opacity: 0,
            x: 100,
            duration: 1
        });

        gsap.from(".sponsor-us-section img", {
            scrollTrigger: ".sponsor-us-section",
            ease: "power1.inOut",
            opacity: 0,
            scale: 0.5,
            duration: 1,
            delay: 0.5
        });

        gsap.from(".join-us-section img", {
            scrollTrigger: ".join-us-section",
            ease: "power1.inOut",
            opacity: 0,
            scale: 0.5,
            duration: 1,
            delay: 0.5
        });

        gsap.from(".join-us-section h2, .join-us-section p, .join-us-section a", {
            scrollTrigger: ".join-us-section",
            ease: "power1.inOut",
            opacity: 0,
            x: -100,
            duration: 1
        });
    });

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });
});

function onImageToggle() {
    requestAnimationFrame(() => {
        ScrollTrigger.refresh();
    });
}