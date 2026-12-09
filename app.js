/* 복면맨 조까 커리큘럼: 목록(index.html)과 단원 페이지(unit.html)가 함께 쓰는 코드 */
(function () {
  const $ = id => document.getElementById(id);
  const MASK = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2C10.6 2 5 8.6 5 18v9c0 6.6 6.7 11 15 11s15-4.4 15-11v-9C35 8.6 29.4 2 20 2z" fill="var(--ink)"/><rect x="9" y="14" width="22" height="9" rx="4.5" fill="var(--paper)"/><circle cx="15.5" cy="18.5" r="2" fill="var(--ink)"/><circle cx="24.5" cy="18.5" r="2" fill="var(--ink)"/></svg>';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* 끝낸 단원·차시 표시는 보는 사람의 브라우저에만 저장된다 */
  const KEY = 'bokmyeon.joka.v2';
  let saved = { done: {}, lessons: {} };
  try { Object.assign(saved, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  if (!saved.done) saved.done = {};
  if (!saved.lessons) saved.lessons = {};
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };

  const label = u => (u.track === 'math' ? 'M' : 'S') + String(UNITS.filter(x => x.track === u.track).indexOf(u) + 1).padStart(2, '0');
  const ytId = url => { const m = String(url || '').match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : ''; };
  const safeLink = url => /^(https:\/\/|pdf\/)[^\s"'<>]*$/.test(String(url || '')) ? String(url) : '';
  const day = at => { const d = new Date(at); return isNaN(d) ? '' : `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`; };

  /* ───────── 공통: 채널 링크, 이스터 에그 ───────── */
  function bootCommon() {
    if ($('channel') && safeLink(SITE.channelUrl)) $('channel').innerHTML = `<a href="${esc(SITE.channelUrl)}" target="_blank" rel="noopener">복면맨 유튜브 채널</a>`;
    const ig = String(SITE.egg || '').split('').reverse().join('');
    if ($('dm') && /^[A-Za-z0-9._]{1,30}$/.test(ig)) {
      $('dm').hidden = false;
      $('dm').addEventListener('click', () => {
        const url = 'https://www.instagram.com/' + ig + '/';
        $('insta').innerHTML = `<a href="${url}" target="_blank" rel="noopener">@${ig}</a>`;
        $('insta').hidden = false;
      });
    }
  }

  /* ───────── 목록 페이지 ───────── */
  const TRACKS = { math: '수학', sci: '통합과학' };
  function renderTracks() {
    const tab = TRACKS[saved.tab] ? saved.tab : 'math';
    $('track-tabs').innerHTML = Object.keys(TRACKS).map(t => {
      const us = UNITS.filter(u => u.track === t);
      return `<button type="button" role="tab" data-tab="${t}" aria-selected="${t === tab}">${TRACKS[t]}<small>${us.length}단원</small></button>`;
    }).join('');
    const us = UNITS.filter(u => u.track === tab);
    const courses = [...new Set(us.map(u => u.course))];
    $('tracks').innerHTML = courses.map(c => {
      const cu = us.filter(u => u.course === c), done = cu.filter(u => saved.done[u.id]).length;
      const groups = [...new Set(cu.map(u => u.unit))];
      return `<section class="course"><h3>${esc(c)} <small>${done} / ${cu.length} 완료</small></h3>` + groups.map(g =>
        `<h4>${esc(g)}</h4><ul class="units">` + cu.filter(u => u.unit === g).map(u => {
          const n = (u.lessons || []).length, href = 'unit.html?u=' + encodeURIComponent(u.id);
          return `<li>
          <button type="button" class="mark" data-done="${u.id}" aria-pressed="${!!saved.done[u.id]}" aria-label="${esc(u.title)} 완료 표시">${saved.done[u.id] ? MASK : ''}</button>
          <span class="no">${label(u)}</span>
          <span class="name"><a href="${href}"><b>${esc(u.title)}</b></a></span>
          <span class="count${n ? ' has' : ''}">${n ? '차시 ' + n + '개' : '준비 중'}</span>
          <a class="enter" href="${href}" aria-label="${esc(u.title)} 단원으로 들어가기">들어가기</a>
        </li>`;
        }).join('') + '</ul>').join('') + '</section>';
    }).join('');
    const up = UNITS.filter(u => (u.lessons || []).length).length;
    $('progress-note').textContent = `공개된 단원 ${up} / ${UNITS.length}`;
  }
  function renderPosts() {
    const ul = $('posts'); ul.textContent = '';
    const posts = (SITE.posts || []).slice().sort((a, b) => String(b.at).localeCompare(String(a.at)));
    if (!posts.length) {
      const li = document.createElement('li'); li.className = 'empty';
      li.textContent = '아직 올라온 글이 없다.'; ul.appendChild(li); return;
    }
    posts.forEach(p => {
      const li = document.createElement('li');
      const meta = document.createElement('div'); meta.className = 'meta';
      const h = document.createElement('h3'); h.textContent = String(p.title || '');
      const t = document.createElement('time'); t.textContent = day(p.at);
      meta.append(h, t);
      const body = document.createElement('p'); body.textContent = String(p.body || '');
      li.append(meta, body); ul.appendChild(li);
    });
  }
  function bootIndex() {
    const days = Math.ceil((new Date(SITE.openDate + 'T00:00:00+09:00') - Date.now()) / 86400000);
    $('dday').textContent = days > 0 ? 'D-' + days : 'OPEN';
    $('unit-count').textContent = UNITS.length + '단원';
    $('tracks').addEventListener('click', e => {
      const d = e.target.closest('[data-done]');
      if (!d) return;
      const id = d.dataset.done;
      if (saved.done[id]) delete saved.done[id]; else saved.done[id] = true;
      persist(); renderTracks();
    });
    $('track-tabs').addEventListener('click', e => {
      const b = e.target.closest('[data-tab]');
      if (!b || b.dataset.tab === saved.tab) return;
      saved.tab = b.dataset.tab; persist(); renderTracks();
    });
    renderTracks(); renderPosts();
  }

  /* ───────── 단원 페이지 ───────── */
  function renderLessons(u) {
    const ls = u.lessons || [];
    if (!ls.length) {
      $('lessons').outerHTML = '<div class="empty-unit" id="lessons"><b>강의 준비 중</b>2027년 3월부터 이 단원의 강의와 문제지를 올린다.</div>';
      return;
    }
    $('lessons').innerHTML = ls.map((l, i) => {
      const key = u.id + ':' + i, vid = ytId(l.video), pdf = safeLink(l.pdf), sol = safeLink(l.sol), note = safeLink(l.note), on = !!saved.lessons[key];
      return `<li>
        <button type="button" class="mark" data-lesson="${key}" aria-pressed="${on}" aria-label="${esc(l.title)} 완료 표시">${on ? MASK : ''}</button>
        <div>
          <h2><i>${String(i + 1).padStart(2, '0')}</i>${esc(l.title)}</h2>
          ${vid ? `<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/${vid}" title="${esc(l.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>` : '<p class="wait">영상 준비 중</p>'}
          ${pdf || sol || note ? `<div class="links">${note ? `<a href="${esc(note)}" target="_blank" rel="noopener">강의 필기 PDF</a>` : ''}${pdf ? `<a href="${esc(pdf)}" target="_blank" rel="noopener">문제지 PDF</a>` : ''}${sol ? `<a href="${esc(sol)}" target="_blank" rel="noopener">풀이 PDF</a>` : ''}</div>` : ''}
        </div>
      </li>`;
    }).join('');
  }
  function bootUnit() {
    const id = new URLSearchParams(location.search).get('u');
    const i = UNITS.findIndex(x => x.id === id);
    if (i < 0) {
      $('unit-no').hidden = true;
      $('unit-title').textContent = '없는 단원';
      $('unit-where').textContent = '주소가 잘못됐다. 커리큘럼에서 단원을 다시 고르면 된다.';
      $('lessons').hidden = true;
      return;
    }
    const u = UNITS[i];
    document.title = u.title + ' · 복면맨 조까 커리큘럼';
    $('unit-no').textContent = label(u);
    $('unit-title').textContent = u.title;
    $('unit-where').textContent = `${u.course} · ${u.unit}`;
    renderLessons(u);
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-lesson]');
      if (!b) return;
      const key = b.dataset.lesson, on = !saved.lessons[key];
      if (on) saved.lessons[key] = true; else delete saved.lessons[key];
      persist();
      b.setAttribute('aria-pressed', on); b.innerHTML = on ? MASK : '';   // 재생 중인 영상이 끊기지 않게 버튼만 바꾼다
    });
    const link = (v, cls, word) => v ? `<a class="${cls}" href="unit.html?u=${encodeURIComponent(v.id)}"><small>${word} · ${label(v)}</small>${esc(v.title)}</a>` : '';
    $('pager').innerHTML = link(UNITS[i - 1], 'prev', '이전 단원') + link(UNITS[i + 1], 'next', '다음 단원');
  }

  bootCommon();
  if ($('tracks')) bootIndex();
  if ($('unit-title')) bootUnit();
})();
