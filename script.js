// Soo xulo badhanka
const backToTop = document.getElementById('backToTop');

// Marka la scroll gareeyo
window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        backToTop.style.display = 'block';   // muuji
    } else {
        backToTop.style.display = 'none';    // qari
    }
});

// Marka la dhufanayo badhanka
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });  // si tartiib ah kor ugu laabo
});