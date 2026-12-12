// Interactive companion for the Chinese diffusion article. No network requests or model calls.
(() => {
  'use strict';
  const root = document.querySelector('[data-diffusion-intro]');
  if (!root || !window.HTMLDialogElement?.prototype.showModal) return;
  const lessons = {};
  const ink = 'var(--di-ink)', muted = 'var(--di-muted)', rule = 'var(--di-line)', paper = 'var(--di-paper)';
  const red = 'var(--di-red)', teal = 'var(--di-teal)', gold = 'var(--di-gold)', blue = 'var(--di-blue)';
  const rose = 'var(--di-rose)', mint = 'var(--di-mint)';
  const fmt = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('-', '−');
  const pct = (x, d = 0) => fmt(100 * x, d) + '%';
  const svg = (height, body, alt) => `<svg viewBox="0 0 480 ${height}" role="img" aria-label="${alt}">${body}</svg>`;
  const txt = (x,y,t,c=ink,s=17,a='middle',w=500) => `<text x="${x}" y="${y}" fill="${c}" font-size="${s}" text-anchor="${a}" font-weight="${w}">${t}</text>`;
  const line = (x,y,X,Y,c=rule,w=1.5,d='') => `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d||'none'}"/>`;
  const dot = (x,y,r,c,s='none',w=1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const rect = (x,y,width,height,c,rx=4) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${c}" rx="${rx}"/>`;
  function rng(seed) {
    let n = seed | 0;
    return () => {
      n = (n + 0x6d2b79f5) | 0;
      let x = Math.imul(n ^ (n >>> 15), 1 | n);
      x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Same two branches throughout the discrete example. Only the reward multiplier changes.
  lessons.target = {
    steps:['原模型','加权','归一化','挑最高分'],
    controls:[['m','画全时的权重',1,10,0.5,4,' 倍'],['n','独立生成',1,12,1,10,' 张',[3]]],
    draw(i,{m,n}) {
      const p = m/(4+m), best = 1-0.8**n;
      const rows = [
        ['原模型',0.2,'20%'],['加权后',p,pct(p,1)],['取最高分',best,pct(best,1)]
      ];
      let body = dot(25,20,6,teal)+txt(40,26,'只有书',ink,17,'start')+dot(180,20,6,red)+txt(195,26,'书和电脑都有',ink,17,'start');
      rows.forEach(([label,x,value],j)=>{
        const y=53+53*j;
        const show=j===0||i>=j+1, raw=j===1&&i===1;
        const width=raw?240/(0.8+0.2*m):240;
        body+=txt(11,y+20,label,show||raw?ink:muted,17,'start')+rect(102,y,240,28,rule,3);
        if(show||raw){
          const l=raw?width*.8:width*(1-x);
          body+=rect(102,y,l,28,teal,2)+rect(102+l,y,240-l,28,red,2);
        }
        if(!i && j===1)body+=txt(222,y+20,'画全的权重 × '+fmt(m,1),ink,16);
        body+=txt(465,y+21,raw?'0.2 × '+fmt(m,1):show?value:'待计算',show||raw?red:muted,18,'end',600);
      });
      const math=['P(画全) = 0.20',`0.80 × 1 + 0.20 × ${fmt(m,1)} = ${fmt(0.8+0.2*m)}`,`π(画全) = ${fmt(.2*m)} / ${fmt(.8+.2*m)} = ${pct(p,1)}`,`P(至少画全一次) = 1 − 0.8<sup>${n}</sup> ≈ ${pct(best,1)}`][i];
      const note=['只考虑两种结果。平均每画五张，四张只有书，一张还有电脑。先设一个偏好倍数，猜猜加权后画全的概率。', '把画全的那一类乘上偏好权重。右侧是它的未归一化质量，条形图比较两类质量的比例。','把两类质量除以总和，才得到目标概率。试试把权重调到 4，原本少见的那一类恰好占一半。',`生成 ${n} 张再挑最高分，只要有一张画全就会选它。调节张数，看看这个概率和目标 ${pct(p,1)} 相差多少。这里假定画全的评分更高。`][i];
      return {art:svg(198,body,'比较原模型、按偏好加权和挑选最高分得到的画全概率'),math,note};
    }
  };

  lessons.doob = {
    steps:['两条路','往回算','先选路','再选终点'],
    controls:[['m','画全时的权重',1,10,0.5,4,' 倍']],
    draw(i,{m}) {
      const a=.7+.3*m,b=.9+.1*m,p=a/(a+b);
      let body=txt(52,20,'起点',muted)+txt(211,20,'半成品',muted)+txt(409,20,'成品',muted);
      for (const [j,c,r,H,name] of [[0,red,.3,a,'A'],[1,teal,.1,b,'B']]) {
        const y=69+111*j, q=j?1-p:p;
        body+=line(46,125,210,y,c,2+(i>=2?5*q:2))+dot(210,y,16,c)+txt(210,y+6,name,paper,17,'middle',700)
          +txt(114,j?184:77,pct(i>=2?q:.5,1),c,17,'middle',600)
          +txt(210,y+39,i>=1?'H = '+fmt(H):'H = ?',c,16);
        for (const k of [0,1]) {
          const end=y-24+48*k;
          const prob=i===3?r*m/H:r;
          body+=line(227,y,360,end,k?muted:c,2)+dot(360,end,5,k?muted:c)
            +txt(291,end+(k?16:-2),pct(k?1-prob:prob,1),k?muted:c,16)
            +txt(376,end+6,k?'只有书 × 1':'画全 × '+fmt(m,1),k?muted:ink,16,'start');
        }
      }
      body+=dot(46,125,17,ink)+txt(46,131,'x',paper,18);
      const math=['½ × 30% + ½ × 10% = 20%',`H(A) = 0.7 + 0.3 × ${fmt(m,1)} = ${fmt(a)}`,`Q(A) = ${fmt(a)} / (${fmt(a)} + ${fmt(b)}) = ${pct(p,1)}`,`Q(画全) = ${pct(p,1)} × ${pct(.3*m/a,1)} + ${pct(1-p,1)} × ${pct(.1*m/b,1)} ≈ ${pct(m/(4+m),1)}`][i];
      const note=['基础模型先等概率选 A 或 B。走 A 有三成机会画全，走 B 只有一成。',`站在 A 看未来，七成只能得到 1，三成能得到 ${fmt(m,1)}。同样算出 H(B) = ${fmt(b)}。这一步从终点往回算。`,'现在从起点往前走。原来两条路各占一半，各乘以它们的未来平均权重后再归一化。', '在 A、B 内部也按终点偏好重新抽样。两条路加起来，画全的概率就和直接对成品加权一样。图中概率经过四舍五入。'][i];
      return {art:svg(235,body,'从终点回推 A 与 B 的价值，再由起点按价值改变转移概率'),math,note};
    }
  };
  // Binary teaching examples. All proposal paths retain positive probability.
  function pathCurve(x, y, x1, y1, color, width = 3) {
    const mid = (x + x1) / 2;
    return `<path d="M${x} ${y} C${mid} ${y} ${mid} ${y1} ${x1} ${y1}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  }

  function pathShare(y, label, share, color) {
    return txt(18, y + 6, label, ink, 17, 'start') +
      rect(120, y - 8, 262, 16, rule, 3) + rect(120, y - 8, 262 * share, 16, color, 3) +
      txt(463, y + 6, pct(share, 1), color, 18, 'end', 650);
  }

  lessons.urge = {
    steps: ['改走法', '求概率比', '乘偏好', '合并路径'],
    controls: [['q', '提议走 A 的概率', 10, 90, 5, 80, '%']],
    draw(i, {q}) {
      const a = q / 100, b = 1 - a, qa = .6 * a, qb = .2 * b;
      const ra = 4 * .15 / qa, rb = 4 * .05 / qb;
      let g = '';
      if (i < 3) {
        const header = ['提议概率 Q', '基础概率 P / 提议概率 Q', '整条路的概率与权重'][i];
        g += txt(240, 24, header, muted);
        [0, 1].forEach(j => {
          const y = j ? 167 : 62, ty = j ? 194 : 50, c = j ? teal : red;
          const branch = j ? b : a, hit = j ? .2 : .6;
          const start = [pct(branch), '0.50 / ' + fmt(branch), 'Q = ' + pct(branch * hit)][i];
          const end = [pct(hit), fmt(hit / 2) + ' / ' + fmt(hit), 'R ≈ ' + fmt(j ? rb : ra)][i];
          g += pathCurve(52, 115, 236, y, c, 2 + 6 * branch) +
            pathCurve(236, y, 415, 115, c, 2 + 6 * branch * hit) +
            txt(124, ty, start, c, 18) + txt(352, ty, end, c, 18) +
            dot(236, y, 18, c) + txt(236, y + 6, j ? 'B' : 'A', paper, 18, 'middle', 650);
        });
        g += rect(10, 96, 57, 38, paper, 7) + txt(38, 121, '起点', ink, 18) +
          rect(375, 96, 104, 38, paper, 7) + txt(426, 121, '书和电脑', ink, 18) +
          txt(236, 121, i === 2 ? 'φ = 4' : '只画出成功的路', muted);
      } else {
        g = txt(240, 25, '同时画出书和电脑的概率', muted) +
          pathShare(65, '基础模型', .2, blue) + pathShare(119, '直接提议', qa + qb, red) +
          pathShare(173, '路径校正', .5, teal);
      }
      const math = [
        `Q(画全) = ${pct(a)} × 60% + ${pct(b)} × 20% = ${pct(qa + qb)}`,
        `A 路的 P / Q = (0.50 / ${fmt(a)}) × (0.30 / 0.60) ≈ ${fmt(.15 / qa, 3)}`,
        `R<sub>A</sub> = 4 × 0.15 / ${fmt(qa)} ≈ ${fmt(ra)}　 R<sub>B</sub> = 4 × 0.05 / ${fmt(qb)} ≈ ${fmt(rb)}`,
        'π(画全) = (0.60 + 0.20) / (0.60 + 0.20 + 0.80) = 50%'
      ][i];
      const note = [
        '基础模型把两条路各走一半，画全的机会分别为 30% 和 10%。现在把这两个机会都翻倍，再拖动滑块，看画全的概率怎么变。',
        '沿 A 路把两段的概率比相乘。试试让提议更偏爱 A，看看这条路每次被抽中时该算多少份。',
        `两条路都画全了，偏好同为 4。经 A 画全的概率从 15% 变成 ${pct(qa)}，经 B 则从 5% 变成 ${pct(qb)}。权重会补偿各自的变化。`,
        '把每条路的 Q 乘回 R，经 A、B 画全的质量分别固定为 0.60、0.20。没画全的偏好为 1，质量合计 0.80。拖动滑块，只有中间那根柱子会动。'
      ][i];
      return {art: svg(209, g, `提议走 A 的概率为 ${pct(a)}，画全的概率为 ${pct(qa + qb)}，加权归一化后为 50%。`), math, note};
    }
  };

  lessons.smc = {
    steps: ['给分', '复制一次', '再复制'],
    controls: [['beta', '评分指数 β', 0, 2, .25, 1]],
    shuffle: '换一组随机数',
    draw(i, {beta}, seed) {
      const rand = rng(seed + 311);
      const colors = [red, blue, teal, gold], letters = 'ABCD';
      const families = [[0, 1, 2, 3]], parents = [], probs = [], uniforms = [];
      // Each child draws one parent from the categorical distribution.
      // The first example uses fixed uniforms so the two mergers can be replayed.
      const fixed = [[.11, .34, .66, .82], [.06, .41, .55, .79]];
      [[5, 1, 3, 1], [5, 3, 1, 1]].forEach((scores, round) => {
        const weights = scores.map(s => s ** beta);
        const sum = weights.reduce((a, b) => a + b, 0);
        probs[round] = weights.map(w => w / sum);
        uniforms[round] = fixed[round].map(v => seed ? rand() : v);
        parents[round] = uniforms[round].map(u => {
          let p = 0, cumulative = probs[round][0];
          while (p < 3 && u >= cumulative) cumulative += probs[round][++p];
          return p;
        });
        families.push(parents[round].map(p => families[round][p]));
      });
      const names = families[i].map(j => letters[j]).join('、');
      const counts = families.map(f => new Set(f).size);
      const x = r => 42 + 187 * r, y = j => i ? 57 + j * 47 : 46 + j * 36;
      let g = '';
      for (let r = 0; r < i; r++) {
        parents[r].forEach((p, j) => {
          g += pathCurve(x(r), y(p), x(r + 1), y(j), colors[families[r][p]], 2.5);
        });
      }
      if (!i) {
        g += txt(40, 21, '起点', ink) + txt(202, 21, '被选为父粒子的概率', ink);
        let offset = 17;
        probs[0].forEach((p, j) => {
          g += rect(85, y(j) - 9, 285, 18, rule) + rect(85, y(j) - 9, 285 * p, 18, colors[j]) +
            txt(459, y(j) + 6, pct(p, 1), colors[j], 18, 'end', 650);
          g += rect(offset, 190, 446 * p, 19, colors[j], 0);
          offset += 446 * p;
        });
        uniforms[0].forEach((u, j) => {
          const px = 17 + 446 * u;
          g += line(px, 183, px, 216, ink, 2) + dot(px, j % 2 ? 207 : 192, 4.5, paper, ink, 1.5);
        });
      } else {
        ['起点', '第一轮', '第二轮'].forEach((s, r) => {
          g += txt(x(r), 23, s, r > i ? muted : ink);
          if (r > i) {
            probs[1].forEach((p, j) => {
              g += txt(x(1) + 31, y(j) + 6, pct(p, 1), muted, 17, 'start') +
                dot(x(r), y(j), 15, paper, rule, 2);
            });
          }
        });
      }
      for (let r = 0; r <= i; r++) {
        families[r].forEach((family, j) => {
          const live = r === i || parents[r].includes(j);
          g += dot(x(r), y(j), 16, live ? colors[family] : paper, live ? paper : rule, 2) +
            txt(x(r), y(j) + 6, letters[family], live ? paper : muted, 17, 'middle', 650);
        });
      }
      const math = !i ? '抽中概率 ∝ 评分<sup>β</sup>　·　评分依次为 5、1、3、1' :
        `祖先数　${counts.slice(0, i + 1).join(' → ')}　　 重采样后 ESS = 1 / (4 × ¼²) = 4`;
      const note = [
        '底下四个点代表四次抽签。点落在哪段颜色，孩子就跟谁。把 β 调到 0，四个起点就有相同的机会。',
        `第一轮留下了 ${names}。字母一直跟着祖先走。第二轮按位置重新打分，依次为 5、3、1、1，旁边标出了下一轮的抽取概率。`,
        `四个孩子分别继承了 ${names} 的开头，共有 ${counts[2]} 个祖先。重采样把每份权重都重置为 ¼。试着换一组随机数，看看 ESS 能否分辨这些家谱。`
      ][i];
      return {art: svg(226, g, `第 ${i} 轮，四个粒子的祖先为 ${names}，有 ${counts[i]} 个不同的祖先。`), math, note};
    }
  };

  lessons.reject = {
    steps: ['试一步', '接受或重试', '看分布', '校正'],
    controls: [['hA', 'A 的中途评分', 1, 10, 1, 9], ['u', '第一次的随机数 U', 0, .99, .01, .6, '', [0,1]]],
    draw(i, {hA, u}) {
      const threshold = 1 / hA, keep = u < threshold, pa = hA / (hA + 1);
      let g = '';
      if (i < 2) {
        const trial = (y, label, color, chance, sample, status) =>
          pathCurve(56, 104, 138, y, color) + dot(138, y, 17, color) +
          txt(138, y + 6, label, paper, 18, 'middle', 650) +
          rect(176, y - 7, 260, 14, rule) + rect(176, y - 7, 260 * chance, 14, color) +
          line(176 + 260 * sample, y - 12, 176 + 260 * sample, y + 12, ink, 3) +
          txt(176, y - 20, `U = ${fmt(sample)}`, ink, 17, 'start') +
          txt(444, y - 20, status, color, 17, 'end', 650) +
          txt(176, y + 33, `接受区间占 ${pct(chance, 1)}`, muted, 17, 'start');
        g += trial(55, 'B', teal, threshold, u, !i ? '先试 B' : keep ? '接受 B' : '拒绝 B');
        if (i && !keep) g += trial(157, 'A', red, 1, .37, '接受 A');
        else g += txt(290, 161, !i ? '竖线落在色带内就接受' : '已经接受 B，无需再抽', muted);
        g += rect(5, 84, 86, 40, paper) + txt(47, 110, '原地出发', ink);
      } else if (i === 2) {
        g = txt(240, 24, '走 A 路的概率', muted) + pathShare(65, '基础模型', .5, blue) +
          pathShare(119, '局部拒绝', pa, red) + pathShare(173, '终点目标', .5, teal);
      } else {
        g = txt(104, 24, '局部概率', muted) + txt(260, 24, '乘校正因子', muted) +
          txt(409, 24, '归一化', muted);
        [pa, 1 - pa].forEach((mass, j) => {
          const c = j ? teal : red, y = 73 + 82 * j;
          g += dot(26, y, 16, c) + txt(26, y + 6, j ? 'B' : 'A', paper, 17, 'middle', 650);
          [mass, 1 / (1 + hA), .5].forEach((v, k) => {
            const cx = [104, 260, 409][k];
            g += rect(cx - 50, y - 8, 100, 16, rule) + rect(cx - 50, y - 8, 100 * v, 16, c) +
              txt(cx, y + 32, k === 1 ? fmt(v, 3) : pct(v, 1), c);
          });
          g += txt(181, y + 6, j ? '× 1' : '÷ ' + hA, ink, 16) + txt(334, y + 6, '→', muted, 20);
        });
      }
      const math = [
        `M = H(A) = ${hA}　　 H(B) / M = 1 / ${hA} ≈ ${fmt(threshold, 3)}`,
        keep ? `U = ${fmt(u)} &lt; 1 / ${hA}，接受 B` : `U = ${fmt(u)} ≥ 1 / ${hA}，再试 A 时 0.37 &lt; 1`,
        `Q(A) = ${hA} / (${hA} + 1) ≈ ${pct(pa, 1)}`,
        `Q(A) × 1 / ${hA} = Q(B) × 1 = 1 / ${hA + 1}`
      ][i];
      const note = [
        '每次等概率试 A 或 B。假设第一次抽到 B，它的评分为 1。拖动 U，猜猜这次能否走出去。',
        keep ? '这次直接走 B。提高 A 的评分，B 的接受区间就会缩短。' : 'B 没通过，先前的路原样保留。假设从原处重抽时抽到了 A，它的评分正好等于上界，所以一定通过。',
        '把刚才的试走重复很多次，每次都用新的候选和随机数。A、B 最后得分同为 1，可中途的评分已经决定了有多少路径走向 A。只改第一次的 U 不会改变总体概率。',
        '把 A 的质量除以它的中途评分，B 保持原样。两边剩下的一样多，归一化后又各占一半。试着把 A 的评分调回 1。'
      ][i];
      return {art: svg(209, g, i < 2 ? `第一次尝试 B，U 为 ${fmt(u)}，接受概率为 ${pct(threshold, 1)}。` : `局部拒绝后有 ${pct(pa, 1)} 的路径走 A，校正后占一半。`), math, note};
    }
  };
  lessons.pair = {
    steps: ['取两点', '查函数值', '按比例抽', '看均值'],
    controls: [['a','峰的位置 a',-1.6,1.6,0.1,1.2], ['d','半间距 δ',0.1,1.4,0.1,0.8]],
    shuffle: '再抽一次',
    draw(i, {a,d}, seed) {
      const H = y => Math.exp(-0.5 * (y-a)**2);
      const l = H(-d), r = H(d), p = l/(l+r), mean = d*(1-2*p);
      const u = rng(seed+71)(), left = u < p;
      const x = y => 240+68*y, v = y => 138-98*H(y);
      const curve = Array.from({length:161}, (_,j) => {
        const y = (j-80)/25;
        return x(y).toFixed(2)+','+v(y).toFixed(2);
      });
      let g = line(16,138,464,138) + line(240,34,240,138,rule,1.5,'4 5');
      g += `<polyline points="${curve.join(' ')}" fill="none" stroke="${muted}" stroke-width="2.3"/>`;
      g += txt(240,22,i===3 ? '均值 '+fmt(mean,3) : 'H(y)',i===3?gold:ink,18);
      for (const s of [-1,1]) {
        const c = s<0 ? teal : red, y = s*d, t = x(y);
        const chosen = i>=2 && (s<0)===left;
        g += txt(s<0?16:464,22,(i?'H':'Y')+(s<0?'⁻':'⁺')+' = '+(i?fmt(H(y),3):fmt(y,1)),c,18,s<0?'start':'end',650);
        if (i) {
          g += line(t,138,t,v(y),c,2,'4 3');
          if (chosen) g += dot(t,v(y),9,paper,c,1.8);
          g += dot(t,v(y),5,c);
        }
        g += dot(t,138,i?3:5,c) + txt(t+s*8,161,s<0?'−δ':'+δ',c,17,s<0?'end':'start');
      }
      g += txt(240,161,'0',muted);
      if (i===0) {
        g += line(x(-d),194,x(d),194,ink,1.6);
        for (const s of [-1,1]) g += line(x(s*d),187,x(s*d),201,ink);
        g += txt(240,225,'两点相距 '+fmt(2*d,1),ink,18);
      } else if (i===1) {
        g += rect(16,186,210,13,mint) + rect(16,186,210*l,13,teal);
        g += rect(254,186,210,13,rose) + rect(254,186,210*r,13,red);
        g += txt(121,226,'左边的高度',teal) + txt(359,226,'右边的高度',red);
      } else {
        const cut=16+448*p, mark=16+448*u;
        g += rect(16,187,448*p,13,teal,1) + rect(cut,187,448*(1-p),13,red,1);
        g += line(mark,178,mark,206,ink,2) + dot(mark,181,4,ink);
        g += txt(16,226,'向左 '+pct(p,1),teal,17,'start') + txt(464,226,'向右 '+pct(1-p,1),red,17,'end');
        g += txt(240,226,'抽到'+(left?'左点':'右点'),ink,17,'middle',650);
        if (i===3) g += line(240,138,x(mean),138,gold,4) + dot(x(mean),138,5,gold,paper);
      }
      return {
        art: svg(240,g,`对称候选为 ±${fmt(d,1)}，向右的概率是 ${pct(1-p,1)}，两点的加权均值为 ${fmt(mean,3)}。`),
        math: [
          'μ = 0，Y<sup>±</sup> = ±δ',
          `H<sup>+</sup> − H<sup>−</sup> = ${fmt(r-l,3)}`,
          `p<sup>+</sup> = H<sup>+</sup> / (H<sup>+</sup> + H<sup>−</sup>) = ${pct(1-p,1)}`,
          `E[Y | δ] = δ (p<sup>+</sup> − p<sup>−</sup>) = ${fmt(mean,3)}`
        ][i],
        note: [
          '固定扰动大小 δ。灰线是 H(y) = exp(−(y − a)² / 2)。移动峰的位置，两个候选会跟着走吗？',
          '只查左右两点的高度。把峰移到原点，再移到另一侧，看看两个数的差怎样变号。',
          `把单位区间按高度比分开，竖线是均匀随机数 u ≈ ${fmt(u,3)}。这次落在${left?'左':'右'}段，就走到${left?'左':'右'}点。再抽一次试试。`,
          `金点是反复抽取的平均位置。这里 (log H)′(0) = a，故小间距近似为 aδ² = ${fmt(a*d*d,3)}。调小 δ，看看它和金点有多近。`
        ][i]
      };
    }
  };

  lessons.pool = {
    steps: ['抽方向', '中心化', '并行打分', '选一个'],
    controls: [['k','候选数 K',2,6,1,5],['a','峰的位置 a',-1.6,1.6,0.1,1.2,'',[2,3]]],
    shuffle: '换一组方向',
    draw(i,{k,a},seed) {
      const random=rng(seed+139), avg=xs=>xs.reduce((t,v)=>t+v,0)/xs.length;
      const G=Array.from({length:k},()=>Math.sqrt(-2*Math.log(1-random()))*Math.cos(2*Math.PI*random()));
      const m=avg(G), Z=G.map(v=>(v-m)*Math.sqrt(k/(k-1)));
      const H=Z.map(z=>Math.exp(-0.5*(0.8*z-a)**2)), S=avg(H);
      const P=H.map(v=>v/(k*S)), u=random();
      let j=0, lo=0;
      while (j<k-1 && u>=lo+P[j]) lo+=P[j++];
      const letters='ABCDEF', sample=i?Z:G;
      const scale=77/Math.max(1,...G.map(Math.abs),...Z.map(Math.abs));
      const bar=i>=2?111:173, labels=i>=2?251:347;
      let g=txt(20,23,'编号',muted,16)+txt(bar,23,i?'中心化后 Zᵢ':'原始方向 Gᵢ',ink,17);
      if (i>=2) g+=txt(320,23,'Hᵢ',teal,18)+txt(417,23,i===2?'高度':'概率',red);
      g+=line(4,34,476,34);
      sample.forEach((v,t)=>{
        const y=36+(t+0.5)*174/k, c=v<0?teal:red;
        if(i===3 && j===t) g+=rect(1,y-14,478,28,rose);
        g+=txt(15,y+6,letters[t],i===3 && j===t?red:ink,17,'middle',650);
        g+=line(bar-77,y,bar+77,y,rule,1) + line(bar,y-11,bar,y+11,muted,1);
        g+=line(bar,y,bar+scale*v,y,c,4)+dot(bar+scale*v,y,4,c);
        g+=txt(labels,y+6,fmt(v),c,17,'end');
        if(i>=2) {
          g+=txt(320,y+6,fmt(H[t],3),teal,17);
          if(i===2) g+=rect(371,y-5,92,10,rose)+rect(371,y-5,92*H[t],10,red);
          else g+=txt(417,y+6,pct(P[t],1),red,17,'middle',j===t?750:500);
        }
      });
      g+=line(4,212,476,212)+txt(240,238,[
        '方向均值 = '+fmt(m,3),'方向均值 = 0','平均高度 S = '+fmt(S,3),
        '选中 '+letters[j]+'　位移 = '+fmt(0.8*Z[j],3)
      ][i],ink,18);
      return {
        art:svg(250,g,`共 ${k} 个方向，原始均值为 ${fmt(m,3)}，中心化后为零。按价值抽中 ${letters[j]}。`),
        math:[
          'Gᵢ 独立服从 N(0, 1)',
          'Zᵢ = √(K / (K − 1)) (Gᵢ − Ḡ)',
          `Yᵢ = 0.8 Zᵢ，S = (Σ Hᵢ) / ${k} = ${fmt(S,3)}`,
          `p<sub>${letters[j]}</sub> = H<sub>${letters[j]}</sub> / (KS) = ${pct(P[j],1)}`
        ][i],
        note:[
          '横线从零出发，左负右正。多换几组方向，你会发现单次抽样的均值通常偏在一边。',
          '每个数都减去这组的均值，再缩放回单位边际方差。换成 K = 2，看看两个方向为什么恰好相反。',
          '用 H(y) = exp(−(y − a)²/2) 给每个位置打分。移动峰时，候选的位置不变，分数和平均高度会一起变。',
          `按各行的概率抽一次，高亮行是这次的选择。把平均值和选中值相除，得到这一步的校正因子 S / H<sub>${letters[j]}</sub> ≈ ${fmt(S/H[j],3)}。`
        ][i]
      };
    }
  };

  lessons.mh = {
    steps:['读两步', '算权重', '比新旧', '决定去留'],
    controls:[['h','首步选中值 H',1,9,1,4],['u','均匀数 u',0.01,0.99,0.01,0.8,'',[2,3]]],
    draw(i,{h,u}) {
      const f=(h+2)/(2*h), R=3*f, alpha=Math.min(1,R/3), accept=u<alpha;
      let g=txt(176,21,'第 1 步',muted)+txt(373,21,'第 2 步',muted);
      for (const [x0,y0,x1,y1,t] of [[38,85,176,62,h],[176,62,373,62,4]]) {
        g+=line(x0,y0,x1,109,muted,1.6,'5 4')+line(x0,y0,x1,y1,teal,2.8);
        g+=dot(x1,109,6,paper,muted,2)+dot(x1,y1,7,teal,paper);
        g+=txt(x1,y1-13,'选中 '+t,teal,18,'middle',650)+txt(x1+13,115,'未选 2',muted,17,'start');
      }
      g+=dot(38,85,6,ink)+txt(38,115,'起点',ink);
      g+=txt(176,148,i?'S / H = '+fmt(f,3):'S = '+fmt((h+2)/2,1),teal,17);
      g+=txt(373,148,i?'S / H = 0.750':'S = 3.0',teal,17);
      g+=line(10,162,470,162);
      g+=txt(16,187,'旧路径   R = 3',red,17,'start',650);
      g+=txt(464,187,'新路径   '+(i?'R = '+fmt(R,3):'φ = 4'),teal,17,'end',650);
      if(i>=2) {
        const x=16+448*u;
        g+=rect(16,203,448,13,rose,2)+rect(16,203,448*alpha,13,teal,2);
        g+=line(x,197,x,221,ink,2)+dot(x,199,4,ink);
        g+=txt(16,243,'接受区间占 '+pct(alpha,1),teal,17,'start');
        g+=txt(464,243,i===2?'u = '+fmt(u):accept?'换成新路径':'保留旧路径',i===2?ink:accept?teal:red,18,'end',650);
      } else g+=txt(240,230,i?'把两个比值和终点偏好相乘':'实点为选中的候选，空点为其余候选',muted,17);
      return {
        art:svg(254,g,`新路径权重 ${fmt(R,3)}，旧权重 3，接受概率 ${pct(alpha,1)}。`),
        math:[
          `S₀ = (${h} + 2) / 2，S₁ = (4 + 2) / 2`,
          `R<sub>新</sub> = 4 × (${h+2} / ${2*h}) × (3 / 4) = ${fmt(R,3)}`,
          `α = min(1, R<sub>新</sub> / R<sub>旧</sub>) = ${pct(alpha,1)}`,
          `u ${accept?'&lt;':'≥'} α，更新后 R = ${accept?fmt(R,3):'3'}`
        ][i],
        note:[
          '固定一次抽到的两步提议，每一步都查两个值。拖动首步选中值，只改变这次提议的打分，选中的路线保持不变。',
          '终点选中值就是偏好 φ = 4。第一步的选中值越大，这一步被选中的概率越高，补偿因子反而越小。',
          '绿色部分是接受新路径的区间。把首步选中值调到 2 或更小，这条新路径就一定能通过。',
          (accept?'竖线落在接受区间，整条路径和权重一起换新。':'竖线落在接受区间外，旧路径和旧权重都留下。')+'拖动 u，或调大首步选中值，看看结果。'
        ][i]
      };
    }
  };
  const gaussian = z => Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
  // Integrate the two sides independently. The chosen family is smooth and both
  // tails past |z| = 9 are negligible at the displayed precision.
  function integral(f, upper) {
    const n=640, dz=(upper+9)/n;
    let s=f(-9)+f(upper);
    for(let j=1;j<n;j++) s+=(j%2?4:2)*f(-9+j*dz);
    return s*dz/3;
  }
  function trace(f, lo, hi, X, Y, c, fill=false, width=2.3) {
    const points=Array.from({length:161},(_,j)=>{
      const z=lo+(hi-lo)*j/160;
      return X(z).toFixed(2)+' '+Y(f(z)).toFixed(2);
    });
    const close=fill?` L${X(hi)} ${Y(0)} L${X(lo)} ${Y(0)} Z`:'';
    return `<path d="M${points.join(' L')}${close}" fill="${fill?c:'none'}" fill-opacity=".19" stroke="${fill?'none':c}" stroke-width="${width}" stroke-linejoin="round"/>`;
  }
  function areaPair(L,R,cut=9) {
    const scale=63/Math.max(.04,...Array.from({length:161},(_,j)=>{
      const z=j/20-4;
      return Math.max(Math.abs(L(z)), Math.abs(R(z)));
    }));
    const Y=y=>118-y*scale;
    let plot=line(240,5,240,220);
    for(const [f,x,c,label] of [[L,120,red,'z f(z) ρ(z)'],[R,360,teal,'f ′(z) ρ(z)']]){
      const X=z=>x+26*z;
      plot+='<g class="di-curve-'+(x===120?'L':'R')+'">'+txt(x,24,label,c,20,'middle',600)+line(x,40,x,191,rule,1,'4 5')
        +line(X(-4),118,X(4),118,muted,1)
        +trace(f,-4,Math.min(4,cut),X,Y,c,true)
        +trace(f,-4,4,X,Y,c)+txt(X(4),138,'z',muted,15)+txt(x,43,'0',muted,13)
        +txt(x,216,'积分  '+fmt(integral(f,cut),4),c,18,'middle',600);
      if (cut<4) plot+=line(X(cut),41,X(cut),189,ink,1.5,'4 3')+dot(X(cut),Y(f(cut)),4,ink);
      plot+='</g>';
    }
    return plot;
  }
  lessons.stein = {
    steps:['比面积','截断积分','分部积分','看位移'],
    controls:[['a','峰的位置 a',-2.4,2.4,.1,1.2],['h','步长 h',.04,1.6,.04,.64],['t','积分上限 t',-3.8,3.8,.1,.4,'',[1]]],
    draw(i,{a,h,t}) {
      const s=Math.sqrt(h), f=z=>Math.exp(-((s*z-a)**2)/2);
      const g=z=>f(z)*gaussian(z), L=z=>z*g(z), R=z=>s*(a-s*z)*g(z);
      const mean=h*a/(1+h), G=Math.exp(-a*a/(2*(1+h)))/Math.sqrt(1+h);
      const value=integral(L,9);
      const math=[
        `<button type="button" data-side="L" aria-pressed="false">𝔼[Z f(Z)]</button> = <button type="button" data-side="R" aria-pressed="false">𝔼[f ′(Z)]</button> ≈ ${fmt(value,4)}`,
        `右边 − 左边 = f(t) ρ(t) ≈ ${fmt(g(t),4)}`,
        `∫ f ′ρ dz = [fρ]<sub>−∞</sub><sup>+∞</sup> + ∫ z fρ dz ≈ ${fmt(value,4)}`,
        `𝔼[Y | 接受] = √h 𝔼[Z f(Z)] / 𝔼[f(Z)] = ha / (1 + h) ≈ ${fmt(mean,3)}`
      ][i];
      const note=[
        'Z 是标准高斯，密度为 ρ。取 f(z) = H(√h z)，H(y) = exp(−(y − a)²/2)。横轴都是 z，轴上面积加、轴下面积减。<b>点公式两边</b>看各自算了什么，再把峰拖到左边。',
        '现在都只积到虚线 t。因为 ρ′(z) = −zρ(z)，右图减左图的被积函数恰好是 (fρ)′。拖动第三个滑块，看看两边的积分差如何随着边界项变化。',
        '把上限推到正无穷。f 有界，ρ 在两端都趋于零，边界项就消失了。于是右图的平均斜率可以用左图的函数值来算。图只画出 |z| ≤ 4 的部分，两侧积分分别计算。',
        `令 Y = √h Z，以 H(Y) 的概率接受。除以平均接受率 ${pct(G,1)} 后，得到绿线。它的均值是平滑价值给出的位移。直接用 h ∇log H(0) 则得到 ${fmt(h*a,3)}。试着减小 h，比较两者。`
      ][i];
      if(i<3){
        const cut=i===1?t:9;
        return {art:svg(230,areaPair(L,R,cut),`左侧对 z 乘函数值积分得 ${fmt(integral(L,cut),4)}，右侧对斜率积分得 ${fmt(integral(R,cut),4)}，权重均为标准高斯密度`),math,note};
      }
      const X=y=>240+56*y, Y=z=>200-134*z;
      const d=Math.sqrt(h/(1+h)), before=y=>gaussian(y/s)/s, after=y=>gaussian((y-mean)/d)/d;
      const norm=Math.max(before(0),after(mean)), y=v=>Y(v/norm);
      let chart=txt(12,24,'基础分布',red,17,'start',600)+txt(468,24,'接受后的分布',teal,17,'end',600)
        +line(17,200,463,200,muted,1);
      for(const v of [-3,-2,-1,0,1,2,3]) chart+=txt(X(v),221,v,muted,15);
      for(const [fn,c] of [[before,red],[after,teal]])
        chart+=trace(fn,-3.95,3.95,X,y,c,true)+trace(fn,-3.95,3.95,X,y,c);
      chart+=line(240,200,240,60,red,1.3,'4 4')+line(X(mean),200,X(mean),49,teal,1.5,'4 4')
        +txt(X(mean),43,'均值 '+fmt(mean,3),teal,17,'middle',600)+dot(X(mean),200,5,teal);
      return {art:svg(230,chart,`原高斯均值为零，按价值接受后的均值为 ${fmt(mean,3)}`),math,note};
    }
  };

  // A quadratic with nonzero slope gives exact variance formulas at every h.
  lessons.variance = {
    steps:['独立抽样','中心化','减半步长'],
    controls:[['n','去噪步数 n',2,128,2,16],['k','候选数 K',2,12,1,4]],
    draw(i,{n,k}){
      const a=m=>(1/m+0.5/m**2)/k, b=m=>1/(2*m*m*(k-1));
      const X=t=>45+65*(t-1), Y=y=>47-22*Math.log10(y);
      let chart=txt(11,22,'Var(S)',muted,16,'start')+txt(455,22,'步数 n',muted,16,'end')
        +txt(168,22,'独立候选',red,17,'middle',600);
      if(i)chart+=txt(300,22,'中心化候选',teal,17,'middle',600);
      for(const j of [0,2,4,6]) chart+=line(45,Y(10**-j),435,Y(10**-j))+txt(38,Y(10**-j)+5,['1','','10⁻²','','10⁻⁴','','10⁻⁶'][j],muted,14,'end');
      for(let j=1;j<=7;j++)chart+=txt(X(j),211,2**j,muted,15);
      chart+=line(X(Math.log2(n)),40,X(Math.log2(n)),192,muted,1.3,'4 4');
      for(const [fn,c] of (i?[[a,red],[b,teal]]:[[a,red]]))
        chart+=trace(t=>fn(2**t),1,7,X,Y,c,false,3)+dot(X(Math.log2(n)),Y(fn(n)),6,c,paper,2);
      const math=[`Var(S) = (h + h²/2) / K ≈ ${fmt(a(n),6)}`,`Var(S) = h² / [2(K − 1)] ≈ ${fmt(b(n),6)}`,`n 变为 2n 时，独立候选方差剩 ${pct(a(n*2)/a(n),1)}，中心化后剩 25%`][i];
      const note=['取 Y = √h Z、H(y) = 1 + (1 + y)²/2，S 是 K 个价值的平均，h = 1/n。对这个二次函数能精确算出方差。横纵轴都用对数刻度。',
        `把每组方向之和固定为零，H 中的一次项就消失了。对于这组参数，独立抽样的方差约为中心化后的 ${fmt(a(n)/b(n),1)} 倍。两者估计的平均价值相同。`,
        '步长减半时，独立候选的一次项方差减半，二次项方差变成四分之一。中心化只留下二次项。图中比较的是单步价值平均的波动。'][i];
      return {art:svg(221,chart,'单步归一化估计的方差随去噪步数的变化，横纵轴为对数刻度'),math,note};
    }
  };
  // The article and the full screen roadmap share each live panel, including its
  // random seed. Switching views never changes an example the reader is working on.
  const outline = [
    ['target','目标分布','多画几张挑最好的，和按偏好抽样一样吗？','先把画全的权重调到 4，再比较两种选择。'],
    ['doob','Doob 变换','还没画完，怎么选下一步？','沿两条路往回算，再从起点出发。'],
    ['urge','URGE','画出了同一张图，权重也一样吗？','改变经过 A 的概率，再把路径概率比乘回来。'],
    ['smc','SMC 重采样','四个粒子，还剩几个祖先？','跟着字母走两轮，看重采样留下了谁。'],
    ['reject','逐步拒绝','拒绝一步，能纠正之前的误判吗？','让 A 的中途评分高于 B，再把终点偏好设成一样。'],
    ['pair','两点引导','只查两个值，往哪边走？','把两个点放在原点两侧，比较一次抽取和平均位移。'],
    ['stein','Stein 恒等式','看不到导数，怎么算平均斜率？','移动函数的峰，比较两块带符号的面积。'],
    ['pool','候选池','两点怎样变成 K 个候选？','把方向的平均值调回零，再用同一批分数选出一个。'],
    ['variance','中心化与方差','为什么步长减半，方差只剩四分之一？','拿一个能精确计算的二次函数，比较两种抽样。'],
    ['mh','整条路径的 MH 校正','新路径画得好，就一定接受吗？','用沿途保留的函数值计算权重，再决定换不换。']
  ];
  const num = n => String(n).padStart(2,'0');
  const button = (action,text,extra='')=>`<button type="button" data-do="${action}" ${extra}>${text}</button>`;
  const icon = (path,size=18)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
  const expand=icon('M8 4H4v4M16 4h4v4M20 16v4h-4M4 16v4h4');
  const fork=icon('M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',21);
  const close=icon('M6 6l12 12M6 18L18 6'), moon=icon('M20 14A8.5 8.5 0 0 1 10 4a8.5 8.5 0 1 0 10 10Z');
  const left=icon('M14 5l-7 7 7 7'), right=icon('M10 5l7 7-7 7');
  const preview = (() => {
    const X=z=>118+33*z, Y=y=>96-285*y, f=z=>gaussian(z)*Math.exp(-((.8*z-1.2)**2)/2);
    const L=z=>z*f(z), R=z=>.8*(1.2-.8*z)*f(z);
    return `<svg viewBox="0 0 244 148" aria-hidden="true">${line(4,96,238,96,muted,1)}${line(118,10,118,138,rule,1,'3 4')}${[ [R,teal],[L,red] ].map(([fn,c])=>trace(fn,-3.4,3.6,X,Y,c,true)+trace(fn,-3.4,3.6,X,Y,c)).join('')}${txt(86,41,'f ′ρ',teal,17)}${txt(188,31,'z fρ',red,17)}${txt(237,112,'z',muted,15)}${dot(118,96,3,red)}${dot(118,Y(R(0)),3,teal)}</svg>`;
  })();
  root.innerHTML=`<div class="di-lede"><div class="di-tag">${fork} 交互导读 · 10 个小实验</div>
    <div class="di-name">从 URGE 到 Stein，亲手走一遍</div>
    <div class="di-actions">${button('target','从头开始 '+right,'class="di-primary"')}${button('stein','直接看 Stein 公式 ↗')}</div></div>${preview}`;
  root.classList.add('di','di-intro');
  const modal=document.createElement('dialog');
  modal.className='di di-dialog tex2jax_ignore';
  modal.setAttribute('aria-label','从 URGE 到 Stein 的交互导读');
  modal.setAttribute('lang','zh-CN');
  modal.setAttribute('translate','no');
  modal.innerHTML=`<div class="di-grid"><div class="di-rail">
    ${button('close','← 返回文章','class="di-back"')}
    <div class="di-kicker">MAGI　/　概率建模</div><div class="di-book">让扩散模型<br>多想一会儿</div>
    <div class="di-by">Yiping Lu</div>
    <nav aria-label="实验目录">${outline.map(([id,short],j)=>
    ({0:'<div>目标与转移</div>',2:'<div>路径与重采样</div>',5:'<div>只用函数值</div>',9:'<div>最后的校正</div>'}[j]||'')+
    button(id,`<span>${num(j+1)}</span>${short}`)).join('')}</nav></div>
    <div class="di-main">
      <div class="di-toolbar">${button('close',close,'aria-label="关闭导读"')}<span class="di-heading">${fork} 算法路线图</span>
      <select aria-label="实验目录">${outline.map(([id,short],j)=>`<option value="${id}">${num(j+1)}　${short}</option>`).join('')}</select>
      <span class="di-count"></span>${button('prior',left,'aria-label="上一个实验"')}${button('later',right,'aria-label="下一个实验"')}${button('theme',moon,'aria-label="切换深色模式" aria-pressed="false"')}</div>
      <div class="di-scroll"><div class="di-map">
      ${outline.map(([key,short,title,subtitle],j)=>`<div class="di-node" data-node="${key}">
         <button class="di-summary" type="button" data-do="${key}" aria-expanded="false"><span class="di-tag">${num(j+1)}　/　${short}</span><span class="di-name">${title}</span><span class="di-sub">${subtitle}</span></button>
         <div class="di-stage"></div></div>`).join('')}</div></div>
    </div></div>`;
  document.body.append(modal);
  const find=s=>modal.querySelector(s);
  const scroll=find('.di-scroll'), select=find('select'), items=new Map();
  let current=null, lastTrigger=null, pushed=false, oldHash='';
  const inPage = key=>document.querySelector(`[data-diffusion="${key}"]`);

  function buildPanel(key, index) {
    const {steps,controls,shuffle,draw}=lessons[key];
    const box=document.createElement('div');
    box.className='di-panel';
    let i=0,seed=0;
    const values={};
    box.innerHTML=`<div class="di-steps" role="group" aria-label="实验步骤">${steps.map((label,j)=>button(j,`<span>${j+1}</span>${label}`)).join('')}</div>
      <div class="di-plot"></div>
      <div class="di-controls">${controls.map(([k,name,min,max,step,init,unit])=>
        `<label><span>${name} <output></output></span><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${init}"></label>`).join('')}
        ${shuffle?button('shuffle',shuffle):''}</div>
      <div class="di-answer" aria-live="polite" aria-atomic="true"><div class="di-math"></div><div class="di-note"></div></div>
      <div class="di-foot">${button('reset','↺ 重置')}${button('prev','上一步')}${button('next','','class="di-primary"')}</div>`;
    const get=s=>box.querySelector(s), sliders=[...box.querySelectorAll('input')], tabs=[...box.querySelectorAll('.di-steps button')];
    const plot=get('.di-plot'), math=get('.di-math'), note=get('.di-note'), next=get('[data-do="next"]');
    const refresh=()=>{
      sliders.forEach((slider,n)=>{
        const [k,,min,max,step,,unit='',only]=controls[n], v=slider.valueAsNumber;
        values[k]=v;
        const label=slider.closest('label');
        label.hidden=!!only && !only.includes(i);
        slider.style.setProperty('--at',pct((v-min)/(max-min),2));
        const val=fmt(v,(String(step).split('.')[1]||'').length)+unit;
        label.querySelector('output').value=val;
        slider.setAttribute('aria-valuetext',val);
      });
      if(key==='pair')get('[data-do="shuffle"]').hidden=i<2;
      const out=draw(i,values,seed);
      delete plot.dataset.side;
      plot.innerHTML=out.art;
      math.innerHTML=out.math;
      note.innerHTML=out.note;
      tabs.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
      get('[data-do="prev"]').disabled=i===0;
      next.textContent=i<steps.length-1?'下一步 →':index===outline.length-1?'回到正文 ↗':'下个实验 →';
    };
    box.addEventListener('input',refresh);
    box.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b)return;
      e.stopPropagation();
      if(b.dataset.side){
        const side=plot.dataset.side===b.dataset.side?'':b.dataset.side;
        if(!side){refresh();math.querySelector('[data-side="'+b.dataset.side+'"]').focus({preventScroll:true});return;}
        plot.dataset.side=side;
        math.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.side===side)));
        note.textContent=side==='L'?'每抽到一个 z，就把它和 f(z) 相乘。正方向的高分把平均值往右推，负方向的高分则往左推。红图还乘了抽到 z 的密度 ρ(z)，整个过程只用到了函数值。':'在同一个 z 处，读出曲线的斜率 f ′(z)。上坡记正，下坡记负。绿图用 ρ(z) 给各处的斜率加权。为什么这和红图面积一样？下一步把积分截断看看。';
        return;
      }
      const cmd=b.dataset.do;
      if(cmd==='reset'){
        i=seed=0;
        sliders.forEach(s=>{s.value=s.defaultValue;});
      }else if(cmd==='shuffle')seed++;
      else if(cmd==='prev')i=Math.max(0,i-1);
      else if(cmd==='next'){
        if(i===steps.length-1){
          if(index===outline.length-1) return goToText(key);
          const to=outline[index+1][0];
          if(modal.open)show(to);
          else reveal(to);
          return;
        }
        i++;
      }else i=Number(cmd);
      refresh();
    });
    refresh();
    return box;
  }

  outline.forEach(([key,short,title,sub],j)=>{
    const mount=inPage(key), node=find(`[data-node="${key}"]`);
    const panel=buildPanel(key,j);
    mount.classList.add('di','di-inline','tex2jax_ignore');
    mount.innerHTML=`<div class="di-inline-head"><button type="button" class="di-summary" aria-expanded="true" data-do="fold">
      <span class="di-tag">实验 ${num(j+1)}　/　${short}</span><span class="di-name">${title}</span></button>
      ${button('wide',expand+'<span>路线图</span>','aria-label="在路线图中展开"')}</div><div class="di-home"></div>`;
    const home=mount.querySelector('.di-home'), toggle=mount.querySelector('.di-summary');
    home.append(panel);
    const figure=mount.nextElementSibling;
    if(figure?.matches('figure.blog-figure')){
      const original=document.createElement('details');
      original.className='di-original';
      const caption=figure.querySelector('figcaption')?.textContent.split('·')[0].trim();
      original.innerHTML='<summary>查看原图与图注 · '+caption+'</summary>';
      original.append(figure);
      mount.append(original);
    }
    const stage=node.querySelector('.di-stage'), summary=node.querySelector('.di-summary');
    stage.innerHTML=`<div class="di-descent">${button('read','在正文中看推导 ↗')}</div>`;
    const fold=collapsed=>{
      home.hidden=collapsed;
      toggle.setAttribute('aria-expanded',String(!collapsed));
    };
    // Extra explorations stay compact until requested in the long form article.
    if(['doob','variance'].includes(key))fold(true);
    mount.querySelector('.di-inline-head').addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b)return;
      if(b===toggle)fold(!home.hidden);
      else openMap(key,b);
    });
    items.set(key,{mount,node,stage,summary,home,panel,toggle,fold,index:j});
  });

  // Join adjacent rows after a change in width, text wrapping, or the selected node.
  const map=find('.di-map');
  const wires=document.createElementNS('http://www.w3.org/2000/svg','svg');
  wires.setAttribute('aria-hidden','true');
  wires.classList.add('di-wires');
  map.append(wires);
  function connect(){
    if(!modal.open) return;
    const rows=[];
    items.forEach(({node})=>{
      const y=node.offsetTop, x=node.offsetLeft+node.offsetWidth/2;
      if(!rows.length||rows[rows.length-1][0].y!==y)rows.push([]);
      rows[rows.length-1].push({x,y,end:y+node.offsetHeight,active:node.classList.contains('di-open')});
    });
    let d='';
    rows.slice(1).forEach((row,j)=>{
      rows[j].forEach((a,i)=>row.forEach((b,k)=>{
        if(row.length===2&&rows[j].length===2&&i!==k)return;
        const mid=(a.end+b.y)/2, on=a.active||b.active;
        d+=`<path d="M${a.x} ${a.end} C${a.x} ${mid+9},${b.x} ${mid-9},${b.x} ${b.y}" fill="none" stroke="${on?red:muted}" opacity="${on ? .8 : .45}" stroke-width="${on?1.8:1.2}" stroke-dasharray="${on?'5 5':'none'}"/>`;
      }));
    });
    wires.innerHTML=d;
  }
  if('ResizeObserver' in window) new ResizeObserver(connect).observe(map);
  else window.addEventListener('resize',connect);

  function reveal(key){
    const item=items.get(key);
    item.fold(false);
    item.toggle.focus({preventScroll:true});
    item.mount.scrollIntoView({block:'start',behavior:'instant'});
  }
  function goToText(key){
    if(modal.open)closeMap(false);
    const anchor=items.get(key).mount;
    if(key==='mh') {
      const next=anchor.nextElementSibling;
      if(next) {next.scrollIntoView({block:'start',behavior:'instant'});return;}
    }
    reveal(key);
  }
  function unmount(){
    if(!current)return;
    const {home,panel,node,summary}=items.get(current);
    home.append(panel);
    node.classList.remove('di-open','di-folded');
    summary.setAttribute('aria-expanded','false');
    current=null;
  }
  const hashFor=key=>'#deep-dive-'+key;
  function show(key,save=true){
    unmount();
    const item=items.get(key);
    if(!item)return;
    const {node,stage,index,summary,panel}=item;
    current=key;
    items.forEach(({node,index:j})=>node.classList.toggle('di-span',
      (index>0 && index<outline.length-1) && ((index%2===0 && j===index-1) || (index%2===1 && j===index+1))));
    stage.prepend(panel);
    node.classList.add('di-open');
    summary.setAttribute('aria-expanded','true');
    select.value=key;
    find('.di-count').textContent=num(index+1)+' / '+outline.length;
    find('[data-do="prior"]').disabled=index===0;
    find('[data-do="later"]').disabled=index===outline.length-1;
    modal.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.do===key?'step':'false'));
    const active=find('nav [aria-current="step"]'), rail=find('.di-rail');
    if(active.offsetTop<rail.scrollTop||active.offsetTop+50>rail.scrollTop+rail.clientHeight)
      rail.scrollTop=active.offsetTop-rail.clientHeight/2;
    summary.focus({preventScroll:true});
    scroll.scrollTop+=node.getBoundingClientRect().top-scroll.getBoundingClientRect().top-20;
    connect();
    if(save && location.hash!==hashFor(key)) history.replaceState(history.state,'',hashFor(key));
  }
  function openMap(key,origin=null){
    lastTrigger=origin;
    oldHash=origin?location.hash:'';
    pushed=!!origin;
    if(origin)history.pushState(null,'',hashFor(key));
    document.documentElement.classList.add('di-locked');
    modal.showModal();
    show(key,false);
  }
  function closeMap(back=true,external=false){
    if(!modal.open)return;
    unmount();
    modal.close();
    document.documentElement.classList.remove('di-locked');
    if(!external) {
      if(back&&pushed)history.back();
      else history.replaceState(history.state,'',location.pathname+location.search+oldHash);
    }
    if(lastTrigger)lastTrigger.focus({preventScroll:true});
  }
  function syncHash(){
    const key=location.hash.replace(/^#deep-dive-/,'');
    const zh=root.closest('[data-blog-language="zh"]');
    if(location.hash===hashFor(key)&&items.has(key)&&!zh?.hidden){
      if(!modal.open)openMap(key);
      else if(key!==current)show(key,false);
    }else if(modal.open)closeMap(false,true);
  }
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(b)openMap(b.dataset.do,b);
  });
  modal.addEventListener('cancel',e=>{e.preventDefault();closeMap();});
  modal.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const action=b.dataset.do;
    const idx=items.get(current)?.index;
    if(action==='close')closeMap();
    else if(action==='read'){
      const {mount}=items.get(current);
      closeMap(false);
      let prev=mount.previousElementSibling;
      while(prev&&!prev.matches('h2,h3'))prev=prev.previousElementSibling;
      (prev||mount).scrollIntoView({block:'start',behavior:'instant'});
    }
    else if(action==='theme'){
      const dark=modal.classList.toggle('di-dark');
      b.setAttribute('aria-pressed',String(dark));
    }else if(action==='prior'||action==='later')show(outline[idx+(action==='later'?1:-1)][0]);
    else if(items.has(action)){
      if(action===current&&b.classList.contains('di-summary')){
        const {node,summary}=items.get(action);
        const folded=node.classList.toggle('di-folded');
        summary.setAttribute('aria-expanded',String(!folded));
        connect();
      }else show(action);
    }
  });
  select.addEventListener('change',()=>show(select.value));
  window.addEventListener('hashchange',syncHash);
  document.addEventListener('site:languagechange',syncHash);
  window.addEventListener('beforeprint',()=>document.querySelectorAll('.di-original:not([open])').forEach(el=>{ el.dataset.print='';el.open=true; }));
  window.addEventListener('afterprint',()=>document.querySelectorAll('.di-original[data-print]').forEach(el=>{ el.open=false;delete el.dataset.print; }));
  syncHash();
})();
