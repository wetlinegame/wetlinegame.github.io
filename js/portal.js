// CrazyGames SDK, present only in the build uploaded there. Everywhere else each call does nothing.
const sdk = () => window.CrazyGames?.SDK, safe = f => { try { return f(sdk()); } catch (e) { console.warn('portal', e); } };
let ready = false;
export const portal = {
  was: false, // last reported gameplay state
  get on() { return ready; },
  async init() { if (!sdk()) return; try { await sdk().init(); ready = sdk().environment !== 'disabled'; } catch (e) { console.warn('portal', e); } if (ready) safe(s => s.game.loadingStart()); },
  loaded() { if (ready) safe(s => s.game.loadingStop()); },
  playing(v) { if (ready && v !== this.was) { this.was = v; safe(s => v ? s.game.gameplayStart() : s.game.gameplayStop()); } },
  happy() { if (ready) safe(s => s.game.happytime()); },
  async name() { try { return ready && sdk().user.isUserAccountAvailable ? (await sdk().user.getUser())?.username : null; } catch { return null; } },
  onMute(fn) { if (!ready) return; const go = () => fn(!!safe(s => s.game.settings?.muteAudio)); go(); safe(s => s.game.addSettingsChangeListener(go)); },
  // rooms: lets friends join from the CrazyGames friends list
  room(code, open) { if (ready) safe(s => code ? s.game.updateRoom({ roomId: code, isJoinable: open, inviteParams: { room: code } }) : s.game.leftRoom()); },
  invited() { return ready ? safe(s => s.game.inviteParams?.room ?? s.game.getInviteParam('room')) : null; },
  instant() { return ready && !!safe(s => s.game.isInstantMultiplayer); },
  onJoin(fn) { if (ready) safe(s => s.game.addJoinRoomListener(p => p?.room && fn(p.room))); },
  link(code) { return ready ? safe(s => s.game.inviteLink({ room: code })) : null; },
};
