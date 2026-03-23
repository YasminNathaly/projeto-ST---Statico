/* Registrando os plugins do GSAP que serão usados */
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

/* Criando efeito de scroll suave na página */
ScrollSmoother.create({
    
    smooth: 1, // Define o nível de suavidade do scroll (quanto maior, mais lento/suave)

    effects: true // Ativa efeitos extras (como parallax usando data-speed no HTML)

});

//Animações Hero 

gsap.to("picture:nth-child(2)", {
	y:-200,
	duration: 1
   
})
gsap.from(".hero", {
	opacity: 0,
	duration: 1

});


