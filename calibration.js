'use strict';
/* Calibration sheets (ENVIROSYS "Δελτίο Βαθμονόμησης Σταθμού") and gas cylinders.
   Loaded before app.js; uses its globals (sb, t, esc, q, ...) only at run time. */

const CAL_PARAMS = ['NO', 'NO2', 'NOx', 'SO2', 'CO', 'O3'];
const CAL_COLS = ['zero_initial', 'zero_final', 'zero_before', 'zero_after', 'span_initial', 'span_final', 'span_theoretical', 'span_before', 'span_after'];
const PARAM_FAMILY = { NO: 'APNA', NO2: 'APNA', NOx: 'APNA', SO2: 'APSA', CO: 'APMA', O3: 'APOA', BTX: 'BTX' };
const PRETTY = { NO2: 'NO₂', NOx: 'NOx', SO2: 'SO₂', O3: 'O₃', N2: 'Άζωτο (N₂)' };
const prettyGas = g => PRETTY[g] || g;
const DEFAULT_GASES = ['N2', 'SO2', 'CO', 'NO', 'BTX'];
let SETTINGS = { cylinder_low_bar: 30 };

async function loadSettings() {
  const rows = await q(sb.from('app_settings').select('*'));
  rows.forEach(r => { SETTINGS[r.key] = isNaN(+r.value) ? r.value : +r.value; });
}
const isLow = bar => bar !== null && bar !== undefined && +bar < +SETTINGS.cylinder_low_bar;

/* ---------- reading numbers, dates and names from the sheet ---------- */
const LOOKALIKE = { 'Α': 'A', 'Β': 'B', 'Ε': 'E', 'Ζ': 'Z', 'Η': 'H', 'Ι': 'I', 'Κ': 'K', 'Μ': 'M', 'Ν': 'N', 'Ο': 'O', 'Ρ': 'P', 'Τ': 'T', 'Υ': 'Y', 'Χ': 'X', '₂': '2', '₃': '3', 'ₓ': 'x' };
const latinize = s => String(s || '').replace(/[ΑΒΕΖΗΙΚΜΝΟΡΤΥΧ₂₃ₓ]/g, c => LOOKALIKE[c]);   // sheets type "ΝΟ" with Greek letters
const plain = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().trim();
function normParam(raw) {
  const k = latinize(raw).toUpperCase().replace(/\s+/g, '');
  return { NO: 'NO', NO2: 'NO2', NOX: 'NOx', SO2: 'SO2', CO: 'CO', O3: 'O3', BTX: 'BTX' }[k] || null;
}
function normGas(raw) {
  const p = plain(raw).replace(/[₂]/g, '2');
  if (/ΑΖΩΤ|AZOT|NITROGEN|^N2$|\(N2\)/.test(p)) return 'N2';
  const shown = Object.keys(PRETTY).find(k => plain(PRETTY[k]) === plain(raw));   // name as shown in the form, e.g. "SO₂"
  return shown || normParam(raw) || latinize(p);
}
const parseNum = s => {
  const x = String(s ?? '').trim().replace(/\s/g, '').replace(',', '.');
  if (!x) return null;
  const n = Number(x);
  return Number.isFinite(n) ? n : NaN;
};
const fmtNum = n => n === null || n === undefined ? '' : Number(n).toLocaleString(lang === 'el' ? 'el-GR' : 'en-GB', { maximumFractionDigits: 6, useGrouping: false });
function parseSheetDate(s) {
  const m = String(s || '').match(/(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{2,4})/);
  if (!m) return '';
  let y = +m[3]; if (y < 100) y += 2000;
  return `${y}-${pad(+m[2])}-${pad(+m[1])}`;
}
function parseCylinders(text) {
  const p = plain(text), i = p.lastIndexOf('ΦΙΑΛΕΣ');
  if (i < 0) return [];
  const out = [], re = /([A-ZΑ-Ω0-9₂]+)\s*-\s*(\d+(?:[.,]\d+)?)/g;
  let m;
  while ((m = re.exec(p.slice(i + 6)))) out.push({ gas: normGas(m[1]), pressure_bar: parseNum(m[2]) });
  return out;
}

/* ---------- .docx → {fields, values, cylinders} ---------- */
const loadScript = src => new Promise((res, rej) => {
  const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src)); document.head.appendChild(s);
});
async function readCalibrationDocx(file) {
  if (!window.JSZip) await loadScript('vendor/jszip-3.10.1.min.js');
  const zip = await JSZip.loadAsync(file);
  const part = zip.file('word/document.xml');
  if (!part) throw Object.assign(new Error(t('calNotTemplate')), { friendly: true });
  const xml = new DOMParser().parseFromString(await part.async('string'), 'application/xml');
  const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  const textOf = el => Array.from(el.getElementsByTagNameNS(W, 't')).map(x => x.textContent).join('');
  const paras = Array.from(xml.getElementsByTagNameNS(W, 'p')).map(p => textOf(p).replace(/\s+/g, ' ').trim()).filter(Boolean);
  const tables = Array.from(xml.getElementsByTagNameNS(W, 'tbl')).map(tb => Array.from(tb.getElementsByTagNameNS(W, 'tr'))
    .map(tr => Array.from(tr.childNodes).filter(n => n.localName === 'tc').map(tc => textOf(tc).replace(/\s+/g, ' ').trim())));
  const valueTable = tables.find(tb => tb.length && /Parameter|Στοιχείο Μέτρησης/i.test(tb[0][0] || ''));
  if (!valueTable) throw Object.assign(new Error(t('calNotTemplate')), { friendly: true });
  const field = re => { const p = paras.find(x => re.test(x)); return p && p.includes(':') ? p.slice(p.indexOf(':') + 1).trim() : ''; };
  // the remarks cell may hold several paragraphs (free text, then "ΦΙΑΛΕΣ: …")
  const cells = Array.from(xml.getElementsByTagNameNS(W, 'tc')).map(tc => Array.from(tc.getElementsByTagNameNS(W, 'p')).map(p => textOf(p).trim()).filter(Boolean).join('\n'));
  const rc = cells.find(c => /^Παρατηρήσεις/i.test(c));
  const remarks = rc ? rc.replace(/^Παρατηρήσεις\s*:?\s*/i, '').trim() : field(/^Παρατηρήσεις/i);
  const values = {};
  valueTable.slice(1).forEach(row => {
    const param = normParam(row[0]); if (!param) return;
    values[param] = Object.fromEntries(CAL_COLS.map((c, i) => [c, row[i + 1] ?? '']));
  });
  return {
    station: field(/^Σταθμ[οό]ς\s*:/i),
    performed_on: parseSheetDate(field(/^Ημερ.*Μετρ/i)),
    client_project: field(/^Πελάτης/i),
    location: field(/^Τοποθεσία/i),
    service_report: field(/Service\s*Report/i),
    technician_name: field(/^Υπεύθυνος/i).replace(/\.{2,}$/, '.'),
    notes: remarks,
    values,
    cylinders: parseCylinders(remarks)
  };
}
function matchStation(stations, name) {
  const n = plain(name); if (!n) return null;
  return stations.find(s => [s.code, s.name].some(v => plain(v) === n))
    || stations.find(s => [s.code, s.name, s.location].some(v => v && (plain(v).includes(n) || n.includes(plain(v)))));
}

/* ---------- form: new calibration (from a .docx or by hand) ---------- */
async function viewCalibrationForm(stationId) {
  const stations = await q(sb.from('stations').select('*').order('code'));
  let file = null;
  const blank = { station_id: stationId || '', performed_on: today(), technician_name: me.full_name, client_project: '', location: '', service_report: '', notes: '',
    values: {}, cylinders: DEFAULT_GASES.map(g => ({ gas: g, pressure_bar: '' })) };
  app.innerHTML = `${backLink(stationId ? '#s/' + stationId : '#')}<h1>🧪 ${t('calNew')}</h1>
    <div class="panel" style="margin-bottom:18px"><label class="f">📄 ${t('calFromFile')}<small>${t('calFromFileHelp')}</small>
      <input type="file" id="calFile" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" style="min-height:54px;border:2px dashed var(--line);border-radius:12px;padding:12px;background:#fff;width:100%"></label>
      <div id="fileMsg"></div></div>
    <form id="f" novalidate></form>`;
  const draw = (d, msgHtml) => {
    const f = $('#f');
    f.innerHTML = `
      <label class="f">${t('station')} *<select name="station_id"><option value=""></option>${stations.map(s => `<option value="${s.id}"${s.id === d.station_id ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>
      <label class="f">${t('calDate')} *<input type="date" name="performed_on" value="${esc(d.performed_on)}"></label>
      <label class="f">${t('calTech')}<input type="text" name="technician_name" value="${esc(d.technician_name)}"></label>
      <label class="f">${t('calClient')} <small>${t('optional')}</small><input type="text" name="client_project" value="${esc(d.client_project)}"></label>
      <label class="f">${t('calLocation')} <small>${t('optional')}</small><input type="text" name="location" value="${esc(d.location)}"></label>
      <label class="f">${t('calReport')} <small>${t('optional')}</small><input type="text" name="service_report" value="${esc(d.service_report)}"></label>
      <h2 style="margin-bottom:0">${t('calValues')}</h2>
      ${CAL_PARAMS.map(p => paramInputs(p, d.values[p] || {})).join('')}
      <h2 style="margin-bottom:0">🛢 ${t('cylinders')}</h2>
      <div class="list" id="cyls">${d.cylinders.map(cylRow).join('')}</div>
      <button type="button" class="small-btn" id="addCyl">＋ ${t('addCyl')}</button>
      <label class="f">${t('calRemarks')} <small>${t('optional')}</small><textarea name="notes">${esc(d.notes)}</textarea></label>
      <button class="btn green" type="submit">${t('save')}</button><a class="btn light" href="${stationId ? '#s/' + stationId : '#'}">${t('cancel')}</a>`;
    $('#fileMsg').innerHTML = msgHtml || '';
    $('#addCyl').onclick = () => $('#cyls').insertAdjacentHTML('beforeend', cylRow({ gas: '', pressure_bar: '' }));
    f.onsubmit = onSave;
  };
  const onSave = e => {
    e.preventDefault(); const f = e.target;
    f.querySelectorAll('.bad').forEach(x => x.classList.remove('bad'));
    const stationId2 = f.elements.station_id.value, date = val(f, 'performed_on');
    if (!stationId2 || !date) return formErr(f, t('errRequired'));
    let bad = null;
    const values = CAL_PARAMS.map(p => {
      const row = { parameter: p };
      CAL_COLS.forEach(c => { const inp = f.elements[`${p}__${c}`], n = parseNum(inp.value); if (Number.isNaN(n)) { inp.classList.add('bad'); bad = bad || inp; } row[c] = Number.isNaN(n) ? null : n; });
      return row;
    }).filter(r => CAL_COLS.some(c => r[c] !== null));
    const cylinders = Array.from(f.querySelectorAll('.cyl')).map(r => {
      const g = r.querySelector('[name=gas]'), b = r.querySelector('[name=bar]'), n = parseNum(b.value);
      if (Number.isNaN(n) || (n !== null && n < 0)) { b.classList.add('bad'); bad = bad || b; }
      return { gas: normGas(g.value) || g.value.trim(), pressure_bar: n };
    }).filter(c => c.gas && c.pressure_bar !== null && !Number.isNaN(c.pressure_bar));
    if (bad) { formErr(f, t('errNumber')); bad.focus(); return; }
    if (!values.length && !cylinders.length) return formErr(f, t('errNoValues'));
    submitting(f, async () => {
      const dup = await q(sb.from('calibrations').select('id').eq('station_id', stationId2).eq('performed_on', date));
      if (dup.length) throw Object.assign(new Error(t('errCalDup')), { friendly: true });
      let documentId = null;
      if (file) {
        const st = stations.find(s => s.id === stationId2);
        const path = `calibrations/${stationId2}/${date}-${Date.now()}.docx`;
        const up = await sb.storage.from('manuals').upload(path, file, { contentType: file.type || 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', upsert: false });
        if (up.error) throw up.error;
        const doc = await q(sb.from('documents').insert({ title: `${t('calSheetTitle')} ${st.name} ${date}`, kind: 'calibration_sheet', station_id: stationId2,
          file_path: path, file_name: file.name, file_size: file.size, mime_type: file.type || null }).select('id').single());
        documentId = doc.id;
      }
      const id = await q(sb.rpc('save_calibration', { p: { station_id: stationId2, performed_on: date, technician_name: val(f, 'technician_name'), client_project: val(f, 'client_project'),
        location: val(f, 'location'), service_report: val(f, 'service_report'), notes: val(f, 'notes'), document_id: documentId, values, cylinders } }));
      toast(t('saved')); location.hash = 'c/' + id;
    });
  };
  draw(blank);
  $('#calFile').onchange = async () => {
    file = $('#calFile').files[0] || null;
    if (!file) return;
    $('#fileMsg').innerHTML = `<p class="sub" style="margin:10px 0 0">${t('readingFile')}</p>`;
    try {
      const r = await readCalibrationDocx(file);
      const st = matchStation(stations, r.station);
      const d = { ...blank, ...r, station_id: st ? st.id : (stationId || ''), technician_name: r.technician_name || blank.technician_name,
        performed_on: r.performed_on || blank.performed_on, cylinders: r.cylinders.length ? r.cylinders : blank.cylinders };
      draw(d, `<div class="banner ok" style="margin-bottom:0">✓ ${t('calRead')}</div>`
        + (r.station && !st ? `<div class="banner warn" style="margin-bottom:0">${t('calStationGuess')}: <b>${esc(r.station)}</b>. ${t('calStationNotFound')}</div>` : ''));
    } catch (e) {
      console.error(e); file = null;
      $('#fileMsg').innerHTML = `<div class="err" style="margin-top:10px">${esc(e.friendly ? e.message : t('calNotTemplate'))}</div>`;
    }
  };
}
const LBL = { zero_initial: 'c_initial', zero_final: 'c_final', zero_before: 'c_before', zero_after: 'c_after', span_initial: 'c_initial', span_final: 'c_final', span_theoretical: 'c_theoretical', span_before: 'c_before', span_after: 'c_after' };
function paramInputs(p, v) {
  const inp = c => `<label class="f" style="font-weight:600;font-size:15px">${t(LBL[c])}<input type="text" inputmode="decimal" name="${p}__${c}" value="${esc(v[c] ?? '')}" autocomplete="off" style="min-height:48px"></label>`;
  return `<div class="panel" style="display:grid;gap:10px"><div class="row">${PARAM_FAMILY[p] ? badge({ family: PARAM_FAMILY[p] }) : ''}<b style="font-size:20px">${esc(prettyGas(p))}</b></div>
    <b>${t('zero')}</b><div class="calgrid">${CAL_COLS.slice(0, 4).map(inp).join('')}</div>
    <b>${t('span')}</b><div class="calgrid">${CAL_COLS.slice(4).map(inp).join('')}</div></div>`;
}
const cylRow = c => `<div class="row cyl"><input type="text" name="gas" value="${esc(c.gas ? prettyGas(c.gas) : '')}" placeholder="${esc(t('cylGas'))}" class="grow" aria-label="${esc(t('cylGas'))}">
  <input type="text" inputmode="decimal" name="bar" value="${esc(c.pressure_bar ?? '')}" placeholder="bar" style="width:6.5em;flex:none" aria-label="${esc(t('cylBar'))}"></div>`;

/* ---------- one calibration ---------- */
const arrow = (a, b) => (a === null || a === undefined) && (b === null || b === undefined) ? '' : (a === b || b === null || b === undefined) ? fmtNum(a ?? b) : `${fmtNum(a)} → <b>${fmtNum(b)}</b>`;
function valueSummary(v) {
  const z = [arrow(v.zero_initial, v.zero_final) && `${t('value')} ${arrow(v.zero_initial, v.zero_final)}`, arrow(v.zero_before, v.zero_after) && `${t('reading')} ${arrow(v.zero_before, v.zero_after)}`].filter(Boolean).join(' · ');
  const s = [arrow(v.span_initial, v.span_final) && `${t('value')} ${arrow(v.span_initial, v.span_final)}`, arrow(v.span_before, v.span_after) && `${t('reading')} ${arrow(v.span_before, v.span_after)}`,
    v.span_theoretical !== null && v.span_theoretical !== undefined ? `${t('theoretical')} ${fmtNum(v.span_theoretical)}` : ''].filter(Boolean).join(' · ');
  return `${z ? `<p><b>${t('zero')}:</b> ${z}</p>` : ''}${s ? `<p><b>${t('span')}:</b> ${s}</p>` : ''}`;
}
async function viewCalibration(id) {
  const cal = await q(sb.from('calibrations').select('*, station:stations(id, name), values:calibration_values(*), cylinders:calibration_cylinders(*), document:documents(*)').eq('id', id).maybeSingle());
  if (!cal) { app.innerHTML = `${backLink('#')}<p class="empty">${t('notFound')}</p>`; return; }
  const urls = cal.document ? await signUrls([cal.document]) : {};
  const vals = cal.values.sort((a, b) => CAL_PARAMS.indexOf(a.parameter) - CAL_PARAMS.indexOf(b.parameter));
  app.innerHTML = `${backLink('#s/' + cal.station.id)}<h1>🧪 ${t('calTitle')} ${fmtDate(cal.performed_on)}</h1><p class="sub">${esc(cal.station.name)}</p>
    <div class="panel"><dl class="facts">
      ${cal.technician_name ? `<dt>${t('calTech')}</dt><dd>${esc(cal.technician_name)}</dd>` : ''}
      ${cal.client_project ? `<dt>${t('calClient')}</dt><dd>${esc(cal.client_project)}</dd>` : ''}
      ${cal.location ? `<dt>${t('calLocation')}</dt><dd>${esc(cal.location)}</dd>` : ''}
      ${cal.service_report ? `<dt>${t('calReport')}</dt><dd>${esc(cal.service_report)}</dd>` : ''}
      ${cal.notes ? `<dt>${t('calRemarks')}</dt><dd>${esc(cal.notes)}</dd>` : ''}
    </dl></div>
    ${cal.document ? `<div class="actions"><a class="btn light wide" href="${esc(urls[cal.document.file_path] || '#')}" target="_blank" rel="noopener">📄 ${t('calSheet')} (${esc(cal.document.file_name)})</a></div>` : ''}
    <h2>${t('calValues')}</h2>
    <div class="hist">${vals.map(v => `<div class="ev maint"><div class="h"><span>${esc(prettyGas(v.parameter))}</span>
      ${v.instrument_id ? `<a href="#i/${v.instrument_id}" class="d">${esc(typeOf(PARAM_FAMILY[v.parameter]).name)} ›</a>` : `<span class="d">${t('notLinked')}</span>`}</div>${valueSummary(v)}</div>`).join('') || `<p class="empty">—</p>`}</div>
    ${cal.cylinders.length ? `<h2>🛢 ${t('cylinders')}</h2><div class="list">${cal.cylinders.map(cylCard).join('')}</div>` : ''}
    ${me.role === 'admin' ? `<div class="actions"><button class="btn light wide" id="delCal" type="button" style="color:var(--red)">${t('delete')}</button></div>` : ''}`;
  const del = $('#delCal');
  if (del) del.onclick = async () => {
    if (!del.dataset.sure) { del.dataset.sure = 1; del.textContent = t('confirmReject'); return; }
    try {
      await q(sb.from('calibrations').delete().eq('id', id));
      if (cal.document) { await sb.storage.from('manuals').remove([cal.document.file_path]); await q(sb.from('documents').delete().eq('id', cal.document.id)); }
      toast(t('saved')); location.hash = 's/' + cal.station.id;
    } catch (e) { toast(errText(e), true); }
  };
}
const cylCard = c => `<div class="card" style="min-height:56px${isLow(c.pressure_bar) ? ';border:2px solid var(--red);background:var(--redbg)' : ''}"><span class="main"><span class="t1">${esc(prettyGas(c.gas))}</span>
  ${c.date ? `<span class="t2">${t('cylMeasured')} ${fmtDate(c.date)}</span>` : ''}</span>
  <span style="font-weight:800;font-size:20px;white-space:nowrap${isLow(c.pressure_bar) ? ';color:var(--red)' : ''}">${isLow(c.pressure_bar) ? '⚠ ' : ''}${fmtNum(c.pressure_bar)} bar</span></div>`;

/* ---------- used by the station list, station page and device page ---------- */
async function latestCylinders(stationId) {
  let qy = sb.from('calibration_cylinders').select('gas, pressure_bar, calibration:calibrations!inner(station_id, performed_on)');
  if (stationId) qy = qy.eq('calibration.station_id', stationId);
  const rows = await q(qy);
  const latest = {};
  rows.forEach(r => {
    const k = r.calibration.station_id + '|' + r.gas;
    if (!latest[k] || latest[k].date < r.calibration.performed_on) latest[k] = { station_id: r.calibration.station_id, gas: r.gas, pressure_bar: r.pressure_bar, date: r.calibration.performed_on };
  });
  return Object.values(latest).sort((a, b) => DEFAULT_GASES.indexOf(a.gas) - DEFAULT_GASES.indexOf(b.gas));
}
async function stationCalibrationSection(stationId) {
  const [cals, cyls] = await Promise.all([
    q(sb.from('calibrations').select('id, performed_on, technician_name').eq('station_id', stationId).order('performed_on', { ascending: false }).limit(12)),
    latestCylinders(stationId)
  ]);
  return `<h2>🛢 ${t('cylinders')}</h2>
    <div class="list">${cyls.map(cylCard).join('') || `<p class="empty">${t('noCyl')}</p>`}</div>
    <h2>🧪 ${t('calibrations')}</h2>
    <div class="list">${cals.map(c => `<a class="card" href="#c/${c.id}" style="min-height:56px"><span class="main"><span class="t1">${fmtDate(c.performed_on)}</span>
      <span class="t2">${esc(c.technician_name || '')}</span></span><span class="go">›</span></a>`).join('') || `<p class="empty">${t('noCals')}</p>`}</div>
    ${canEdit() ? `<div class="actions"><a class="btn wide" href="#cal/new/${stationId}">🧪 ${t('calNew')}</a></div>` : ''}`;
}
async function deviceCalibrationEvents(instrumentId) {
  const rows = await q(sb.from('calibration_values').select('*, calibration:calibrations(id, performed_on, technician_name)').eq('instrument_id', instrumentId));
  const byCal = {};
  rows.forEach(r => { (byCal[r.calibration.id] = byCal[r.calibration.id] || { cal: r.calibration, vals: [] }).vals.push(r); });
  return Object.values(byCal).map(({ cal, vals }) => ({ d: cal.performed_on + 'T23:58', html: `<div class="ev maint"><div class="h"><a href="#c/${cal.id}">🧪 ${t('calTitle')}</a><span class="d">${fmtDate(cal.performed_on)}</span></div>
    ${vals.sort((a, b) => CAL_PARAMS.indexOf(a.parameter) - CAL_PARAMS.indexOf(b.parameter)).map(v => `<p style="margin-top:8px"><b style="color:var(--ink)">${esc(prettyGas(v.parameter))}</b></p>${valueSummary(v)}`).join('')}
    ${cal.technician_name ? `<p><b>${t('by')}:</b> ${esc(cal.technician_name)}</p>` : ''}</div>` }));
}
