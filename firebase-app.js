// Liga o aplicativo ao Firebase: login da Secretaria e banco de dados (Firestore).
import { firebaseConfig } from './config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { getFirestore, collection, doc, setDoc, updateDoc, deleteDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

const $ = s => document.querySelector(s);
const tela = $('#login');
if (String(firebaseConfig.apiKey).includes('COLE_AQUI')) {
  tela.style.display = 'flex';
  $('#lerr').innerHTML = '<div class="err">O arquivo config.js ainda não foi preenchido com os dados do Firebase. Veja o LEIAME.</div>';
  throw new Error('config.js não preenchido');
}
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const fs = getFirestore(app);

// Mesmo formato de banco que o aplicativo já usa: collection(c).doc(id).set/update/delete e onSnapshot
const ref = r => ({ id: r.id, set: d => setDoc(r, d), update: d => updateDoc(r, d), delete: () => deleteDoc(r) });
const banco = {
  collection: c => ({
    doc: id => ref(id ? doc(fs, c, id) : doc(collection(fs, c))),
    onSnapshot: (ok, erro) => onSnapshot(collection(fs, c), { includeMetadataChanges: true },
      s => ok({ docs: s.docs.map(d => ({ id: d.id, exists: true, data: () => d.data() })), metadata: { fromCache: s.metadata.fromCache } }),
      e => erro && erro({ code: e.code, message: e.message }))
  })
};

const msgs = { 'auth/invalid-credential': 'E-mail ou senha incorretos.', 'auth/too-many-requests': 'Muitas tentativas. Aguarde alguns minutos.', 'auth/invalid-email': 'E-mail inválido.', 'auth/network-request-failed': 'Sem conexão com a internet.' };
let iniciado = false;
onAuthStateChanged(auth, u => {
  if (u) { tela.style.display = 'none'; if (!iniciado) { iniciado = true; window.__dbOk(banco); } }
  else { if (iniciado) location.reload(); tela.style.display = 'flex'; setTimeout(() => $('#le').focus(), 50); }
});
$('#lf').addEventListener('submit', async e => {
  e.preventDefault(); $('#lerr').innerHTML = '';
  try { await signInWithEmailAndPassword(auth, $('#le').value.trim(), $('#ls').value); }
  catch (x) { $('#lerr').innerHTML = `<div class="err">${msgs[x.code] || 'Não foi possível entrar.'}</div>`; }
});
$('#lreset').addEventListener('click', async e => {
  e.preventDefault(); const em = $('#le').value.trim();
  if (!em) { $('#lerr').innerHTML = '<div class="err">Digite seu e-mail acima e clique de novo.</div>'; return; }
  try { await sendPasswordResetEmail(auth, em); $('#lerr').innerHTML = '<div class="okb">Enviamos um link para redefinir a senha.</div>'; }
  catch (x) { $('#lerr').innerHTML = `<div class="err">${msgs[x.code] || 'Não foi possível enviar o e-mail.'}</div>`; }
});
$('#sair').addEventListener('click', () => signOut(auth));
