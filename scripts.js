
// Usando scroll suave = animações - com rolagem
gsap.registerPlugin(ScrollTrigger,ScrollSmoother,SplitText)

//Scrool suave

ScrollSmoother.create({
	smooth: 1,
	effects: true
});