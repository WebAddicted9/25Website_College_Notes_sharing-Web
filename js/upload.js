import { SUBJECTS } from './constants.js';
import { toTagArray } from './utils.js';
import { auth, requireAuth, db, storage, collection, addDoc, serverTimestamp, ref, uploadBytesResumable, getDownloadURL } from './firebase.js';

const subjectSelect = document.getElementById('subject');
subjectSelect.innerHTML = SUBJECTS.map(s=>`<option value="${s}">${s}</option>`).join('');

const form = document.getElementById('upload-form');
const progress = document.getElementById('progress');
const message = document.getElementById('upload-message');

requireAuth();

form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    message.textContent = '';
    const title = document.getElementById('title').value.trim();
    const subject = document.getElementById('subject').value;
    const description = document.getElementById('description').value.trim();
    const tagsCsv = document.getElementById('tags').value.trim();
    const fileInput = document.getElementById('file');
    const file = fileInput.files[0];

    if(!title || !subject || !description || !file){
        message.textContent = 'Please fill all required fields.';
        message.className = 'error';
        return;
    }
    if(file.size > 20*1024*1024){
        message.textContent = 'File too large (max 20MB).';
        message.className = 'error';
        return;
    }

    try{
        const user = auth.currentUser;
        const filePath = `notes/${user.uid}/${Date.now()}_${file.name}`;
        const storageRef = ref(storage, filePath);
        const task = uploadBytesResumable(storageRef, file);
        task.on('state_changed', (snap)=>{
            const pct = Math.round((snap.bytesTransferred / snap.totalBytes)*100);
            progress.textContent = `Uploading… ${pct}%`;
        });
        await task;
        const downloadUrl = await getDownloadURL(storageRef);
        const docRef = await addDoc(collection(db,'notes'), {
            title,
            subject,
            description,
            tags: toTagArray(tagsCsv),
            fileUrl: downloadUrl,
            filePath,
            uploaderId: user.uid,
            uploaderName: user.displayName || user.email,
            createdAt: serverTimestamp()
        });
        message.textContent = 'Upload successful! Redirecting to Notes…';
        message.className = '';
        setTimeout(()=>{ window.location.href = 'notes.html'; }, 900);
        form.reset();
        progress.textContent = '';
    }catch(err){
        message.textContent = 'Upload failed. Try again.';
        message.className = 'error';
        // eslint-disable-next-line no-console
        console.error(err);
    }
});


