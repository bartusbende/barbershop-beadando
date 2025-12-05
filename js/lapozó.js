const slider = document.getElementById('imageSlider');
let idx = 1;
slider.children[idx].classList.add('active');

const slide = (d) => {
    const next = idx + d;
    if (next < 0 || next >= slider.children.length) return;

    slider.children[idx].classList.remove('active');
    idx = next;
    slider.children[idx].classList.add('active');
    
    slider.style.transform = `translateX(${(1 - idx) * 270}px)`;
};