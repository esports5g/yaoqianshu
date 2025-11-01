

(function(){
  const DICT = {
  "ja": {
    "code": "認証コード","title_login": "ログイン",
    "account_or_email": "アカウント",
    "password": "パスワード(Password)",
    "remember": "ログイン情報を記憶",
    "login": "ログイン",
    "signup": "登録",
    "forgot_pwd": "パスワードをお忘れの場合",
    "forgot_acc": "アカウントを忘れた場合",
    "no_account": "アカウントをお持ちでない方",
    "title_signup": "会員登録",
    "account": "アカウント(Account)",
    "family": "氏名(Family name)",
    "kana": "フリガナ(Furigana)",
    "birthday": "生年月日(Birthday)",
    "gender": "性別(Gender)",
    "male": "男(Male)",
    "female": "女(Female)",
    "other": "その他(Other)",
    "zip": "郵便番号(Postal code)",
    "address": "ご住所(Address)",
    "phone": "電話番号(Phone number)",
    "email": "メールアドレス(Email)",
    "email_confirm": "メールアドレス再入力(Email)",
    "auto_addr": "住所自動入力",
    "to_login": "ログインに行く",
    "msg_need": "必須項目を入力してください",
    "msg_email": "メールの形式が正しくありません",
    "msg_email2": "メールが一致しません",
    "msg_phone": "日本の携帯番号を入力してください",
    "zip_tip": "7桁の郵便番号を入力してください",
    "ok": "登録しました",
    "lookup_acc": "アカウント検索",
    "pwd_recover": "パスワード再設定",
    "method": "方法",
    "by_email": "メールで受け取る",
    "by_sms": "SMSで受け取る",
    "acct_input": "アカウントまたはメールアドレス",
    "send_code": "認証コード送信",
    "verify": "認証",
    "sent": "送信しました",
    "check_inputs": "入力内容を確認してください",
    "email_invalid": "メール形式が正しくありません",
    "jp_phone_tip": "日本の携帯番号を入力してください",
    "returned": "戻る",
    "optional": "任意",
    "send_info": "アカウント情報を送信",
    "sent_mail": "メールを送信しました",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "OK": "OK",
    "div": ""

},
  "en": {
    "code": "Verification code","title_login": "LOGIN",
    "account_or_email": "Account",
    "password": "Password",
    "remember": "Remember me",
    "login": "Login",
    "signup": "Sign up",
    "forgot_pwd": "Forgot password",
    "forgot_acc": "Forgot account",
    "title_signup": "SIGN UP",
    "account": "Account",
    "family": "Family name",
    "kana": "Furigana",
    "birthday": "Birthday",
    "gender": "Gender",
    "male": "Male",
    "female": "Female",
    "other": "Other",
    "zip": "Postal code",
    "address": "Address",
    "phone": "Phone number",
    "email": "Email",
    "email_confirm": "Email (Confirm)",
    "auto_addr": "Auto Fill Address",
    "to_login": "Go to Login",
    "msg_need": "Please fill all required fields",
    "msg_email": "Invalid email format",
    "msg_email2": "Emails do not match",
    "msg_phone": "Enter a Japanese mobile number",
    "zip_tip": "Enter 7-digit postal code",
    "ok": "Registered",
    "lookup_acc": "Lookup Account",
    "pwd_recover": "Reset Password",
    "method": "Method",
    "by_email": "By email",
    "by_sms": "By SMS",
    "acct_input": "Account or email",
    "send_code": "Send code",
    "verify": "Verify",
    "sent": "Sent",
    "check_inputs": "Please check your inputs",
    "email_invalid": "Invalid email format",
    "jp_phone_tip": "Enter a Japanese mobile number",
    "returned": "Back",
    "optional": "(optional)",
    "send_info": "Send account info",
    "sent_mail": "Email sent",
    "privacy": "Privacy Policy",
    "terms": "Terms of Service",
    "OK": "OK",
    "div": ""

}
};
  const KEY = 'ec_lang';
  function t(key, lang){ 
    const d = DICT[lang] || DICT.ja || {}
    return (d && d[key]) || key; 
  }
  function apply(lang){
    document.querySelectorAll("[data-i18n]").forEach(el=>{
      const k = el.getAttribute("data-i18n");
      el.textContent = t(k, lang);
    });
    document.querySelectorAll("[data-ph]").forEach(el=>{
      const k = el.getAttribute("data-ph");
      const val = t(k, lang);
      if(el.placeholder!==undefined) el.placeholder = val;
      if(el.getAttribute('placeholder')!==null) el.setAttribute('placeholder', val);
    });
    var txt=document.getElementById('langText');
    if(txt) txt.textContent = (lang==='ja'?'EN':'日本語');
    document.documentElement.setAttribute('lang', lang);
  }
  
  
  window.getLang = function(){ return localStorage.getItem(KEY) || document.documentElement.getAttribute('lang') || 'ja'; };
  window.t = function(key){ const lang = window.getLang(); const d = DICT[lang] || DICT.ja || {}; return (d && d[key]) || key; };
  window.setLang = function(lang){ 
    if(!/^ja|en$/.test(lang)) lang='ja';
    localStorage.setItem(KEY, lang);
    document.documentElement.setAttribute('lang', lang);
    apply(lang);
    var sw = document.getElementById('langText');
    if(sw){ sw.textContent = (lang==='ja' ? 'EN' : '日本語'); }
  };

  document.addEventListener('DOMContentLoaded', function(){
    let lang = localStorage.getItem(KEY) || document.documentElement.getAttribute('lang') || 'ja';
    if(!/^ja|en$/.test(lang)) lang='ja';
    localStorage.setItem(KEY, lang);
    window.setLang(lang);
    const btn=document.getElementById('langBtn');
    if(btn) btn.onclick=function(){
      lang = (lang==='ja'?'en':'ja');
      localStorage.setItem(KEY, lang);
      window.setLang(lang);
    };
  });
})();
