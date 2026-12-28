// Checks site/posts.js and site/learning.js. Run: node scripts/check-content.js
const fs = require('fs'), path = require('path');
const site = path.join(__dirname, '..', 'site');
global.window = {};
require(path.join(site, 'posts.js'));
require(path.join(site, 'learning.js'));
const errors = [], need = (ok, msg) => { if (!ok) errors.push(msg); };
const isDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(new Date(d));
const sources = (s, min, where) => {
  need(Array.isArray(s) && s.length >= min, `${where}: needs at least ${min} source(s)`);
  const hosts = (s || []).map(x => { need(/^https:\/\//.test(x.url) && x.name, `${where}: bad source`); return (x.url || '').split('/')[2]; });
  need(new Set(hosts).size === hosts.length, `${where}: sources must be different sites`);
};

const seen = new Set();
for (const p of window.SECURITY_POSTS) {
  const at = `post ${p.date}`;
  need(isDate(p.date) && new Date(p.date) <= Date.now() + 864e5, `${at}: date must be the day it was written`);
  need(!seen.has(p.date), `${at}: duplicate date`); seen.add(p.date);
  need(p.title && p.lead && p.lead.title && p.lead.text.length && p.lead.action, `${at}: incomplete big story`);
  need(p.lead.flow && p.lead.flow.length === 3, `${at}: flow needs three steps`);
  sources(p.lead.sources, 2, `${at} big story`);
  need(p.also && p.also.length === 3, `${at}: needs three short stories`);
  for (const a of p.also || []) { need(a.tag && a.title && a.text, `${at}: incomplete short story`); sources(a.sources, 2, `${at} "${a.title}"`); }
  need(p.tip && p.tip.text && p.learn && p.learn.title && p.learn.text && p.network, `${at}: tip, learn or network missing`);
}
window.LEARNING_WEEKS.forEach((w, i) => {
  const at = `week ${w.week}`;
  need(w.week === i + 1, `${at}: weeks must be in order with none missing`);
  need(w.title && w.summary && w.tools.length && w.tips.length, `${at}: incomplete`);
  need(!w.done || isDate(w.done), `${at}: bad date`);
  need(!w.status || (w.status === 'in progress' && !w.done), `${at}: status must be "in progress", without a done date`);
  need(!w.image || (w.imageAlt && fs.existsSync(path.join(site, 'assets/learning', w.image))), `${at}: image or imageAlt missing`);
});
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${window.SECURITY_POSTS.length} post(s), ${window.LEARNING_WEEKS.length} week(s)`);
