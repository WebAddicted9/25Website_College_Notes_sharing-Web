import { SUBJECTS } from './constants.js';
import { getSubjectImage } from './images.js';

const grid = document.getElementById('categories-grid');

function card(subject){
    const href = `notes.html?subject=${encodeURIComponent(subject)}`;
    const img = getSubjectImage(subject);
    return `
        <a class="card" href="${href}">
            <div class="card__media"><img src="${img}" alt="${subject} image" loading="lazy"></div>
            <div class="card__body">
                <h3 class="card__title">${subject}</h3>
                <div class="card__meta">View notes</div>
            </div>
        </a>
    `;
}

function render(){
    grid.innerHTML = SUBJECTS.map(s => card(s)).join('');
}

render();


