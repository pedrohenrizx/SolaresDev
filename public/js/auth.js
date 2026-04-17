import { app } from './firebase-config.js';
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Handle login button click
const loginButton = document.getElementById('loginButton');
if (loginButton) {
    loginButton.addEventListener('click', () => {
        signInWithPopup(auth, provider)
            .then((result) => {
                // User is signed in
                window.location.href = '/dashboard';
            })
            .catch((error) => {
                console.error("Login failed:", error);
                alert("Falha no login: " + error.message);
            });
    });
}

// Handle logout button click
const logoutButton = document.getElementById('logoutButton');
if (logoutButton) {
    logoutButton.addEventListener('click', () => {
        signOut(auth).then(() => {
            window.location.href = '/';
        }).catch((error) => {
            console.error("Logout failed:", error);
        });
    });
}

// Observe auth state changes
onAuthStateChanged(auth, (user) => {
    const isLoginPage = window.location.pathname === '/' || window.location.pathname === '/index.html';

    if (user) {
        // User is signed in
        if (isLoginPage) {
            window.location.href = '/dashboard'; // Redirect logged-in users away from login page
        }

        // Update profile page details if on the profile page
        if (window.location.pathname === '/profile') {
            document.getElementById('userName').innerText = user.displayName || "Usuário";
            document.getElementById('userEmail').innerText = user.email || "Sem email";
            if (user.photoURL) {
                document.getElementById('userAvatar').src = user.photoURL;
            }
        }
    } else {
        // User is signed out
        if (!isLoginPage) {
            window.location.href = '/'; // Redirect unauthenticated users to login page
        }
    }
});
