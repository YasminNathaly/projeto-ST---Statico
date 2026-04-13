gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

ScrollSmoother.create({
  smooth: 1,
  effects: true,
});

// ANIMAÇÕES HERO
gsap.from(".hero", {
  opacity: 0,
  duration: 1,
});

gsap.from("picture:nth-child(2)", {
  y: 60,
  duration: 1,
});

gsap.from("picture:nth-child(1)", {
  y: -60,
  duration: 1,
});

// ANIMAÇÕES CARDS
gsap.from(".card", {
  opacity: 0,
  filter: "blur(10px)",
  stagger: 0.3,
  scrollTrigger: {
    trigger: ".cards",
    start: "0% 80%",
    end: "100% 70%",
    scrub: true,
  },
});

gsap.from(".secaoObrigado ul li", {
  opacity: 0,
  x: 40,
  scrollTrigger: { // ❌ era ScrollTrigger (errado)
    trigger: ".secaoObrigado ul",
    markers: true, // ❌ era makers
    start: "0% 80%",
    end: "100% 50%",
    scrub: true,
  },
});

// ❌ era SlitText (errado)
const split = SplitText.create(".textoSlit", {
  type: "words, chars", // ❌ era word, chars
});

gsap.from(split.chars, {
  opacity: 0,
  y: 20,
  stagger: 0.05,
});