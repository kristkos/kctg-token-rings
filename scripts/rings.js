import {MODULE_ID, KCTG_RINGS} from "./constants.js";

export function registerRings(registry) {
  const {DynamicRingData} = foundry.canvas.placeables.tokens;
  for ( const ring of KCTG_RINGS ) {
    const id = `${ring.replace(/-/g, "")}Ring`;
    const label = `KCTG ${ring.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())} Ring`;
    registry.addConfig(id, new DynamicRingData({
      id,
      label,
      spritesheet: `modules/${MODULE_ID}/assets/ring/${ring}/rings.json`
    }));
  }
}
