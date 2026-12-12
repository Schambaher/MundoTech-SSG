import { productos } from './db.js';

window.addEventListener('DOMContentLoaded', function() {
    const categoryTitle = document.getElementById('category-title');
    const categoryProducts = document.getElementById('category-products');

    //Crear fragmento para insertar los elementos en el HTML.
    const fragmentCategoryProducts = document.createDocumentFragment();

    // Obtener el parámetro de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoria = urlParams.get('categoria');

    //Obtenemos los productos de la categoría seleccionada
    const productosCategoria = productos.filter(producto => producto.categoria === categoria);

    // Insertar los productos en el fragmento
    productosCategoria.forEach(({ imagen, categoria, nombre, precio }) => {
        const productItem = document.createElement('div');
        productItem.classList.add('category-product');
        productItem.innerHTML = `
            <div class="category-product-image">
                <img src="${imagen}" alt="${nombre}">
            </div>
            <p class="category-product-cat">${categoria}</p>
            <p class="category-product-title">${nombre}</p>
            <p class="category-product-price">S/ ${precio}</p>
            <button class="better-button">Agregar Al carrito</button>
        `;
        fragmentCategoryProducts.appendChild(productItem);
        })

    // Insertar el fragmento en el contenedor de productos
    categoryProducts.appendChild(fragmentCategoryProducts);

    categoryTitle.textContent = categoria;
});