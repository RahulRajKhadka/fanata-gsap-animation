var tl=gsap.timeline({scrollTrigger:{
    trigger:".two",
    start:"0% 1000%",
    end: "50% 50%",
    scrub:true,
    markers:true,
}})

tl.to("#fanta",{
    top:"150%",
    left:"20%",
})