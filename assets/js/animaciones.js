let controller;
let cardScene;

function animateSlides() {
    //Initiate controller
    controller = new ScrollMagic.Controller();
    //Select items
    const cards = document.querySelectorAll('.card-cabana');

    cards.forEach((card) => {
        const img = card.querySelector('img');

        //GSAP
        // gsap.to(revealImg, 1, { x: '100%' });
        const cardTl = gsap.timeline({ defaults: { duration: 1, ease: 'power2.inOut' } });
        cardTl.fromTo(img, { y: '-125%', delay: 0.2 }, { y: '0%' }, '-=1');

        //Create Scene
        cardScene = new ScrollMagic.Scene({
            triggerElement: card,
            triggerHook: 0.5,
            reverse: true,
        })
            .setTween(cardTl)
            .addTo(controller);
    })
}

animateSlides();