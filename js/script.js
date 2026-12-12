import { productos, categorias } from './db.js';
window.addEventListener('DOMContentLoaded', function() {

    //Obtenemos el elemento del HTML.
    const betterContainer = document.getElementById('better-container');
    const categoriesContainer = document.getElementById('categories-container');

    // Creamos fragmento para insertar los elementos en el HTML.
    const fragmentBetterProducts = document.createDocumentFragment();
    const fragmentCategories = document.createDocumentFragment();

    //console.log(productos);
    // obtener los elemmentos mejor valorados
    const productosValorados = productos.filter(producto => producto.favorito === 5);


    //Productos mas vendidos
    productosValorados.forEach(({ imagen, nombre, precio }) => {
        const bannerItem = document.createElement('div');
        bannerItem.classList.add('better-item');
        bannerItem.innerHTML = `
            <div class="better-image">
                <img src="${imagen}" alt="${nombre}">
            </div>
            <h3 class="better-title">${nombre}</h3>
            <p class="better-price">$${precio}</p>
            <button class="better-button">Agregar Al carrito</button>
        `;
        fragmentBetterProducts.appendChild(bannerItem);
    });


    //Lista de categorias
    categorias.forEach(({ categoria, imagen }) => {
        const categoryItem = document.createElement('div');
        categoryItem.classList.add('categories-item');
        categoryItem.innerHTML = `
            <div class="categorie-image">
                <img src="${imagen}" alt="${categoria}">
            </div>
            <h3 class="categorie-title">${categoria}</h3>
        `;
        fragmentCategories.appendChild(categoryItem);
    });

    betterContainer.appendChild(fragmentBetterProducts);
    categoriesContainer.appendChild(fragmentCategories);

});
