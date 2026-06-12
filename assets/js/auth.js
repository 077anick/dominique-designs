import { auth } from './firebase-config.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  updateProfile
} from 'https://www.gstatic.com/firebasejs/9.24.0/firebase-auth.js';

const loginForm = document.getElementById('login-form');
const resetForm = document.getElementById('reset-form');
const signupForm = document.getElementById('signup-form');
const loginMessage = document.getElementById('login-message');
const resetMessage = document.getElementById('reset-message');
const signupMessage = document.getElementById('signup-message');
const showReset = document.getElementById('show-reset');
const hideReset = document.getElementById('hide-reset');

const toggleReset = (show) => {
  if (!show) {
    resetForm.classList.add('form-hidden');
    loginForm.classList.remove('form-hidden');
    loginMessage.textContent = '';
  } else {
    resetForm.classList.remove('form-hidden');
    loginForm.classList.add('form-hidden');
    resetMessage.textContent = '';
  }
};

if (showReset) {
  showReset.addEventListener('click', () => toggleReset(true));
}

if (hideReset) {
  hideReset.addEventListener('click', () => toggleReset(false));
}

if (signupForm) {
  signupForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    signupMessage.textContent = '';
    signupMessage.className = 'form-message';

    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm').value;

    if (!name || !email || !password || !confirmPassword) {
      signupMessage.textContent = 'Please fill in all fields.';
      signupMessage.classList.add('error');
      return;
    }

    if (password !== confirmPassword) {
      signupMessage.textContent = 'Passwords do not match.';
      signupMessage.classList.add('error');
      return;
    }

    if (password.length < 8) {
      signupMessage.textContent = 'Use at least 8 characters for your password.';
      signupMessage.classList.add('error');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      signupMessage.textContent = 'Account created successfully. Redirecting to dashboard...';
      signupMessage.classList.add('success');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1500);
    } catch (error) {
      signupMessage.textContent = error.message;
      signupMessage.classList.add('error');
    }
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    loginMessage.textContent = '';
    loginMessage.className = 'form-message';

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const remember = document.getElementById('remember-me').checked;

    if (!email || !password) {
      loginMessage.textContent = 'Email and password are required.';
      loginMessage.classList.add('error');
      return;
    }

    try {
      const persistence = remember ? browserLocalPersistence : browserSessionPersistence;
      await setPersistence(auth, persistence);
      await signInWithEmailAndPassword(auth, email, password);
      loginMessage.textContent = 'Login successful. Redirecting...';
      loginMessage.classList.add('success');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1200);
    } catch (error) {
      loginMessage.textContent = error.message;
      loginMessage.classList.add('error');
    }
  });
}

if (resetForm) {
  resetForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    resetMessage.textContent = '';
    resetMessage.className = 'form-message';

    const email = document.getElementById('reset-email').value.trim();
    if (!email) {
      resetMessage.textContent = 'Please enter your email address.';
      resetMessage.classList.add('error');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      resetMessage.textContent = 'Password reset email sent. Check your inbox.';
      resetMessage.classList.add('success');
    } catch (error) {
      resetMessage.textContent = error.message;
      resetMessage.classList.add('error');
    }
  });
}

const signOutBtn = document.getElementById('sign-out-btn');
if (signOutBtn) {
  signOutBtn.addEventListener('click', async () => {
    await signOut(auth);
    window.location.href = 'login.html';
  });
}
