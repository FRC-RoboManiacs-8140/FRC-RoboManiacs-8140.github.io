document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(EaselPlugin,ScrollTrigger,TextPlugin)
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

 });
