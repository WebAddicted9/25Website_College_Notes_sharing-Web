import { db, collection, addDoc, serverTimestamp } from './firebase.js';

document.addEventListener('submit', async (e)=>{
    const form = e.target;
    if(form && form.id === 'newsletter-form'){
        e.preventDefault();
        const email = document.getElementById('newsletter-email').value.trim();
        const hint = document.getElementById('newsletter-hint');
        if(!email){ return; }
        try{
            await addDoc(collection(db,'newsletter_subscribers'), { email, createdAt: serverTimestamp() });
            hint.textContent = 'Subscribed! Check your inbox for a welcome email.';
            form.reset();
        }catch(err){
            hint.textContent = 'Subscription failed. Please try again later.';
            hint.className = 'error';
            // eslint-disable-next-line no-console
            console.error(err);
        }
    }
});


