// Basic interactive behavior - skeleton. Replace API calls with your own endpoints.
document.getElementById('openChat').addEventListener('click', ()=>{
  const w = document.getElementById('chatWidget');
  w.classList.remove('closed');
  w.setAttribute('aria-hidden','false');
});
document.getElementById('closeChat').addEventListener('click', ()=>{
  const w = document.getElementById('chatWidget');
  w.classList.add('closed');
  w.setAttribute('aria-hidden','true');
});
document.getElementById('sendBtn').addEventListener('click', sendMessage);
document.getElementById('chatInput').addEventListener('keydown', (e)=>{ if(e.key==='Enter') sendMessage(); });
function sendMessage(){
  const input = document.getElementById('chatInput');
  if(!input.value.trim()) return;
  appendMessage(input.value, 'user');
  // Placeholder: echo bot. Replace with fetch to your cloud NLP endpoint.
  setTimeout(()=> appendMessage('(placeholder answer) Replace this with your cloud AI response.', 'bot'), 800);
  input.value='';
}
function appendMessage(text, who){
  const div = document.createElement('div');
  div.className = 'message ' + (who==='bot' ? 'bot' : 'user');
  div.textContent = text;
  document.getElementById('chatBody').appendChild(div);
  document.getElementById('chatBody').scrollTop = document.getElementById('chatBody').scrollHeight;
}

// Login modal
const authModal = document.getElementById('authModal');
document.getElementById('loginBtn').addEventListener('click', ()=>{ authModal.setAttribute('aria-hidden','false'); });
document.getElementById('closeAuth').addEventListener('click', ()=>{ authModal.setAttribute('aria-hidden','true'); });

// Submit handlers - these currently store to localStorage. Replace with API calls.
document.getElementById('farmerForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const form = e.target;
  const data = {role:'farmer', name: form.name.value, phone: form.phone.value, location: form.location.value};
  // TODO: send to your registration API
  localStorage.setItem('sasyanex_user', JSON.stringify(data));
  alert('Registered (local only). Replace with real API call.');
  authModal.setAttribute('aria-hidden','true');
});
document.getElementById('helperForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const form = e.target;
  const data = {role:'helper', subtype: form.role.value, name: form.name.value, phone: form.phone.value};
  localStorage.setItem('sasyanex_user', JSON.stringify(data));
  alert('Registered (local only). Replace with real API call.');
  authModal.setAttribute('aria-hidden','true');
});

// Mic & Camera buttons - skeleton only
document.getElementById('micBtn').addEventListener('click', ()=>{
  alert('Voice input placeholder. Integrate Web Speech API or cloud STT and send audio to cloud NLP.');
});
document.getElementById('camBtn').addEventListener('click', ()=>{
  alert('Camera placeholder. Integrate getUserMedia + send image to vision API for pest/soil analysis.');
});
