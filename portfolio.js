'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const svg = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const safe = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const mast = $('.mast'), menu = $('.menu'), nav = $$('#navigation a');
const sections = nav.map(a=>$(a.hash));
function setMenu(open) {
  mast.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.onclick = () => setMenu(!mast.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && mast.classList.contains('open')){setMenu(false);menu.focus()}
});
mast.addEventListener('focusout',e=>{if(!mast.contains(e.relatedTarget)) setMenu(false)});
function navigation(){
  mast.classList.toggle('solid',scrollY>30);
  let now = sections.findLastIndex(s=>s.getBoundingClientRect().top<=mast.offsetHeight+64);
  if(scrollY+innerHeight >= document.documentElement.scrollHeight-3) now=sections.length-1;
  nav.forEach((a,i)=>i===now?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',navigation,{passive:true});
window.addEventListener('resize',()=>{navigation();if(innerWidth>900)setMenu(false)});
navigation();

const roleToggle=$('.toggle-roles');
const roles=$$('#roles details');
function updateRoleToggle(){
  roleToggle.textContent=roles.every(role=>role.open)?'Collapse all':'Expand all';
}
roleToggle.hidden=false;
roleToggle.addEventListener('click',()=>{
  const expand=roles.some(role=>!role.open);
  roles.forEach(role=>{role.open=expand});
  updateRoleToggle();
});
roles.forEach(role=>role.addEventListener('toggle',updateRoleToggle));
updateRoleToggle();

const cases = [
  {
    org:'Exdream Spirit · Program coordination', title:'CodeMonkey in Thai schools',
    brief:'Schools could reserve a license without a student ever signing in. The project team needed to see which classes were actually ready to start coding.',
    work:'I reconciled school sign-ups, DCC registrations and CodeMonkey activity reports in Google Sheets. I separated reservations from activations, flagged unmatched records and showed teachers how to confirm student access. When a verification outage interrupted onboarding, I coordinated revised deadlines and reminders.',
    dashboard:{
      description:'I prepared the dashboard data and kept it up to date. I worked with the developers to make sure the figures teachers saw matched the latest reports. I also suggested interface changes to help teachers with different levels of technical experience track their students’ progress.',
      url:'http://43.210.174.202/progress/'
    },
    result:'The nationwide program added 1,400+ licenses in its first 87 days. By December 2026, the cumulative count had risen from 557 to over 2,000 against a goal of 5,000. The dashboard helped the team identify which schools still needed support.'
  },
  {
    org:'BetterPitch · Corporate learning', title:'Training for working teams',
    brief:'Each client had a different task in mind, from presenting data to using AI in everyday work. I worked with the client to define the skill participants needed to practice.',
    work:'I wrote outlines, planned exercises with instructors and coordinated materials, enrollment and learner communications. For blended programs, I paired online lessons with interactive assessments and project work. After delivery I reviewed participation and learner feedback.',
    result:'I designed and launched 5+ programs in data storytelling, decision-making, business communication, AI for productivity and future skills. Across BetterPitch’s Teachable platform, I supported 1,285+ learners.',
    link:'#gallery', label:'View workshop photos'
  },
  {
    org:'FutureSkill · Instructional design', title:'Building 66+ online courses',
    brief:'A subject expert can explain a tool in depth. A learner also needs to know when to use it and how to judge the result.',
    work:'I worked with instructors to choose a practical task, organize the lessons around it and create assessments and class projects. For example, a data analysis sequence moved from preparing data to choosing a visualization and explaining the finding. I coordinated production handovers and checked the finished videos.',
    result:'Across my two FutureSkill roles I designed 66+ courses. The catalog includes AI agents, data analytics, digital marketing, automation, project management and DevOps.',
    link:'#courses', label:'Browse courses'
  },
  {
    org:'FutureSkill · Learning technology',title:'Skill Taxonomy Architecture Development',
    brief:'Corporate clients described their needs in terms of employee competencies. The catalog organized information around individual courses.',
    work:'I collaborated with the data team on skill categories and subskills, mapped existing courses to them and organized the relationships between topics, proficiency and job levels.',
    result:'I delivered the mapping to the product owner so the team could match course recommendations to a client’s competency requirements.'
  },
  {
    org:'FutureSkill · Learning evaluation',title:'Platform-Wide Assessment Standardization Project',
    brief:'Assessments across technical courses varied in how they measured learner progress.',
    work:'I led a review using Bloom’s taxonomy and the three domains of learning. I defined criteria that distinguished remembering a concept from using it to solve a problem.',
    result:'The team gained a shared set of criteria for reviewing questions against the learning objective each one was intended to measure.'
  },
  {
    org:'Learn Education · Knowledge management',title:'Academic Web Center',
    brief:'Teachers needed a consistent place to find the manuals and lesson plans that went with their classes.',
    work:'I initiated a shared website and organized teaching resources so educators could find classroom materials in one place.',
    result:'The Academic Web Center reached more than 500 users. I later built a separate curriculum distribution site for four Code Genius franchise branches.'
  },
  {
    org:'Code Genius · Web development',title:'Franchise Curriculum Website',
    brief:'Code Genius needed a way to distribute course documents to its franchise branches.',
    work:'I built an internal website and set up a process for sharing curriculum materials with each branch.',
    result:'All four franchise branches could access curriculum documents in one place.'
  },
  {
    org:'Code Genius · Curriculum development',title:'AI Workshop',
    brief:'The workshop needed to introduce artificial intelligence to children aged ten and up.',
    work:'I designed the workshop curriculum and adapted activities and teaching materials to the children’s age and experience with coding.',
    result:'Teachers received classroom activities and supporting materials for introducing AI concepts.'
  },
  {
    org:'Learn Education · Project management',title:'Good & Digital Citizenship',
    brief:'Learn Education and the Thai Media Fund partnered on video lessons to introduce students to responsible digital citizenship.',
    work:'I managed planning, the budget, content production and reporting. My role connected curriculum decisions with the production schedule and partner requirements.',
    result:'The project produced a series of video lessons on digital citizenship and accompanying project reports for the partner.'
  },
  {
    org:'FutureSkill · Learner research',title:'Learner Expectation Optimization Initiative',
    brief:'The course team needed a better understanding of the expectations learners had when they came to the platform.',
    work:'I reviewed survey practices and the existing feedback process, identified missing information and redesigned the questions and the order in which learners saw them.',
    result:'The revised feedback process gave the course team more specific information about learner expectations to use in course planning.'
  }
];
const dialog=$('dialog'), view=$('#view');
function modal(html,kind=''){
  dialog.className=kind;
  view.innerHTML=html;
  if(kind==='photo')dialog.setAttribute('aria-describedby','photo-description');
  else dialog.removeAttribute('aria-describedby');
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
$('.dismiss').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
  if(e.target===dialog)dialog.close();
  if(e.target.closest('a[href^="#"]'))dialog.close();
});
$$('[data-project]').forEach(button=>button.onclick=()=>{
  const project=cases[button.dataset.project];
  const {dashboard}=project;
  const dashboardSection=dashboard?
    '<section><h3>Dashboard data and UI feedback</h3><p>'+safe(dashboard.description)+'</p>'+
    '<a class="pill primary" href="'+safe(dashboard.url)+'" target="_blank" rel="noopener noreferrer" title="Opens in a new tab">View dashboard <span aria-hidden="true">↗</span></a></section>':'';
  modal('<span class="kicker">'+safe(project.org)+'</span><h2 id="detail-title">'+safe(project.title)+'</h2>'+
    '<h3>The challenge</h3><p>'+safe(project.brief)+'</p><h3>My role</h3><p>'+safe(project.work)+'</p>'+
    dashboardSection+
    '<h3>What changed</h3><p>'+safe(project.result)+'</p>'+
    (project.link?'<a class="pill primary" href="'+project.link+'">'+project.label+'</a>':''));
});
const reveal=$('.reveal'), more=$('#more-work');
reveal.onclick=()=>{
  more.hidden=!more.hidden;
  reveal.setAttribute('aria-expanded',!more.hidden);
  reveal.innerHTML=(more.hidden?'All projects ':'Show fewer ')+svg('plus');
  if(!more.hidden){more.querySelector('button').focus({preventScroll:true});more.scrollIntoView({block:'start'})}
};
const photos=$$('[data-photo]').map(button=>({
  button,
  image:button.querySelector('img'),
  title:button.querySelector('strong').textContent,
  description:button.querySelector('.photo-description').textContent
}));
// The home slideshow and gallery use the same photographs in different orders.
const slides=$$('.scene img');
const slidePhotos=slides.map(slide=>photos.find(photo=>photo.image.src===slide.src));
let index=0;
function changePhoto(i){
  index=(i+slides.length)%slides.length;
  slides.forEach((slide,n)=>slide.classList.toggle('active',n===index));
  $('.caption span').textContent=slidePhotos[index].title;
  $('.caption').setAttribute('aria-label','Enlarge photo – '+slidePhotos[index].title);
}
$('.slider .previous').onclick=()=>changePhoto(index-1);
$('.slider .next').onclick=()=>changePhoto(index+1);
changePhoto(0);
$('.caption').onclick=()=>showPhoto(index,slidePhotos);
photos.forEach((photo,i)=>photo.button.onclick=()=>showPhoto(i,photos));
let galleryIndex=0,activePhotos=photos;
function showPhoto(i,order=activePhotos){
  activePhotos=order;
  galleryIndex=(i+order.length)%order.length;
  const {image,title,description}=order[galleryIndex];
  if(!dialog.open){
    modal('<img class="full" src="'+safe(image.src)+'" alt="'+safe(image.alt)+'">'+
      '<div class="photo-row"><button class="previous circle" aria-label="Previous photo">'+svg('next')+'</button>'+
      '<div class="photo-copy" aria-live="polite" aria-atomic="true"><h2 id="detail-title">'+safe(title)+'</h2>'+
      '<p id="photo-description">'+safe(description)+'</p></div>'+
      '<button class="next circle" aria-label="Next photo">'+svg('next')+'</button></div>','photo');
    $('.photo-row .previous').onclick=()=>showPhoto(galleryIndex-1);
    $('.photo-row .next').onclick=()=>showPhoto(galleryIndex+1);
    return;
  }
  $('.full').src=image.src;
  $('.full').alt=image.alt;
  $('#detail-title').textContent=title;
  $('#photo-description').textContent=description;
}
dialog.addEventListener('keydown',e=>{
  if(!dialog.classList.contains('photo'))return;
  if(e.key==='ArrowRight')showPhoto(galleryIndex+1);
  if(e.key==='ArrowLeft')showPhoto(galleryIndex-1);
});

const category=$('#category'), year=$('#year'), query=$('#query'), reset=$('#reset');
const results=$('#results'), pag=$('.pagination');
const sortedTopics=[...new Set(courses.map(c=>c.topic))].sort();
sortedTopics.forEach(t=>category.add(new Option(t,t)));
const courseYear=c=>c.date.slice(-4);
[...new Set(courses.map(courseYear))].sort().reverse().forEach(y=>year.add(new Option(y,y)));
const aliases={
  'AI & automation':'เอไอ ปัญญาประดิษฐ์ artificial intelligence automation อัตโนมัติ',
  'Data & analytics':'ข้อมูล วิเคราะห์ สถิติ analytics statistics',
  'Software & cloud':'โปรแกรม ซอฟต์แวร์ เขียนโค้ด programming coding',
  'Marketing & media':'การตลาด สื่อ content คอนเทนต์',
  'Business & projects':'ธุรกิจ บริหาร management project โปรเจกต์'
};
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[-–—:|,&]/g,' ').replace(/\s+/g,' ').trim();
const entries=courses.map((c,i)=>({...c,i,match:normalize([c.title,c.topic,c.description,c.date,aliases[c.topic]].join(' '))}));
function thumbnail(c){
  return '<span class="thumb" aria-hidden="true"><span>'+safe(c.topic)+'</span><img loading="lazy" src="'+safe(c.image)+'" alt="" referrerpolicy="no-referrer"></span>';
}
document.addEventListener('error',e=>{
  if(e.target instanceof HTMLImageElement && e.target.closest('.thumb')) e.target.remove();
},true);
function showCourse(c){
  modal(thumbnail(c)+'<span class="kicker">'+safe(c.topic)+' · '+safe(c.date)+'</span><h2 lang="th" id="detail-title">'+safe(c.title)+'</h2><p lang="th">'+safe(c.description)+'</p><a class="pill primary" rel="noopener" href="'+safe(c.link)+'" target="_blank">View on FutureSkill</a>');
}
let page=1;
const limit=6;
function display(){
  const words=normalize(query.value).split(' ').filter(Boolean);
  const list=entries.filter(c=>(!category.value||c.topic===category.value)&&(!year.value||courseYear(c)===year.value)&&words.every(word=>c.match.includes(word)));
  const max=Math.ceil(list.length/limit), from=(page-1)*limit;
  reset.hidden=!(category.value||year.value||words.length);
  $('#total').textContent=list.length?(from+1)+'–'+Math.min(from+limit,list.length)+' of '+list.length+(list.length===1?' course':' courses'):'No courses match these filters. Try another topic or clear the filters.';
  results.replaceChildren();
  list.slice(from,from+limit).forEach(c=>{
    const b=document.createElement('button');
    b.className='course';
    b.innerHTML=thumbnail(c)+'<span class="kicker">'+safe(c.topic)+' · '+courseYear(c)+'</span><strong lang="th">'+safe(c.title)+'</strong>';
    b.onclick=()=>showCourse(c);
    results.append(b);
  });
  pag.replaceChildren();
  if(max<2)return;
  function add(number,label,content,className){
    const b=document.createElement('button');
    b.setAttribute('aria-label',label);
    b.innerHTML=content;
    if(className)b.className=className;
    if(number===page)b.setAttribute('aria-current','page');
    b.disabled=number<1||number>max;
    b.onclick=()=>{
      if(page===number)return;
      page=number;
      display();
      const first=results.querySelector('button');
      first.focus({preventScroll:true});
      $('#catalog').scrollIntoView({block:'start'});
    };
    pag.append(b);
  }
  add(page-1,'Previous page',svg('next'),'previous');
  let start=Math.max(1,Math.min(page-2,max-4));
  for(let i=start;i<=Math.min(start+4,max);i++) add(i,'Page '+i,String(i));
  add(page+1,'Next page',svg('next'),'next');
}
function filter(){page=1;display()}
query.oninput=filter;
category.onchange=year.onchange=filter;
reset.onclick=()=>{query.value=category.value=year.value='';filter();query.focus()};
display();
// Only contact the video provider when the visitor chooses to play a clip.
$$('.short-preview').forEach(link=>{
  link.addEventListener('click',event=>{
    if(event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || !dialog.showModal)return;
    event.preventDefault();
    const title=link.getAttribute('aria-label').replace(/^Play /,'');
    const frame=document.createElement('iframe');
    frame.title=title;
    frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen=true;
    frame.referrerPolicy='strict-origin-when-cross-origin';
    const url=new URL(link.dataset.player);
    if(url.hostname==='www.youtube.com'){
      url.searchParams.set('playsinline','1');
      url.searchParams.set('rel','0');
    }else{
      url.searchParams.set('autoplay','1');
      url.searchParams.set('muted','1');
      url.searchParams.set('description','1');
      url.searchParams.set('music_info','1');
    }
    frame.src=url.href;
    const links=link.closest('article').querySelector('.watch-links').cloneNode(true);
    const hint=document.createElement('span');
    hint.textContent='Open on';
    links.prepend(hint);
    modal('<h2 id="detail-title">'+safe(title)+'</h2>','video');
    view.append(frame,links);
    dialog.addEventListener('close',()=>frame.remove(),{once:true});
  });
});

// The published site shares one total. Local previews never change it.
async function showVisitors(){
  const widget=$('#visitors');
  if(!widget || location.origin!=='https://bowornpem.github.io' ||
     !/^\/E-Portfolio\/(index\.html)?$/.test(location.pathname))return;

  // Keep both keys stable across repository renames to preserve the total and repeat-visit flag.
  const key='bp_8d6bd68870ad49e0961153e8';
  const marker='boworn-portfolio:visitors:'+key;
  const description=widget.title;
  const valid=n=>/^\d+$/.test(String(n)) && Number.isSafeInteger(Number(n)) && Number(n)>0;
  function display(total,cached){
    $('#visitor-total').textContent=Number(total).toLocaleString('en-US');
    widget.title=cached?'Last known visitor count':description;
    widget.hidden=false;
  }

  async function update(){
    // This number also serves as the counted flag. No visitor ID is generated.
    let previous,action='get';
    try{
      previous=localStorage.getItem(marker);
      if(!previous)action='hit';
    }catch{ /* Read only when the browser blocks storage. */ }
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),9000);
    try{
      const res=await fetch('https://countapi.mileshilliard.com/api/v1/'+action+'/'+key,{
        credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:controller.signal
      });
      if(!res.ok)throw new Error('Counter unavailable');
      const {value}=await res.json();
      if(!valid(value))throw new Error('Invalid count');
      display(value,false);
      try{localStorage.setItem(marker,String(value))}catch{ /* Read only. */ }
    }catch{
      if(valid(previous))display(previous,true);
    }finally{
      clearTimeout(timeout);
    }
  }

  // Two tabs opened at once should not both register the first visit.
  if(navigator.locks){
    try{await navigator.locks.request(marker,update);return}catch{ /* Locks may be disabled. */ }
  }
  await update();
}
if(document.visibilityState==='visible')showVisitors();
else document.addEventListener('visibilitychange',showVisitors,{once:true});
