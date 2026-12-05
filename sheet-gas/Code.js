/**
 * 영어 독해 멘토링 — 학생 구글 시트 만들기 (Google Apps Script, 멘토링 전용)
 *
 * 내 맘대로 단어장의 시트 만들기와 따로 쓰는 프로젝트. clasp로 만들고 배포함(영어멘토링/sheet-gas).
 * 권한: drive.file(이 프로그램이 만든 파일만) + 고급 서비스 Sheets API → 개인 계정도 '확인하지 않은 앱' 경고 없이.
 * 웹 앱: 웹 앱에 액세스하는 사용자로 실행 · 구글 계정이 있는 누구나(학교·개인 계정) → 학생 본인 드라이브에 시트가 생김.
 *
 * 앱이 ?d=(gzip+base64url JSON) 로 { title, name, book, rows: [[영어, 한국어 뜻], ...], ipa: [발음, ...] } 를 보낸다.
 * 학생마다 시트 파일 하나("홍길동 영어 멘토링 단어장")에 탭을 만들고, 같은 탭으로 다시 보내면 최신 내용으로 바뀐다.
 */

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!p.d && !p.p) {
    return page_('영어 독해 멘토링 단어장', '<p>영어 독해 멘토링 앱의 단어장에서 <b>[내 구글 시트로 보내기]</b>를 눌러 주세요.</p>');
  }

  let data;
  try {
    data = decode_(p.d || p.p, !!p.d);
  } catch (err) {
    return page_('오류', '<p>단어장 내용을 읽지 못했어요. 영어 독해 멘토링 앱에서 다시 눌러 주세요.</p>');
  }

  const title = clean_(data.title || '', 200);
  const name = clean_(data.name || '', 30);
  const fileName = clean_(data.book || (name ? name + ' 영어 멘토링 단어장' : '영어 멘토링 단어장'), 100);
  const tabName = tabName_(title || '단어장');
  const ipa = Array.isArray(data.ipa) ? data.ipa : [];
  const withIpa = ipa.some(function (x) { return x; });
  const rows = (Array.isArray(data.rows) ? data.rows : []).slice(0, 1000).map(function (r, i) {
    const w = clean_(r[0], 200), m = clean_(r[1], 500);
    return withIpa ? [w, clean_(ipa[i], 200), m] : [w, m];
  });
  const n = withIpa ? 3 : 2;
  const pad = function (a) { while (a.length < n) a.push(''); return a; };

  let ss, sheetId;
  try {
    // 권한은 '이 프로그램이 만든 파일만'(drive.file) → 구글의 '확인하지 않은 앱' 경고가 안 나오게 Sheets API로 씀
    ss = openOrCreate_(fileName, tabName);
    const tabs = ss.sheets.map(function (s) { return s.properties; });
    let tab = tabs.filter(function (t) { return t.title === tabName; })[0];
    if (!tab) {
      const r = Sheets.Spreadsheets.batchUpdate({ requests: [{ addSheet: { properties: { title: tabName, index: tabs.length } } }] }, ss.spreadsheetId);
      tab = r.replies[0].addSheet.properties;
    }
    sheetId = tab.sheetId;
    const values = [
      pad([title + ' 단어장']),
      pad([name ? '이름: ' + name : '']),
      pad(['']),
      withIpa ? ['영어', '발음', '한국어 뜻'] : ['영어', '한국어 뜻'],
    ].concat(rows);
    const grid = function (r0, r1, c0, c1) { return { sheetId: sheetId, startRowIndex: r0, endRowIndex: r1, startColumnIndex: c0, endColumnIndex: c1 }; };
    const width = function (c, px) { return { updateDimensionProperties: { range: { sheetId: sheetId, dimension: 'COLUMNS', startIndex: c, endIndex: c + 1 }, properties: { pixelSize: px }, fields: 'pixelSize' } }; };
    const reqs = [
      { updateCells: { range: { sheetId: sheetId }, fields: 'userEnteredValue,userEnteredFormat' } }, // 탭 비우기
      { updateCells: { range: grid(0, values.length, 0, n), fields: 'userEnteredValue',
          rows: values.map(function (r) { return { values: r.map(function (v) { return { userEnteredValue: { stringValue: String(v) } }; }) }; }) } },
      { repeatCell: { range: grid(0, 1, 0, 1), cell: { userEnteredFormat: { textFormat: { bold: true, fontSize: 14 } } }, fields: 'userEnteredFormat.textFormat' } },
      { repeatCell: { range: grid(3, 4, 0, n), cell: { userEnteredFormat: { textFormat: { bold: true }, backgroundColor: { red: 0.91, green: 0.94, blue: 1 } } }, fields: 'userEnteredFormat(textFormat,backgroundColor)' } },
      width(0, 180), width(n - 1, 380),
      { updateSheetProperties: { properties: { sheetId: sheetId, gridProperties: { frozenRowCount: 4 } }, fields: 'gridProperties.frozenRowCount' } },
    ];
    if (withIpa) {
      reqs.push(width(1, 170));
      if (rows.length) reqs.push({ repeatCell: { range: grid(4, 4 + rows.length, 1, 2), cell: { userEnteredFormat: { textFormat: { foregroundColor: { red: 0.33, green: 0.33, blue: 0.33 } } } }, fields: 'userEnteredFormat.textFormat.foregroundColor' } });
    }
    Sheets.Spreadsheets.batchUpdate({ requests: reqs }, ss.spreadsheetId);
  } catch (err) {
    return page_('오류', '<p>시트를 만들지 못했어요. 잠시 뒤 다시 눌러 주세요.</p><p style="color:#999;font-size:13px">' + esc_(String(err && err.message || err)) + '</p>');
  }

  const url = ss.spreadsheetUrl + '#gid=' + sheetId; // 방금 채운 탭으로 바로 열기
  return page_('단어장 시트 완성', ''
    + '<p style="font-size:18px">✅ <b>' + esc_(fileName) + '</b>의 <b>' + esc_(tabName) + '</b> 탭에 단어 ' + rows.length + '개를 넣었어요.</p>'
    + '<p><a href="' + esc_(url) + '" target="_top" style="display:inline-block;padding:14px 22px;background:#1a73e8;color:#fff;'
    + 'border-radius:10px;text-decoration:none;font-size:18px;font-weight:bold">내 구글 시트 열기</a></p>'
    + '<p style="color:#666">내 구글 드라이브에 저장되어 언제든 열어 고칠 수 있어요. 이 탭은 닫아도 돼요.</p>');
}

// 탭 이름에 못 쓰는 글자를 빼고 100자 이내로
function tabName_(s) {
  return String(s).replace(/[\[\]\*\?:\/\\']/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100) || '단어장';
}

// 학생별로 파일 이름 → 시트 파일 id를 기억해 두고, 같은 이름이면 같은 파일을 다시 쓴다
// 새로 만들 때는 첫 탭 이름을 바로 지문 탭으로
function openOrCreate_(fileName, firstTab) {
  const props = PropertiesService.getUserProperties();
  const key = 'book:' + fileName;
  const id = props.getProperty(key);
  const F = 'spreadsheetId,spreadsheetUrl,sheets.properties';
  if (id) {
    try { return Sheets.Spreadsheets.get(id, { fields: F }); } catch (err) { /* 지워졌거나 못 열면 새로 만든다 */ }
  }
  const ss = Sheets.Spreadsheets.create({ properties: { title: fileName, locale: 'ko_KR', timeZone: 'Asia/Seoul' }, sheets: [{ properties: { title: firstTab } }] });
  props.setProperty(key, ss.spreadsheetId);
  return ss;
}

function decode_(s, gz) {
  while (s.length % 4) s += '=';
  const bytes = Utilities.base64DecodeWebSafe(s);
  const json = gz
    ? Utilities.ungzip(Utilities.newBlob(bytes, 'application/x-gzip')).getDataAsString('UTF-8')
    : Utilities.newBlob(bytes).getDataAsString('UTF-8');
  return JSON.parse(json);
}

function clean_(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u001F]/g, ' ').trim().slice(0, max); }

// =, +, -, @ 로 시작하면 수식으로 바뀌지 않도록 글자로 표시
function text_(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; }

function esc_(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function page_(title, body) {
  return HtmlService.createHtmlOutput(
    '<div style="font-family:sans-serif;max-width:560px;margin:40px auto;padding:0 16px;line-height:1.6">'
    + '<h2>📘 ' + esc_(title) + '</h2>' + body + '</div>')
    .setTitle(title)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
