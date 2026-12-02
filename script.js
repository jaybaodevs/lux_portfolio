'use strict';

const projects = {
  solespace: {
    label: 'Academic thesis · 2026 · Quality assurance',
    title: 'SoleSpace — QA & Project Coordination',
    description: 'An integrated retail and shoe-repair management platform. My personal contributions were manual testing, documenting defects, retesting functionality and helping the team clarify expected business workflows—not the implementation of the programmers’ backend or frontend code.',
    details: [
      ['My role', 'Project Manager and Primary Manual QA Tester. I assigned frontend and backend issues to the relevant programmers and communicated expected process behavior.'],
      ['Testing approach', 'Checklist-guided and workflow-based functional tests using role-specific ERP accounts, multiple desktop browsers, mobile browsers and the SoleSpace mobile app.'],
      ['Recorded results', 'October 12, 2026 V2 Business Both: 80/80 core functions passed retesting and 32/32 special regression scenarios passed. These results cover the documented scope only.'],
      ['Example defects', 'An assigned delivery missing from a Rider account; and a third-party refund initiating a Dispatcher request before Finance approval. Both were reported and retested.'],
      ['Evidence', 'Original QA report and Discord reports are available for portfolio documentation. Sensitive information should be redacted before publishing those reports.']
    ],
    url: 'https://solespace.shop/', urlLabel: 'Visit SoleSpace website'
  },
  aporia: {
    label: 'Full-stack web application · Philosophy library',
    title: 'Aporia — The Pursuit of Understanding',
    description: 'A responsive philosophy reading library for exploring thinkers, ideas, and significant works through carefully sourced editorial content. It pairs a classical reading-room aesthetic with searchable directories and a static public site generated from published Supabase content.',
    details: [
      ['Public collection','35 philosopher profiles, 30 philosophical ideas, and 30 works.'],
      ['Publishing architecture','Published pages are statically generated from Supabase content. The public library is read-only and does not query Supabase at runtime.'],
      ['Editorial workflow','An invite-only editor manages versioned content and draft artwork.'],
      ['Interface','Keyboard-accessible filters, responsive navigation, reduced-motion support, and restrained animations.'],
      ['Tech stack','React, TypeScript, CSS, Rollup, Node.js, Supabase, and Playwright.']
    ],
    url: 'https://aporia-read.vercel.app/library/', urlLabel: 'Open Aporia library'
  },
  rider: {
    label: 'Manual QA · Logistics / Rider', title: 'Rider assignment not appearing',
    description: 'While testing the handoff between Dispatcher and Rider accounts, I found that a delivery could be assigned but would not appear in the Rider’s list.',
    details: [
      ['Expected', 'Once assigned by a Dispatcher, the delivery should be visible in the appropriate Rider account.'],
      ['Observed', 'The delivery had been assigned, but the Rider account did not display it.'],
      ['My action', 'Documented the process in our team’s Discord, attached screenshots, and informed the programmer.'],
      ['After the fix', 'Retested the affected flow, confirmed that the delivery was visible, and marked the function as working in the testing document.'],
      ['Limit', 'I am not claiming to have identified or repaired the underlying code defect; that correction was performed by the programmer.']
    ],
  },
  refund: {
    label: 'Manual QA · Returns / Finance', title: 'Refund approval sequence',
    description: 'A third-party delivery refund was triggering shipment handling earlier than the intended approval workflow allowed.',
    details: [
      ['Observed', 'A Dispatcher shipment request appeared after Staff approval, before Finance had approved the refund.'],
      ['Expected', 'Refund request → Staff approval → Finance approval → authorized shipment request/third-party booking → processing and inspection → refund to customer.'],
      ['My action', 'Described the incorrect sequence in Discord, clarified the expected business flow, and included screenshots for the development team.'],
      ['Verification', 'After the programmer corrected the behavior, I retested the process and recorded the function as working.'],
      ['Limit', 'The original October 1 defect report and October 12 testing snapshot are different dated artifacts. The screenshot evidence should be redacted before public use.']
    ],
  },
  nexacare: {
    label: 'Personal Figma concept · 2025', title: 'NexaCare — Healthcare Management UI',
    description: 'An exploratory user interface for a community healthcare management system. I designed the screens and a navigable prototype; it is not a deployed hospital system.',
    details: [
      ['Designed by me', 'Landing page, login page, main dashboard and several interface forms.'],
      ['Prototype coverage', 'Landing-to-login, login-to-dashboard, form openings and logout. Some controls are demonstrative only.'],
      ['Design practice', 'Visual hierarchy, consistent sidebar navigation and a dashboard layout for patients, appointments, immunization and other health-service areas.'],
      ['Research and testing', 'A personal exercise informed by Human-Computer Interaction coursework, without formal user research or usability testing.']
    ],
    url: 'https://www.figma.com/proto/n8Rjk2YOJF8D7Zs9KYJAJh/nexacare?node-id=0-1&t=K2b93P10esiyYcw9-1', urlLabel: 'Open NexaCare Figma prototype'
  },
  drip: {
    label: 'Personal Figma concept · 2025', title: 'Drip — Mobile Shopping Concept',
    description: 'A navigable apparel-shopping mobile interface concept. The prototype demonstrates screen navigation and visual flow, not operational backend commerce.',
    details: [
      ['Designed by me', 'Brand identity, authentication screens, shopping homepage and related shopping interfaces.'],
      ['Prototype coverage', 'Connected flows for browsing products, viewing product details, cart and checkout interfaces.'],
      ['Design practice', 'Consistent monochrome typography, product cards, navigation and mobile layouts.'],
      ['Limit', 'Figma-only interface concept. No production sign-in, database, inventory or payment processing is implemented.']
    ],
    url: 'https://www.figma.com/proto/4zudnxIhIa7psIR9sLLmSx/Drip?node-id=0-1&t=XO9mSlQY30EYodMF-1', urlLabel: 'Open Drip Figma prototype'
  },
  yambiance: {
    label: 'Independent website · 2026', title: 'Yambiance — Hotel & Retreat Website',
    description: 'A solo WordPress and Elementor Pro frontend concept for a luxury mountain retreat. The pages demonstrate a cohesive hospitality website, not a functional reservation backend.',
    details: [['My contribution','Designed and assembled the responsive promotional frontend independently using WordPress and Elementor Pro.'],['Page range','Homepage, room and accommodation presentation, experience gallery, and a contact / inquiry interface.'],['Scope','This is a frontend demonstration. The form and booking-oriented interfaces are not evidence of operational booking processing.']],
    url: 'https://yambaotechnoprefi.free.nf/?i=1', urlLabel: 'Visit Yambiance website'
  },
  yamshore: {
    label: 'Independent website · 2026', title: 'Yamshore — Beach & Resort Website',
    description: 'A solo WordPress and Elementor Pro frontend concept for a seaside resort with accommodations, visual galleries and an inquiry interface.',
    details: [['My contribution','Designed and built the promotional website frontend independently.'],['Page range','Homepage, stays and accommodations, resort gallery, and contact / inquiry section.'],['Scope','These are promotional interface demonstrations, without an operational booking backend.']],
    url: 'https://yambaotechnolabexam.free.nf/?i=1', urlLabel: 'Visit Yamshore website'
  },
  hapag: {
    label: 'Independent website · 2026', title: 'Hapag — Filipino Cuisine Website',
    description: 'A solo WordPress and Elementor Pro promotional frontend for a Filipino restaurant, showcasing the dining brand, featured dishes and visit information.',
    details: [['My contribution','Designed and assembled the promotional frontend independently.'],['Page range','Homepage, featured food section, restaurant contact details and opening-hours interface.'],['Scope','The reservation-oriented elements are part of the visual demonstration, not a functioning booking backend.']],
    url: 'https://orange-wildflower-83de.lolers331.workers.dev/sample-page/homepage/', urlLabel: 'Visit Hapag website'
  }
};

function assetUrl(file) { return (typeof embeddedAssets !== 'undefined' && embeddedAssets[file]) || `assets/${file}`; }
const q = (selector, root=document) => root.querySelector(selector);
const qa = (selector, root=document) => Array.from(root.querySelectorAll(selector));

const sectionToNav = {
  home:'home', skills:'skills',work:'work',design:'work',websites:'work',
  experience:'experience',more:'experience',about:'about',contact:'contact'
};
const links = qa('.nav-link');
const primaryNav = q('#primary-nav');
const navIndicator = q('.nav-indicator',primaryNav);
const sections = Object.keys(sectionToNav)
  .map(id => ({id,element:document.getElementById(id),navTarget:sectionToNav[id]}))
  .filter(section => section.element)
  .sort((a,b) => a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
const initialNavTarget = sectionToNav[location.hash.slice(1)] || 'home';
let indicatorFrame = 0;
function updateNavIndicator() {
  cancelAnimationFrame(indicatorFrame);
  indicatorFrame = requestAnimationFrame(() => {
    const activeLink = q('.nav-link.active',primaryNav);
    if (!activeLink || !navIndicator) return;
    const isEdgeLink = activeLink === links[0] || activeLink === links[links.length-1];
    const inset = isEdgeLink ? 6 : 0;
    const x = activeLink.offsetLeft + inset;
    navIndicator.style.width = `${activeLink.offsetWidth-inset*2}px`;
    navIndicator.style.transform = `translate3d(${x}px,-50%,0)`;
    navIndicator.style.opacity = '1';
  });
}
function setActiveNavLink(target) {
  const activeLink = links.find(link => link.getAttribute('href') === `#${target}`);
  if (!activeLink) return;
  const changed = !activeLink.classList.contains('active');
  links.forEach(link => {
    const active = link === activeLink;
    link.classList.toggle('active',active);
    if (active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  if (changed) updateNavIndicator();
}
setActiveNavLink(initialNavTarget);
const navigationState = NavigationState.createNavigationState(initialNavTarget,setActiveNavLink);
let navigationOperation = null;
let scrollFrame = 0;
let lastScrollY = window.scrollY;
let scrollDirection = 1;
const hysteresisPx = 18;

function getScrollSpyTarget() {
  const positions=sections.map(section=>({navTarget:section.navTarget,top:section.element.getBoundingClientRect().top}));
  return NavigationState.resolveActiveTarget(positions,{
    scrollY:window.scrollY,
    maxScroll:Math.max(0,document.documentElement.scrollHeight-window.innerHeight),
    viewportHeight:window.innerHeight,
    direction:scrollDirection,
    hysteresisPx
  }) || 'home';
}
function scheduleScrollSpy() {
  if (navigationOperation || scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    navigationState.observe(getScrollSpyTarget());
  });
}
function expectedScrollY(section) {
  const style = getComputedStyle(document.documentElement);
  const padding = parseFloat(style.scrollPaddingTop) || 0;
  const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
  const desired = section.getBoundingClientRect().top+window.scrollY-padding-margin;
  return Math.max(0,Math.min(desired,document.documentElement.scrollHeight-window.innerHeight));
}
function stopNavigationMonitor(operation) {
  if (operation.frame) cancelAnimationFrame(operation.frame);
}
function finishNavigation(operation) {
  if (navigationOperation !== operation) return;
  navigationOperation = null;
  stopNavigationMonitor(operation);
  navigationState.complete(operation.id);
}
function interruptNavigation() {
  if (!navigationOperation) return;
  const operation = navigationOperation;
  navigationOperation = null;
  stopNavigationMonitor(operation);
  navigationState.interrupt(getScrollSpyTarget());
  scheduleScrollSpy();
}
function monitorNavigation(operation) {
  if (navigationOperation !== operation) return;
  const y = window.scrollY;
  if (Math.abs(y-operation.previousY)<.5) operation.stableFrames++;
  else {
    operation.stableFrames=0;
    operation.scrollEnded=false;
  }
  operation.previousY=y;
  const atDestination = Math.abs(y-expectedScrollY(operation.section))<3;
  if (atDestination && operation.stableFrames>=2) {
    finishNavigation(operation);
    return;
  }
  if (operation.scrollEnded && operation.stableFrames>=3) {
    if (getScrollSpyTarget()===operation.navTarget) finishNavigation(operation);
    else interruptNavigation();
    return;
  }
  if (performance.now()-operation.startedAt>12000) {
    interruptNavigation();
    return;
  }
  operation.frame=requestAnimationFrame(()=>monitorNavigation(operation));
}
function beginNavigation(sectionId,navTarget) {
  const section=document.getElementById(sectionId);
  if (!section || !navTarget) return;
  if (navigationOperation) stopNavigationMonitor(navigationOperation);
  const id=navigationState.select(navTarget);
  const operation={
    id,section,sectionId,navTarget,startedAt:performance.now(),previousY:window.scrollY,
    stableFrames:0,scrollEnded:false,frame:0
  };
  navigationOperation=operation;
  operation.frame=requestAnimationFrame(()=>monitorNavigation(operation));
}
links.forEach(link => link.addEventListener('click',event => {
  if (event.button>0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const sectionId=link.hash.slice(1);
  const navTarget=sectionToNav[sectionId];
  if (navTarget) beginNavigation(sectionId,navTarget);
}));
window.addEventListener('scroll',() => {
  const currentY=window.scrollY;
  if (Math.abs(currentY-lastScrollY)>.5) scrollDirection=currentY>lastScrollY?1:-1;
  lastScrollY=currentY;
  scheduleScrollSpy();
},{passive:true});
window.addEventListener('scrollend',event => {
  if (navigationOperation && event.timeStamp<navigationOperation.startedAt) return;
  if (navigationOperation) {
    navigationOperation.scrollEnded=true;
    if (!navigationOperation.frame) navigationOperation.frame=requestAnimationFrame(()=>monitorNavigation(navigationOperation));
  } else {
    scheduleScrollSpy();
  }
});
window.addEventListener('hashchange',() => {
  const sectionId=location.hash.slice(1);
  const navTarget=sectionToNav[sectionId];
  if (!navTarget) {
    interruptNavigation();
    return;
  }
  if (navTarget && navigationOperation?.sectionId===sectionId) return;
  const section=document.getElementById(sectionId);
  if (navigationState.active===navTarget && section && Math.abs(window.scrollY-expectedScrollY(section))<3) return;
  beginNavigation(sectionId,navTarget);
});
window.addEventListener('wheel',interruptNavigation,{passive:true,capture:true});
window.addEventListener('touchstart',event => {
  if (event.target.closest?.('#primary-nav .nav-link')) return;
  interruptNavigation();
},{passive:true,capture:true});
window.addEventListener('pointerdown',event => {
  const root=document.documentElement;
  if (event.target.closest?.('#primary-nav .nav-link')) return;
  if (event.clientX>=root.clientWidth || event.clientY>=root.clientHeight) interruptNavigation();
},{passive:true,capture:true});
window.addEventListener('keydown',event => {
  const scrollingKeys=['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ' ,'Spacebar'];
  if (!scrollingKeys.includes(event.key)) return;
  if (event.target.closest?.('input,textarea,select,[contenteditable="true"],button')) return;
  interruptNavigation();
},true);
if ('ResizeObserver' in window) {
  const navResizeObserver = new ResizeObserver(updateNavIndicator);
  navResizeObserver.observe(primaryNav);
  links.forEach(link => navResizeObserver.observe(link));
}
window.addEventListener('resize',() => {updateNavIndicator();scheduleScrollSpy();},{passive:true});
if (document.fonts?.ready) document.fonts.ready.then(() => {updateNavIndicator();scheduleScrollSpy();});
requestAnimationFrame(updateNavIndicator);
scheduleScrollSpy();

const dialog=q('#project-dialog');
const dialogHeading=q('#dialog-heading');
const dialogLabel=q('#dialog-eyebrow');
const dialogIntro=q('#dialog-intro');
const dialogPoints=q('#dialog-points');
const dialogActions=q('#dialog-actions');

function showProject(name) {
  const data = projects[name];
  if (!data) return;
  dialogLabel.textContent=data.label;
  dialogHeading.textContent=data.title;
  dialogIntro.textContent=data.description;
  dialogPoints.replaceChildren();
  data.details.forEach(([heading, description]) => {
    const item=document.createElement('div');item.className='dialog-point';
    const label=document.createElement('strong');label.textContent=heading;
    const body=document.createElement('span');body.textContent=description;
    item.append(label,body);dialogPoints.append(item);
  });
  dialogActions.replaceChildren();
  if (data.url) {
    const link=document.createElement('a');link.className='pill pill-dark';link.href=data.url;
    link.target='_blank';link.rel='noopener noreferrer';link.textContent=data.urlLabel || 'Visit site';
    dialogActions.append(link);
  }
  dialog.showModal();
}
qa('[data-open-project]').forEach(button=>button.addEventListener('click',()=>showProject(button.dataset.openProject)));
q('#project-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog) dialog.close();});

const certificateDialog=q('#certificate-dialog');
const certificateFull=q('#certificate-full');
qa('[data-cert]').forEach(button=>button.addEventListener('click',()=>{
  const file=button.dataset.cert;
  if(!/^cert_(cpp|html|css|js|web)\.webp$/.test(file))return;
  const title=button.dataset.certTitle;
  q('#certificate-dialog-title').textContent=title;
  certificateFull.src=assetUrl(file);
  certificateFull.alt=`SoloLearn ${title} certificate awarded to John Paul Yambao`;
  certificateDialog.showModal();
}));
q('#certificate-close').addEventListener('click',()=>certificateDialog.close());
certificateDialog.addEventListener('click',event=>{if(event.target===certificateDialog)certificateDialog.close();});


// Presentation preferences: Auto follows the system; explicit choices persist.
const themePicker=q('#theme-picker');
const themeLabel=q('#theme-label');
const themeChoices=qa('[data-theme-choice]',themePicker);
const systemTheme=window.matchMedia('(prefers-color-scheme: dark)');
let selectedTheme='auto';
function setTheme(theme, persist=true) {
  selectedTheme=['auto','light','dark'].includes(theme)?theme:'auto';
  const dark=selectedTheme==='dark'||(selectedTheme==='auto'&&systemTheme.matches);
  document.documentElement.dataset.theme=dark?'dark':'light';
  themeLabel.textContent=selectedTheme;
  q('#theme-picker summary').setAttribute('aria-label',`Color theme: ${selectedTheme}`);
  themeChoices.forEach(choice=>choice.setAttribute('aria-pressed',String(choice.dataset.themeChoice===selectedTheme)));
  q('meta[name="theme-color"]').setAttribute('content', dark?'#111114':'#fbf7f1');
  if (persist) {try {localStorage.setItem('jp-theme-v9',selectedTheme);}catch(e){/* local file preview */}}
}
let savedTheme='auto';
try { savedTheme=localStorage.getItem('jp-theme-v9')||'auto'; } catch(e) { /* local file preview */ }
setTheme(savedTheme,false);
themeChoices.forEach(choice=>choice.addEventListener('click',()=>{setTheme(choice.dataset.themeChoice);themePicker.open=false;}));
document.addEventListener('click',event=>{if(!themePicker.contains(event.target))themePicker.open=false;});
themePicker.addEventListener('keydown',event=>{if(event.key==='Escape'&&themePicker.open){themePicker.open=false;q('summary',themePicker).focus();}});
systemTheme.addEventListener('change',()=>{if(selectedTheme==='auto')setTheme('auto',false);});

const recruiterButton=q('#recruiter-toggle');
const recruiterButtonLabel=q('#recruiter-toggle-label');
const recruiterSection=q('#recruiter');
const floatingNav=q('.floating-nav');
const headerActions=q('.header-actions');
const mobileMenuButton=q('#menu-toggle');
const mobileViewport=window.matchMedia('(max-width: 700px)');
function setMobileMenuOpen(open, restoreFocus=false) {
  open=Boolean(open&&mobileViewport.matches&&!document.body.classList.contains('recruiter-mode'));
  document.body.classList.toggle('mobile-menu-open',open);
  mobileMenuButton.setAttribute('aria-expanded',String(open));
  mobileMenuButton.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
  if(restoreFocus)mobileMenuButton.focus();
}
function placeThemePicker() {
  const recruiterMode=document.body.classList.contains('recruiter-mode');
  (recruiterMode?(mobileViewport.matches?document.body:headerActions):floatingNav).append(themePicker);
}
mobileMenuButton.addEventListener('click',()=>setMobileMenuOpen(!document.body.classList.contains('mobile-menu-open')));
qa('#primary-nav .nav-link').forEach(link=>link.addEventListener('click',()=>setMobileMenuOpen(false)));
document.addEventListener('click',event=>{
  if(document.body.classList.contains('mobile-menu-open')&&!floatingNav.contains(event.target)&&!mobileMenuButton.contains(event.target))setMobileMenuOpen(false);
});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.body.classList.contains('mobile-menu-open'))setMobileMenuOpen(false,true);});
mobileViewport.addEventListener('change',event=>{
  if(!event.matches)setMobileMenuOpen(false);
  if(document.body.classList.contains('recruiter-mode'))placeThemePicker();
});
function setRecruiterView(on, {updateUrl=true}={}) {
  setMobileMenuOpen(false);
  document.body.classList.toggle('recruiter-mode',on);
  placeThemePicker();
  recruiterSection.hidden=!on;
  recruiterButton.setAttribute('aria-pressed', String(on));
  recruiterButton.setAttribute('aria-label',on?'Return to full portfolio':'Switch to recruiter summary');
  recruiterButtonLabel.textContent=on?'Full portfolio':"Recruiter's view";
  if (updateUrl && ['http:','https:'].includes(location.protocol)) {
    const url=new URL(location.href);
    on?url.searchParams.set('view','recruiter'):url.searchParams.delete('view');
    history.replaceState({},'',url);
  }
  window.scrollTo({top:0,behavior:'instant'});
}
recruiterButton.addEventListener('click',()=>setRecruiterView(!document.body.classList.contains('recruiter-mode')));
q('#recruiter-back').addEventListener('click',()=>setRecruiterView(false));
if (['http:','https:'].includes(location.protocol) && new URLSearchParams(location.search).get('view')==='recruiter') setRecruiterView(true,{updateUrl:false});

const imageDialog=q('#image-dialog');
const imageFull=q('#image-dialog-full');
const allowedImageFiles=new Set([
 'solespace.webp','solespace_products.webp','solespace_admin.webp','solespace_logo.webp','qa_report.webp',
 'nexa_landing.webp','nexa_dash.webp','nexa_patient.webp','nexa_appointments.webp',
 'drip_logo.webp','drip_login.webp','drip_home.webp',
 'yambiance.webp','yambiance_rooms.webp','yambiance_gallery.webp','yambiance_contact.webp','yambiance_logo.webp',
 'yamshore.webp','yamshore_rooms.webp','yamshore_gallery.webp','yamshore_contact.webp','yamshore_logo.webp',
 'hapag.webp','hapag_dish.webp','hapag_contact.webp','hapag_logo.webp',
 'aporia-hero.png','aporia-ideas.png','aporia-library.png','aporia-philosopers.png','aporia-philosoper_profile.png'
]);
function openProjectScreenshot(button){
 const file=button.dataset.viewImage;
 if (!allowedImageFiles.has(file)) return;
 imageFull.src=assetUrl(file);
 imageFull.alt=button.dataset.imageAlt||button.dataset.imageCaption||'Project screenshot';
 q('#image-dialog-caption').textContent=button.dataset.imageCaption||imageFull.alt;
 if (!imageDialog.open) imageDialog.showModal();
}
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-view-image]');
 if(trigger) openProjectScreenshot(trigger);
});
q('#image-dialog-close').addEventListener('click',()=>imageDialog.close());
imageDialog.addEventListener('click',event=>{if(event.target===imageDialog)imageDialog.close();});
