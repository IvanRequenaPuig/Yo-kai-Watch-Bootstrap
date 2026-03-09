import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBKtRPbL_oHm4afOY2QpMBHYKNhe8ELSdo",
    authDomain: "yokaiwatch-f697b.firebaseapp.com",
    projectId: "yokaiwatch-f697b",
    storageBucket: "yokaiwatch-f697b.firebasestorage.app",
    messagingSenderId: "236280227730",
    appId: "1:236280227730:web:236011b8f23d7eabb1c34b",
    measurementId: "G-2GQ6KN6ZS9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.addEventListener('DOMContentLoaded', () => {
    const btnSwap = document.getElementById('btn-swap');
    const btnLogin = document.getElementById('btn-login');
    const authBox = document.getElementById('auth-box');
    const titulo = document.getElementById('form-title'); // Usamos el ID del H3
    const inputs = document.querySelectorAll('.signup-box input');

    const limpiarCampos = () => inputs.forEach(input => input.value = "");

    // --- LÓGICA DE INTERCAMBIO Y REGISTRO ---
    btnSwap.addEventListener('click', async () => {
        // MODO: Ir a la pantalla de registro
        if (!authBox.classList.contains('swapped')) {
            authBox.classList.add('swapped');
            titulo.innerText = "Registrarse";
            btnSwap.innerText = "Registrar ahora";
            if (btnLogin) btnLogin.classList.add('hidden');
            limpiarCampos();
        } 
        // MODO: Ejecutar el registro en Firebase
        else {
            const email = inputs[1].value.trim();
            const password = inputs[2].value.trim();

            if (!email || !password) {
                mostrarAlerta("Por favor, rellena email y contraseña", "error");
                return;
            }

            try {
                await createUserWithEmailAndPassword(auth, email, password);
                mostrarAlerta("¡Yokai registrado! Ya puedes loguearte", "success");
                
                // Volver al login automáticamente
                authBox.classList.remove('swapped');
                titulo.innerText = "Inicio Sesion";
                btnSwap.innerText = "Sign up";
                if (btnLogin) btnLogin.classList.remove('hidden');
                limpiarCampos();
            } catch (error) {
                manejarErrores(error.code);
            }
        }
    });

    // --- LÓGICA DE LOGIN ---
    if (btnLogin) {
        btnLogin.addEventListener('click', async (e) => {
            e.preventDefault();
            const email = inputs[1].value.trim();
            const password = inputs[2].value.trim();

            if (!email || !password) {
                mostrarAlerta("Faltan datos de acceso", "error");
                return;
            }

            try {
                await signInWithEmailAndPassword(auth, email, password);
                mostrarAlerta("¡Iniciado correctamente! Hola, Yokai", "success");
                // window.location.href = "index.html"; 
            } catch (error) {
                manejarErrores(error.code);
            }
        });
    }

    function mostrarAlerta(mensaje, tipo) {
        // Eliminar alertas previas para que no se amontonen
        const alertaPrevia = document.querySelector('.alert-yokai');
        if (alertaPrevia) alertaPrevia.remove();

        const alerta = document.createElement('div');
        alerta.className = `alert-yokai ${tipo}`;
        alerta.innerText = mensaje;
        document.body.appendChild(alerta);
        setTimeout(() => alerta.remove(), 4000);
    }

    function manejarErrores(code) {
        console.log("Error Firebase:", code);
        const errores = {
            'auth/email-already-in-use': "Este email ya está en uso.",
            'auth/weak-password': "La contraseña debe tener al menos 6 caracteres.",
            'auth/invalid-email': "El formato del email no es válido.",
            'auth/wrong-password': "Contraseña incorrecta.",
            'auth/user-not-found': "No se encontró el usuario.",
            'auth/invalid-credential': "Credenciales incorrectas."
        };
        mostrarAlerta(errores[code] || "Error en la conexión con Firebase", "error");
    }
});