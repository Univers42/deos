import sys
S = sys.argv[1]
src = open(f'{S}/page/index.html').read()
css = src[src.index('<style>'):src.index('</style>') + 8]
css = css.replace("IDEA   an editing-room review sheet for one film: the cut on screen, the boards under it, notes after",
                  "IDEA   an editing-room review sheet for the second film, 3D cut: the cut on screen, the boards under it, notes after")
VO = [(3.7, 2.80, 'Accounts: Which address is right? I have three.'), (6.9, 3.10, 'Warehouse: System says forty. Shelf says twelve.'),
      (10.5, 2.90, 'Spread across tools that were never made to talk to each other.'), (13.8, 2.10, 'ASAP runs one line through them.'),
      (16.4, 2.90, 'One place. Your data stays where it lives.'), (22.2, 3.29, 'Ask an agent. It proposes. You decide.'),
      (27.9, 1.50, 'Accounts: It asked first?'), (29.45, 1.53, 'Operations: It always asks.'), (31.6, 1.82, 'What takes two clicks happens here.'),
      (35.2, 2.41, 'Who sees what, down to a single field.'), (38.6, 1.90, 'Same Monday. Quieter.'),
      (41.6, 3.70, 'Do the everyday in ASAP. Go deep in the tool built for it.'), (47.6, 2.84, 'ASAP. Early access is open.')]
ts = lambda x: '00:00:%06.3f' % x
vtt = 'WEBVTT\n\n' + '\n\n'.join(f'{ts(a)} --> {ts(a + d)}\n{t}' for a, d, t in VO)

BODY = r'''
<body>
<header class="band" style="padding-bottom:0">
 <div class="wrap">
  <div class="top">
   <div>
    <h1>Two clicks: the ASAP advert, 3D cut</h1>
    <p class="lede"><strong>One office, three people, one Monday.</strong> A night operations room with a wall of servers. Small tasks pile up on each of them until one line of light runs through the room. One of them shows another, and the rest go and do the same.</p>
   </div>
   <div class="facts" aria-label="The cut in figures">
    <div><b>51 s</b><span>16:9, 25 fps, 1080p master</span></div>
    <div><b>€0</b><span>made with tools already in the repository</span></div>
    <div><b>3D people</b><span>modelled characters rendered in Blender, not AI photos</span></div>
    <div><b>Screens real</b><span>recordings of the demo workspace</span></div>
   </div>
  </div>
  <div class="film">
   <video id="v" controls playsinline preload="metadata" poster="poster.jpg">
    <source src="two-clicks-3d.mp4" type="video/mp4">
    <track id="cc" kind="captions" srclang="en" label="English">
   </video>
  </div>
  <p class="note">Draft, 3D v1. The four voices are synthetic (Piper, offline) and the music is a placeholder; both are to be replaced. The approval card in the agents shot is marked Illustration until a real capture replaces it.</p>
 </div>
</header>

<section class="band" aria-labelledby="sb">
 <div class="wrap">
  <div class="head"><h2 id="sb">Twelve boards</h2>
   <div class="nav"><button type="button" id="prev" aria-label="Previous boards">‹</button><button type="button" id="next" aria-label="Next boards">›</button></div></div>
  <p class="lede">Server lights blink amber and red until the line passes; after it they hold steady blue. The room is the same in every shot.</p>
  <div class="boards" id="boards" tabindex="0" aria-label="Storyboard frames from the animatic"></div>
 </div>
</section>

<section class="band sec" aria-labelledby="why">
 <div class="wrap">
  <h2 id="why">How the people are made</h2>
  <div class="cols">
   <div class="card"><h3>Modelled, not generated</h3><p>The three people are MakeHuman characters (MPFB 2 in Blender) with CC0 skin, hair and clothes, posed and animated by script. No image generator was used, so no real person's likeness can appear.</p></div>
   <div class="card"><h3>Zero budget</h3><p>Blender, Cycles on the processor, about 8 seconds a frame at 720p, 671 frames. No account, no payment, no graphics card. The script is in the repository and rebuilds every shot.</p></div>
   <div class="card"><h3>Where it falls short</h3><p>The faces and hair are at game level: they read as 3D characters, not as filmed people. Motion is typing, glances and a jaw that opens on each line; there is no motion capture. The end card says: people are 3D characters, screens are recorded from the product.</p></div>
  </div>
 </div>
</section>

<section class="band sec" aria-labelledby="borrowed">
 <div class="wrap split">
  <div>
   <h2 id="borrowed">What it borrows from Base44, and what it does not</h2>
   <p>Base44's "It's App to You" is one office, one demo and a chain reaction, in thirty seconds. This film keeps that shape: Accounts comes over, asks one question, goes back and opens ASAP himself; the Warehouse follows.</p>
   <p>It does not borrow the claim style. Every capability on screen carries its status chip, and each of the three is Available today. The film works muted: every spoken line is also on screen.</p>
  </div>
  <div class="card" style="align-self:start">
   <h3>Before a final cut</h3>
   <ol class="todo" style="color:var(--ink2);font-size:16px;margin-top:10px">
    <li><strong style="color:var(--ink)">A decision on the media brief:</strong> it says generated people are never shown as staff or customers. If that covers 3D characters, the drawn cut is the one that complies.</li>
    <li><strong style="color:var(--ink)">Human voices</strong> in English, Spanish and French.</li>
    <li><strong style="color:var(--ink)">Licensed or commissioned music.</strong></li>
    <li><strong style="color:var(--ink)">A real approval capture</strong>, and one address corrected once across two tables.</li>
    <li><strong style="color:var(--ink)">The domain</strong> for the end card.</li>
    <li><strong style="color:var(--ink)">A 9:16 cut</strong> and five 15–20 s shorts with the same three people.</li>
   </ol>
  </div>
 </div>
</section>

<footer class="band sec"><div class="wrap"><p class="note" style="margin:0">Built with free, local tools only: Blender with MPFB for the room and the people, HTML on a deterministic timeline for words and product shots, Playwright and Chrome for the frames, ffmpeg, Piper and numpy. Source and rebuild steps are in the design record, <span class="mono">sites/asap/design/notes/ad-people-plan-2026-12-02.md</span> and <span class="mono">assets/src/office_scene.py</span>. The tasks, addresses and stock counts on screen are invented office chores, not data from a real workspace.</p></div></footer>

<script>
const BOARDS = [
 ['b01.jpg','0:02','Monday, 9:02','Operations at her desk. Small tasks land around her.'],
 ['b02.jpg','0:05','Accounts','“Which address is right? I have three.”'],
 ['b03.jpg','0:08','Warehouse','“System says forty. Shelf says twelve.”'],
 ['b04.jpg','0:12','All three','“Spread across tools that were never made to talk to each other.”'],
 ['b05.jpg','0:15','The line','A light crosses the wall. The tasks drop onto it. “ASAP runs one line through them.”'],
 ['b06.jpg','0:18','Your data','“One place. Your data stays where it lives.” Status: Available.'],
 ['b07.jpg','0:24','Agents','“It proposes. You decide.” The approval card is an illustration.'],
 ['b08.jpg','0:29','The question','“It asked first?” “It always asks.”'],
 ['b09.jpg','0:33','The others join','Their screens come on, one after the other.'],
 ['b10.jpg','0:36','Control','“Who sees what, down to a single field.” Status: Available.'],
 ['b11.jpg','0:39','Same Monday','“Quieter.” Every server light is steady.'],
 ['b12.jpg','0:49','The mark','“Early access is open.” People are 3D characters, screens are recorded.'],
];
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const bx = document.getElementById('boards');
bx.innerHTML = BOARDS.map(([img,tm,h,vo]) => `<figure class="board" style="margin:0"><img src="${esc(img)}" alt="${esc(h)}: ${esc(vo)}" loading="lazy" width="960" height="540"><figcaption class="tx"><span class="tm">${esc(tm)}</span><h3>${esc(h)}</h3><span class="vo">${esc(vo)}</span></figcaption></figure>`).join('');
const step = d => { const w = bx.querySelector('.board')?.getBoundingClientRect().width || 300; bx.scrollBy({left: d * (w + 18), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); };
document.getElementById('prev').onclick = () => step(-1); document.getElementById('next').onclick = () => step(1);
</script>
<script type="text/vtt" id="vtt">
@@VTT@@
</script>
<script>
document.getElementById('cc').src = URL.createObjectURL(new Blob([document.getElementById('vtt').textContent.trim() + '\n'], { type: 'text/vtt' }));
</script>
</body>
</html>
'''
HEAD = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ASAP advert: Two clicks, 3D cut</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500&family=Schibsted+Grotesk:wght@400;600;700&display=swap">
'''
open(f'{S}/page3/index.html', 'w').write(HEAD + css + '\n</head>' + BODY.replace('@@VTT@@', vtt))
print('ok')
