/*
 * Configuração do projeto Firebase "gig-booking-b3dbe".
 *
 * Estas chaves são públicas por natureza — o Firebase é desenhado para
 * que este arquivo fique visível no código do site. A segurança real
 * do sistema está nas "Firestore Security Rules" (configuradas no
 * painel do Firebase) e na senha de cada usuário, não neste arquivo.
 */
const firebaseConfig = {
  apiKey: "AIzaSyD_KnE0-cePqS-NmlgOKgcJoYUwIoKFT7E",
  authDomain: "gig-booking-b3dbe.firebaseapp.com",
  projectId: "gig-booking-b3dbe",
  storageBucket: "gig-booking-b3dbe.firebasestorage.app",
  messagingSenderId: "47485616036",
  appId: "1:47485616036:web:9616df895a21c786264b31"
};

firebase.initializeApp(firebaseConfig);
