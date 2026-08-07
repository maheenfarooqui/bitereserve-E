
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {

  gsap.from(".navbar", {
    y: -80,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

  const typeTarget = document.querySelector(".small-title");
  if (typeTarget) {
    const fullText = typeTarget.textContent.trim();
    typeTarget.textContent = "";
    typeTarget.style.borderRight = "2px solid currentColor";
    let i = 0;
    (function typeChar() {
      if (i < fullText.length) {
        typeTarget.textContent += fullText.charAt(i);
        i++;
        setTimeout(typeChar, 60);
      } else {
        typeTarget.style.borderRight = "none";
      }
    })();
  }

  /* 3) HERO heading entrance */
  gsap.from(".main-headline", {
    opacity: 0, y: 40, duration: 1, delay: 0.4, ease: "power2.out"
  });

 
  const heroBtn = document.querySelector("#heroOrderBtn") || document.querySelector(".hero-section .btn-red");
  if (heroBtn) {
    gsap.from(heroBtn, {
      opacity: 0,
      scale: 0.8,
      duration: 0.8,
      delay: 1,
      ease: "back.out(1.7)",
      overwrite: "auto",
      onComplete: () => gsap.set(heroBtn, { clearProps: "all" }) // removes leftover inline styles
    });
  }

  
  let cardTriggers = [];

  function killCardTriggers() {
    cardTriggers.forEach(st => st.kill());
    cardTriggers = [];
  }

  function setupCardAnimations() {
    killCardTriggers();
    const cards = gsap.utils.toArray(".menu-card");
    if (!cards.length) return;

    
    gsap.set(cards, { clearProps: "all" });

    cardTriggers = ScrollTrigger.batch(cards, {
      start: "top 85%",
      once: true,
      onEnter: batch => gsap.from(batch, {
        x: -80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        overwrite: "auto"
      })
    });
  }

  setupCardAnimations();
  const menuContainer = document.getElementById("ourMenu");
  if (menuContainer) {
    const mo = new MutationObserver(() => {
      setupCardAnimations();
      ScrollTrigger.refresh();
    });
    mo.observe(menuContainer, { childList: true });
  }


  document.querySelectorAll(".btn-red").forEach(btn => {
    btn.addEventListener("mouseenter", () => {
      gsap.to(btn, { scale: 1.08, duration: 0.3, ease: "power1.out", overwrite: "auto" });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { scale: 1, duration: 0.3, ease: "power1.inOut", overwrite: "auto" });
    });
    btn.addEventListener("click", () => {
      gsap.fromTo(btn,
        { scale: 0.9 },
        { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.5)", overwrite: "auto" }
      );
    });
  });

});