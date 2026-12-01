document.getElementById('year').textContent=new Date().getFullYear();
const joinButton=document.getElementById('join-button');
if(joinButton){joinButton.addEventListener('click',()=>joinButton.textContent='Sign-in and account creation require backend configuration');}
