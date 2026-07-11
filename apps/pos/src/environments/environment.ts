// Configuración de entorno de la PWA.
// La firebaseConfig NO es secreta (es un identificador público de cliente);
// la seguridad real va por Firebase Auth + reglas de Firestore.
export const environment = {
  production: false,
  firebase: {
    apiKey: 'AIzaSyARvnTtszOStMAfTDfdKXuwD7zDNhVvwLU',
    authDomain: 'minisuper-pos-ffb0a.firebaseapp.com',
    projectId: 'minisuper-pos-ffb0a',
    storageBucket: 'minisuper-pos-ffb0a.firebasestorage.app',
    messagingSenderId: '223847603476',
    appId: '1:223847603476:web:9d24a657ecba9d752e3601',
    measurementId: 'G-CWZCL9T2CZ',
  },
};
