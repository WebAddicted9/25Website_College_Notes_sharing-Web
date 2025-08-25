import { requireAuth, auth, signOut, db, collection, query, where, getDocs, doc, deleteDoc, storage, ref, deleteObject } from './firebase.js';
import { getSubjectImage } from './images.js';

const userMeta = document.getElementById('user-meta');
const grid = document.getElementById('my-notes-grid');
const logoutBtn = document.getElementById('logout');

async function init(){
    const user = await requireAuth();
    userMeta.textContent = `${user.displayName || ''} ${user.email ? '• '+user.email : ''}`.trim();
    await loadMyNotes(user.uid);
}

async function loadMyNotes(uid){
    grid.innerHTML = '';
    const q = query(collection(db,'notes'), where('uploaderId','==',uid));
    const snap = await getDocs(q);
    const items = [];
    snap.forEach(d=>items.push({ id:d.id, ...d.data() }));
    if(items.length===0){
        grid.innerHTML = `<div class="hint">You have not uploaded any notes yet.</div>`;
        return;
    }
    grid.innerHTML = items.map(n=>card(n)).join('');
    wireActions();
}

function card(note){
    const t = escape(note.title||'Untitled');
    const s = escape(note.subject||'');
    const url = note.fileUrl||'#';
    const img = note.thumbnailUrl || getSubjectImage(s);
    return `
        <article class="card" data-id="${note.id}" data-path="${note.filePath||''}">
            <div class="card__media"><img src="${img}" alt="${s} notes" loading="lazy"></div>
            <div class="card__body">
                <h3 class="card__title">${t}</h3>
                <div class="card__meta">${s}</div>
                <div class="card__actions">
                    <a class="btn btn--ghost" href="${url}" target="_blank">Open</a>
                    <button class="btn btn--secondary edit">Edit</button>
                    <button class="btn btn--primary delete">Delete</button>
                </div>
            </div>
        </article>
    `;
}

function wireActions(){
    document.querySelectorAll('.card .delete').forEach(btn=>{
        btn.addEventListener('click', async (e)=>{
            const card = e.currentTarget.closest('.card');
            const id = card.getAttribute('data-id');
            const fp = card.getAttribute('data-path');
            if(!confirm('Delete this note?')) return;
            try{
                await deleteDoc(doc(db,'notes',id));
                if(fp){
                    await deleteObject(ref(storage, fp));
                }
                card.remove();
            }catch(err){
                alert('Failed to delete.');
                // eslint-disable-next-line no-console
                console.error(err);
            }
        });
    });
    document.querySelectorAll('.card .edit').forEach(btn=>{
        btn.addEventListener('click', async (e)=>{
            const card = e.currentTarget.closest('.card');
            const id = card.getAttribute('data-id');
            const newTitle = prompt('New title');
            if(!newTitle) return;
            try{
                await import('./firebase.js').then(({updateDoc, doc})=>updateDoc(doc(db,'notes',id),{ title: newTitle }));
                card.querySelector('.card__title').textContent = newTitle;
            }catch(err){
                alert('Failed to update.');
                // eslint-disable-next-line no-console
                console.error(err);
            }
        });
    });
}

logoutBtn.addEventListener('click', async ()=>{
    await signOut(auth);
    window.location.href = 'index.html';
});

function escape(str){
    return String(str).replace(/[&<>\"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
}

init();


