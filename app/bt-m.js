window.빈터달 = ({ el, jg지기, jg달, jg달폭, jg탑, 지기곳 }) => {
let jg이름층 = null, jg자료 = null;
const jg가름 = 9.5;
function jg층깔기() {
const Z = jg가름, 탑 = ['match', ['slice', ['get', 'k'], 0, 1], ['t', 'j'], true, false], 크기 = z => ['/', ['*', z < 10 ? .62 : 1, z > 10 ? ['+', SZ.t[2], ['*', SZ.t[3], ['get', 's']]] : ['+', SZ.t[0], ['*', SZ.t[1], ['get', 's']]]], 24], 먼 = ['concat', 'f-', ['get', 'k']];
jg이름층 = ['l5', 'lt', 'ls', 'dot'].filter(l => map.getLayer(l)).map(l => [l, map.getFilter(l) || null]);
map.addSource('jg', { type: 'geojson', data: geo([]) });
map.addLayer({ id: 'jg-top', type: 'symbol', source: 'jg', layout: { 'icon-image': ['step', ['zoom'], ['case', ['==', ['get', 'w'], 1], '', 먼], Z, 먼, 12, ['concat', 'i-', ['get', 'k']]], 'icon-size': ['interpolate', ['linear'], ['zoom'], 6, 크기(6), 10, 크기(10), 15, 크기(15)], 'icon-anchor': 'center', 'icon-offset': ['step', ['zoom'], ['literal', [0, 0]], Z, ['case', 탑, ['literal', [0, -14]], ['literal', [0, 14]]]], 'icon-allow-overlap': true, 'icon-ignore-placement': ['step', ['zoom'], false, Z, true], 'icon-padding': 1, 'symbol-sort-key': ['-', 0, ['get', 'o']] } });
for (const [id, z, f, 위] of [['jg-lt', 10.5, 탑, 1], ['jg-ls', 12.8, ['!', 탑], 0]]) { const 띄 = (밑, a, b) => ['interpolate', ['linear'], ['get', 's'], ...[0, 1, 2, 3, 4, 5, 6].flatMap(s => [s, ['literal', [0, (위 ? -1 : 1) * Math.max(밑 * 13, (a + b * s) / 24 * (위 ? 24.1 : 25) + 2) / 13]]])];
map.addLayer({ id, type: 'symbol', source: 'jg', minzoom: z, filter: f, layout: { 'text-field': ['get', 'name'], 'text-font': ['Noto Sans Regular'], 'text-size': 13, 'text-offset': ['interpolate', ['linear'], ['zoom'], 10, 띄(위 ? 1.75 : 1.25, SZ.t[0], SZ.t[1]), 15, 띄(위 ? 2.75 : 2.28, SZ.t[2], SZ.t[3])], 'text-anchor': 위 ? 'bottom' : 'top', 'symbol-sort-key': ['get', 'o'], 'text-optional': true }, paint: { 'text-color': map.getPaintProperty(위 ? 'lt' : 'ls', 'text-color') || '#2b2a27', 'text-halo-color': '#fff', 'text-halo-width': 1.8 } }); }
const 찾 = map.queryRenderedFeatures.bind(map), 묻 = (g, o) => { try { return 찾(g, o); } catch { return []; } }; map.queryRenderedFeatures = (g, o) => { if (map.getZoom() < Z && o?.layers?.includes('tap')) { const f = 묻(g, { ...o, layers: ['jg-top'] }); if (f.length) return f; } return 묻(g, o); };
map.on('mouseenter', 'jg-top', () => map.getCanvas().style.cursor = 'pointer'); map.on('mouseleave', 'jg-top', () => map.getCanvas().style.cursor = '');
jg달띄우기();
}
function jg달띄우기() {
const 캔 = map.getCanvas(), 집 = el('div', { className: 'jg-moon', ariaHidden: 'true' }), 속 = 집.attachShadow({ mode: 'open' }), 멈춤 = matchMedia('(prefers-reduced-motion:reduce)'); 캔.after(집);
속.innerHTML = '<style>div *{position:absolute;left:0;top:0;pointer-events:none;user-select:none}div>*{will-change:transform}.a>*{mix-blend-mode:var(--jgs,darken)}.b,.c{will-change:transform}.c>*{transform-origin:0 0}</style><div class="a"></div><div class="b"></div><div class="c"></div>'; const 통 = [...속.querySelectorAll('div')];
const 섞 = (z, a, b, u, v) => u + (v - u) * Math.min(1, Math.max(0, (z - a) / (b - a))), 크 = (s, z, t = SZ.t) => { const m = (t[0] + t[1] * s) / 24, M = (t[2] + t[3] * s) / 24; return z < 10 ? 섞(z, 6, 10, m * .62, m) : 섞(z, 10, 15, m, M); };
const 메 = 세 => .5 - Math.log(Math.tan(Math.PI * (.25 + 세 / 360))) / Math.PI / 2, 옮 = (e, x, y, k, l = k) => { e.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${k.toFixed(4)},${l.toFixed(4)})`; };
const 색표 = [jg달.밖색, jg달.안색].map(색 => { const 표 = new Uint8ClampedArray(1024); for (let i = 0; i < 256; i++) { const d = i / 255, n = Math.max(1, 색.findIndex(c => c[0] >= d)), [a, ...A] = 색[n - 1], [b, ...B] = 색[n], t = (d - a) / (b - a), 진 = A[3] + (B[3] - A[3]) * t; for (let k = 0; k < 3; k++) 표[i * 4 + k] = 진 ? (A[k] * A[3] * (1 - t) + B[k] * B[3] * t) / 진 : B[k]; 표[i * 4 + 3] = 진 * 255; } return 표; });
const 빛그림 = (표, 점, 선, w, h, 비, c = el('canvas')) => { const W = c.width = Math.ceil(w * 비), H = c.height = Math.ceil(h * 비), 붓 = c.getContext('2d'), 장 = 붓.createImageData(W, H), 칸 = new Uint32Array(장.data.buffer), 색 = new Uint32Array(표.buffer), 줄 = new Float64Array((선.length || 1) * 7), N = 줄.length;
(선.length ? 선 : [[0, 0]]).forEach(([i, j], k) => { const [x, y, r] = 점[i], [u, v, q] = 점[j]; 줄.set([x, y, r, u - x, v - y, q - r, (u - x) ** 2 + (v - y) ** 2 || 1], k * 7); });
for (let y = 0, n = 0; y < H; y++) { const Y = (y + .5) / 비; for (let x = 0; x < W; x++, n++) { const X = (x + .5) / 비; let d = 1; for (let k = 0; k < N; k += 7) { const a = X - 줄[k], b = Y - 줄[k + 1], u = 줄[k + 3], v = 줄[k + 4]; let t = (a * u + b * v) / 줄[k + 6]; t = t < 0 ? 0 : t > 1 ? 1 : t; const p = a - u * t, q = b - v * t, r = 줄[k + 2] + 줄[k + 5] * t, g = (p * p + q * q) / (r * r); if (g < d) d = g; } if (d < 1) 칸[n] = 색[Math.round(Math.sqrt(d) * 255)]; } } 붓.putImageData(장, 0, 0); return c; };
const 밑R = 26, 홑판 = 색표.map((표, i) => { const r = 밑R * (i ? jg달.안 : 1); const h = Math.ceil(r); return 빛그림(표, [[h, h, r]], [], 2 * h, 2 * h, 2.5); }), 홑 = 홑판.map(c => c.toDataURL()), 표시 = {}, 표그림 = k => 표시[k] ||= (() => { const m = map.getImage(k); if (!m) return null; const { width: w, height: h, data } = m.data, c = el('canvas', { width: w, height: h }); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(data), w, h), 0, 0); return { u: c.toDataURL(), w: w / m.pixelRatio, h: h / m.pixelRatio }; })();
let 본 = null, 곳 = [], 이웃 = [], 먼수 = 0, 앞 = '', 묶은줌 = null, 묶은들 = '', 많음 = false, 보임 = true, 맞춤 = 0; const 이음 = new Map(), 빛들 = new Map(), 지는 = new Set(), 표들 = new Map(), 약 = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2;
const 점 = (g, p, 밑 = 0) => ({ i: 0, x: g[0] / 360 + .5, y: 메(g[1]), 가: g, k: p.k, s: p.s, 탑: jg탑(p.k), 뒤: p.w, 밑, 박: 0, px: 0, py: 0, b: 0, R: 0 });
const 고르기 = () => {
본 = jg자료; 곳 = 본.features.map(f => 점(f.geometry.coordinates, f.properties)); 먼수 = 곳.filter(c => !c.뒤).length; 이음.clear(); 비움(); if ((약 || 곳.length > jg달.한도) && !map.getLayer('jg-l1')) { 많은층(); 많음 = false; } const 많 = 곳.length > 300;
곳.forEach((c, i) => { c.i = i; let 짝 = null, 가까 = 9; for (let j = 많 ? Math.max(0, i - 60) : 0; j < i; j++) { const o = 곳[j], g = (o.x - c.x) ** 2 + (o.y - c.y) ** 2; if (g < 가까) { 가까 = g; 짝 = o; } } c.밑 = 짝 ? 가까 < 4e-13 ? 짝.밑 : (짝.밑 + jg달.어긋) % 2 : 0; });
const 있 = new Set(본.features.map(f => f.properties.id)); 이웃 = geo(shown.filter(r => r.지도표시 && !있.has(r.id))).features.map((f, i) => { const p = f.properties, c = 점(f.geometry.coordinates, p); c.i = 'n' + i; c.자 = c.탑 ? SZ.t : p.c == 4 || p.c == 5 ? SZ.w : SZ.s; return c; });
const 종 = [...new Set(본.features.map(f => f.properties.k))].flatMap(k => ['f-' + k, 'i-' + k]).filter(k => !표시[k]), 미리 = () => { if (!map.isMoving() && 종.length) 표그림(종.pop()); if (종.length) setTimeout(미리, 60); }; setTimeout(미리, 300);
};
const 거둠 = 빛 => { for (const a of 빛.숨 || []) a.cancel(); };
const 판놓기 = 빛 => { for (const T of 빛.판 || []) T && 붓판.gl.deleteTexture(T.t); 빛.판 = null; };
const 비움 = () => { for (const 빛 of [...빛들.values(), ...지는]) 판놓기(빛); [...빛들.values(), ...지는].forEach(거둠); for (const t of 통) t.replaceChildren(); 빛들.clear(); 지는.clear(); 표들.clear(); 묶은줌 = null; 앞 = ''; };
const 옅게 = 켬 => { if (많음 === 켬) return; 많음 = 켬; if (켬) 비움(); for (const l of ['jg-l1', 'jg-l2']) map.getLayer(l) && map.setPaintProperty(l, 'icon-opacity', 켬 ? jg달.옅게 : 0); };
const 벌어짐 = (a, b) => { const X = a.px - b.px, Y = a.py - b.py, g = Math.hypot(X, Y), 반 = c => c.탑 && g > 0 ? 1 / Math.hypot(X / g / 9.1, Y / g / 10) : 11; return g * 2 / (a.b + b.b) - 반(a) - 반(b); }, 사이 = (a, b) => Math.hypot(a.px - b.px, a.py - b.py);
const 묶기 = (들, 멀) => {
const 짝 = [], 뿌 = new Map(들.map(c => [c, c])), 찾 = c => { while (뿌.get(c) !== c) c = 뿌.get(c); return c; }, 무리 = new Map(들.map(c => [c, { 들: [c], 선: [] }])), 옛 = new Set(이음.keys()); 이음.clear();
들.forEach((c, i) => { for (let j = 0; j < i; j++) { const o = 들[j], g = 사이(c, o); if (g < (c.R + o.R) * jg달.크게) 짝.push([g, o, c]); } });
for (const [, a, b] of 짝.sort((x, y) => x[0] - y[0])) { const p = 찾(a), q = 찾(b), k = a.i + '+' + b.i, 배 = (a.b + b.b) / 2; p.i < q.i ? 뿌.set(q, p) : 뿌.set(p, q); const 틈 = 벌어짐(a, b); if (틈 > (멀 ? jg달.포갬 : jg달.맞닿) + (옛.has(k) ? 1.5 : 0)) continue; const A = 무리.get(a), B = 무리.get(b); if (A !== B) { if (A.들.some(x => B.들.some(y => 사이(x, y) > (멀 ? 27 : 42) * 배))) continue; A.들.push(...B.들); A.선.push(...B.선); for (const x of B.들) 무리.set(x, A); } A.선.push([a, b]); 이음.set(k, 틈); }
for (const c of 들) c.박 = 찾(c).밑; return [...new Set(무리.values())];
};
const 숨 = (빛, 겹) => { const [작, 큰] = 겹 ? jg달.안숨 : [jg달.밖숨, [jg달.크게, 1]], r = 빛.R * (겹 ? jg달.안 : 1), 배 = k => `scale(${빛.반.map(v => ((v + r * k) / (v + r)).toFixed(4))})`; return [{ transform: 배(작[0]), opacity: 작[1] }, { transform: 배(큰[0]), opacity: 큰[1] }]; };
const 싸개 = 들 => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9, R = 0; for (const o of 들) { a = Math.min(a, o.px); b = Math.min(b, o.py); c = Math.max(c, o.px); d = Math.max(d, o.py); R = Math.max(R, o.R); } return { x: (a + c) / 2, y: (b + d) / 2, 반: [(c - a) / 2, (d - b) / 2], R }; };
const 꼴 = (빛, z, 비) => {
const q = 싸개(빛.들); 빛.z = z; 빛.반 = q.반; 빛.R = q.R; 빛.겹.forEach((w, i) => { const m = i ? jg달.안 : 1, r = q.R * m, 칸 = 빛.칸[i] = q.반.map(v => Math.ceil(v + r)), 넓 = 2 * 칸[0], 높 = 2 * 칸[1], c = w.firstChild;
빛.결 = null; c.때 = (c.때 || 0) + 1; 빛그림(색표[i], 빛.들.map(c => [c.px - q.x + 넓 / 2, c.py - q.y + 높 / 2, c.R * m]), 빛.선.map(l => l.map(c => 빛.들.indexOf(c))), 넓, 높, 비, c); c.style.cssText = `width:${넓}px;height:${높}px;left:${-넓 / 2}px;top:${-높 / 2}px`; 빛.숨?.[i].effect.setKeyframes(숨(빛, i)); });
};
const 새빛 = 무 => ({ 반: [0, 0], R: 밑R, 칸: [26, Math.ceil(26 * jg달.안)].map(h => [h, h]), 박: 무.들[0].박, 겹: [0, 1].map(i => { const w = el('div'), 하나 = 무.들.length < 2, r = Math.ceil(밑R * (i ? jg달.안 : 1)), c = 하나 ? el('img', { src: 홑[i], alt: '', decoding: 'sync' }) : el('canvas'); if (하나) c.style.cssText = `width:${2 * r}px;height:${2 * r}px;left:${-r}px;top:${-r}px`; w.append(c); return w; }) });
let 섰 = null, 밀림 = 0, 이을 = 0, 쉼 = false; const 지금 = () => 섰 ?? document.timeline.currentTime - 밀림, 맞춰 = (빛, a) => { if (섰 === null) a.startTime = 밀림 - 빛.박 * jg달.때; else { a.pause(); a.currentTime = 섰 + 빛.박 * jg달.때; } };
const 서기 = () => { 쉼 = false; clearTimeout(이을); clearTimeout(맞춤); if (섰 !== null) return; 섰 = 지금(); for (const 빛 of [...빛들.values(), ...지는]) if (빛.결 = null, 빛.숨) { 빛.박 = (빛.숨[0].currentTime - 섰) / jg달.때; for (const a of 빛.숨) { a.playbackRate = 1; 맞춰(빛, a); } } };
const 잇기 = () => { 밀림 = document.timeline.currentTime - 섰; 섰 = null; for (const 빛 of 빛들.values()) for (const a of 빛.숨 || []) 맞춰(빛, a); 맞추기(); };
const 맞추기 = () => {
clearTimeout(맞춤); let 긴 = 0; for (const 빛 of 빛들.values()) if (빛.숨) { let d = 빛.들[0].박 - 빛.박; d -= 2 * Math.round(d / 2); if (Math.abs(d) > .01) { for (const a of 빛.숨) a.updatePlaybackRate(1 + d / 2); 긴 = 1; } }
if (긴) 맞춤 = setTimeout(() => { for (const 빛 of 빛들.values()) if (빛.숨) { 빛.박 = 빛.들[0].박; for (const a of 빛.숨) { a.playbackRate = 1; 맞춰(빛, a); } } }, 2 * jg달.때);
};
const 데움 = new Set(), 데우기 = () => {
const 위성 = !!캔.closest('.sat'), 열 = 위성 + '|' + 멈춤.matches; if (데움.has(열)) return; 데움.add(열); const 넣은 = [위성 ? '#000' : '#fff', 'transparent'].flatMap((색, 겹) => { const 판 = () => { const c = el('canvas', { width: 24, height: 24 }), 붓 = c.getContext('2d'); 붓.fillStyle = 색; 붓.fillRect(0, 0, 24, 24); return c; }, 주소 = 판().toDataURL(), 들 = [[0, 9, 9], [0, 29.4, 9.4], [1, 49, 9], [1, w - 4.3, 9.4]].map(([캔버스, x, y]) => { const e = el('div'), c = 캔버스 ? 판() : el('img', { src: 주소, alt: '', decoding: 'sync' }); c.style.cssText = `width:8px;height:8px;will-change:opacity;opacity:${멈춤.matches ? 1 : .9}`; e.style.transform = `translate(${x}px,${y}px)`; e.append(c); return e; });
if (겹) { const e = el('div'), s = 64 / devicePixelRatio; e.style.cssText = 'opacity:.5;transform:translate(60.4px,30.4px) scale(.97)'; for (let i = 2; i--;) { const c = el('img', { src: 주소, alt: '', decoding: 'sync' }); c.style.cssText = `width:${s}px;height:${s}px;will-change:opacity;opacity:.9`; e.append(c); } 들.push(e); }
통[겹].append(...들); return 들; });
setTimeout(() => 넣은.forEach(e => e.remove()), 1000);
};
let 직접 = false, 붓판 = null, 되돌 = false; const 옅기 = 빛 => { const t = Math.min(1, (performance.now() - 빛.옅) / 300); return 빛.짐 ? 1 - t : t; };
const 붓만들기 = () => { const gl = map.painter?.context?.gl; if (!(window.WebGL2RenderingContext && gl instanceof WebGL2RenderingContext)) return false; const 짜 = gl.createProgram();
for (const [꼴, 글] of [[gl.VERTEX_SHADER, 'uniform vec4 q[32];uniform float o[32];out vec2 u;flat out float a;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1);u=p;a=o[gl_InstanceID];vec4 r=q[gl_InstanceID];gl_Position=vec4(r.xy+p*r.zw,0,1);}'], [gl.FRAGMENT_SHADER, 'uniform sampler2D s,b;uniform int m;in vec2 u;flat in float a;out vec4 c;void main(){vec4 t=texture(s,u)*a;if(m>0&&t.a>0.){vec3 v=t.rgb/t.a,d=texelFetch(b,ivec2(gl_FragCoord.xy),0).rgb;t.rgb=(m>1?max(v,d):min(v,d))*t.a;}c=t;}']]) { const h = gl.createShader(꼴); gl.shaderSource(h, '#version 300 es\nprecision highp float;precision highp int;' + 글); gl.compileShader(h); gl.attachShader(짜, h); } gl.linkProgram(짜); if (!gl.getProgramParameter(짜, gl.LINK_STATUS)) return false;
const 새판 = (그림, 결 = gl.LINEAR) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, 결], [gl.TEXTURE_MAG_FILTER, 결], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); if (그림) 올려(그림); return t; }, 올려 = 그림 => { gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, 그림); };
return { gl, 짜, 새판, 올려, 칸: gl.createVertexArray(), 홑: 홑판.map(c => 새판(c)), 밑: 새판(null, gl.NEAREST), W: 0, H: 0, ...Object.fromEntries(['q', 'o', 's', 'b', 'm'].map(k => [k, gl.getUniformLocation(짜, k)])), 네: new Float32Array(128), 진: new Float32Array(32) }; };
const 직접그리기 = 시험 => {
const B = 붓판, { gl } = B, W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, 비 = W / w, 법 = 캔.closest('.sat') ? 2 : 1, 층 = [[], []];
gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); for (const k of [gl.DEPTH_TEST, gl.STENCIL_TEST, gl.CULL_FACE, gl.SCISSOR_TEST]) gl.disable(k); gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.colorMask(true, true, true, true); gl.useProgram(B.짜); gl.bindVertexArray(B.칸); gl.uniform1i(B.s, 0); gl.uniform1i(B.b, 1); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.밑);
if (B.W !== W || B.H !== H) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, B.W = W, B.H = H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); }
if (시험) for (const i of [0, 1]) 층[i].push({ x: 2 / 비, y: 2 / 비, a: 1 / 비, b: 1 / 비, 진: 0, 판: B.홑[i], 차: 0 });
else for (const 빛 of [...빛들.values(), ...지는]) { const q = 빛.q; if (!q || 빛.밖) continue; 빛.결 ||= [0, 1].map(i => { if (!빛.숨) return [1, 1, 1]; const [A, Z] = 숨(빛, i), p = 빛.숨[i].effect.getComputedTiming().progress ?? 0, 수 = s => s.transform.slice(6, -1).split(',').map(Number), a = 수(A), z = 수(Z); return [a[0] + (z[0] - a[0]) * p, a[1] + (z[1] - a[1]) * p, A.opacity + (Z.opacity - A.opacity) * p]; }); const 옅 = 옅기(빛); if (옅 < 1) B.더 = true;
for (const i of [0, 1]) { const m = i ? jg달.안 : 1, [kx, ky, 진] = 빛.결[i], c = 빛.겹[i].firstChild; let 판 = B.홑[i]; if (c.getContext) { const T = 빛.판 ||= []; if (T[i] !== undefined && T[i].때 === c.때) 판 = T[i].t; else { gl.activeTexture(gl.TEXTURE0); if (T[i]) { gl.bindTexture(gl.TEXTURE_2D, T[i].t); B.올려(c); } else T[i] = { t: B.새판(c) }; T[i].때 = c.때; 판 = T[i].t; } }
const [a, b] = [kx, ky].map((k, n) => 빛.칸[i][n] * k * (q.반[n] + q.R * m) / (빛.반[n] + 빛.R * m)); let 차 = 0; if (!i) for (const o of 층[0]) if (Math.abs(o.x - q.x) < o.a + a + 1 && Math.abs(o.y - q.y) < o.b + b + 1) 차 = Math.max(차, o.차 + 1); 층[i].push({ x: q.x, y: q.y, a, b, 진: 진 * 옅, 판, 차 }); } }
gl.activeTexture(gl.TEXTURE1); const 긋 = (들, m) => { gl.uniform1i(B.m, m); if (m) for (const o of 들) { const x = Math.max(0, Math.floor((o.x - o.a) * 비) - 1), y = Math.max(0, H - Math.ceil((o.y + o.b) * 비) - 1), X = Math.min(W, Math.ceil((o.x + o.a) * 비) + 1), Y = Math.min(H, H - Math.floor((o.y - o.b) * 비) + 1); if (X > x && Y > y) gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, x, y, x, y, X - x, Y - y); }
gl.activeTexture(gl.TEXTURE0); for (let i = 0; i < 들.length;) { const 판 = 들[i].판; let n = 0; for (; i < 들.length && n < 32 && 들[i].판 === 판; i++, n++) { const o = 들[i]; B.네.set([(o.x - o.a) * 비 / W * 2 - 1, 1 - (o.y - o.b) * 비 / H * 2, o.a * 4 * 비 / W, -o.b * 4 * 비 / H], n * 4); B.진[n] = o.진; } gl.bindTexture(gl.TEXTURE_2D, 판); gl.uniform4fv(B.q, B.네, 0, n * 4); gl.uniform1fv(B.o, B.진, 0, n); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); } gl.activeTexture(gl.TEXTURE1); };
for (let 차 = 0; ; 차++) { const 들 = 층[0].filter(o => o.차 === 차); if (!들.length) break; 긋(들, 법); } 긋(층[1], 0); gl.bindVertexArray(null); map.painter.context.setDirty();
};
const 바꿈 = 켬 => { 직접 = 켬; 되돌 = false; for (const t of [통[0], 통[1]]) t.style.display = 켬 ? 'none' : ''; 밀점 = null; 앞 = ''; for (const 빛 of [...빛들.values(), ...지는, ...표들.values()]) 빛.밖 = false; };
const 그린뒤 = () => {
if (직접 && 되돌 && !map.isMoving()) 바꿈(false); else if (!직접 && 붓판 && 섰 !== null && map.isMoving() && w > 820 && 빛들.size) 바꿈(true); 맞게(); if (!붓판) { if (붓판 === null && 빛들.size && w > 820) { try { 붓판 = 붓만들기(); } catch { 붓판 = false; } if (붓판) try { 직접그리기(true); } catch { 붓판 = false; } map.painter?.context?.setDirty?.(); } return; }
if (직접) { 붓판.더 = false; 직접그리기(); if (붓판.더) map.triggerRepaint(); }
};
const 짓기 = (들, 멀, z, 폭, 끝) => {
const 무리들 = 묶기(들, 멀), 남 = new Set(), 새 = []; 묶은줌 = 끝 ? z : z + 1e-9;
for (const 무 of 무리들) { 무.들.sort((a, b) => a.i - b.i); const k = 무.들.map(c => c.i).join('+'); 남.add(k); let 빛 = 빛들.get(k); if (!빛) { 빛들.set(k, 빛 = 새빛(무)); 빛.옅 = performance.now(); 새.push(빛); } 빛.들 = 무.들; 빛.선 = 무.선; if (무.들.length > 1 && 새.at(-1) === 빛) 꼴(빛, -1, .8); }
for (const [k, 빛] of 빛들) if (!남.has(k)) { 빛들.delete(k); 지는.add(빛); 빛.옅 = performance.now(); 빛.짐 = true; for (const w of 빛.겹) w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).onfinish = () => { w.remove(); 거둠(빛); 판놓기(빛); 지는.delete(빛); }; }
if (새.length) 데우기(); 통[0].append(...새.map(v => v.겹[0])); 통[1].append(...새.map(v => v.겹[1])); if (!멈춤.matches) for (const 빛 of 새) 빛.숨 = 빛.겹.map((w, i) => { const a = w.firstChild.animate(숨(빛, i), { duration: jg달.때, direction: 'alternate', iterations: 1 / 0, easing: 'cubic-bezier(.364,0,.636,1)' }); 맞춰(빛, a); w.animate([{ opacity: 0 }, { opacity: 1 }], 300); return a; });
const 곁 = 멀 || z < 11 ? [] : 이웃.filter(c => (z >= 12 || !c.탑) && 자리(c, z, 0, 폭, c.자) && 들.some(o => 사이(c, o) < o.R * .7 + c.b * 12)), 있 = new Set(), 앞글 = z >= 12 ? 'i-' : 'f-';
for (const c of [...곁, ...들]) { const k = c.i + (c.자 ? 'i-' : 앞글), g = 표그림((c.자 ? 'i-' : 앞글) + c.k); if (!g) continue; 있.add(k); if (!표들.has(k)) { const e = el('img', { src: g.u, alt: '', decoding: 'sync' }); c.자 ? 통[2].prepend(e) : 통[2].append(e); 표들.set(k, { c, e, g, b: 0 }); } }
for (const [k, m] of 표들) if (!있.has(k)) { m.e.remove(); 표들.delete(k); }
if (새.length && !끝 && !map.isMoving()) { 서기(); 다듬기(); }
};
let 중 = null, cx = 0, cy = 0, 곧 = true, w = 캔.clientWidth, h = 캔.clientHeight;
const 자리 = (c, z, 멀, 폭, 자) => {
if (곧) { c.px = 중.x + (c.x - cx) * 폭; c.py = 중.y + (c.y - cy) * 폭; } else { const p = map.project(c.가); c.px = p.x; c.py = p.y; } if (c.px < -120 || c.py < -120 || c.px > w + 120 || c.py > h + 120) return false; c.b = 크(c.s, z, 자); c.R = jg달폭(c.b) * (멀 && 먼수 > jg달.많으면 ? jg달.좁게 : 1); c.표 = (멀 ? 0 : c.탑 ? -14 : 14) * c.b; c.내 = c.표 + (c.탑 ? jg달.내림 * c.b : 0); c.py += c.내; return true;
};
let 밀 = [0, 0], 밀점 = null; const 밖인가 = (x, y, a, b) => x + a < -4 || y + b < -4 || x - a > w + 4 || y - b > h + 4, 치워 = e => { e.style.transform = 'translate(-9999px,0)'; };
const 겹밀기 = (x, y) => { 밀 = [x, y]; for (const c of [통[1], 통[2]]) c.style.transform = x || y ? `translate(${x.toFixed(2)}px,${y.toFixed(2)}px)` : ''; };
const 빛놓기 = (빛, 끌림) => { const q = 싸개(빛.들), 넘 = q.R * jg달.크게, 밖 = 밖인가(q.x, q.y, q.반[0] + 넘, q.반[1] + 넘), 앞밖 = 빛.밖; 빛.밖 = 밖; if (직접) { 빛.q = q; return; } if (밖) { if (!앞밖) 빛.겹.forEach(치워); return; }
빛.겹.forEach((e, i) => { if (i && 끌림 && !앞밖) return; const m = i ? jg달.안 : 1, k = n => (q.반[n] + q.R * m) / (빛.반[n] + 빛.R * m); 옮(e, q.x - (i && 밀[0]), q.y - (i && 밀[1]), k(0), k(1)); }); };
const 표놓기 = (m, 새로, 끌림) => { const { c, e, g } = m, x = c.px, y = c.py - c.내 + c.표, a = g.w * c.b / 2, b = g.h * c.b / 2, 밖 = 밖인가(x, y, a, b), 앞밖 = m.밖; m.밖 = 밖; if (!m.b || 새로) { m.b = c.b; e.style.width = g.w * c.b + 'px'; e.style.height = g.h * c.b + 'px'; } if (밖) { if (!앞밖) 치워(e); return; } if (!끌림 || 앞밖 || 새로) 옮(e, x - a - 밀[0], y - b - 밀[1], c.b / m.b); };
const 다듬기 = () => { let 셈 = false; const 처 = performance.now(), z = map.getZoom(), 다음 = () => { 이을 = setTimeout(() => requestAnimationFrame(한), 0); }, 한 = () => { if (섰 === null || map.isMoving()) return; if (!쉼 && performance.now() - 처 < 1000) { 이을 = setTimeout(한, 50); return; }
if (직접) { 되돌 = true; map.triggerRepaint(); return 다음(); }
if (!셈) { 셈 = true; 맞게(true); return 다음(); }
const 빛 = [...빛들.values()].find(v => v.들.length > 1 && v.z !== z), 표 = 빛 ? [] : [...표들.values()].filter(m => m.b !== m.c.b).slice(0, 6); if (빛) { 꼴(빛, z, 1.5); 빛놓기(빛); } for (const m of 표) 표놓기(m, true);
if (빛 || 표.length) 다음(); else 잇기(); }; clearTimeout(이을); 이을 = setTimeout(한, 200); };
const 맞게 = 끝 => {
if (!jg자료 || !보임) return; const z = map.getZoom(), 가운 = map.getCenter(); const 이제 = [z, 가운.lng, 가운.lat, w, h, map.getPitch(), map.getBearing()].join(); if (본 !== jg자료) 고르기(); if (이제 === 앞 && 끝 !== true) return; 앞 = 이제;
const 멀 = z < jg가름, 폭 = 512 * 2 ** z; 중 = map.project(가운); 곧 = !map.getPitch() && !map.getBearing(); cx = 가운.lng / 360 + .5; cy = 메(가운.lat); const 들 = []; let 셈 = 0; for (const c of 곳) if (!(멀 && c.뒤) && 자리(c, z, 멀, 폭)) { 들.push(c); if (c.px > -9 && c.py > -9 && c.px < w + 9 && c.py < h + 9) 셈++; }
옅게(약 || 셈 > jg달.한도 * (많음 ? .75 : 1) || 들.length > jg달.한도 * 2 + 10 || (많음 && 끝 !== true && map.isMoving())); if (많음) return; let 지음 = false; const 글 = 멀 + 들.map(c => c.i).join(); if (글 !== 묶은들 || 묶은줌 === null || Math.abs(z - 묶은줌) > .1 || (끝 === true && z !== 묶은줌)) { 짓기(들, 멀, z, 폭, 끝 === true); 묶은들 = 글; 지음 = true; }
const 원 = [중.x - cx * 폭, 중.y - cy * 폭], 끌림 = 곧 && !지음 && 밀점 && 밀점[2] === z; if (끌림) 겹밀기(원[0] - 밀점[0], 원[1] - 밀점[1]); else { 밀점 = 곧 ? [...원, z] : null; if (밀[0] || 밀[1]) 겹밀기(0, 0); }
for (const 빛 of 빛들.values()) 빛놓기(빛, 끌림); for (const 빛 of 지는) 빛놓기(빛, 끌림);
for (const m of 표들.values()) if (!m.c.자 || 자리(m.c, z, 멀, 폭, m.c.자)) 표놓기(m, false, 끌림); else if (!m.밖) { m.밖 = true; 치워(m.e); }
};
const 크기 = (z, m) => { const s = ['get', 's'], 폭 = ['+', SZ.t[z > 10 ? 2 : 0], ['*', SZ.t[z > 10 ? 3 : 1], s]]; return ['/', ['+', jg달.바탕, ['*', jg달.칸 / 24 * (z < 10 ? .62 : 1), 폭]], 밑R / m]; }, 밑층 = map.getStyle().layers.find(l => l.type === 'symbol' && !/one_way/.test(l.id))?.id;
const 많은층 = () => 색표.forEach((표, i) => { const r = 밑R * (i ? jg달.안 : 1), c = 빛그림(표, [[r, r, r]], [], 2 * r, 2 * r, 1), n = 'jg-l' + (i + 1), 탑 = ['match', ['slice', ['get', 'k'], 0, 1], ['t', 'j'], true, false], 내 = b => ['literal', [0, b * 24 * 밑R / jg달폭(1) / 24]]; map.addImage(n, c.getContext('2d').getImageData(0, 0, c.width, c.height), { pixelRatio: 1 }); map.addLayer({ id: n, type: 'symbol', source: 'jg', layout: { 'icon-image': n, 'icon-allow-overlap': true, 'icon-ignore-placement': true, 'icon-size': ['interpolate', ['linear'], ['zoom'], 6, 크기(6, jg달.좁게), 10, 크기(10, 1), 15, 크기(15, 1)], 'icon-offset': ['step', ['zoom'], 내(0), jg가름, ['case', 탑, 내(-14 + jg달.내림), 내(14)]] }, paint: { 'icon-opacity': 0 } }, 밑층); });
map.on('resize', () => { w = 캔.clientWidth; h = 캔.clientHeight; });
map.on('render', 그린뒤); map.on('movestart', 서기); map.on('idle', () => { 쉼 = true; if (빛들.size) 데우기(); }); map.on('moveend', () => { 서기(); 맞게(); 다듬기(); }); 멈춤.addEventListener('change', () => { 비움(); 맞게(); }); new IntersectionObserver(([e]) => { 보임 = e.isIntersecting; 보임 ? 맞게() : 비움(); }).observe(캔);
집.jg = { 달: jg달, 빛들, 표들, get 많음() { return 많음; }, get 직접() { return 직접; }, 덩이: () => { const 이 = [...빛들.values()]; return { 곳: 이.reduce((n, v) => n + v.들.length, 0), 빛: 이.length, 이음: 이음.size, 긴: Math.max(-99, ...이음.values()) }; } };
}
jg층깔기();
return () => {
const 된 = geo(shown.filter(r => r.지도표시 && jg지기(r.id))), 곳 = f => f.geometry.coordinates.map(v => v.toFixed(3)).join(), 탑 = f => 'tj'.includes(f.properties.k[0]), 탑곳 = new Set(된.features.filter(탑).map(곳));
for (const f of 된.features) f.properties.w = !탑(f) && 탑곳.has(곳(f)) ? 1 : 0;
jg자료 = 된; map.getSource('jg').setData(된);
const ids = 지기곳();
const 뺌 = ['!', ['in', ['get', 'id'], ['literal', ids]]]; for (const [l, f] of jg이름층) map.setFilter(l, ids.length ? f ? ['all', f, 뺌] : 뺌 : f);
};
};
