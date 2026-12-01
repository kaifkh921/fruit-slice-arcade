type CrazyGamesSdk = {
  init: () => Promise<void>;
  game?: {
    gameplayStart: () => void;
    gameplayStop: () => void;
  };
};

declare global {
  interface Window {
    CrazyGames?: { SDK?: CrazyGamesSdk };
  }
}

let initialization: Promise<CrazyGamesSdk | null> | null = null;

/** Initialize the official CrazyGames HTML5 SDK once. Fail safely off-platform. */
export function initializeCrazyGamesSdk(): Promise<CrazyGamesSdk | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (initialization) return initialization;

  initialization = new Promise<CrazyGamesSdk | null>((resolve) => {
    const existing = window.CrazyGames?.SDK;
    if (existing) {
      existing.init().then(() => resolve(existing)).catch(() => resolve(null));
      return;
    }

    const script = document.querySelector<HTMLScriptElement>(
      'script[src="https://sdk.crazygames.com/crazygames-sdk-v3.js"]'
    );
    if (!script) {
      resolve(null);
      return;
    }

    const finish = () => {
      const sdk = window.CrazyGames?.SDK;
      if (!sdk) {
        resolve(null);
        return;
      }
      sdk.init().then(() => resolve(sdk)).catch(() => resolve(null));
    };

    if (window.CrazyGames?.SDK) {
      finish();
    } else {
      script.addEventListener('load', finish, { once: true });
      script.addEventListener('error', () => resolve(null), { once: true });
    }
  });

  return initialization;
}

/** Report active play vs. menus/pauses to CrazyGames when the SDK is available. */
export function reportCrazyGamesGameplayState(isPlaying: boolean): void {
  const sdk = window.CrazyGames?.SDK;
  if (!sdk?.game) return;
  try {
    if (isPlaying) sdk.game.gameplayStart();
    else sdk.game.gameplayStop();
  } catch {
    // SDK reporting must never interrupt gameplay.
  }
}
