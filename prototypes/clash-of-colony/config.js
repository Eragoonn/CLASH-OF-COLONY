// PROTOTYPE - NOT FOR PRODUCTION
// Question: Fırlat, iticiyi indir, güçlendir döngüsü 10-15 dakika oynatır mı?
// Date: 2026-12-21
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html).
window.CONFIG = {
  seed: 1,
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Economy ----
  startCoins: { value: 120, min: 0, max: 2000, step: 10 },          // coin at a fresh start
  fuelFee: { value: 20, min: 0, max: 200, step: 5 },                // coin paid per launch
  freeLaunchBelow: { value: 20, min: 0, max: 200, step: 5 },        // under this many coins the launch fee is waived
  pricePerUnit: { value: 2, min: 0.5, max: 10, step: 0.5 },         // coin per delivered person or crate, x destination multiplier
  landingBonus: { value: 40, min: 0, max: 300, step: 5 },           // coin for a booster landed in one piece
  perfectLandingBonus: { value: 30, min: 0, max: 300, step: 5 },    // extra coin for a soft, centred landing
  repairFee: { value: 25, min: 0, max: 300, step: 5 },              // coin to rebuild a crashed booster
  altitudeCoin: { value: 0.1, min: 0, max: 1, step: 0.01 },         // coin per km of peak altitude
  upgradeBaseCost: { value: 60, min: 10, max: 500, step: 5 },       // cost of level 1 of any upgrade
  upgradeCostGrowth: { value: 1.6, min: 1.1, max: 3, step: 0.05 }, // each next level costs this many times more

  // ---- Destinations (altitude needed, km) ----
  stationAltitude: { value: 120, min: 20, max: 500, step: 10 },
  moonAltitude: { value: 380, min: 100, max: 1000, step: 10 },
  marsAltitude: { value: 760, min: 200, max: 2000, step: 10 },
  moonMult: { value: 2, min: 1, max: 6, step: 0.25 },               // pay multiplier for the Moon
  marsMult: { value: 3.5, min: 1, max: 8, step: 0.25 },             // pay multiplier for Mars
  moonBasePeople: { value: 40, min: 5, max: 300, step: 5 },         // colonists to found the Moon base
  moonBaseCrates: { value: 80, min: 5, max: 500, step: 5 },         // crates of material to found the Moon base
  marsBasePeople: { value: 50, min: 5, max: 300, step: 5 },
  marsBaseCrates: { value: 100, min: 5, max: 500, step: 5 },

  // ---- Cargo ----
  basePeople: { value: 8, min: 1, max: 50, step: 1 },               // colonists per flight at Kargo level 0
  baseCrates: { value: 16, min: 1, max: 80, step: 1 },              // crates per flight at Kargo level 0
  cargoPerLevel: { value: 0.35, min: 0, max: 1, step: 0.05 },       // +35% capacity per Kargo level

  // ---- Launch ring ----
  ignitionTime: { value: 0.9, min: 0.2, max: 2, step: 0.1 },        // seconds of smoke before lift-off
  ringTime: { value: 2.4, min: 1, max: 5, step: 0.1 },              // seconds for the first ring to fill
  ringSpeedUp: { value: 0.14, min: 0, max: 0.5, step: 0.01 },       // each next stage's ring is this much faster (s)
  goodWidth: { value: 0.24, min: 0.08, max: 0.5, step: 0.01 },      // yellow slice, share of the ring, first stage
  goodShrink: { value: 0.02, min: 0, max: 0.05, step: 0.002 },      // yellow slice shrinks per stage
  perfectWidth: { value: 0.085, min: 0.02, max: 0.2, step: 0.005 }, // green slice, first stage
  perfectShrink: { value: 0.008, min: 0, max: 0.03, step: 0.001 },  // green slice shrinks per stage
  motorWiden: { value: 0.012, min: 0, max: 0.05, step: 0.001 },     // Motor level widens both slices by this much
  perfectPower: { value: 1, min: 0.5, max: 1.5, step: 0.05 },       // thrust share for KUSURSUZ
  goodPower: { value: 0.8, min: 0.3, max: 1.2, step: 0.05 },        // thrust share for İYİ
  latePower: { value: 0.45, min: 0.1, max: 1, step: 0.05 },         // thrust share for GEÇ
  earlyPower: { value: 0.3, min: 0.1, max: 1, step: 0.05 },         // thrust share for ERKEN
  stageKm: { value: 40, min: 10, max: 150, step: 5 },               // km a first stage gives at full power
  stageGrowth: { value: 0.35, min: 0, max: 1, step: 0.05 },         // each higher stage gives this much more
  coastShare: { value: 0.4, min: 0, max: 1, step: 0.05 },           // the glide after the last stage adds this share
  motorPower: { value: 0.15, min: 0, max: 0.5, step: 0.01 },        // altitude bonus per Motor level

  // ---- Booster landing ----
  landStartHeight: { value: 480, min: 200, max: 900, step: 10 },    // px above the pad when control starts
  landStartSpeed: { value: 70, min: 0, max: 200, step: 5 },         // px/s falling at the start
  gravity: { value: 55, min: 10, max: 150, step: 5 },               // px/s²
  thrust: { value: 135, min: 40, max: 300, step: 5 },               // px/s² upward while the engine burns
  steer: { value: 70, min: 10, max: 200, step: 5 },                 // px/s² sideways while steering
  wind: { value: 14, min: 0, max: 60, step: 1 },                    // px/s² strongest gust
  landFuel: { value: 4, min: 1, max: 10, step: 0.1 },             // seconds of burn at Yakıt tankı level 0
  fuelPerLevel: { value: 0.7, min: 0, max: 3, step: 0.1 },          // extra seconds per Yakıt tankı level
  safeSpeed: { value: 45, min: 10, max: 120, step: 1 },             // px/s fastest safe touchdown at İniş bacakları level 0
  legsPerLevel: { value: 8, min: 0, max: 30, step: 1 },             // extra safe px/s per İniş bacakları level
  safeAngle: { value: 12, min: 3, max: 40, step: 1 },               // degrees of lean allowed
  padHalfWidth: { value: 58, min: 20, max: 150, step: 2 },          // px from the pad's centre that still counts
};
