const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

/* Free STHAVORA FAQ chatbot: predefined answers, no AI/API required. */
(() => {
 const launcher=document.getElementById('chat-launcher'), panel=document.getElementById('chat-panel');
 const close=document.getElementById('chat-close'), messages=document.getElementById('chat-messages');
 const form=document.getElementById('chat-form'), input=document.getElementById('chat-input');
 if(!launcher||!panel||!messages||!form||!input)return;
 const answers={
 services:'STHAVORA offers Architecture & Planning, Residential Construction, Renovation & Interiors, and Project Coordination. Tell us what kind of project you have in mind.',
 estimate:'Costs depend on project location, area, design, materials and scope. We do not provide a fixed price here. Share your requirements with our team for an estimate discussion.',
 process:'Our general process: understand your needs and site, plan the design, coordinate construction or renovation, then review the agreed work.',
 contact:'Call or WhatsApp STHAVORA at +91 91465 85218. You can also submit the enquiry form on this page.',
 projects:'The website gallery currently contains illustrative demo concepts, not verified completed projects. Contact our team to discuss your requirements.',
 location:'Please share your project location with our team on WhatsApp at +91 91465 85218 so they can confirm service availability.',
 greeting:'Hello! Welcome to STHAVORA. I can help with services, estimates, projects, our process and contacting the team.'
 };
 function add(text,kind){const b=document.createElement('div');b.className='chat-bubble '+kind;b.textContent=text;messages.appendChild(b);messages.scrollTop=messages.scrollHeight;}
 function reply(q){q=q.toLowerCase();if(/hello|hi|hey|good morning|good evening/.test(q))return answers.greeting;if(/service|architecture|construction|renovat|interior/.test(q))return answers.services;if(/cost|price|budget|estimate|rate|quote/.test(q))return answers.estimate;if(/process|how.*work|steps/.test(q))return answers.process;if(/project|portfolio|gallery|work sample/.test(q))return answers.projects;if(/where|location|area|city|site/.test(q))return answers.location;if(/contact|call|phone|whatsapp|number/.test(q))return answers.contact;return 'Thanks for your question. I am the STHAVORA basic assistant and can answer common questions about services, estimates, projects and our process. For detailed help, WhatsApp +91 91465 85218.';}
 function open(){panel.hidden=false;launcher.setAttribute('aria-expanded','true');input.focus();}
 function shut(){panel.hidden=true;launcher.setAttribute('aria-expanded','false');}
 launcher.addEventListener('click',()=>panel.hidden?open():shut());close.addEventListener('click',shut);
 document.querySelectorAll('[data-chat]').forEach(btn=>btn.addEventListener('click',()=>{const key=btn.getAttribute('data-chat');add(btn.textContent,'user');add(answers[key]||answers.greeting,'bot');}));
 form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q)return;add(q,'user');add(reply(q),'bot');input.value='';input.focus();});
})();

/* Subtle eye tracking: the mascot looks toward the pointer, with no external library. */
(() => {
 const eyes=document.querySelectorAll('.mascot-eyes');
 if(!eyes.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 document.addEventListener('pointermove',(event)=>{
   const x=(event.clientX/window.innerWidth-.5)*2.2;
   const y=(event.clientY/window.innerHeight-.5)*1.4;
   eyes.forEach(group=>{group.style.transform='translate('+Math.max(-1.4,Math.min(1.4,x))+'px,'+Math.max(-.8,Math.min(.8,y))+'px)';});
 },{passive:true});
})();
