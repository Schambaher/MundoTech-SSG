import { categorias } from './db.js';
window.addEventListener('DOMContentLoaded', function() {

    const headerCategoriesList = document.getElementById('header-categories-list');

    const fragmentCategoriesList = document.createDocumentFragment();

    categorias.forEach(({ categoria }) => {
        const categoryListItem = document.createElement('li');
        categoryListItem.innerHTML = `
            <a class="category-link" href="categoria.html?categoria=${categoria}">${categoria}</a>
        `;
        fragmentCategoriesList.appendChild(categoryListItem);
    });

    headerCategoriesList.appendChild(fragmentCategoriesList);

}); 