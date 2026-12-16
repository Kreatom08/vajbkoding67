/*
 * Komponenty pro Simulátor bezďáka a holuba na Hlavním nádraží v Praze.
 */

var stavHry = {
  body: 0,
  cas: 45,
  bezi: false,
  konec: false,
  introBezi: false,
  interval: null,
  introCasovace: [],
  audioCtx: null,
  zobak: null,
  cigareta: null,
  uhlik: null,
  plamen: null,
  kourCastice: [],
  kouriCas: 0,
  plamenCas: 0,
  introFlaska: null,
  introMobil: null,
  introCara: null,
  flashKoule: null
};

function ziskejAudioCtx() {
  var AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) { return null; }
  if (!stavHry.audioCtx) { stavHry.audioCtx = new AudioCtx(); }
  if (stavHry.audioCtx.state === 'suspended') { stavHry.audioCtx.resume(); }
  return stavHry.audioCtx;
}

function prehrajPití() {
  var ctx = ziskejAudioCtx();
  if (!ctx) { return; }
  var now = ctx.currentTime;
  for (var i = 0; i < 4; i++) {
    var t = now + i * 0.28;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, t);
    osc.frequency.exponentialRampToValueAtTime(340, t + 0.14);
    gain.gain.setValueAtTime(0.24, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.16);
  }
}

function prehrajBliti() {
  var ctx = ziskejAudioCtx();
  if (!ctx) { return; }
  var now = ctx.currentTime;
  var osc = ctx.createOscillator();
  var gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.linearRampToValueAtTime(65, now + 0.75);
  gain.gain.setValueAtTime(0.28, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.8);
}

function prehrajSnupnuti() {
  var ctx = ziskejAudioCtx();
  if (!ctx) { return; }
  var now = ctx.currentTime;
  var delka = Math.floor(ctx.sampleRate * 0.35);
  var buffer = ctx.createBuffer(1, delka, ctx.sampleRate);
  var data = buffer.getChannelData(0);
  for (var i = 0; i < delka; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.sin((i / delka) * Math.PI);
  }
  var sum = ctx.createBufferSource();
  sum.buffer = buffer;

  var filtr = ctx.createBiquadFilter();
  filtr.type = 'bandpass';
  filtr.frequency.setValueAtTime(2200, now);

  var gain = ctx.createGain();
  gain.gain.setValueAtTime(0.32, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

  sum.connect(filtr);
  filtr.connect(gain);
  gain.connect(ctx.destination);
  sum.start(now);
}

function prehrajTransformaci() {
  var ctx = ziskejAudioCtx();
  if (!ctx) { return; }
  var now = ctx.currentTime;
  var osc = ctx.createOscillator();
  var gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(140, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.9);
  gain.gain.setValueAtTime(0.28, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.95);
}

function prehrajZapalovac() {
  var ctx = ziskejAudioCtx();
  if (!ctx) { return; }
  var now = ctx.currentTime;

  var osc = ctx.createOscillator();
  var clickGain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(1800, now);
  osc.frequency.exponentialRampToValueAtTime(420, now + 0.045);
  clickGain.gain.setValueAtTime(0.22, now);
  clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
  osc.connect(clickGain);
  clickGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.045);

  var delka = Math.floor(ctx.sampleRate * 0.22);
  var buffer = ctx.createBuffer(1, delka, ctx.sampleRate);
  var data = buffer.getChannelData(0);
  for (var i = 0; i < delka; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (delka * 0.35));
  }
  var sum = ctx.createBufferSource();
  sum.buffer = buffer;

  var filtr = ctx.createBiquadFilter();
  filtr.type = 'bandpass';
  filtr.frequency.setValueAtTime(1400, now + 0.03);

  var sumGain = ctx.createGain();
  sumGain.gain.setValueAtTime(0.25, now + 0.03);
  sumGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

  sum.connect(filtr);
  filtr.connect(sumGain);
  sumGain.connect(ctx.destination);
  sum.start(now + 0.03);
}

function prehrajVrku(jeBonus) {
  var ctx = ziskejAudioCtx();
  if (!ctx) { return; }
  var now = ctx.currentTime + 0.12;
  var osc = ctx.createOscillator();
  var gain = ctx.createGain();

  osc.type = jeBonus ? 'triangle' : 'sine';
  var zaklad = jeBonus ? 255 : 195;
  osc.frequency.setValueAtTime(zaklad, now);
  osc.frequency.linearRampToValueAtTime(zaklad * 1.35, now + 0.08);
  osc.frequency.linearRampToValueAtTime(zaklad * 0.9, now + 0.16);
  osc.frequency.linearRampToValueAtTime(zaklad * 1.25, now + 0.25);

  gain.gain.setValueAtTime(0.25, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.28);
}

function aktualizujHud(zpravaNavic, barva) {
  var hud = document.querySelector('#hud-text');
  if (!hud) { return; }
  if (stavHry.introBezi) {
    hud.setAttribute('value', zpravaNavic || 'Promena v holuba...');
    hud.setAttribute('color', barva || '#90e0ef');
    return;
  }
  if (stavHry.konec) {
    hud.setAttribute('value', 'KONEC! Vykoureno: ' + stavHry.body + ' b. | Zmni NOVA HRA');
    hud.setAttribute('color', '#ff6b6b');
    return;
  }
  var prefix = zpravaNavic ? zpravaNavic + ' | ' : '';
  hud.setAttribute('value', prefix + 'Cas: ' + stavHry.cas + 's | Body: ' + stavHry.body);
  hud.setAttribute('color', barva || '#ffd166');
}

function spustCasovac() {
  if (stavHry.bezi || stavHry.konec || stavHry.introBezi) { return; }
  stavHry.bezi = true;
  stavHry.interval = setInterval(function () {
    stavHry.cas--;
    if (stavHry.cas <= 0) {
      stavHry.cas = 0;
      stavHry.bezi = false;
      stavHry.konec = true;
      clearInterval(stavHry.interval);
    }
    aktualizujHud();
  }, 1000);
}

function zapalVajglVZobaku(jeBonus) {
  if (stavHry.zobak) {
    stavHry.zobak.setAttribute('rotation', '-110 0 0');
    setTimeout(function () {
      if (stavHry.zobak) { stavHry.zobak.setAttribute('rotation', '-82 0 0'); }
    }, 150);
  }

  stavHry.kouriCas = jeBonus ? 6.0 : 4.2;
  stavHry.plamenCas = 0.45;

  if (stavHry.cigareta) { stavHry.cigareta.setAttribute('visible', true); }
  if (stavHry.plamen) { stavHry.plamen.setAttribute('visible', true); }
}

function spustIntroSekvenci() {
  if (stavHry.introBezi) { return; }

  for (var i = 0; i < stavHry.introCasovace.length; i++) {
    clearTimeout(stavHry.introCasovace[i]);
  }
  stavHry.introCasovace = [];
  if (stavHry.interval) { clearInterval(stavHry.interval); }

  stavHry.body = 0;
  stavHry.cas = 45;
  stavHry.bezi = false;
  stavHry.konec = false;
  stavHry.introBezi = true;
  stavHry.kouriCas = 0;
  stavHry.plamenCas = 0;

  if (stavHry.zobak) { stavHry.zobak.setAttribute('visible', false); }
  if (stavHry.cigareta) { stavHry.cigareta.setAttribute('visible', false); }
  if (stavHry.plamen) { stavHry.plamen.setAttribute('visible', false); }
  for (var j = 0; j < stavHry.kourCastice.length; j++) {
    stavHry.kourCastice[j].el.setAttribute('visible', false);
  }

  var bozkovStart = document.querySelector('#bozkov-start');
  if (bozkovStart) { bozkovStart.setAttribute('visible', false); }

  var zvratky = document.querySelector('#zvratky');
  if (zvratky) { zvratky.setAttribute('visible', false); }

  // Zvedneme hráče na výšku člověka (bezďáka na lavičce/chodníku)
  var hrac = document.querySelector('#hrac');
  if (hrac) { hrac.setAttribute('position', '0 0.35 0'); }

  // KROK 1: Dopití Božkova
  if (stavHry.introFlaska) {
    stavHry.introFlaska.setAttribute('position', '0.08 -0.06 -0.28');
    stavHry.introFlaska.setAttribute('rotation', '115 0 -15');
    stavHry.introFlaska.setAttribute('visible', true);
  }
  prehrajPití();
  aktualizujHud('1/3 Dopijis Bozkov z vecerky...', '#80ed99');

  // KROK 2: Poblije se na chodník
  stavHry.introCasovace.push(setTimeout(function () {
    if (stavHry.introFlaska) { stavHry.introFlaska.setAttribute('visible', false); }
    if (zvratky) { zvratky.setAttribute('visible', true); }
    prehrajBliti();
    aktualizujHud('2/3 Bleee! Trochu se to zvrtlo...', '#aacc00');
  }, 1800));

  // KROK 3: Vytáhne mobil s čárou
  stavHry.introCasovace.push(setTimeout(function () {
    if (stavHry.introMobil) { stavHry.introMobil.setAttribute('visible', true); }
    if (stavHry.introCara) { stavHry.introCara.setAttribute('visible', true); }
    aktualizujHud('3/3 Jeste jedna cara na Hlavaku...', '#ffffff');
  }, 3400));

  // Šňupnutí čáry
  stavHry.introCasovace.push(setTimeout(function () {
    if (stavHry.introCara) { stavHry.introCara.setAttribute('visible', false); }
    prehrajSnupnuti();
    aktualizujHud('JEDE TO! Halucinace...', '#48cae4');
  }, 4400));

  // KROK 4: Záblesk a proměna v holuba
  stavHry.introCasovace.push(setTimeout(function () {
    if (stavHry.introMobil) { stavHry.introMobil.setAttribute('visible', false); }
    if (stavHry.flashKoule) {
      stavHry.flashKoule.setAttribute('material', 'opacity: 0.85; transparent: true; side: back');
      stavHry.flashKoule.setAttribute('visible', true);
    }
    prehrajTransformaci();
    aktualizujHud('PROMENA V HOLUBA!', '#ffbe0b');
  }, 5000));

  // KROK 5: Dopad na zem jako holub + start sbírání vajglů
  stavHry.introCasovace.push(setTimeout(function () {
    if (stavHry.flashKoule) { stavHry.flashKoule.setAttribute('visible', false); }
    if (hrac) { hrac.setAttribute('position', '0 -0.4 0'); }
    if (stavHry.zobak) { stavHry.zobak.setAttribute('visible', true); }
    stavHry.introBezi = false;
    prehrajVrku(true);
    aktualizujHud('VRKU! Jsi holub - sbirej vajgly!');
    spustCasovac();
  }, 6100));
}

AFRAME.registerComponent('holub-hra', {
  init: function () {
    var kamera = document.querySelector('#kamera');
    if (!kamera || stavHry.zobak) { return; }

    // Holubí zobák (na začátku skrytý, dokud se hráč nepromění)
    var zobak = document.createElement('a-cone');
    zobak.setAttribute('radius-bottom', '0.028');
    zobak.setAttribute('radius-top', '0.003');
    zobak.setAttribute('height', '0.11');
    zobak.setAttribute('color', '#f4a261');
    zobak.setAttribute('position', '0 -0.14 -0.24');
    zobak.setAttribute('rotation', '-82 0 0');
    zobak.setAttribute('visible', false);
    kamera.appendChild(zobak);
    stavHry.zobak = zobak;

    // Flaška Božkova v ruce během intra
    var flaska = document.createElement('a-entity');
    flaska.setAttribute('visible', false);
    var teloFlasky = document.createElement('a-cylinder');
    teloFlasky.setAttribute('radius', '0.038');
    teloFlasky.setAttribute('height', '0.15');
    teloFlasky.setAttribute('color', '#2b9348');
    flaska.appendChild(teloFlasky);
    var etiketa = document.createElement('a-cylinder');
    etiketa.setAttribute('radius', '0.039');
    etiketa.setAttribute('height', '0.065');
    etiketa.setAttribute('color', '#ffd166');
    flaska.appendChild(etiketa);
    var hrdlo = document.createElement('a-cylinder');
    hrdlo.setAttribute('radius', '0.014');
    hrdlo.setAttribute('height', '0.06');
    hrdlo.setAttribute('position', '0 0.10 0');
    hrdlo.setAttribute('color', '#2b9348');
    flaska.appendChild(hrdlo);
    kamera.appendChild(flaska);
    stavHry.introFlaska = flaska;

    // Mobil / zrcátko s bílou čárou během intra
    var mobil = document.createElement('a-entity');
    mobil.setAttribute('position', '0 -0.13 -0.32');
    mobil.setAttribute('rotation', '-55 0 0');
    mobil.setAttribute('visible', false);
    var displejMobilu = document.createElement('a-box');
    displejMobilu.setAttribute('width', '0.11');
    displejMobilu.setAttribute('height', '0.008');
    displejMobilu.setAttribute('depth', '0.19');
    displejMobilu.setAttribute('color', '#111111');
    mobil.appendChild(displejMobilu);
    var cara = document.createElement('a-box');
    cara.setAttribute('position', '0 0.006 0');
    cara.setAttribute('width', '0.007');
    cara.setAttribute('height', '0.004');
    cara.setAttribute('depth', '0.12');
    cara.setAttribute('color', '#ffffff');
    cara.setAttribute('material', 'emissive: #ffffff; emissiveIntensity: 0.7');
    mobil.appendChild(cara);
    stavHry.introCara = cara;
    kamera.appendChild(mobil);
    stavHry.introMobil = mobil;

    // Záblesk kolem kamery při proměně
    var flash = document.createElement('a-sphere');
    flash.setAttribute('radius', '0.45');
    flash.setAttribute('color', '#caf0f8');
    flash.setAttribute('material', 'opacity: 0.85; transparent: true; side: back');
    flash.setAttribute('visible', false);
    kamera.appendChild(flash);
    stavHry.flashKoule = flash;

    // Vajgl držený šikmo v zobáku
    var cigareta = document.createElement('a-entity');
    cigareta.setAttribute('position', '0.022 -0.15 -0.31');
    cigareta.setAttribute('rotation', '-72 18 0');
    cigareta.setAttribute('visible', false);

    var filtr = document.createElement('a-cylinder');
    filtr.setAttribute('radius', '0.0075');
    filtr.setAttribute('height', '0.032');
    filtr.setAttribute('position', '0 -0.025 0');
    filtr.setAttribute('color', '#d9822b');
    cigareta.appendChild(filtr);

    var papir = document.createElement('a-cylinder');
    papir.setAttribute('radius', '0.0075');
    papir.setAttribute('height', '0.045');
    papir.setAttribute('position', '0 0.013 0');
    papir.setAttribute('color', '#f4f1ea');
    cigareta.appendChild(papir);

    var uhlik = document.createElement('a-cylinder');
    uhlik.setAttribute('radius', '0.0076');
    uhlik.setAttribute('height', '0.01');
    uhlik.setAttribute('position', '0 0.04 0');
    uhlik.setAttribute('color', '#ff4d00');
    uhlik.setAttribute('material', 'emissive: #ff4d00; emissiveIntensity: 1.1');
    cigareta.appendChild(uhlik);
    stavHry.uhlik = uhlik;

    var plamen = document.createElement('a-cone');
    plamen.setAttribute('radius-bottom', '0.014');
    plamen.setAttribute('radius-top', '0.001');
    plamen.setAttribute('height', '0.042');
    plamen.setAttribute('position', '0 0.062 0');
    plamen.setAttribute('rotation', '72 0 0');
    plamen.setAttribute('color', '#ffbe0b');
    plamen.setAttribute('material', 'emissive: #ff7b00; emissiveIntensity: 1.4; opacity: 0.9');
    plamen.setAttribute('visible', false);
    cigareta.appendChild(plamen);
    stavHry.plamen = plamen;

    kamera.appendChild(cigareta);
    stavHry.cigareta = cigareta;

    stavHry.kourCastice = [];
    for (var i = 0; i < 4; i++) {
      var oblacek = document.createElement('a-sphere');
      oblacek.setAttribute('radius', '0.01');
      oblacek.setAttribute('color', '#e5e5e5');
      oblacek.setAttribute('material', 'opacity: 0.5; transparent: true');
      oblacek.setAttribute('visible', false);
      kamera.appendChild(oblacek);
      stavHry.kourCastice.push({
        el: oblacek,
        faze: i * 0.25
      });
    }
  },
  tick: function (time, dt) {
    var delta = Math.min(dt || 16, 100) / 1000;

    if (stavHry.plamenCas > 0) {
      stavHry.plamenCas -= delta;
      if (stavHry.plamen) {
        var skala = 0.85 + Math.sin(time * 0.05) * 0.25;
        stavHry.plamen.setAttribute('scale', skala + ' ' + skala + ' ' + skala);
      }
      if (stavHry.plamenCas <= 0 && stavHry.plamen) {
        stavHry.plamen.setAttribute('visible', false);
      }
    }

    if (stavHry.kouriCas > 0) {
      stavHry.kouriCas -= delta;

      if (stavHry.uhlik) {
        var zar = 0.85 + Math.sin(time * 0.02) * 0.45;
        stavHry.uhlik.setAttribute('material', 'emissive: #ff4d00; emissiveIntensity: ' + zar.toFixed(2));
      }

      for (var i = 0; i < stavHry.kourCastice.length; i++) {
        var c = stavHry.kourCastice[i];
        c.faze = (c.faze + delta * 0.85) % 1;
        var x = 0.042 + Math.sin(c.faze * 6.28 + i) * 0.02;
        var y = -0.155 + c.faze * 0.20;
        var z = -0.375 - c.faze * 0.03;
        var r = 0.008 + c.faze * 0.022;
        var op = (1 - c.faze) * 0.52;

        c.el.setAttribute('position', x.toFixed(3) + ' ' + y.toFixed(3) + ' ' + z.toFixed(3));
        c.el.setAttribute('radius', r.toFixed(3));
        c.el.setAttribute('material', 'opacity: ' + op.toFixed(2) + '; transparent: true');
        c.el.setAttribute('visible', true);
      }

      if (stavHry.kouriCas <= 0) {
        if (stavHry.cigareta) { stavHry.cigareta.setAttribute('visible', false); }
        for (var j = 0; j < stavHry.kourCastice.length; j++) {
          stavHry.kourCastice[j].el.setAttribute('visible', false);
        }
      }
    }
  }
});

AFRAME.registerComponent('start-intro', {
  init: function () {
    this.el.addEventListener('dotyk', spustIntroSekvenci);
    this.el.addEventListener('click', spustIntroSekvenci);
  }
});

AFRAME.registerComponent('vajgl', {
  schema: {
    body: { default: 1 },
    cerstvy: { default: false }
  },
  init: function () {
    var self = this;
    var el = this.el;
    this.sebrano = false;

    var seber = function () {
      if (self.sebrano || stavHry.konec || stavHry.introBezi) { return; }
      self.sebrano = true;

      spustCasovac();
      prehrajZapalovac();
      prehrajVrku(self.data.cerstvy);
      zapalVajglVZobaku(self.data.cerstvy);

      stavHry.body += self.data.body;
      aktualizujHud(self.data.cerstvy ? 'Cerstvej spek +3!' : 'Cvk! Zapaleno +1');

      el.setAttribute('visible', false);
      el.setAttribute('position', '0 -10 0');

      setTimeout(function () {
        var noveX = (Math.random() * 1.15) - 0.62;
        var noveZ = -0.32 - (Math.random() * 0.55);
        var uhelY = Math.floor(Math.random() * 360);
        el.setAttribute('position', noveX.toFixed(2) + ' 0.475 ' + noveZ.toFixed(2));
        el.setAttribute('rotation', '0 ' + uhelY + ' 0');
        el.setAttribute('visible', true);
        self.sebrano = false;
      }, 1100);
    };

    el.addEventListener('dotyk', seber);
    el.addEventListener('click', seber);
    el.addEventListener('uchopeno', seber);
  }
});

AFRAME.registerComponent('restart-hry', {
  init: function () {
    this.el.addEventListener('dotyk', spustIntroSekvenci);
  }
});
