const $=s=>document.querySelector(s),main=$('#main'),PHONE='919899635616';
const src=k=>`./images/${k}.jpg`;
const img=(k,cls='')=>`<img class="${cls}" src="${src(k)}" alt="${PHOTOS[k][1]}">`;
const tabs=(list,on)=>`<div class="tabs" role="tablist">${list.map(t=>`<button role="tab" data-tab="${t}" aria-selected="${t===on}">${t}</button>`).join('')}</div>`;
const card=c=>`<a class="course" href="#course/${c.id}" style="--c:${GROUPS[c.group]}">${img(c.photo)}<div><small>${c.group}</small><h3>${c.name}</h3><span>${c.dur}*</span><span>${c.elig}</span><em>View details</em></div></a>`;
const banner=(k,title,text)=>`<section class="banner" style="background-image:linear-gradient(90deg,rgba(16,33,77,.94),rgba(16,33,77,.62) 55%,rgba(91,42,145,.25)),url('${src(k)}')"><div class="wrap"><h1>${title}</h1><p>${text}</p></div></section>`;
const strip=(keys)=>`<div class="strip">${keys.map(k=>`<button data-photo="${k}">${img(k)}<span>${PHOTOS[k][1]}</span></button>`).join('')}</div>`;
const cta=()=>`<div class="cta"><div><h2>Have a question about admission?</h2><p>Talk to Amit Kumar, Director: +91 98996 35616</p></div><div class="actions"><a class="btn gold" href="#enquire">Send an enquiry</a><a class="btn ghost" href="tel:+${PHONE}">Call now</a></div></div>`;
const talk=()=>`<aside class="talk"><h3>Talk to us</h3><p>Ask about eligibility, documents and approval status.</p><a class="btn gold" href="#enquire">Send an enquiry</a><a class="btn ghost" href="tel:+${PHONE}">+91 98996 35616</a></aside>`;
const STEPS=[['Classroom','Anatomy, physiology, microbiology and the core subjects of each programme.','lecture'],['Skill laboratory','Practice on models and equipment before patient contact.','nursing-lab'],['Hospital postings','Proposed supervised rotations: medicine, surgery, obstetrics, paediatrics, ICU, emergency, laboratory and radiology.','paediatric'],['Internship and career','Internship where the programme requires it, then employment or higher study.','library']];
const steps=list=>`<ol class="steps">${list.map(s=>`<li>${img(s[2])}<div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('')}</ol>`;
const gallery=keys=>`<div class="gallery">${keys.map(k=>`<button data-photo="${k}">${img(k)}${PHOTOS[k][1]}</button>`).join('')}</div>`;
const ul=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const NOTE='<p class="note">* Indicative duration and eligibility. Final terms are as per the regulator and affiliating university. Programmes are proposed and subject to approval.</p>';
let tabState={},finder={group:'All',elig:'All'};

function enquiryForm(sel=''){return `<form class="enq" novalidate>
<label>Student name<input name="name" autocomplete="name" required></label>
<label>Mobile number<input name="phone" type="tel" inputmode="numeric" autocomplete="tel" required></label>
<label>Course<select name="course"><option value="Not decided yet">Not decided yet</option>${COURSES.map(c=>`<option ${c.id===sel?'selected':''}>${c.name}</option>`).join('')}</select></label>
<label>Class 12 stream<select name="stream"><option>PCB</option><option>PCM</option><option>Arts</option><option>Commerce</option><option>Appearing this year</option></select></label>
<label class="full">Your question (optional)<textarea name="q" rows="2"></textarea></label>
<div class="full actions"><button class="btn">Send on WhatsApp</button><a class="btn ghost" href="tel:+${PHONE}">Call the director</a></div>
<p class="full msg" aria-live="polite"></p></form>`}

const VIEWS={
home:()=>`<section class="hero">
<div class="slides">${['campus','entrance','library','computer'].map((k,i)=>`<img class="${i?'':'on'}" src="${src(k)}" alt="${PHOTOS[k][1]}">`).join('')}</div>
<div class="wrap hero-in"><div class="hero-text">
<h1>JSR Global Institute of Nursing and Paramedical Sciences</h1>
<p>Nine proposed programmes in nursing and allied healthcare at Jamunwala, Dehradun. An institute of JSR Devbhoomi Shiksha Trust.</p>
<div class="actions"><a class="btn gold" href="#courses">See all courses</a><a class="btn ghost" href="#enquire">Ask about admission</a></div></div>
<div class="finder"><h2>Find your course</h2><form id="finder">
<label>Area<select name="group"><option>All</option>${Object.keys(GROUPS).map(g=>`<option>${g}</option>`).join('')}</select></label>
<label>Your Class 12<select name="elig"><option value="All">Science (PCB)</option><option value="any">Other stream</option></select></label>
<button class="btn">Show courses</button></form></div></div></section>
<div class="band"><div class="wrap"><a href="#courses"><b>9</b>proposed programmes</a><a href="#courses"><b>5</b>areas of healthcare</a><a href="#about/How students learn"><b>4</b>stages of training</a><a href="#campus"><b>Campus</b>labs, library and lawns</a></div></div>
<div class="wrap view"><div class="head"><h2>Study areas</h2><a href="#courses">All nine courses</a></div>
<div class="areas">${[['Nursing','paediatric','B.Sc. Nursing and GNM'],['Critical care','nursing-lab','Cardiac, dialysis, emergency'],['Surgical care','anatomy','Anaesthesia and OT'],['Therapy','spine','Physiotherapy (BPT)'],['Diagnostics','glassware','Laboratory and radiology']].map(x=>`<a href="#courses/${x[0]}" style="--c:${GROUPS[x[0]]}">${img(x[1])}<span><b>${x[0]}</b>${x[2]}</span></a>`).join('')}</div>
<div class="head"><h2>Life on campus</h2><a href="#campus">More photos</a></div>${strip(['entrance','courtyard','library','computer','ground'])}${cta()}</div>`,

about:(sub)=>{const list=['The institute','How students learn','Director'],on=list.includes(sub)?sub:list[0];
const body={'The institute':`<div class="split"><div class="card"><h2>Who we are</h2><p>JSR Global Institute of Nursing and Paramedical Sciences is an institute of JSR Devbhoomi Shiksha Trust at Jamunwala, Dehradun.</p><p>We aim to give quality academic and practical training in nursing and paramedical education. Study combines classroom teaching, skill and laboratory practice, and training as per Uttarakhand Government and regulatory norms.</p><h3>What the campus has</h3><ul class="ticks"><li>Classrooms with anatomical models</li><li>Skill and science laboratories</li><li>Computer laboratory</li><li>Library and reading hall</li><li>Open green grounds</li><li>Academic courtyard</li></ul><div class="actions"><a class="btn" href="#courses">See all courses</a><a class="btn ghost" href="#campus">View the campus</a></div></div><div class="mosaic">${['entrance','campus','courtyard'].map(k=>img(k)).join('')}</div></div>`,
'How students learn':`${steps(STEPS)}<p class="note">Clinical postings are subject to hospital tie-up and approval by the competent authorities. Students follow discipline, safety and patient-confidentiality rules.</p>`,
'Director':`<div class="split"><div class="card"><h2>Amit Kumar, Director</h2><p>For questions about the institute, its programmes and admissions, contact the director's office.</p><h3>You can ask about</h3><ul class="ticks"><li>Course choice and eligibility</li><li>Current approval status</li><li>Documents needed</li><li>Visiting the campus</li></ul><p><a href="tel:+${PHONE}">+91 98996 35616</a><br>Jamunwala, Dehradun, Uttarakhand</p><div class="actions"><a class="btn" href="#enquire">Send an enquiry</a></div></div><div class="mosaic">${['courtyard','entrance','corridor'].map(k=>img(k)).join('')}</div></div>`}[on];
return `${banner('campus','About the institute','Nursing and paramedical education in the foothills of Dehradun.')}<div class="wrap view">${tabs(list,on)}${body}${cta()}</div>`},

courses:(sub)=>{const list=['All',...Object.keys(GROUPS)],on=list.includes(sub)?sub:'All';
let shown=COURSES.filter(c=>on==='All'||c.group===on);
if(finder.elig==='any')shown=shown.filter(c=>c.id==='gnm');
const msg=finder.elig==='any'?`<p class="note">Going by the brochure, GNM is the programme open without PCB. <a href="#courses" data-reset>Show all courses</a></p>`:'';
return `${banner('science-lab','Courses','Choose a course to see eligibility, year-wise subjects, training and careers.')}<div class="wrap view">${tabs(list,on)}
${shown.length?`<div class="courses">${shown.map(card).join('')}${shown.length%3?talk():''}</div>`:`<p>No course in this area is open without PCB. <a href="#courses" data-reset>Show all courses</a></p>`}${msg}${NOTE}${shown.length<4?`<div class="head"><h2>Where you will train</h2></div>${strip(['nursing-lab','anatomy','science-lab','computer','library'])}`:''}${cta()}</div>`},

course:(id,tab)=>{const c=COURSES.find(x=>x.id===id)||COURSES[0],list=['Overview','Eligibility','Subjects by year','Training','Careers','Apply'],on=list.includes(tab)?tab:list[0];
const body={
'Overview':`<div class="split"><div class="card"><p>${c.about}</p><h3>Skills you will practise</h3><ul class="ticks">${c.skills.map(x=>`<li>${x}</li>`).join('')}</ul></div>${img(c.photo,'photo')}</div>`,
'Eligibility':`<div class="split"><div class="card"><table><tr><th>Requirement</th><th>Details</th></tr><tr><td>Qualification</td><td>${c.elig}</td></tr><tr><td>Duration</td><td>${c.dur}</td></tr><tr><td>Admission</td><td>As per the rules of the regulator, university and Uttarakhand Government for that year, including any entrance test</td></tr></table>${c.more?`<p class="note">${c.more}</p>`:''}</div><div class="card"><h3>Keep these documents ready</h3><ul class="ticks one">${['Class 10 and 12 mark sheets and certificates','Transfer and character certificates','Aadhaar card and passport-size photographs','Caste or domicile certificate, if you claim it','Medical fitness certificate'].map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`,
'Subjects by year':`<div class="years">${c.years.map(y=>`<div><h3>${y[0]}</h3>${ul(y[1])}</div>`).join('')}</div><p class="note">Indicative study plan. The affiliating university's approved syllabus will apply.</p>`,
'Training':`${steps([['Classroom',`Core subjects of ${c.name}.`,'lecture'],['Skill laboratory',c.skills.slice(0,2).join('. ')+'.',c.photo],['Hospital postings','Supervised postings in the departments linked to this course.','paediatric'],['Internship and career','Internship where required, then employment or higher study.','computer']])}<p class="note">Clinical postings are proposed and subject to hospital tie-up and approval.</p>`,
'Careers':`<div class="split"><div class="card"><h3>Where this course can lead</h3><div class="jobs">${c.careers.map(x=>`<span>${x}</span>`).join('')}</div><p>Jobs depend on completing the course, registration where the profession requires it, and employer selection.</p></div>${img(c.photo==='spine'?'anatomy':'computer','photo')}</div>`,
'Apply':enquiryForm(c.id)}[on];
const extra=['nursing-lab','anatomy','science-lab','computer','library','spine'].filter(k=>k!==c.photo).slice(0,5);
return `${banner(c.photo,c.name,c.about)}<div class="wrap view"><div class="detail"><aside class="side" aria-label="All courses"><h3>All courses</h3>${COURSES.map(x=>`<a href="#course/${x.id}" ${x.id===c.id?'aria-current="page"':''}>${x.name}</a>`).join('')}${talk()}</aside>
<div><label class="picker">Choose course<select id="picker">${COURSES.map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>${x.name}</option>`).join('')}</select></label>
<dl class="facts"><div><dt>Duration</dt><dd>${c.dur}*</dd></div><div><dt>Eligibility</dt><dd>${c.elig}*</dd></div><div><dt>Award</dt><dd>${c.type}</dd></div><div><dt>Status</dt><dd>Proposed</dd></div></dl>
${tabs(list,on)}<div class="panel">${body}</div>${NOTE}<div class="head"><h2>Facilities</h2><a href="#campus">More photos</a></div>${strip(extra)}</div></div></div>`},

campus:(sub)=>{const list=['Campus','Classrooms','Laboratories','Computer lab','Library'],on=list.includes(sub)?sub:'Campus';
const keys=Object.keys(PHOTOS).filter(k=>PHOTOS[k][0]===on);
return `${banner('ground','Campus and facilities','Select a photo to enlarge it.')}<div class="wrap view">${tabs(list,on)}<div class="gallery n${keys.length}">${keys.map(k=>`<button data-photo="${k}">${img(k)}<span>${PHOTOS[k][1]}</span></button>`).join('')}</div>${cta()}</div>`},

admissions:(sub)=>{const list=['How to apply','Eligibility chart','Questions'],on=list.includes(sub)?sub:list[0];
const body={'How to apply':`${steps([['Enquire','Call or send the enquiry form with your course choice.','entrance'],['Check eligibility','Confirm Class 12 subjects, marks, age and any entrance test for that year.','library'],['Submit documents','Mark sheets, certificates, ID proof and photographs.','computer'],['Confirm admission','Admission is given once the programme is approved and you meet its rules.','campus']])}<div class="split even"><div class="card"><h3>Keep these documents ready</h3><ul class="ticks"><li>Class 10 and 12 mark sheets</li><li>Transfer certificate</li><li>Character certificate</li><li>Aadhaar card</li><li>Passport-size photographs</li><li>Medical fitness certificate</li></ul></div>${enquiryForm()}</div>`,
'Eligibility chart':`<div class="card" style="overflow-x:auto"><table><tr><th>Course</th><th>Duration*</th><th>Eligibility*</th></tr>${COURSES.map(c=>`<tr><td><a href="#course/${c.id}">${c.name}</a></td><td>${c.dur}</td><td>${c.elig}</td></tr>`).join('')}</table></div>${NOTE}`,
'Questions':`<div class="split"><div class="card">${[['Are the programmes approved?','The nine programmes are proposed and are subject to approval by the competent authorities. Please ask for the current approval status before paying any fee.'],['What are the fees?','Fees are not published yet. Contact the director for current information.'],['Where will clinical training take place?','Hospital postings are proposed and subject to hospital tie-up and approval.'],['Is NEET needed?','Rules differ by course and year. NCAHP has announced NEET-UG for some allied courses, including physiotherapy and dialysis. Check the current notification.']].map((q,i)=>`<details ${i<2?'open':''}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div><div class="mosaic">${['library','campus','computer'].map(k=>img(k)).join('')}</div></div>`}[on];
return `${banner('entrance','Admissions','How to apply, who can apply and common questions.')}<div class="wrap view">${tabs(list,on)}${body}${cta()}</div>`},

enquire:()=>`${banner('courtyard','Admission enquiry','Fill this in and it opens WhatsApp with your message ready to send.')}<div class="wrap view"><div class="split">${enquiryForm()}<div class="mosaic">${['entrance','library','computer'].map(k=>img(k)).join('')}</div></div></div>`,

contact:()=>`${banner('entrance','Contact us','Jamunwala, Dehradun, Uttarakhand')}<div class="wrap view"><div class="info"><div><small>Director</small><b>Amit Kumar</b></div><div><small>Phone</small><b><a href="tel:+${PHONE}">+91 98996 35616</a></b></div><div><small>Address</small><b>Jamunwala, Dehradun</b></div></div><div class="split even"><iframe class="map" title="Map of Jamunwala, Dehradun" loading="lazy" src="https://www.google.com/maps?q=Jamunwala,+Dehradun,+Uttarakhand&output=embed"></iframe>${enquiryForm()}</div><div class="actions" style="margin-top:14px"><a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Jamunwala,+Dehradun">Open in Google Maps</a></div></div>`
};
let route='home';
function render(focus){
  const [page,a,b]=route.split('/').map(decodeURIComponent);
  const name=VIEWS[page]?page:'home';
  main.innerHTML=VIEWS[name](a,b);
  document.querySelectorAll('nav a:not(.btn)').forEach(l=>{const h=l.getAttribute('href').slice(1);(h===name||(h==='courses'&&name==='course'))?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current')});
  $('#nav').classList.remove('open');$('.menu-btn').setAttribute('aria-expanded','false');
  if(focus){window.scrollTo(0,0);main.focus({preventScroll:true})}
}
function go(r,replace,keep){route=r;try{history[replace?'replaceState':'pushState'](null,'','#'+r)}catch(e){}render(!keep)}
addEventListener('popstate',()=>{route=decodeURIComponent(location.hash.slice(1))||'home';render(true)});

document.addEventListener('click',e=>{
  const skip=e.target.closest('[data-skip]');if(skip){e.preventDefault();main.focus();return}
  const a=e.target.closest('a[href^="#"]');
  if(a){e.preventDefault();if(a.hasAttribute('data-reset')||a.closest('nav,.side'))finder={group:'All',elig:'All'};go(a.getAttribute('href').slice(1));return}
  const t=e.target.closest('[data-tab]');
  if(t){const p=route.split('/'),base=p[0]==='course'?`course/${p[1]||COURSES[0].id}`:p[0];go(`${base}/${t.dataset.tab}`,true,true);main.querySelector(`[data-tab="${t.dataset.tab}"]`)?.focus({preventScroll:true});return}
  const ph=e.target.closest('[data-photo]');if(ph){openPhoto([...main.querySelectorAll('[data-photo]')].map(x=>x.dataset.photo),ph.dataset.photo);return}
  const lb=e.target.closest('[data-lb]');if(lb){const d=+lb.dataset.lb;d?showPhoto(pos+d):$('#lightbox').close()}
});
let set=[],pos=0;
function openPhoto(keys,k){set=keys;showPhoto(keys.indexOf(k));$('#lightbox').showModal()}
function showPhoto(i){pos=(i+set.length)%set.length;const d=$('#lightbox'),k=set[pos];d.querySelector('img').src=main.querySelector(`[data-photo="${k}"] img`).src;d.querySelector('img').alt=PHOTOS[k][1];d.querySelector('p').textContent=PHOTOS[k][1]}
$('.menu-btn').onclick=e=>{const o=$('#nav').classList.toggle('open');e.target.setAttribute('aria-expanded',o)};
document.addEventListener('change',e=>{if(e.target.id==='picker')go('course/'+e.target.value)});
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));
  if(f.id==='finder'){finder=d;go('courses/'+(d.elig==='any'?'All':d.group));return}
  const msg=f.querySelector('.msg'),digits=d.phone.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
  if(!d.name.trim()){msg.textContent='Enter the student name.';f.elements.name.focus();return}
  if(!/^[6-9]\d{9}$/.test(digits)){msg.textContent='Enter a 10-digit mobile number.';f.elements.phone.focus();return}
  const text=`Admission enquiry\nName: ${d.name.trim()}\nMobile: ${digits}\nCourse: ${d.course}\nClass 12: ${d.stream}${d.q.trim()?'\nQuestion: '+d.q.trim():''}`;
  const url=`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  window.open(url,'_blank');
  msg.innerHTML=`Press send in WhatsApp to deliver your enquiry. If it did not open, <a href="${url}" target="_blank" rel="noopener">open WhatsApp here</a>.`;
});
$('#yr').textContent=new Date().getFullYear();
route=decodeURIComponent(location.hash.slice(1))||'home';render(false);

if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{const s=[...document.querySelectorAll('.slides img')];if(!s.length)return;const i=s.findIndex(x=>x.classList.contains('on'));s[i].classList.remove('on');s[(i+1)%s.length].classList.add('on')},5000);
