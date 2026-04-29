var tl=gsap.timeline({scrollTrigger:{
    trigger:".two",
    start:"0% 50%",
    end: "50% 70%",
    scrub:true,
    markers:true,
}})

tl.to("#fanta",{
    top:"150%",
    left:"20%",
})