import { createRequire } from 'node:module';
const L = createRequire(import.meta.url)('./logic.js');
let pass = 0, fail = 0;
const eq = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); console.log((ok?'PASS':'FAIL')+' '+name+(ok?'':' got='+JSON.stringify(got)+' want='+JSON.stringify(want))); ok?pass++:fail++; };

eq('transfer intent', L.classifyIntent('I want to transfer money').intent.id, 'transfer');
eq('price intent', L.classifyIntent('How much is this?').intent.id, 'price');
eq('electricity intent', L.classifyIntent('electricity token please').intent.id, 'electricity');
eq('unknown intent', L.classifyIntent('banana spaceship').intent, null);
eq('low confidence clarifies', L.decideAction('transfer money', 0.31).action, 'clarify');
eq('empty clarifies', L.decideAction('  ', 0.99).action, 'clarify');
eq('confident serves', L.decideAction('I need help', 0.9).action, 'serve');
eq('ticket format', L.makeTicket(7, 'transfer'), 'TRF-007');
eq('ticket fallback', L.makeTicket(0, 'zzz'), 'ANT-001');
eq('rupiah', L.formatRupiah(1500000), 'Rp1.500.000');
eq('mock samples labelled data', L.MOCK_SAMPLES.length >= 4, true);
eq('all intents have bilingual reply', L.INTENTS.every(i => i.replyId && i.replyEn && i.icon), true);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
