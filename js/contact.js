import { db, collection, addDoc, serverTimestamp } from './firebase.js';

const form = document.getElementById('contact-form');
const msg = document.getElementById('contact-msg');

form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    msg.textContent = '';
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const body = document.getElementById('message').value.trim();
    try{
        await addDoc(collection(db,'contacts'), { name, email, subject, message: body, createdAt: serverTimestamp() });
        msg.textContent = 'Thanks! Your message has been sent.';
        form.reset();
    }catch(err){
        msg.textContent = 'Failed to send message. Please try again later.';
        msg.className = 'error';
        // eslint-disable-next-line no-console
        console.error(err);
    }
});


