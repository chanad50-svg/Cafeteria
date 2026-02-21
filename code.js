const  menu = document.getElementById('menu');
const abrirMenu = document.querySelector('.button_menu');
const darkToggle = document.getElementById('dark');
const changeIcon = document.querySelector('.dark--mode');
const changeMenu = document.querySelector('.icon-menu'); 
const cerrarLinks = document.querySelectorAll('.a_link_header');
const body = document.body;

const filters = document.querySelectorAll('.li_products');
const articles = document.querySelectorAll('.article_box');

const track = document.querySelector('.slider_track');
const slide = document.querySelectorAll('.slide');
const dotsContainer = document.querySelector('.dots-container');

const palabrasOcultas = document.querySelector('.text-hidden');
const btnRecomend = document.querySelector('.button_recomend');

const form = document.querySelector('.form');

//-----------------------LETS

let currentIndex = 0;
let interval;

const palabras = ["¿No sabes qué pedir? Déjanos sugerirte algo especial", "El Mocha especial de la casa te va a encantar", "Prueba nuestro Latte de Vainilla con un toque de caramelo", "Nuestro Flat White con leche de almendra es una delicia", "El Espresso Doble es perfecto para comenzar el día" ];
let indice = 0;

//---------------MODE DARK

    darkToggle.addEventListener('change',() => {
        body.classList.toggle('dark_mode', darkToggle.checked);

        if(body.classList.contains('dark_mode')){
            changeIcon.textContent = 'sunny';
        } else {
            changeIcon.textContent = 'dark_mode';
        }
    });


//-----------VENTANA MODAL

abrirMenu.addEventListener('click', () =>{
    if(!menu.open) {
        menu.showModal();
        changeMenu.textContent ='close';
    }else {
        menu.close();
        changeMenu.textContent = 'menu';
    }
});

cerrarLinks.forEach((cerrar) =>{
    cerrar.addEventListener('click', () => {
        menu.close();
        changeMenu.textContent ='menu';
    })
});

menu.addEventListener('click', e => {
    if(e.target === menu) {
        menu.close();
        changeMenu.textContent = 'menu';
    }
});

//--------VER CATEGORIAS

filters.forEach(cambiar => {
    cambiar.addEventListener('click', () => {
        filters.forEach(only => only.classList.remove('cambia'));
        cambiar.classList.add('cambia');
    });
});


filters.forEach(filter => {
    filter.addEventListener('click', () => {
        const category = filter.dataset.filter;

    articles.forEach(article => {
      const articleCategory = article.dataset.category;

      if (category === 'todos' || articleCategory === category) {
        article.classList.remove('hidden');
      } else {
        article.classList.add('hidden');
      }
    });
  });
});

//---------------------SLIDERRRRR

slide.forEach((_,index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    dotsContainer.appendChild(dot);

    if (index ===0) {
        dot.classList.add("activa");
    }

    dot.setAttribute('data-index', index);
    dot.addEventListener('click', () => {
        goToSlide(index);
    })
})

function updateSlider() {
    const slideWidth = slide[0].offsetWidth + 20;
    track.style.transform = `translateX(${-currentIndex*slideWidth}px)`;
    updateDots();
}

function nextSlider() {
    currentIndex = (currentIndex - 1 + slide.length)% slide.length;
    updateSlider();
}

function prevSlider() {
    currentIndex = (currentIndex + 1 )% slide.length;
    updateSlider();
}

function goToSlide(index) {
    currentIndex = index;
    updateSlider();
}

function updateDots () {
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('activa', index === currentIndex);
    })
}

function autoSlide() {
    nextSlider();
}

//---------------SUGERENCIAS

btnRecomend.addEventListener('click', () => {
    indice++;

    if(indice >= palabras.length) {
        indice = 0;
    }

    palabrasOcultas.textContent = palabras[indice];
});

//---------------FORM

form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Los datos se enviaron correctamente ✅");
    form.submit();
})