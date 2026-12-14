import {auth, db} from './firebase-config.js';
import {onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js';
import {doc,getDocFromServer} from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js';
export async function requirePlayer(){
 await auth.authStateReady();
 const user=auth.currentUser;
 if(!user){location.replace('login-cloud-v1-6a.html');throw new Error('login-required');}
 onAuthStateChanged(auth,current=>{if(current?.uid!==user.uid){document.body.hidden=true;location.replace('login-cloud-v1-6a.html');}});
 const snap=await getDocFromServer(doc(db,'users',user.uid));
 const d=snap.data();
 if(!d || d.uid!==user.uid || auth.currentUser?.uid!==user.uid || ![d.totalExp,d.coins].every(n=>Number.isSafeInteger(n)&&n>=0)) throw new Error('invalid-player');
 return {username:user.displayName||user.email||'Player',exp:d.totalExp,coins:d.coins,level:Math.floor(d.totalExp/100)+1};
}
