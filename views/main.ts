import "tailwindcss";
import { gsap } from "gsap"

gsap.to("#box1", {
    ease: "power2.inOut",
    rotation: 360,
    x: 100,
    duration: 1,
    opacity: 1,
});

gsap.from("#box2", { rotation: -360, x: -100, duration: 1 });

// target the element with a class of "blue" - rotate and move FROM 100px to the left, TO 100px to the right over the course of 1 second. 
gsap.fromTo("#box3", { x: -100, y: 300 }, { rotation: 360, x: 700, y: '80vh', duration: 1 });