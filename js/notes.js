import { db, collection, getDocs, query, where, orderBy, limit } from './firebase.js';
import { SUBJECTS } from './constants.js';
import { getQueryParam } from './utils.js';
import { getSubjectImage } from './images.js';

const grid = document.getElementById('notes-grid');
const subjectSelect = document.getElementById('filter-subject');
const searchInput = document.getElementById('search');

function populateSubjects(){
    subjectSelect.innerHTML = ['All Subjects', ...SUBJECTS].map(s=>{
        const value = s === 'All Subjects' ? '' : s;
        return `<option value="${value}">${s}</option>`;
    }).join('');
}

async function fetchNotes(subject){
    grid.innerHTML = '<div class="hint">Loading…</div>';
    try{
        // Avoid composite index requirement: skip orderBy when filtering by subject
        const baseQuery = subject ? query(collection(db,'notes'), where('subject','==',subject), limit(60))
                                  : query(collection(db,'notes'), orderBy('createdAt','desc'), limit(60));
        const snap = await getDocs(baseQuery);
        const notes = [];
        snap.forEach(d=>notes.push({ id:d.id, ...d.data() }));
        if(notes.length) return notes;
        return demoNotes(subject);
    }catch(err){
        // eslint-disable-next-line no-console
        console.warn('Falling back to demo notes:', err?.message || err);
        return demoNotes(subject);
    }
}

function renderNotes(list){
    if(list.length===0){
        grid.innerHTML = `<div class="hint">No notes found.</div>`;
        return;
    }
    grid.innerHTML = list.map(n=>card(n)).join('');
}

function card(note){
    const t = escape(note.title||'Untitled');
    const s = escape(note.subject||'');
    const u = escape(note.uploaderName||'');
    const url = note.fileUrl||'#';
    const img = note.thumbnailUrl || getSubjectImage(s);
    return `
        <article class="card">
            <div class="card__media"><img src="${img}" alt="${s} notes" loading="lazy"></div>
            <div class="card__body">
                <h3 class="card__title">${t}</h3>
                <div class="card__meta"><span>${s}</span><span>•</span><span>${u}</span></div>
                <div class="card__actions">
                    ${url !== '#' ? `<a class="btn btn--ghost" href="${url}" target="_blank" rel="noopener">Open</a>` : ''}
                    ${url !== '#' ? `<a class="btn btn--primary" href="${url}" target="_blank" rel="noopener">Download</a>` : `<a class="btn btn--primary" href="upload.html">Upload your notes</a>`}
                </div>
            </div>
        </article>
    `;
}

function escape(str){
    return String(str).replace(/[&<>\"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
}

function applySearchFilter(items, q){
    if(!q) return items;
    const term = q.toLowerCase();
    return items.filter(it=>
        (it.title||'').toLowerCase().includes(term) ||
        (Array.isArray(it.tags) ? it.tags.join(' ').toLowerCase().includes(term) : false)
    );
}

async function init(){
    populateSubjects();
    const initialSubject = getQueryParam('subject');
    if(initialSubject){
        subjectSelect.value = initialSubject;
    }
    let items = await fetchNotes(subjectSelect.value||'');
    renderNotes(items);

    subjectSelect.addEventListener('change', async ()=>{
        items = await fetchNotes(subjectSelect.value||'');
        renderNotes(applySearchFilter(items, searchInput.value));
    });
    searchInput.addEventListener('input', ()=>{
        renderNotes(applySearchFilter(items, searchInput.value));
    });
}

init();

function demoNotes(subject){
    const sample = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
    const base = [
        { title:'OS Cheatsheet', subject:'Operating Systems', uploaderName:'NotesHub Demo', fileUrl: sample },
        { title:'Algorithms Quick Ref', subject:'Algorithms', uploaderName:'NotesHub Demo', fileUrl: sample },
        { title:'DBMS ER Diagrams', subject:'Database Management Systems', uploaderName:'NotesHub Demo', fileUrl: sample },
        { title:'CN Protocols Summary', subject:'Computer Networks', uploaderName:'NotesHub Demo', fileUrl: sample },
        { title:'Data Structures Handbook', subject:'Data Structures', uploaderName:'NotesHub Demo', fileUrl: sample },
        { title:'Software Eng. Notes', subject:'Software Engineering', uploaderName:'NotesHub Demo', fileUrl: sample }
    ];
    return (subject ? base.filter(n => n.subject === subject) : base).map((n,i)=>({ id:`demo-${i}`, ...n }));
}


