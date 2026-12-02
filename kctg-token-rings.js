import {MODULE_ID, PATREON_ID} from "./scripts/constants.js";
import {registerRings} from "./scripts/rings.js";
import {postWelcome, registerWelcomeHooks} from "./scripts/welcome.js";

export {MODULE_ID};

let idle = false;

Hooks.once("init", () => {
  idle = !!game.modules.get(PATREON_ID)?.active;
  if ( idle ) return;
  game.modules.get(MODULE_ID).api = {showWelcome: postWelcome};
  registerWelcomeHooks();
});

Hooks.on("initializeDynamicTokenRingConfig", registry => {
  if ( !idle ) registerRings(registry);
});

Hooks.once("ready", async () => {
  if ( !game.user.isGM ) return;
  if ( idle ) {
    return ui.notifications.info("KCTG Token Rings: the Patreon edition is active and already has every ring, "
      + "so the free module does nothing. You can disable it in Manage Modules.");
  }
  if ( game.user.getFlag(MODULE_ID, "welcomed") ) return;
  await game.user.setFlag(MODULE_ID, "welcomed", true);
  await postWelcome();
});
