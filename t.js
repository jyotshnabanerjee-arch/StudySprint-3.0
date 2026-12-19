
let J;try{J=require('jsdom')}catch(e){console.log('nojsdom');process.exit(0)}
const fs=require('fs');
const dom=new J.JSDOM(fs.readFileSync('studysprint/index.html','utf8').replace(/<script src.*<\/script>/,'').replace(/<link[^>]*>/g,''),{runScripts:'outside-only',url:'http://localhost/'});
const w=dom.window;w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open')};
w.eval(fs.readFileSync('studysprint/script.js','utf8'));
w.eval(`FORMS.onboard(new Map([['name','Test'],['goal','60'],['sample','on']]));`);
for(const v of ['dashboard','timer','quests','notes','cards','teach','planner','rewards','wrapped','settings']){w.location.hash=v;w.eval('render()');console.log(v,w.document.querySelector('#main').innerHTML.length)}
w.eval(`ACT.tstart();S.timer.acc=61000;ACT.tfinish();`);
console.log(w.eval('JSON.stringify([S.xp,S.coins,S.totals,S.streak])'));
