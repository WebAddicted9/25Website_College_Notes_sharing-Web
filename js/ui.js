import { auth, onAuthStateChanged, signOut } from './firebase.js';

function navLink(href, label, active){
    const isActive = active === label.toLowerCase();
    return `<a href="${href}" class="${isActive ? 'active' : ''}">${label}</a>`;
}

export function renderHeader(){
    const active = document.body.getAttribute('data-active') || '';
    const header = document.getElementById('app-header');
    if(!header) return;
    header.innerHTML = `
        <div class="nav">
            <div class="container nav__inner">
                <a class="brand" href="index.html" aria-label="NotesHub Home">
                    <span class="brand__dot"></span>
                    NotesHub
                </a>
                <nav class="menu" aria-label="Primary">
                    ${navLink('index.html','Home',active)}
                    ${navLink('notes.html','Notes',active)}
                    ${navLink('upload.html','Upload',active)}
                    ${navLink('categories.html','Categories',active)}
                    ${navLink('contact.html','Contact',active)}
                    <a id="profile-link" href="auth.html">Profile</a>
                </nav>
                <div class="hamburger">
                    <a class="btn btn--primary" href="#" id="open-menu">Menu</a>
                </div>
            </div>
        </div>
    `;

    // Auth-driven label for Profile/Login and attach logout in profile dropdown in future
    onAuthStateChanged(auth, user => {
        const profileLink = document.getElementById('profile-link');
        if(!profileLink) return;
        if(user){
            profileLink.textContent = 'Profile';
            profileLink.href = 'profile.html';
        } else {
            profileLink.textContent = 'Login / Signup';
            profileLink.href = 'auth.html';
        }
    });

    // mobile menu
    const openBtn = document.getElementById('open-menu');
    if(openBtn){
        openBtn.addEventListener('click', (e)=>{
            e.preventDefault();
            const overlay = document.createElement('div');
            overlay.className = 'mobile-menu';
            overlay.innerHTML = `
                <div class="mobile-menu__panel">
                    <div class="mobile-menu__header">
                        <div class="brand"><span class="brand__dot"></span>NotesHub</div>
                        <button class="btn btn--ghost" id="close-menu">Close</button>
                    </div>
                    <div class="mobile-menu__links">
                        ${navLink('index.html','Home',active)}
                        ${navLink('notes.html','Notes',active)}
                        ${navLink('upload.html','Upload',active)}
                        ${navLink('categories.html','Categories',active)}
                        ${navLink('contact.html','Contact',active)}
                        <a id="mobile-profile-link" href="auth.html">Profile</a>
                    </div>
                </div>`;
            document.body.appendChild(overlay);
            overlay.addEventListener('click', (evt)=>{
                if(evt.target === overlay){ overlay.remove(); }
            });
            overlay.querySelector('#close-menu').addEventListener('click', ()=> overlay.remove());
            // sync auth label
            const mobileProfile = overlay.querySelector('#mobile-profile-link');
            const user = auth.currentUser;
            if(user){
                mobileProfile.textContent = 'Profile';
                mobileProfile.href = 'profile.html';
            } else {
                mobileProfile.textContent = 'Login / Signup';
                mobileProfile.href = 'auth.html';
            }
        });
    }
}

export function renderFooter(){
    const footer = document.getElementById('app-footer');
    if(!footer) return;
    footer.innerHTML = `
        <div class="footer">
            <div class="container footer__inner">
                <div>
                    <a class="brand" href="index.html"><span class="brand__dot"></span>NotesHub</a>
                    <p class="hint">Smart, simple, and community-driven notes for BTech CSE.</p>
                </div>
                <div>
                    <h4>Quick Links</h4>
                    <div class="grid">
                        <a href="index.html">Home</a>
                        <a href="notes.html">Notes</a>
                        <a href="upload.html">Upload</a>
                        <a href="categories.html">Categories</a>
                        <a href="profile.html">Profile</a>
                        <a href="contact.html">Contact</a>
                    </div>
                </div>
                <div>
                    <h4>Follow</h4>
                    <div class="grid">
                        <a href="#" aria-label="Facebook">FB</a>
                        <a href="#" aria-label="Instagram">Instagram</a>
                        <a href="#" aria-label="LinkedIn">LinkedIn</a>
                        <a href="#" aria-label="Twitter">Twitter</a>
                    </div>
                </div>
                <div>
                    <h4>Newsletter</h4>
                    <form id="newsletter-form" class="form" aria-label="Newsletter form">
                        <input class="input" type="email" id="newsletter-email" placeholder="Your email" required />
                        <button class="btn btn--primary" type="submit">Subscribe</button>
                        <div class="hint" id="newsletter-hint">Get occasional updates. No spam.</div>
                    </form>
                </div>
            </div>
            <div class="footer__bottom">
                <div class="container">© WebAddicted.in 2025 – All Rights Reserved</div>
            </div>
        </div>
    `;
    // lazy-load newsletter handling
    import('./newsletter.js');
}

export function bootSharedUI(){
    renderHeader();
    renderFooter();
}

// Auto-boot
bootSharedUI();


