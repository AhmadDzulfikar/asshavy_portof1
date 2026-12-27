/**
 * Optional ambient sound: a wind recording that loops, and a wind chime now and then.
 * Nothing is downloaded until the visitor turns the sound on.
 */

const WIND = { url: "/audio/wind.mp3", volume: 0.25 };
const CHIME = { url: "/audio/chime.mp3", volume: 0.12 };

/** All times in seconds. */
const FADE_IN = 1.5;
const FADE_OUT = 0.5;
const CHIME_PAUSE = { min: 20, max: 40 };
/** The end of the wind blends into its beginning over this time. */
const CROSSFADE = 1.5;
/** MP3 encoders add a little silence at both ends. The loop leaves it out. */
const PADDING = 0.06;
const LOAD_TIMEOUT = 30;

let context: AudioContext | null = null;
let master: GainNode | null = null;
let chime: AudioBuffer | null = null;
let loading: Promise<void> | null = null;

/** What the visitor asked for, and whether it can be heard right now. */
let on = false;
let playing = false;

let fade = { from: 0, to: 0, start: 0, length: 1 };
let chimeTimer = 0;
let suspendTimer = 0;

function createOutput(): AudioContext {
  const created = new AudioContext();
  master = created.createGain();
  master.gain.value = 0;
  master.connect(created.destination);
  document.addEventListener("visibilitychange", update);
  return created;
}

function play(output: AudioContext, buffer: AudioBuffer, volume: number): AudioBufferSourceNode {
  const source = output.createBufferSource();
  const gain = output.createGain();
  source.buffer = buffer;
  gain.gain.value = volume;
  source.connect(gain).connect(master!);
  return source;
}

async function fetchSound(output: AudioContext, url: string): Promise<AudioBuffer> {
  const response = await fetch(url, { signal: AbortSignal.timeout(LOAD_TIMEOUT * 1000) });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return output.decodeAudioData(await response.arrayBuffer());
}

/**
 * Mixes the first seconds of the recording into its last seconds. Playback can then
 * jump from `end` to `start` at any time, because the sound is the same at both points.
 */
function blendLoop(buffer: AudioBuffer): { start: number; end: number } {
  const { sampleRate, length } = buffer;
  const padding = Math.round(PADDING * sampleRate);
  const blend = Math.round(CROSSFADE * sampleRate);
  const end = length - padding;
  for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
    const samples = buffer.getChannelData(channel);
    for (let i = 0; i < blend; i += 1) {
      const angle = (i / blend) * (Math.PI / 2);
      const tail = end - blend + i;
      samples[tail] = samples[tail] * Math.cos(angle) + samples[padding + i] * Math.sin(angle);
    }
  }
  return { start: (padding + blend) / sampleRate, end: end / sampleRate };
}

async function load(output: AudioContext) {
  const [windBuffer, chimeBuffer] = await Promise.all([fetchSound(output, WIND.url), fetchSound(output, CHIME.url)]);
  const loop = blendLoop(windBuffer);
  const wind = play(output, windBuffer, WIND.volume);
  wind.loop = true;
  wind.loopStart = loop.start;
  wind.loopEnd = loop.end;
  wind.start(0, loop.start);
  chime = chimeBuffer;
}

/** Starts from the current level, so that quick clicks never cause a jump in volume. */
function fadeTo(level: number, length: number) {
  if (!context || !master) return;
  const now = context.currentTime;
  const progress = Math.min((now - fade.start) / fade.length, 1);
  const from = fade.from + (fade.to - fade.from) * progress;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(from, now);
  master.gain.linearRampToValueAtTime(level, now + length);
  fade = { from, to: level, start: now, length };
}

function scheduleChime() {
  const pause = CHIME_PAUSE.min + Math.random() * (CHIME_PAUSE.max - CHIME_PAUSE.min);
  chimeTimer = window.setTimeout(() => {
    if (context && chime) play(context, chime, CHIME.volume).start();
    scheduleChime();
  }, pause * 1000);
}

/** Starts or stops the output so that it matches the button and the visibility of the tab. */
function update() {
  const audible = on && chime !== null && !document.hidden;
  if (!context || audible === playing) return;
  playing = audible;
  window.clearTimeout(suspendTimer);
  window.clearTimeout(chimeTimer);
  if (audible) {
    void context.resume();
    fadeTo(1, FADE_IN);
    scheduleChime();
  } else {
    fadeTo(0, FADE_OUT);
    suspendTimer = window.setTimeout(() => void context?.suspend(), FADE_OUT * 1000 + 50);
  }
}

/** Call this from a click or key press, otherwise browsers block the sound. Rejects when it cannot play. */
export async function turnSoundOn(): Promise<void> {
  on = true;
  try {
    context ??= createOutput();
    loading ??= load(context);
    await Promise.all([context.resume(), loading]);
  } catch (error) {
    on = false;
    loading = null;
    throw error;
  }
  update();
  // Turned off again, or the tab was hidden, while the files were loading.
  if (!playing) void context.suspend();
}

export function turnSoundOff() {
  on = false;
  update();
}
