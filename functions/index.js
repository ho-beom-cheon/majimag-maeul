const functions=require('firebase-functions');
const admin=require('firebase-admin');
admin.initializeApp();
exports.kakaoToken=functions.runWith({secrets:['KAKAO_CLIENT_SECRET']}).https.onCall(async(data)=>{try{
 let token=data&&data.accessToken;
 if(!token&&data&&data.code){
  const body=new URLSearchParams({grant_type:'authorization_code',
   client_id:'0594599008bb2d4357879aeb88bd6a21',
   redirect_uri:'https://ho-beom-cheon.github.io/majimag-maeul/',code:data.code,client_secret:process.env.KAKAO_CLIENT_SECRET});
  const tr=await fetch('https://kauth.kakao.com/oauth/token',
   {method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body});
  const tj=await tr.json();token=tj.access_token;if(!token)throw new functions.https.HttpsError('unauthenticated',JSON.stringify(tj));
 }
 if(!token)throw new functions.https.HttpsError('invalid-argument','token required');
 const r=await fetch('https://kapi.kakao.com/v2/user/me',{headers:{Authorization:'Bearer '+token}});
 if(!r.ok)throw new functions.https.HttpsError('unauthenticated','kakao verify failed');
 const user=await r.json();
 const customToken=await admin.auth().createCustomToken('kakao_'+user.id);
 return {customToken};
}catch(e){console.error(e);throw new functions.https.HttpsError('internal',String(e&&e.message||e))}});
