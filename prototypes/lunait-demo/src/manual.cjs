// PROTOTYPE - NOT FOR PRODUCTION
// Demonun uçuş mantığına elle iniş evresini ve yalnız ilk iticiyi güçlendiren motor çarpanını (C.MOT) ekler. Kaynak dosya değişmez; ekleme build ve testte aynı yerden yapılır.
module.exports = src => {
  const at = "      case 'glide': {", add = `      case 'man': {                               // elle iniş: sol parmak gövdeyi eğer, sağ parmak motoru yakar
        const m = b.man || { x: 0, z: 0, on: false }, k = Math.max(16, -b.v.y);
        axis = nrm(V3(-b.v.x / k + m.x * C.MAN_LEAN, 1, -b.v.z / k + m.z * C.MAN_LEAN)); burn = m.on ? C.MAN_THR : 0;
        break;
      }
`;
  const knob = "    ACCM: 1, ZW: 1,";
  const acc = 'C.ACC[a.i] * C.ACCM *', kick = 'C.KICK[q] * mult * C.ACCM', m1 = '(a.i ? C.ACCM : C.ACCM * C.MOT)';
  for (const q of [at, knob, acc, kick]) if (src.split(q).length !== 2) throw new Error('logic.js değişmiş, ekleme yeri bulunamadı: ' + q);
  return src.replace(at, add + at).replace(knob, '    MAN_LEAN: .34, MAN_THR: .92,            // elle inişte en çok eğim ve motorun itiş payı\n' + knob + ' MOT: 1,').replace(acc, `C.ACC[a.i] * ${m1} *`).replace(kick, `C.KICK[q] * mult * ${m1}`);
};
