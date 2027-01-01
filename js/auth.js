(function(){
  const USERS_KEY='nazaha_users_v1';
  const SESSION_KEY='nazaha_session_v1';
  const defaults=[
    {id:'u-admin',username:'admin',password:'1234',name:'مدير النظام',role:'admin',active:true},
    {id:'u-user',username:'user',password:'1234',name:'مستخدم تجريبي',role:'user',active:true}
  ];
  try { if(!localStorage.getItem(USERS_KEY)) localStorage.setItem(USERS_KEY,JSON.stringify(defaults)); } catch(e){}
  const form=document.getElementById('loginForm');
  const message=document.getElementById('loginMessage');
  document.getElementById('year').textContent=new Date().getFullYear();
  if(localStorage.getItem(SESSION_KEY)){ location.replace('dashboard.html'); return; }
  form.addEventListener('submit',function(e){
    e.preventDefault();
    const username=document.getElementById('username').value.trim();
    const password=document.getElementById('password').value;
    let users=[];
    try{users=JSON.parse(localStorage.getItem(USERS_KEY)||'[]')}catch(err){}
    const user=users.find(u=>u.username===username&&u.password===password&&u.active!==false);
    if(!user){message.textContent='بيانات الدخول غير صحيحة أو أن الحساب موقوف.';return;}
    localStorage.setItem(SESSION_KEY,JSON.stringify({id:user.id,username:user.username,name:user.name,role:user.role,loginAt:new Date().toISOString()}));
    location.href='dashboard.html';
  });
})();
