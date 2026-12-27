/** Runs before the first paint and stores when the loader appeared, so that its timing includes the page download. */
export const introScript = `document.documentElement.dataset.introStart=String(performance.now())`;
