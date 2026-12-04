export const OPEN_COMMAND_PALETTE_EVENT = "excalidash:open-command-palette";

export const openCommandPalette = () => {
  window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE_EVENT));
};
