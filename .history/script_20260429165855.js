var tl=gsap.timeline({scrollTrigger:{
    trigger:".two",
    start:"0% 900%",
    end: "50% 50%",
    scrub:true,
    markers:true,
}})

tl.to("#fanta",{
    top:"150%",
    left:"20%",
})