gsap.registerPlugin(ScrollTrigger);

const timeline1 = gsap.timeline({
    scrollTrigger: {
        trigger: "main",
        start: "top top", //Element position and viewport position
        end: "bottom top", //Element position and viewport position
        scrub: true, //Smooth scrubbing, takes 1 second to "catch up" to the scrollbar
        // markers: true, //Show markers for start and end positions
    }
})

// Animate Header
timeline1.to("header", {
    y: 350, //Move 510px down
    scale: 0.2, //Scale down to 50%
    duration: 1.5, //Duration of the animation
});

// Animate Mountain
timeline1.to('.mountain .cloud-1, .mountain .cloud-2', {
    x: 500, //Move 500px right
    scale: 0.5, //Scale down to 50%
    duration: 2, //Duration of the animation
}, "<=") //Start at the same time as the previous animation;


//Animate Section 2
const timeline2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".section-2",
        start: "top 80%", //Element position and viewport position
        end: "bottom 80%", //Element position and viewport position
        scrub: true, //Smooth scrubbing, takes 1 second to "catch up" to the scrollbar
        // markers: true, //Show markers for start and end positions
    }
})

timeline2.from(".section-2 .left", {
    x: -150,
    scale: 0.5,
    opacity: 0,
    duration: 1.5,
})

timeline2.from(".section-2 .right", {
    x: 150,
    scale: 0.5,
    opacity: 0,
    duration: 1.5,
}, "<=")


//Animate Section 3
gsap.from(".section-3 .content .left", {
    x: -550,
    duration: 1,
    scrollTrigger: {
        trigger: ".section-3",
        start: "top 20%",
        end: "bottom 90%",
        scrub: true,
    }
})

// gsap.from(".section-3 .content .right", {
//     x: 550,
//     duration: 2,
//     scrollTrigger: {
//         trigger: ".section-3",
//         start: "top 20%",
//         end: "bottom 90%",
//         scrub: true,
//     }
// })


//Animate Section 4
gsap.from(".section-4 .title", {
    x: 1000,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
        trigger: ".section-4",
        start: "top 0%",
        end: "bottom 0%",
        scrub: true,
        // markers: true,
        pin: true,
    }
})


//Animate Section 7
gsap.from(".section-7 .contact-form", {
    scale: 0.5,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
        trigger: ".section-7",
        start: "top 10%",
        end: "bottom 100%",
        scrub: true,
        // markers: true,
    }
})