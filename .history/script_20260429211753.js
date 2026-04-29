gsap.registerPlugin(ScrollTrigger);

// ===== TIMELINE 1: Section One → Two =====
var tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".two",
    start: "0% 90%",
    end: "50% 50%",
    scrub: true,
  },
});

tl.to(
  "#fanta",
  {
    top: "150%",
    left: "20%",
  },
  "orange"
);

tl.to(
  "#orange-cut",
  {
    top: "130%",
    left: "18%",
    width: "16%",
  },
  "orange"
);

tl.to(
  "#orange",
  {
    top: "150%",
    left: "80%",
  },
  "orange"
);

tl.to(
  "#leaf",
  {
    top: "110%",
    left: "80%",
    rotate: "130deg",
  },
  "orange"
);

// ===== TIMELINE 2: Section Two → Three =====
var tl1 = gsap.timeline({
  scrollTrigger: {
    trigger: ".three",
    start: "0% 95%",
    end: "20% 50%",
    scrub: true,
  },
});

tl1.from(".lemon", {
  rotate: "-90deg",
  left: "-50%",
  top: "110%",
});

tl1.fromTo(
  "#cocacola",
  { rotate: "-90deg", top: "110%", left: "-100%" },
  { rotate: "0deg", top: "5%", left: "50%" },
  "ca"
);

tl1.fromTo(
  ".lemon",
  { rotate: "90deg", left: "100%", top: "110%" },
  { rotate: "0deg", left: "50%", top: "-5%" },
  "ca"
);

tl1.fromTo(
  "#pepsi",
  { rotate: "90deg", top: "110%", left: "100%" },
  { rotate: "0deg", top: "5%", left: "50%" },
  "ca"
);

// ✅ fromTo fixes reverse scrub — explicitly defines start (tl's end state) and end
tl1.fromTo(
  "#orange-cut",
  { width: "16%", top: "130%", left: "18%" }, // where tl left it
  { width: "12%", top: "210%", left: "42%" },
  "ca"
);

tl1.fromTo(
  "#fanta",
  { width: "20%", top: "150%", left: "20%" }, // where tl left it
  { width: "21%", top: "220%", left: "39%" },
  "ca"
);