// wrap everything so it runs after the DOM is ready
window.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");

    // set the initial hidden state
    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = "translateY(20px)";
        card.style.transition = "all 0.6s ease";
    });

    window.addEventListener("scroll", () => {
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (cardTop < windowHeight - 50) {
                card.style.opacity = 1;
                card.style.transform = "translateY(0)";
            }
        });
    });
});