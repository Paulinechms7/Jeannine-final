
function handleMouseOver(event){
    let image = event.target.getAttribute("id");
    let element = document.getElementById(image);
    let text = document.getElementById("text-"+image);
    text.style.display = "block";
    element.style.opacity = 0.5;
}

function handleMouseOut(event){
    let image = event.target.getAttribute("id");
    let x = document.getElementById(image);
    let text = document.getElementById("text-"+image);
    text.style.display = "none";
    x.style.opacity = 1;
}

window.onscroll = function() { 
    afficherCacherBouton() 
};

function afficherCacherBouton() {
    var bouton = document.getElementById("btnRemonter");

    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
      bouton.style.display = "block";
    } else {
      bouton.style.display = "none";
    }
  }

  function remonterPage() {
    var positionCourante = document.documentElement.scrollTop || document.body.scrollTop;
      if (positionCourante > 0) {
        window.requestAnimationFrame(remonterPage);
        window.scrollTo(0, positionCourante - positionCourante / 8);
      }
  }

  (function () {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prev = document.querySelector(".slide-btn.prev");
    const next = document.querySelector(".slide-btn.next");
  
    if (!slides.length) return;
  
    let index = 0;
    let timer;
  
    function show(i) {
      slides.forEach(s => s.classList.remove("active"));
      dots.forEach(d => d.classList.remove("active"));
  
      index = (i + slides.length) % slides.length;
      slides[index].classList.add("active");
      if (dots[index]) dots[index].classList.add("active");
    }
  
    function start() {
      timer = setInterval(() => show(index + 1), 4000);
    }
  
    function reset() {
      clearInterval(timer);
      start();
    }
  
    prev?.addEventListener("click", () => { show(index - 1); reset(); });
    next?.addEventListener("click", () => { show(index + 1); reset(); });
  
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => { show(i); reset(); });
    });
  
    show(0);
    start();
  })();