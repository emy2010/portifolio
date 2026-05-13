// EFEITO AO ROLAR

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");
  
    header.classList.toggle(
      "scroll",
      window.scrollY > 50
    );
  
  });
  
  // ANIMAÇÃO NOS CARDS
  
  const cards = document.querySelectorAll(
    ".card, .project-card"
  );
  
  cards.forEach((card) => {
  
    card.addEventListener("mouseenter", () => {
  
      card.style.transform =
        "translateY(-10px) scale(1.03)";
  
    });
  
    card.addEventListener("mouseleave", () => {
  
      card.style.transform =
        "translateY(0) scale(1)";
  
    });
  
  });

  function toggleLista(id) {

    const lista = document.getElementById(id)
  
    if (lista.style.display === 'block') {
      lista.style.display = 'none'
    } else {
      lista.style.display = 'block'
    }
  }