const functions=require('firebase-functions');
const admin=require('firebase-admin');
admin.initializeApp();
exports.kakaoToken=functions.https.onCall(async(data)=>{
 const token=data&&data.accessToken;
 if(!token)throw new functions.https.HttpsError('invalid-argument','token required');
 const r=await fetch('https://kapi.kakao.com/v2/user/me',{headers:{Authorization:'Bearer '+token}});
 if(!r.ok)throw new functions.https.HttpsError('unauthenticated','kakao verify failed');
 const user=await r.json();
 const uid='kakao_'+user.id;
 const customToken=await admin.auth().createCustomToken(uid);
 return {customToken};
});
