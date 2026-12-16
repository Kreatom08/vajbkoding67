/*
 * Vlastní komponenty aplikace VR Beat Pad.
 */

var audioCtx = null;
var pocetUderu = 0;

function prehrajTon(frekvence, typ) {
  var AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) { return; }
  if (!audioCtx) { audioCtx = new AudioContextClass(); }
  if (audioCtx.state === 'suspended') { audioCtx.resume(); }

  var osc = audioCtx.createOscillator();
  var gain = audioCtx.createGain();
  osc.type = typ;
  osc.frequency.setValueAtTime(frekvence, audioCtx.currentTime);

  gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.35);
}

AFRAME.registerComponent('beat-pad', {
  schema: {
    nazev: { default: 'Pad' },
    frekvence: { default: 220 },
    typ: { default: 'sine' }
  },
  init: function () {
    var el = this.el;
    var data = this.data;
    var puvodniBarva = el.getAttribute('color') || '#00f5d4';
    var casovac = null;

    el.addEventListener('dotyk', function () {
      prehrajTon(data.frekvence, data.typ);

      pocetUderu++;
      var displej = document.querySelector('#displej');
      if (displej) {
        displej.setAttribute('value', data.nazev + ' | Udery: ' + pocetUderu);
      }

      el.setAttribute('material', 'color', '#ffffff');
      if (casovac) { clearTimeout(casovac); }
      casovac = setTimeout(function () {
        el.setAttribute('material', 'color', puvodniBarva);
      }, 150);
    });
  }
});

AFRAME.registerComponent('reset-displeje', {
  init: function () {
    this.el.addEventListener('dotyk', function () {
      pocetUderu = 0;
      prehrajTon(110, 'triangle');
      var displej = document.querySelector('#displej');
      if (displej) {
        displej.setAttribute('value', 'Resetovano | Udery: 0');
      }
    });
  }
});
