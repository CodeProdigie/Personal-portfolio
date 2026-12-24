(function () {
const GH = 'https://github.com/CodeProdigie/';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

const featured = [
  ['ShopChat', 'ShopChat', 'A conversational commerce platform where buyers and sellers negotiate, pay and track orders in one real-time chat thread.', 'Next.js, TypeScript, Socket.IO, MongoDB, Clerk, Polar'],
  ['PaperVideo', 'EduVision-AI', 'Turns academic papers into study notes, flashcards, quizzes and narrated video, with an AI assistant for each paper.', 'React, Express, MongoDB, OpenRouter, Remotion'],
  ['Social Post Automation', 'Ai_Automated_Social_Media_Post', 'A dashboard that generates product posts and media with AI and tracks them with analytics.', 'Next.js, TypeScript, MongoDB, OpenRouter, Gemini'],
  ['Premium Commerce', 'NextJs-E_commerce_app', 'A storefront with search, filtering, a persistent cart, order management and image uploads.', 'Next.js, MongoDB, Clerk, Cloudinary, Framer Motion'],
  ['AgentHandshake', 'AgentHandShake', 'A local dashboard for coordinating coding agents: presence, task assignment, review status and history.', 'Node.js, MCP, JavaScript'],
  ['Voice Interview', 'elevenlabs_voice_interview', 'Interview practice with a voice agent, backed by user accounts and saved interviews.', 'React, Express, MongoDB, ElevenLabs, Gemini']
];

// name, repo, category, note
const repos = [
  ['Medical Dashboard', 'Medical-DashBoard', 'web', 'React admin panel for tasks, case managers and follow-ups'],
  ['BudgetWise', 'Budget-app-rn', 'mobile', 'Budgeting app with Expo and Clerk'],
  ['Meditation App', 'React-Native-Meditation-app', 'mobile', 'Expo app with audio sessions'],
  ['Recipe App', 'react-native-recipe-beginner', 'mobile', 'Recipe browsing app built with Expo'],
  ['MERN NotePad', 'Mern-NotePad-App', 'fullstack', 'Notes with a REST API and MongoDB'],
  ['Memories Uploads', 'memories-multer-cloudinary-upload', 'fullstack', 'File uploads with Multer and Cloudinary'],
  ['Python AI Chatbot', 'Python-Ai-Chatbot', 'ai', 'Gemini-powered chatbot'],
  ['Prepwise', 'vapi_mock_interview', 'ai', 'Voice mock interviews, built from a JavaScript Mastery tutorial'],
  ['ElectroHub', 'Electro_Hub', 'web', 'Electronics store website'],
  ['NextGen', 'NextGen', 'web', 'Watch collection landing page'],
  ['AquaRush', 'AquaRush', 'web', 'Bottled water product landing page'],
  ['Holy Concepts Studio', 'Photographic-website', 'web', 'Photography and videography studio site'],
  ['Excel Practice Labs', 'Excel-Practice-Labs', 'web', 'Practice projects for Excel certification'],
  ['Car Rental', 'CarRental', 'web', 'Multi-page car rental website'],
  ['Job Listing', 'JobListing', 'web', 'Job search portal'],
  ['Spare Parts Store', 'Boostrap-E-commerce-spare-parts-store', 'web', 'Bootstrap e-commerce site'],
  ['Medical Landing Page', 'Medical-Landing-page', 'web', 'Healthcare landing page'],
  ['PEST School Site', 'pestsms', 'web', 'Website for a technical education project'],
  ['Product Filter', 'shopping_cart-filter', 'web', 'Shop page with search, filters and cart'],
  ['AI Chat Interface', 'Ai-customized', 'ai', 'Chatbot front end'],
  ['React Bakery', 'React_Bakery', 'web', 'Bakery shop with admin view and dark mode'],
  ['Solar Project', 'solar_project', 'web', 'React and TypeScript site'],
  ['Employee Management', 'Employee_Management_System', 'fullstack', 'PHP and MySQL admin and staff dashboards'],
  ['PHP Chat App', 'Php-chatapp', 'fullstack', 'Chat built with PHP and MySQL'],
  ['CinemaScope', 'CinemaScope', 'web', 'Movie search and filtering page'],
  ['Todo List', 'TodoList', 'web', 'Task list front end'],
  ['HTML Dashboard', 'HTML-DashboDashboard-', 'web', 'Dashboard layout'],
  ['Netflix V2', 'Netflix_V2-clone', 'web', 'Streaming interface practice build'],
  ['Amazon Clone', 'Amazon_clone', 'web', 'Storefront practice build'],
  ['Facebook Clone', 'Facebook-clone', 'web', 'Layout practice build'],
  ['Movie Web', 'movie-web-practice', 'web', 'Movie site practice build']
];

const stacks = {"ShopChat": "nextjs typescript socketio mongodb clerk", "EduVision-AI": "react express mongodb openrouter", "Ai_Automated_Social_Media_Post": "nextjs typescript mongodb openrouter gemini", "NextJs-E_commerce_app": "nextjs mongodb clerk cloudinary framer", "AgentHandShake": "node mcp javascript", "elevenlabs_voice_interview": "react express mongodb elevenlabs gemini", "Medical-DashBoard": "react tailwind javascript", "Budget-app-rn": "react expo clerk node", "React-Native-Meditation-app": "react expo typescript", "react-native-recipe-beginner": "react expo typescript", "Mern-NotePad-App": "mongodb express react node", "memories-multer-cloudinary-upload": "react express mongodb cloudinary", "Python-Ai-Chatbot": "python gemini", "vapi_mock_interview": "nextjs typescript firebase", "solar_project": "react typescript", "React_Bakery": "react css javascript", "Employee_Management_System": "php mysql css", "Php-chatapp": "php mysql javascript", "Boostrap-E-commerce-spare-parts-store": "bootstrap html css javascript"};
const shots = ["AgentHandShake", "Ai-customized", "AquaRush", "Boostrap-E-commerce-spare-parts-store", "CarRental", "Electro_Hub", "Excel-Practice-Labs", "JobListing", "Medical-Landing-page", "NextGen", "Photographic-website", "pestsms", "shopping_cart-filter"];
const labels = { react: 'React', nextjs: 'Next.js', typescript: 'TypeScript', javascript: 'JavaScript', tailwind: 'Tailwind CSS', html: 'HTML', css: 'CSS', node: 'Node.js', express: 'Express', php: 'PHP', socketio: 'Socket.IO', mongodb: 'MongoDB', mongoose: 'Mongoose', mysql: 'MySQL', firebase: 'Firebase', python: 'Python', bootstrap: 'Bootstrap', expo: 'Expo', clerk: 'Clerk', cloudinary: 'Cloudinary', jwt: 'JWT', gemini: 'Gemini', openrouter: 'OpenRouter', elevenlabs: 'ElevenLabs', framer: 'Framer Motion', mcp: 'MCP' };
const logo = (k, alt) => { const i = el('img'); i.src = 'logos/' + k + '.svg'; i.alt = alt; i.title = labels[k]; i.loading = 'lazy'; return i; };

function makeCard(name, repo, desc) {
  const card = el('article', '', 'card'), cover = el('div', '', 'cover'), body = el('div', '', 'body');
  const stack = (stacks[repo] || 'html css javascript').split(' ');
  if (shots.includes(repo)) {
    const i = el('img'); i.src = 'img/' + repo + '.jpg'; i.alt = 'Screenshot of ' + name; i.loading = 'lazy'; cover.append(i);
  } else {
    cover.classList.add('plain');
    stack.slice(0, 3).forEach(k => { const t = el('span', '', 'tile'); t.append(logo(k, '')); cover.append(t); });
  }
  const chips = el('ul', '', 'chips');
  stack.forEach(k => { const li = el('li'); li.append(logo(k, ''), labels[k]); chips.append(li); });
  const link = el('a', 'View code', 'btn');
  link.href = GH + repo; link.setAttribute('aria-label', 'View code for ' + name);
  body.append(el('h3', name), el('p', desc), chips, link);
  card.append(cover, body);
  if (!calm) {
    card.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  }
  return card;
}
featured.forEach(([name, repo, desc]) => $('featured').append(makeCard(name, repo, desc)));

function show(filter) {
  $('list').replaceChildren(...repos.filter(r => filter === 'all' || r[2] === filter).map(([name, repo, , note]) => makeCard(name, repo, note)));
  [...$('filters').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.f === filter));
}
[['all', 'All'], ['web', 'Web'], ['fullstack', 'Full stack'], ['mobile', 'Mobile'], ['ai', 'AI']].forEach(([f, label]) => {
  const b = el('button', label); b.dataset.f = f; b.onclick = () => show(f); $('filters').append(b);
});
show('all');

$('copy').onclick = () => {
  const done = () => { $('copy').textContent = 'Copied'; setTimeout(() => $('copy').textContent = 'Copy email', 2000); };
  const select = () => { getSelection().selectAllChildren($('email')); $('copy').textContent = 'Selected, now copy'; };
  navigator.clipboard ? navigator.clipboard.writeText($('email').textContent).then(done, select) : select();
};

/* 3D project network */
const canvas = $('scene');
if (!window.THREE) { canvas.hidden = true; $('pick').textContent = ''; return; }
const T = THREE;
let renderer;
try { renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
catch (e) { canvas.hidden = true; $('pick').textContent = ''; return; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new T.Scene(), cam = new T.PerspectiveCamera(45, 1, .1, 100), world = new T.Group();
scene.add(world);

const all = featured.map(f => [f[0], f[1]]).concat(repos.map(r => [r[0], r[1]]));
const nodes = all.map(([name, repo], i) => {
  const y = 1 - (i / (all.length - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996, big = i < featured.length;
  // spread the featured projects over the whole sphere
  const slot = big ? 2 + i * 4 : null;
  const m = new T.Mesh(new T.SphereGeometry(big ? .16 : .08, 16, 12), new T.MeshBasicMaterial({ color: big ? 0xfbbf77 : 0x5eead4 }));
  m.position.set(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(3);
  m.userData = { name, repo, slot, big };
  world.add(m); return m;
});
nodes.filter(n => n.userData.big).forEach(n => {
  const other = nodes[n.userData.slot];
  if (!other || other === n) return;
  const p = n.position.clone(); n.position.copy(other.position); other.position.copy(p);
});
const segments = [];
nodes.forEach((a, i) => nodes.slice(i + 1).forEach(b => { if (a.position.distanceTo(b.position) < 2.1) segments.push(a.position, b.position); }));
world.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(segments), new T.LineBasicMaterial({ color: 0x3b5b8c, transparent: true, opacity: .55 })));
const core = new T.Mesh(new T.IcosahedronGeometry(1.25, 1), new T.MeshBasicMaterial({ color: 0x5eead4, wireframe: true, transparent: true, opacity: .35 }));
world.add(core);

let drag = null, spin = 0, visible = true;
const ray = new T.Raycaster();
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false); cam.aspect = w / h;
  cam.position.z = 8.6 / Math.min(1, cam.aspect); cam.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();
function pick(e) {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width * 2 - 1, y = -(e.clientY - r.top) / r.height * 2 + 1;
  scene.updateMatrixWorld();
  // nearest node on screen, so small points are easy to tap on phones
  let best = null, dist = 28;
  nodes.forEach(n => {
    const p = n.getWorldPosition(new T.Vector3()).project(cam);
    const d = Math.hypot((p.x - x) * r.width / 2, (p.y - y) * r.height / 2);
    if (d < dist) { dist = d; best = n; }
  });
  if (!best) return;
  nodes.forEach(n => n.scale.setScalar(n === best ? 1.9 : 1));
  const a = el('a', 'View code'); a.href = GH + best.userData.repo;
  $('pick').replaceChildren(best.userData.name + '. ', a);
}
canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => {
  if (!drag) return;
  spin = (e.clientX - drag.x) * .006; world.rotation.y += spin;
  world.rotation.x = T.MathUtils.clamp(world.rotation.x + (e.clientY - drag.y) * .004, -.8, .8);
  drag.x = e.clientX; drag.y = e.clientY;
});
canvas.addEventListener('pointerup', e => { if (drag && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 8) pick(e); drag = null; });
canvas.addEventListener('pointercancel', () => drag = null);
if (window.IntersectionObserver) new IntersectionObserver(x => visible = x[0].isIntersecting).observe(canvas);
(function loop() {
  requestAnimationFrame(loop);
  if (!visible) return;
  if (!drag) { spin *= .95; world.rotation.y += spin + (calm ? 0 : .0025); }
  if (!calm) core.rotation.x += .003;
  renderer.render(scene, cam);
})();
})();
