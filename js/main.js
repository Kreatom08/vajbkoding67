/*
 * Komponenty pro hru Holub VR: Sběrač vajglů (s zapalováním v zobáku).
 */

var stavHry = {
  body: 0,
  cas: 45,
  bezi: false,
  konec: false,
  interval: null,
  audioCtx: null,
  zobak: null,
  cigareta: null,
  uhlik: null,
  plamen: null,
  kourCastice: [],
  kouriCas: 0,
  plamenCas: 0
};

function ziskejAudioCtx() {
  var AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) { return null; }
  if (!stavHry.audioCtx) { stavHry.audioCtx = new AudioCtx(); }
  if (stavHry.audioCtx.state === 'suspended') { stavHry.audioCtx.resume(); }
  return stavHry.audioCtx;
}

// Syntetické škrtnutí zapalovače + zažehnutí plamene
function prehrajZapalovac() {
  var ctx = ziskejAudioCtx();
  if (!ctx) { return; }
  var now = ctx.currentTime;

  // Kovové cvaknutí kamínku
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

  // Krátké zašumění plynu při zapálení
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

// Holubí "vrků" po zapálení
function prehrajVrku(jeBonus) {
  var ctx = ziskejAudioCtx();
  if (!ctx) { return; }
  var now = ctx.currentTime + 0.18;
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

function aktualizujHud(zpravaNavic) {
  var hud = document.querySelector('#hud-text');
  if (!hud) { return; }
  if (stavHry.konec) {
    hud.setAttribute('value', 'KONEC! Vykoureno: ' + stavHry.body + ' b. | Zmni NOVA HRA');
    hud.setAttribute('color', '#ff6b6b');
    return;
  }
  var prefix = zpravaNavic ? zpravaNavic + ' | ' : '';
  hud.setAttribute('value', prefix + 'Cas: ' + stavHry.cas + 's | Body: ' + stavHry.body);
  hud.setAttribute('color', '#ffd166');
}

function spustCasovac() {
  if (stavHry.bezi || stavHry.konec) { return; }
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

AFRAME.registerComponent('holub-hra', {
  init: function () {
    var kamera = document.querySelector('#kamera');
    if (!kamera || stavHry.zobak) { return; }

    // Holubí zobák
    var zobak = document.createElement('a-cone');
    zobak.setAttribute('radius-bottom', '0.028');
    zobak.setAttribute('radius-top', '0.003');
    zobak.setAttribute('height', '0.11');
    zobak.setAttribute('color', '#f4a261');
    zobak.setAttribute('position', '0 -0.14 -0.24');
    zobak.setAttribute('rotation', '-82 0 0');
    kamera.appendChild(zobak);
    stavHry.zobak = zobak;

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

    // Plamínek zapalovače u špičky cigarety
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

    // Obláčky kouře stoupající ze špičky vajglu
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
      if (self.sebrano || stavHry.konec) { return; }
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
    this.el.addEventListener('dotyk', function () {
      if (stavHry.interval) { clearInterval(stavHry.interval); }
      stavHry.body = 0;
      stavHry.cas = 45;
      stavHry.bezi = false;
      stavHry.konec = false;
      stavHry.kouriCas = 0;
      stavHry.plamenCas = 0;
      if (stavHry.cigareta) { stavHry.cigareta.setAttribute('visible', false); }
      if (stavHry.plamen) { stavHry.plamen.setAttribute('visible', false); }
      for (var i = 0; i < stavHry.kourCastice.length; i++) {
        stavHry.kourCastice[i].el.setAttribute('visible', false);
      }
      prehrajVrku(true);
      aktualizujHud('Nova hra');
    });
  }
});
