var tl=gsap.timeline({scrollTrigger:{
    trigger:".two",
    start:"0% 90%",
    end: "50% 50%",
    scrub:true,
    
}})

tl.to("#fanta",{
    top:"150%",
    left:"20%",
},"orange")

tl.to("#orange-cut",{
top:"120%",
left:"18%",
width:"20%"


},"orange")

tl.to("#orange",{
top:"150%",
left:"80%"


},"orange")

tl.to("#leaf",{
top:"110%",
left:"80%",
rotate:"130deg"


},"orange")


var tl1=gsap.timeline({scrollTrigger:{
    trigger:".three",
    start:"0% 95%",
    end: "20% 50%",
    scrub:true,
    markers:true,
}})


tl1.from(".lemon",{

    rotate:"-90deg",
    left:"-50%",
    top:"110%"
} )

tl1.from("#cocacola",{
    rotate: "-90deg",
    top: "110%",
    left: "-100%",
}, 'ca')

tl1.from(".lemon",{
    rotate: "90deg",
    left: "100%",
    top: "110%"
}, 'ca')
tl1.from("#pepsi",{
    rotate: "90deg",
    top: "110%",
    left: "100%",
}, 'ca')

tl1.to("#orange-cut",{
    width:"12%",
    left: "42%",
    top: "210%"
}, 'ca')



tl1.to("#fanta",{
    width:"21%",
    top: "220%",
    left: "39%",
}, 'ca')
