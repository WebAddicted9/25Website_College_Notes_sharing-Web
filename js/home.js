import { db, collection, query, orderBy, limit, getDocs } from './firebase.js';
import { getSubjectImage } from './images.js';

async function loadFeatured(){
    const grid = document.getElementById('featured-grid');
    if(!grid) return;
    grid.innerHTML = '';
    try{
        const q = query(collection(db,'notes'), orderBy('createdAt','desc'), limit(6));
        const snap = await getDocs(q);
        const items = [];
        snap.forEach(docSnap => {
            const note = docSnap.data();
            items.push({ id: docSnap.id, ...note });
        });
        const list = items.length ? items : demoFeatured();
        grid.innerHTML = list.map(note => noteCard(note)).join('');
    }catch(err){
        grid.innerHTML = demoFeatured().map(note => noteCard(note)).join('');
        // eslint-disable-next-line no-console
        console.error(err);
    }
}

function noteCard(note){
    const title = escapeHtml(note.title || 'Untitled');
    const subject = escapeHtml(note.subject || '');
    const uploader = escapeHtml(note.uploaderName || '');
    const fileUrl = note.fileUrl || '#';
    const imageUrl = note.thumbnailUrl || getSubjectImage(subject);
    return `
        <article class="card shadow-l">
            <div class="card__media"><img src="${imageUrl}" alt="${subject} notes" loading="lazy"></div>
            <div class="card__body">
                <h3 class="card__title">${title}</h3>
                <div class="card__meta">
                    <span>${subject}</span>
                    <span>•</span>
                    <span>${uploader}</span>
                </div>
                <div class="card__actions">
                    <a class="btn btn--ghost" href="notes.html?id=${note.id}">View</a>
                    <a class="btn btn--primary" href="${fileUrl}" target="_blank" rel="noopener">Download</a>
                </div>
            </div>
        </article>
    `;
}

function escapeHtml(str){
    return String(str).replace(/[&<>"] /g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',' ':' ' }[s]));
}

loadFeatured();

function demoFeatured(){
    return [
        { id:'demo-1', title:'Data Structures Handbook', subject:'Data Structures', uploaderName:'Demo User', fileUrl:'#' },
        { id:'demo-2', title:'Algorithms Quick Ref', subject:'Algorithms', uploaderName:'Demo User', fileUrl:'#' },
        { id:'demo-3', title:'OS Cheatsheet', subject:'Operating Systems', uploaderName:'Demo User', fileUrl:'#' }
    ];
}


