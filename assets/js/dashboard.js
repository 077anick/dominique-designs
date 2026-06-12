import { auth } from './firebase-config.js';
import { onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/9.24.0/firebase-auth.js';

onAuthStateChanged(auth, (user) => {
  if (user) {
    document.getElementById('user-name').textContent = user.displayName || 'Designer';
    document.getElementById('profile-name').textContent = user.displayName || 'Designer';
    document.getElementById('profile-email').textContent = user.email;
    document.getElementById('profile-created').textContent = new Date(user.metadata.creationTime).toLocaleDateString();
  } else {
    window.location.href = 'login.html';
  }
});

const signOutBtn = document.getElementById('sign-out-btn');
if (signOutBtn) {
  signOutBtn.addEventListener('click', async () => {
    await signOut(auth);
    window.location.href = 'login.html';
  });
}
