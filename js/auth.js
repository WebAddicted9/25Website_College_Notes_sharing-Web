import { auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from './firebase.js';

const loginForm = document.getElementById('login-form');
const loginMsg = document.getElementById('login-msg');
const signupForm = document.getElementById('signup-form');
const signupMsg = document.getElementById('signup-msg');

loginForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    loginMsg.textContent = '';
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    try{
        await signInWithEmailAndPassword(auth, email, password);
        loginMsg.textContent = 'Logged in successfully. Redirecting…';
        setTimeout(()=>{ window.location.href = 'profile.html'; }, 700);
    }catch(err){
        loginMsg.textContent = 'Login failed. Check your credentials.';
        loginMsg.className = 'error';
        // eslint-disable-next-line no-console
        console.error(err);
    }
});

signupForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    signupMsg.textContent = '';
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    try{
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(cred.user, { displayName: name });
        signupMsg.textContent = 'Account created. Redirecting…';
        setTimeout(()=>{ window.location.href = 'profile.html'; }, 700);
    }catch(err){
        signupMsg.textContent = 'Signup failed. Try a different email.';
        signupMsg.className = 'error';
        // eslint-disable-next-line no-console
        console.error(err);
    }
});


