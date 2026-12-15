/* Offline LaTeX document renderer (subset) on top of KaTeX. texToHtml(src) -> html string. */
(function () {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // returns [content, indexAfterClosingBrace] for s[i] === open
  function group(s, i, open = '{', close = '}') {
    let d = 0;
    for (let j = i; j < s.length; j++) {
      const c = s[j];
      if (c === '\\') { j++; continue; }
      if (c === open) d++;
      else if (c === close && --d === 0) return [s.slice(i + 1, j), j + 1];
    }
    return [s.slice(i + 1), s.length];
  }
  const skipWs = (s, i) => { while (i < s.length && /\s/.test(s[i])) i++; return i; };
  // optional [..] arg
  function opt(s, i) {
    const j = skipWs(s, i);
    if (s[j] === '[') { const r = group(s, j, '[', ']'); return [r[0], r[1]]; }
    return [null, i];
  }
  function arg(s, i) {
    const j = skipWs(s, i);
    if (s[j] === '{') return group(s, j);
    return ['', i];
  }

  function convert(src, st) {
    const out = { labels: st.labels };
    let eq = 0, sec = [0, 0, 0, 0, 0], fn = [];
    let macros = Object.assign({}, st.macros);
    const num = {};

    const math = (m, display) => {
      try { return katex.renderToString(m, { displayMode: display, throwOnError: false, macros: Object.assign({}, macros), strict: 'ignore', trust: false, output: 'html' }); }
      catch (e) { return '<span class="tex-err">' + esc(m) + '</span>'; }
    };
    const ref = k => out.labels[k] ?? '?';

    function inline(s) {
      let h = '', i = 0;
      const n = s.length;
      while (i < n) {
        const c = s[i];
        if (c === '$') {
          if (s[i + 1] === '$') { const e = s.indexOf('$$', i + 2); if (e > 0) { h += math(s.slice(i + 2, e), true); i = e + 2; continue; } }
          let e = i + 1; while (e < n && (s[e] !== '$' || s[e - 1] === '\\')) e++;
          if (e < n) { h += math(s.slice(i + 1, e), false); i = e + 1; continue; }
          h += '$'; i++; continue;
        }
        if (c === '\\') {
          const d = s[i + 1];
          if (d === undefined) { i++; continue; }
          if (d === '\\') { h += '<br>'; i += 2; const o = opt(s, i); i = o[1]; continue; }
          if (d === '(') { const e = s.indexOf('\\)', i + 2); if (e > 0) { h += math(s.slice(i + 2, e), false); i = e + 2; continue; } }
          if (d === '[') { const e = s.indexOf('\\]', i + 2); if (e > 0) { h += math(s.slice(i + 2, e), true); i = e + 2; continue; } }
          if (/[&%$#_{}]/.test(d)) { h += d; i += 2; continue; }
          if (/[,;:! ]/.test(d)) { h += d === '!' ? '' : '&thinsp;'; i += 2; continue; }
          const m = /^[a-zA-Z]+/.exec(s.slice(i + 1));
          if (!m) { h += esc(d); i += 2; continue; }
          const name = m[0]; i += 1 + name.length;
          if (s[i] === '*') i++;
          const wrap = tag => { const a = arg(s, i); i = a[1]; h += `<${tag}>${inline(a[0])}</${tag}>`; };
          switch (name) {
            case 'textbf': wrap('b'); break;
            case 'textit': case 'emph': case 'textsl': wrap('i'); break;
            case 'underline': wrap('u'); break;
            case 'texttt': wrap('code'); break;
            case 'textsc': { const a = arg(s, i); i = a[1]; h += `<span style="font-variant:small-caps">${inline(a[0])}</span>`; break; }
            case 'textrm': case 'textsf': case 'textnormal': case 'mbox': case 'hbox': { const a = arg(s, i); i = a[1]; h += inline(a[0]); break; }
            case 'text': { const a = arg(s, i); i = a[1]; h += inline(a[0]); break; }
            case 'footnote': { const a = arg(s, i); i = a[1]; fn.push(a[0]); h += `<sup class="tex-fn">${fn.length}</sup>`; break; }
            case 'url': { const a = arg(s, i); i = a[1]; h += /^https?:\/\//i.test(a[0]) ? `<a href="${esc(a[0])}" target="_blank" rel="noopener noreferrer">${esc(a[0])}</a>` : esc(a[0]); break; }
            case 'href': { const a = arg(s, i); const b = arg(s, a[1]); i = b[1]; h += /^https?:\/\//i.test(a[0]) ? `<a href="${esc(a[0])}" target="_blank" rel="noopener noreferrer">${inline(b[0])}</a>` : inline(b[0]); break; }
            case 'ref': case 'eqref': case 'pageref': { const a = arg(s, i); i = a[1]; h += name === 'eqref' ? `(${ref(a[0])})` : ref(a[0]); break; }
            case 'cite': { const a = arg(s, i); i = a[1]; h += '[' + esc(a[0]) + ']'; break; }
            case 'label': case 'noindent': case 'centering': case 'hfill': case 'raggedright': case 'bfseries': case 'itshape': case 'normalsize': case 'small': case 'large': case 'Large': case 'LARGE': case 'huge': case 'Huge': case 'footnotesize': case 'tiny': case 'par': case 'indent': case 'protect': case 'nonumber': case 'smallskip': case 'medskip': case 'bigskip': case 'newline':
              if (name === 'label') { const a = arg(s, i); i = a[1]; } else if (name === 'newline') h += '<br>'; else if (name === 'par') h += '<br><br>'; break;
            case 'vspace': case 'hspace': case 'setlength': case 'pagestyle': case 'thispagestyle': { const a = arg(s, i); i = a[1]; break; }
            case 'LaTeX': h += 'L<span class="tex-a">a</span>T<span class="tex-e">e</span>X'; break;
            case 'TeX': h += 'T<span class="tex-e">e</span>X'; break;
            case 'today': h += esc(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })); break;
            case 'ldots': case 'dots': h += '…'; break;
            case 'textbackslash': h += '\\'; break;
            case 'quad': h += '&emsp;'; break;
            case 'qquad': h += '&emsp;&emsp;'; break;
            default: h += `<span class="tex-unk">\\${esc(name)}</span>`;
          }
          continue;
        }
        if (c === '~') { h += '&nbsp;'; i++; continue; }
        if (c === '{' || c === '}') { i++; continue; }
        if (c === '-' && s.startsWith('---', i)) { h += '—'; i += 3; continue; }
        if (c === '-' && s[i + 1] === '-') { h += '–'; i += 2; continue; }
        if (c === '`' && s[i + 1] === '`') { h += '“'; i += 2; continue; }
        if (c === "'" && s[i + 1] === "'") { h += '”'; i += 2; continue; }
        if (c === '`') { h += '‘'; i++; continue; }
        h += esc(c); i++;
      }
      return h;
    }

    const paras = s => s.split(/\n[ \t]*\n/).map(p => p.trim()).filter(Boolean).map(p => `<p>${inline(p.replace(/\s*\n\s*/g, ' '))}</p>`).join('');

    // find matching \end{name} for a \begin{name} whose content starts at i
    function findEnd(s, name, i) {
      const re = new RegExp('\\\\(begin|end)\\{' + name.replace(/\*/g, '\\*') + '\\}', 'g');
      re.lastIndex = i; let d = 1, m;
      while ((m = re.exec(s))) { d += m[1] === 'begin' ? 1 : -1; if (!d) return [m.index, m.index + m[0].length]; }
      return [s.length, s.length];
    }
    function mathEnv(name, body) {
      const starred = name.endsWith('*'), base = name.replace('*', '');
      let numbered = !starred, lab = null;
      body = body.replace(/\\label\{([^}]*)\}/g, (_, k) => { lab = k; return ''; });
      if (/\\nonumber|\\notag/.test(body)) { numbered = false; body = body.replace(/\\nonumber|\\notag/g, ''); }
      const wrapEnv = { align: 'aligned', alignat: 'aligned', eqnarray: 'aligned', gather: 'gathered', multline: 'gathered', flalign: 'aligned' }[base];
      if (wrapEnv) body = `\\begin{${wrapEnv}}${body}\\end{${wrapEnv}}`;
      let tag = '';
      if (numbered && base !== 'math' && base !== 'displaymath') { eq++; tag = `\\tag{${eq}}`; if (lab) out.labels[lab] = String(eq); }
      return `<div class="tex-eq">${math(body + tag, true)}</div>`;
    }
    function items(body, kind) {
      const parts = []; let depth = 0, last = -1;
      const re = /\\(begin|end)\{[^}]*\}|\\item\b/g; let m;
      while ((m = re.exec(body))) {
        if (m[1] === 'begin') depth++; else if (m[1] === 'end') depth--;
        else if (!depth) { if (last >= 0) parts.push(body.slice(last, m.index)); last = m.index + m[0].length; }
      }
      if (last >= 0) parts.push(body.slice(last));
      const tagName = kind === 'enumerate' ? 'ol' : kind === 'description' ? 'dl' : 'ul';
      return `<${tagName}>` + parts.map(p => {
        let term = '';
        const o = opt(p, 0); if (o[0] !== null && kind === 'description') term = o[0];
        const rest = o[0] !== null ? p.slice(o[1]) : p;
        return kind === 'description' ? `<dt>${inline(term)}</dt><dd>${blocks(rest)}</dd>` : `<li>${blocks(rest)}</li>`;
      }).join('') + `</${tagName}>`;
    }
    function tabular(body, spec) {
      const cols = (spec || '').replace(/[^lcrp|]/g, '');
      const al = cols.replace(/\|/g, '').split('').map(c => c === 'c' ? 'center' : c === 'r' ? 'right' : 'left');
      const rows = body.split(/\\\\(?:\[[^\]]*\])?/).map(r => r.trim()).filter(r => r && r !== '\\hline');
      let h = '<table class="tex-tab">';
      rows.forEach(r => {
        const top = /^\\hline/.test(r), clean = r.replace(/\\hline/g, '').trim();
        h += `<tr${top ? ' class="hl"' : ''}>` + clean.split(/(?<!\\)&/).map((c, k) => `<td style="text-align:${al[k] || 'left'}">${inline(c.trim())}</td>`).join('') + '</tr>';
      });
      return h + '</table>';
    }
    const THM = { theorem: 'Theorem', lemma: 'Lemma', proposition: 'Proposition', corollary: 'Corollary', definition: 'Definition', remark: 'Remark', example: 'Example', proof: 'Proof', claim: 'Claim', note: 'Note' };
    const SEC = { part: -1, chapter: -1, section: 0, subsection: 1, subsubsection: 2, paragraph: 3, subparagraph: 4 };

    function blocks(s) {
      let h = '', i = 0, buf = '';
      const flush = () => { h += paras(buf); buf = ''; };
      const re = /\\begin\{([a-zA-Z*]+)\}|\$\$|\\\[|\\(part|chapter|section|subsection|subsubsection|paragraph|subparagraph)(\*?)\s*(?=[\[{])|\\(maketitle|tableofcontents|newpage|clearpage|hrule|bibliography\b|bibliographystyle)/g;
      let m;
      while ((m = re.exec(s))) {
        buf += s.slice(i, m.index); flush();
        if (m[1]) {
          const name = m[1], st0 = re.lastIndex;
          const [e0, e1] = findEnd(s, name, st0);
          let body = s.slice(st0, e0); i = e1; re.lastIndex = e1;
          const base = name.replace('*', '');
          if (/^(equation|align|alignat|gather|multline|eqnarray|flalign|math|displaymath)$/.test(base)) h += mathEnv(name, body);
          else if (/^(itemize|enumerate|description)$/.test(base)) h += items(body, base);
          else if (/^(verbatim|lstlisting|minted)$/.test(base)) h += `<pre>${esc(body.replace(/^\n/, ''))}</pre>`;
          else if (base === 'abstract') h += `<div class="tex-abs"><b>Abstract</b>${blocks(body)}</div>`;
          else if (base === 'center') h += `<div style="text-align:center">${blocks(body)}</div>`;
          else if (/^(quote|quotation)$/.test(base)) h += `<blockquote>${blocks(body)}</blockquote>`;
          else if (base === 'tabular' || base === 'array') { const a = arg(body, 0); h += tabular(body.slice(a[1]), a[0]); }
          else if (THM[base]) {
            const o = opt(body, 0); const rest = o[0] !== null ? body.slice(o[1]) : body;
            let label = THM[base]; if (!/^(proof|remark|example|definition)$/.test(base)) { num[base] = (num[base] || 0) + 1; label += ' ' + num[base]; }
            h += `<div class="tex-thm ${base === 'proof' || base === 'remark' || base === 'example' || base === 'definition' ? 'plain' : ''}"><b>${label}${o[0] ? ' (' + inline(o[0]) + ')' : ''}.</b> ${blocks(rest)}${base === 'proof' ? '<span class="qed">&#9633;</span>' : ''}</div>`;
          } else if (base === 'document') h += blocks(body);
          else if (base === 'thebibliography') h += '<h3>References</h3>' + items(body.replace(/^\s*\{[^}]*\}/, ''), 'enumerate');
          else {
            // table, figure, minipage, etc.
            body = body.replace(/\\caption\{((?:[^{}]|\{[^{}]*\})*)\}/g, (_, c) => `\n\n\\begin{center}\\textit{${c}}\\end{center}\n\n`).replace(/^\s*(\{[^}]*\}|\[[^\]]*\])/, '');
            h += `<div class="tex-float">${blocks(body)}</div>`;
          }
        } else if (m[0] === '$$' || m[0] === '\\[') {
          const close = m[0] === '$$' ? '$$' : '\\]';
          const e = s.indexOf(close, re.lastIndex);
          const end = e < 0 ? s.length : e;
          h += `<div class="tex-eq">${math(s.slice(re.lastIndex, end), true)}</div>`;
          i = re.lastIndex = e < 0 ? s.length : e + close.length;
        } else if (m[2]) {
          const lvl = SEC[m[2]];
          const o = opt(s, re.lastIndex); const a = arg(s, o[1]);
          i = re.lastIndex = a[1];
          let label = '';
          if (!m[3] && lvl >= 0 && lvl <= 2) {
            sec[lvl]++; for (let k = lvl + 1; k < 5; k++) sec[k] = 0;
            label = sec.slice(0, lvl + 1).join('.') + ' ';
            const lm = /^\s*\\label\{([^}]*)\}/.exec(s.slice(i)); if (lm) out.labels[lm[1]] = label.trim();
          }
          if (lvl < 0) h += `<h1 class="tex-part">${inline(a[0])}</h1>`;
          else if (lvl <= 2) h += `<h${lvl + 2}>${esc(label)}${inline(a[0])}</h${lvl + 2}>`;
          else h += `<p><b>${inline(a[0])}.</b> `, buf = '', h += '</p>';
        } else if (m[4]) {
          i = re.lastIndex;
          if (m[4] === 'maketitle') {
            h += `<div class="tex-title"><h1>${inline(st.title || '')}</h1><div>${inline(st.author || '')}</div><div>${inline(st.date ?? '\\today')}</div></div>`;
          } else if (m[4] === 'tableofcontents') h += '<div class="tex-toc">Contents</div>';
          else if (m[4] === 'hrule') h += '<hr>';
          else if (/newpage|clearpage/.test(m[4])) h += '<div class="tex-pb"></div>';
        }
      }
      buf += s.slice(i); flush();
      return h;
    }
    let html = blocks(src);
    if (fn.length) html += '<div class="tex-fns">' + fn.map((f, k) => `<div><sup>${k + 1}</sup> ${inline(f)}</div>`).join('') + '</div>';
    return html;
  }

  window.texToHtml = function (src) {
    // comments
    src = src.replace(/(^|[^\\])%.*$/gm, '$1');
    const st = { labels: {}, macros: {}, title: '', author: '', date: undefined };
    // meta commands anywhere
    const grab = name => {
      const re = new RegExp('\\\\' + name + '\\s*\\{');
      const m = re.exec(src); if (!m) return undefined;
      const a = group(src, m.index + m[0].length - 1);
      src = src.slice(0, m.index) + src.slice(a[1]);
      return a[0];
    };
    st.title = grab('title') || ''; st.author = grab('author') || ''; st.date = grab('date');
    // macros
    for (;;) {
      const m = /\\(?:re)?newcommand\*?\s*\{?\\([a-zA-Z]+)\}?\s*(\[(\d)\])?/.exec(src) || /\\DeclareMathOperator\*?\s*\{\\([a-zA-Z]+)\}/.exec(src);
      if (!m) break;
      const isOp = /DeclareMathOperator/.test(m[0]);
      let j = skipWs(src, m.index + m[0].length);
      if (src[j] === '[') j = group(src, j, '[', ']')[1];
      const a = arg(src, j);
      st.macros['\\' + m[1]] = isOp ? `\\operatorname{${a[0]}}` : a[0];
      src = src.slice(0, m.index) + src.slice(a[1]);
    }
    // body
    const b = src.indexOf('\\begin{document}');
    if (b >= 0) { const e = src.lastIndexOf('\\end{document}'); src = src.slice(b + 15, e >= 0 ? e : undefined); }
    else src = src.replace(/\\documentclass(\[[^\]]*\])?\{[^}]*\}/g, '').replace(/\\usepackage(\[[^\]]*\])?\{[^}]*\}/g, '');
    convert(src, st); // first pass: collect labels
    return convert(src, st);
  };
})();
