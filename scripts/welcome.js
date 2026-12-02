import {MODULE_ID} from "./constants.js";

export async function postWelcome() {
  const content = await foundry.applications.handlebars.renderTemplate(`modules/${MODULE_ID}/templates/notes.html`);
  return ChatMessage.implementation.create({
    speaker: ChatMessage.implementation.getSpeaker(),
    content,
    whisper: [game.user.id]
  });
}

function onKctgClick(event) {
  event.preventDefault();
  const [, action, ...args] = event.currentTarget.dataset.kctgHandler.split("|");
  if ( action === "openWindow" ) window.open(args.join("|"), "_blank", "noopener");
}

export function registerWelcomeHooks() {
  Hooks.on("renderChatMessageHTML", (message, html) => {
    for ( const element of html.querySelectorAll(`[data-kctg-handler^="${MODULE_ID}|"]`) ) {
      element.addEventListener("click", onKctgClick);
    }
  });
}
