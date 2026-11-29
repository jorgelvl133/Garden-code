/* ============================================================================
   GARDENCODE APPLICATION CONTROLLER
   - Alpine Botanical Garden Landing -> Fluid Close-Up Zoom into 01 Flora Studio
   - Relaxing Tactile Web Audio Soundscape (hover, click, close, mouse breeze!)
   - Complete Bilingual ES / EN System (brand always stays `gardencode`)
   - Zero-Database LZ-String URL Compression (?b=...)
   - YouTube IFrame Audio Sync + Instagram 9:16 / 4:5 PNG & Video Exporter
   ============================================================================ */
(function () {
  "use strict";

  const { SPECIES_CATALOG, SPECIES_DOT_COLORS, PALETTES, FloraEngine } = window.FloraMatrix;

  /* ==========================================================================
     1. BILINGUAL I18N DICTIONARY (ES / EN — brand `Gardencode` NEVER changes)
     ========================================================================== */
  const I18N = {
    es: {
      pageTitle: "Gardencode — Jardín botánico digital",
      kicker: "JARDÍN BOTÁNICO DIGITAL · 20 ESPECIES",
      heroTitleHtml: "Flores que nunca se marchitan",
      heroSub: "Elige una flor, dedícale una canción y guarda tus palabras en un enlace que cobrará vida cuando lo abra.",
      heroCta: "Cultivar detalle",
      heroFoot: "TOCA EL JARDÍN PARA SENTIRLO RESPIRAR",
      bloomStatus: "floreciendo en matriz...",
      savedMeta: "MENSAJE GUARDADO · 01",
      openBtn: "Abrir ↗",
      forDefault: "Una carta para ti",
      forPrefix: "Para",
      forMyLove: "Para ti, mi amor",
      studioSub: "Elige tus flores y escribe tu carta",
      tabFlora: "01 Flora",
      tabCarta: "02 Carta",
      tabSync: "03 Audio & Sello",
      catalog: "Catálogo Botánico",
      speciesCount: "20 especies",
      roseColor: "Color de la rosa",
      roseColorCount: "2 tonos",
      roseClassic: "Rosa clásica",
      roseBlack: "Rosa negra",
      slotRoseClassic: "Roja",
      slotRoseBlack: "Negra",
      roseBlackCode: "FLORA-01 // ROSA NEGRA",
      roseBlackDesc: "Pétalos terciopelo obsidiana con destellos grafito hacia un núcleo negro profundo.",
      bouquetTitle: "Ramo personalizado · hasta 3 tallos",
      stem: "TALLO",
      noneOption: "— Ninguno —",
      palette: "Paleta visual",
      paletteCount: "2 atmósferas",
      salutation: "Destinatario / Saludo",
      salutationPh: "Ej. Mi amor,",
      message: "Tu carta",
      paragraphHint: "Enter doble = párrafo",
      messagePh: "Escribe aquí tu carta romántica antes de enviarla...",
      sender: "Firma / Remitente",
      senderPh: "Ej. Siempre tuyo",
      ytSong: "Canción de YouTube",
      ytSync: "Sync al abrir",
      ytTest: "▶ Probar",
      ytStart: "Segundo de inicio (opcional)",
      coords: "Coordenadas especiales (opcional)",
      timestamp: "Fecha / Sello",
      unlockDate: "Desbloqueo futuro",
      passcode: "Clave (PIN)",
      createLink: "Crear enlace ↗",
      storyBtn: "↓ Story",
      shareBtn: "↗ Compartir",
      previewBtn: "Vista previa",
      copyBtn: "Copiar",
      previewBanner: "VISTA DESTINATARIO",
      exitPreview: "Volver al editor",
      signoffPrefix: "Con todo mi cariño,",
      folioEyebrow: "EDICIÓN BOTÁNICA · Nº 001",
      replayBtn: "↻ Florecer",
      viewFlower: "Ver la flor",
      igTitle: "GUARDAR PARA IG",
      igSub: "con marca sutil Gardencode",
      igStory: "Story / Reel · 9:16",
      igFeed: "Post Feed · 4:5",
      igQuote: "Incluir extracto de la carta",
      igShareStory: "Subir a IG Story ↗",
      igPng: "↓ Descargar PNG",
      igVideo: "● Descargar video",
      igSaveVideo: "↓ Guardar video",
      toastIgPick: "Elige Instagram y luego «Tu historia» ♥",
      toastIgDesktop: "Imagen descargada: súbela a tu historia desde Instagram ♥",
      toastPickSave: "Elige «Guardar» para tenerlo en Fotos ♥",
      toastGallery: "Guardado en tu galería (álbum Descargas) ♥",
      toastVideoReady: "Video listo: toca «Guardar video» ♥",
      igWallpaper: "↓ Wallpaper celular (HD sin texto)",
      igRecording: "Grabando floración para IG...",
      toastWallpaper: "Wallpaper HD sin texto descargado ♥",
      ytHintEmpty: "Pega cualquier enlace de YouTube y pulsa Probar para escuchar la música.",
      ytHintInvalid: "Enlace no reconocido. Usa un link de youtube.com o youtu.be.",
      ytHintReady: (id, s) => `✓ ID listo: ${id} (${s}s) — Pulsa "▶ Probar" o sonará al abrir la carta.`,
      lockTimeTag: "CÁPSULA // BLOQUEO POR FECHA",
      lockTimeTitle: "Esta carta espera su momento",
      lockTimeDesc: "El remitente selló este mensaje hasta la fecha programada.",
      lockPinTag: "ACCESO // CLAVE REQUERIDA",
      lockPinTitle: "Carta sellada con clave",
      lockPinDesc: "Introduce la clave secreta compartida para abrirla.",
      lockPinWrong: "Clave incorrecta. Intenta de nuevo.",
      lockPinWait: "Demasiados intentos. Espera 30 segundos.",
      toastCopied: "Enlace corto copiado ♥",
      toastReady: "Enlace corto listo — toca Copiar",
      shorteningLink: "Acortando...",
      toastWriteFirst: "Escribe tu carta primero en 02 Carta",
      toastPng: "Imagen Story HD descargada ♥",
      toastVid: (ext) => `Video para IG (.${ext}) descargado ♥`,
      toastNoRec: "Tu navegador no soporta grabación de video; usa Imagen PNG",
      toastGeoOk: "Coordenadas capturadas",
      toastGeoErr: "Permiso de ubicación no disponible",
      toastSoundOn: "Sonidos sutiles activados ♪",
      toastSoundOff: "Sonidos silenciados",
      toastYtNeedUrl: "Pega primero un enlace válido de YouTube",
      toastYtBlocked: "Este video bloquea inserción; prueba otro enlace de YouTube",
      defaultSalutation: "Mi amor,",
      defaultSender: "Siempre tuyo",
      defaultMessage:
        "Si pudiera escribir en código todo lo que siento cuando pienso en ti, cada línea florecería así: despacio, con cuidado, buscando siempre tu luz.\n\nGracias por convertir los días comunes en lugares donde siempre quiero quedarme, por tu risa que desarma cualquier silencio y por hacer que lo más sencillo se sienta extraordinario.\n\nEsta flor nunca se marchita; cada vez que la mires abrirse, recuerda que alguien te elige en cada pequeño detalle."
    },
    en: {
      pageTitle: "Gardencode — Digital botanical garden",
      kicker: "DIGITAL BOTANICAL GARDEN · 20 SPECIES",
      heroTitleHtml: "Flowers that never fade",
      heroSub: "Pick a flower, dedicate a song, and seal your words in a link that blooms to life when opened.",
      heroCta: "Cultivate a gift",
      heroFoot: "TOUCH THE GARDEN TO FEEL IT BREATHE",
      bloomStatus: "blooming in matrix...",
      savedMeta: "SAVED MESSAGE · 01",
      openBtn: "Open ↗",
      forDefault: "A letter for you",
      forPrefix: "For",
      forMyLove: "For you, my love",
      studioSub: "Pick your flowers and write your letter",
      tabFlora: "01 Flora",
      tabCarta: "02 Letter",
      tabSync: "03 Audio & Seal",
      catalog: "Botanical Catalog",
      speciesCount: "20 species",
      roseColor: "Rose color",
      roseColorCount: "2 shades",
      roseClassic: "Classic rose",
      roseBlack: "Black rose",
      slotRoseClassic: "Red",
      slotRoseBlack: "Black",
      roseBlackCode: "FLORA-01 // BLACK ROSE",
      roseBlackDesc: "Obsidian velvet spiral petals with graphite highlights toward a deep nocturnal heart.",
      bouquetTitle: "Custom bouquet · up to 3 stems",
      stem: "STEM",
      noneOption: "— None —",
      palette: "Color Palette",
      paletteCount: "2 moods",
      salutation: "Recipient / Greeting",
      salutationPh: "e.g. My love,",
      message: "Your letter",
      paragraphHint: "Double enter = paragraph",
      messagePh: "Write your romantic letter here before creating the link...",
      sender: "Signature / From",
      senderPh: "e.g. Always yours",
      ytSong: "YouTube Song",
      ytSync: "Sync on open",
      ytTest: "▶ Test",
      ytStart: "Start timestamp in seconds (optional)",
      coords: "Special coordinates (optional)",
      timestamp: "Date / Stamp",
      unlockDate: "Future unlock date",
      passcode: "Passcode (PIN)",
      createLink: "Create link ↗",
      storyBtn: "↓ Story",
      shareBtn: "↗ Share",
      previewBtn: "Preview",
      copyBtn: "Copy",
      previewBanner: "RECIPIENT VIEW",
      exitPreview: "Back to editor",
      signoffPrefix: "With all my love,",
      folioEyebrow: "BOTANICAL EDITION · Nº 001",
      replayBtn: "↻ Bloom",
      viewFlower: "View flower",
      igTitle: "SAVE FOR IG",
      igSub: "subtle Gardencode watermark",
      igStory: "Story / Reel · 9:16",
      igFeed: "Feed Post · 4:5",
      igQuote: "Include letter excerpt",
      igShareStory: "Post to IG Story ↗",
      igPng: "↓ Download PNG",
      igVideo: "● Download video",
      igSaveVideo: "↓ Save video",
      toastIgPick: "Pick Instagram, then «Your story» ♥",
      toastIgDesktop: "Image downloaded: post it to your story from Instagram ♥",
      toastPickSave: "Pick «Save» to keep it in Photos ♥",
      toastGallery: "Saved to your gallery (Downloads album) ♥",
      toastVideoReady: "Video ready: tap «Save video» ♥",
      igWallpaper: "↓ Phone Wallpaper (HD text-free)",
      igRecording: "Recording bloom for IG...",
      toastWallpaper: "HD text-free wallpaper downloaded ♥",
      ytHintEmpty: "Paste any YouTube link and press Test to preview the synced track.",
      ytHintInvalid: "Unrecognized link. Use a youtube.com or youtu.be URL.",
      ytHintReady: (id, s) => `✓ ID ready: ${id} (${s}s) — Click "▶ Test" or it plays when opening the letter.`,
      lockTimeTag: "CAPSULE // TIME-LOCKED",
      lockTimeTitle: "This letter awaits its moment",
      lockTimeDesc: "The sender sealed this message until the scheduled date.",
      lockPinTag: "ACCESS // PASSCODE REQUIRED",
      lockPinTitle: "Sealed with a secret key",
      lockPinDesc: "Enter the passcode shared by the sender to open.",
      lockPinWrong: "Incorrect passcode. Please try again.",
      lockPinWait: "Too many attempts. Wait 30 seconds.",
      toastCopied: "Short link copied ♥",
      toastReady: "Short link ready — tap Copy",
      shorteningLink: "Shortening...",
      toastWriteFirst: "Write your letter first in 02 Letter",
      toastPng: "HD Story PNG downloaded ♥",
      toastVid: (ext) => `IG Video (.${ext}) downloaded ♥`,
      toastNoRec: "Video recording not supported in this browser; use PNG Image",
      toastGeoOk: "Coordinates captured",
      toastGeoErr: "Location permission unavailable",
      toastSoundOn: "Subtle soundscape on ♪",
      toastSoundOff: "Soundscape muted",
      toastYtNeedUrl: "Paste a valid YouTube link first",
      toastYtBlocked: "This video restricts embedding; try another YouTube link",
      defaultSalutation: "My love,",
      defaultSender: "Always yours",
      defaultMessage:
        "If I could write in code everything I feel when I think of you, every line would bloom like this—unhurried, intentional, always reaching for your light.\n\nThank you for turning ordinary days into places I never want to leave, and for making the simplest moments feel luminous.\n\nThis flower never fades; whenever you watch it open, remember someone chooses you in every small detail."
    }
  };

  /* Visual crimson heartbeat pulse synced to soundscape & YouTube audio */
  let heartBeatTimeout = null;
  function pulseSavedHeart() {
    const heart = document.querySelector(".saved-heart-icon");
    if (!heart) return;
    heart.classList.add("beating");
    clearTimeout(heartBeatTimeout);
    heartBeatTimeout = setTimeout(() => heart.classList.remove("beating"), 230);
  }

  /* ==========================================================================
     2. RELAXING TACTILE BOTANICAL SOUNDSCAPE + CONTINUOUS AMBIENT LULLABY
     Warm low-pass filtered Dmaj9 / Lydian pad + felt-piano droplets + foley
     ========================================================================== */
  const Soundscape = {
    ctx: null,
    ambientBus: null,
    enabled: true,
    ambientStarted: false,
    ambientDucked: false,
    padTimer: null,
    melodyTimer: null,
    lullabyInitTimer: null,
    fadeOutStopTimer: null,
    chordIdx: 0,
    melodyStep: 0,
    lastHoverMs: 0,
    lastBreezeMs: 0,
    lastMouseX: -999,
    lastMouseY: -999,
    // Dreamy D-major-9 / Lydian pentatonic scale (Hz)
    scale: [293.66, 329.63, 369.99, 440.0, 493.88, 554.37, 587.33, 659.25, 739.99, 880.0],
    // Warm slow breathing ambient chords (Dmaj9 -> Gmaj7#11 -> Bm9 -> Aadd9)
    chords: [
      [146.83, 220.0, 293.66, 369.99],
      [196.0,  246.94, 329.63, 369.99],
      [123.47, 185.0,  293.66, 329.63],
      [110.0,  164.81, 246.94, 329.63]
    ],
    // Gentle spa/Ghibli-inspired slow melody pattern indices into `scale`
    lullabyPattern: [0, 2, 3, 6, 4, 3, 2, 1, 0, 3, 4, 7, 6, 4, 2, 3],

    _ensureCtx() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        this.ctx = new Ctx();
        this.ambientBus = this.ctx.createGain();
        this.ambientBus.gain.setValueAtTime(this.ambientDucked ? 0 : 1, this.ctx.currentTime);
        this.ambientBus.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().then(() => {
          if (!this._isDuckingForYT()) this.startAmbientMusic();
        }).catch(() => {});
      } else if (this.ctx.state === "running") {
        if (!this._isDuckingForYT()) this.startAmbientMusic();
      }
      return this.ctx;
    },

    _isDuckingForYT() {
      return this.ambientDucked || Boolean(AudioController && AudioController.isPlaying && state.youtubeId);
    },

    /* Soft warm continuous pad swell + floating felt-piano ambient loop */
    startAmbientMusic() {
      if (this.ambientStarted || !this.enabled || this._isDuckingForYT()) return;
      if (!this.ctx || this.ctx.state !== "running") return;
      this.ambientStarted = true;

      const playPadChord = () => {
        if (!this.enabled || this._isDuckingForYT() || !this.ctx || this.ctx.state !== "running") return;
        const notes = this.chords[this.chordIdx % this.chords.length];
        this.chordIdx++;
        const c = this.ctx;
        const dest = this.ambientBus || c.destination;
        const t0 = c.currentTime + 0.05;
        const dur = 7.4;

        notes.forEach((freq, i) => {
          const osc = c.createOscillator();
          const lpf = c.createBiquadFilter();
          const gain = c.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, t0);
          lpf.type = "lowpass";
          lpf.frequency.setValueAtTime(520 + i * 70, t0);

          const peak = i === 0 ? 0.014 : 0.0085;
          gain.gain.setValueAtTime(0.0001, t0);
          gain.gain.linearRampToValueAtTime(peak, t0 + 2.4);
          gain.gain.linearRampToValueAtTime(peak * 0.85, t0 + 4.8);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

          osc.connect(lpf);
          lpf.connect(gain);
          gain.connect(dest);
          osc.start(t0);
          osc.stop(t0 + dur + 0.1);
        });
      };

      const playLullabyNote = () => {
        if (!this.enabled || this._isDuckingForYT() || !this.ctx || this.ctx.state !== "running") return;
        const idx = this.lullabyPattern[this.melodyStep % this.lullabyPattern.length];
        this.melodyStep++;
        const freq = this.scale[idx];
        pulseSavedHeart();
        // Subtle felt-piano harmonic voice (soft sine + gentle triangle shimmer)
        this._tone(freq, { peak: 0.015, dur: 2.9, type: "sine", filterHz: 1180, bus: this.ambientBus });
        if (this.melodyStep % 3 === 0) {
          this._tone(freq * 2, { peak: 0.0045, dur: 2.2, type: "sine", filterHz: 1500, delay: 0.06, bus: this.ambientBus });
        }
      };

      playPadChord();
      this.lullabyInitTimer = setTimeout(playLullabyNote, 450);
      this.padTimer = setInterval(playPadChord, 6600);
      this.melodyTimer = setInterval(playLullabyNote, 1950);
    },

    stopAmbientMusic() {
      this.ambientStarted = false;
      clearInterval(this.padTimer);
      clearInterval(this.melodyTimer);
      clearTimeout(this.lullabyInitTimer);
      this.padTimer = null;
      this.melodyTimer = null;
      this.lullabyInitTimer = null;
    },

    /* Smoothly fade out and halt the web ambient music when YouTube plays */
    fadeOutAmbient(durationSec = 1.1) {
      const alreadyDucked = this.ambientDucked;
      this.ambientDucked = true;
      if (alreadyDucked) return;

      clearTimeout(this.fadeOutStopTimer);
      if (this.ctx && this.ambientBus) {
        const now = this.ctx.currentTime;
        const g = this.ambientBus.gain;
        const cur = Math.max(0.0001, g.value);
        g.cancelScheduledValues(now);
        g.setValueAtTime(cur, now);
        g.exponentialRampToValueAtTime(0.0001, now + durationSec);
        g.setValueAtTime(0, now + durationSec + 0.03);
      }

      // Stop ambient intervals once the fade-out reaches silence
      this.fadeOutStopTimer = setTimeout(() => {
        if (this.ambientDucked) {
          this.stopAmbientMusic();
        }
      }, Math.round((durationSec + 0.08) * 1000));
    },

    /* Smoothly resume and fade in the web ambient music when YouTube stops or pauses */
    fadeInAmbient(durationSec = 1.8) {
      const wasDucked = this.ambientDucked;
      this.ambientDucked = false;
      clearTimeout(this.fadeOutStopTimer);
      this.fadeOutStopTimer = null;

      if (!this.enabled) return;
      if (!wasDucked && this.ambientStarted) return;

      const hadCtx = Boolean(this.ctx);
      const c = this._ensureCtx();
      if (!c || !this.ambientBus) return;

      const applyFadeIn = () => {
        if (!this.enabled || this.ambientDucked || this._isDuckingForYT()) return;
        const now = this.ctx.currentTime;
        const g = this.ambientBus.gain;
        const startVal = hadCtx ? Math.max(0, Math.min(1, g.value)) : 0;
        g.cancelScheduledValues(now);
        g.setValueAtTime(startVal, now);
        g.linearRampToValueAtTime(1.0, now + durationSec);
        this.startAmbientMusic();
      };

      if (c.state === "running") {
        applyFadeIn();
      } else if (c.state === "suspended") {
        c.resume().then(applyFadeIn).catch(() => {});
      }
    },

    _tone(freq, { peak = 0.022, dur = 0.75, type = "sine", filterHz = 1800, delay = 0, bus = null } = {}) {
      if (!this.enabled || this._isDuckingForYT()) return;
      const c = this._ensureCtx();
      if (!c || c.state !== "running") return;

      const t0 = c.currentTime + delay;
      const osc = c.createOscillator();
      const lpf = c.createBiquadFilter();
      const gain = c.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);

      lpf.type = "lowpass";
      lpf.frequency.setValueAtTime(filterHz, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(peak, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      osc.connect(lpf);
      lpf.connect(gain);
      gain.connect(bus || c.destination);

      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    },

    // Feather-light organic tap on button hover
    playHover() {
      const now = performance.now();
      if (now - this.lastHoverMs < 75) return;
      this.lastHoverMs = now;
      const note = this.scale[4 + Math.floor(Math.random() * 3)];
      this._tone(note, { peak: 0.0075, dur: 0.14, type: "sine", filterHz: 1400 });
    },

    // Warm tactile ceramic click on button press
    playClick() {
      this._tone(440, { peak: 0.019, dur: 0.22, type: "triangle", filterHz: 1200 });
      this._tone(659.25, { peak: 0.010, dur: 0.30, type: "sine", filterHz: 1800, delay: 0.015 });
    },

    // Soft marimba step when changing Studio tabs
    playTab(idx = 0) {
      const freq = this.scale[Math.min(this.scale.length - 1, 2 + idx * 2)];
      this._tone(freq, { peak: 0.020, dur: 0.36, type: "triangle", filterHz: 1500 });
    },

    // Gentle descending sigh when closing tabs / modals / drawers
    playClose() {
      this._tone(493.88, { peak: 0.016, dur: 0.34, type: "sine", filterHz: 1300 });
      this._tone(369.99, { peak: 0.014, dur: 0.55, type: "sine", filterHz: 1100, delay: 0.06 });
    },

    // Lush ascending Lydian swell when entering the garden close-up
    playEnterGarden() {
      [293.66, 369.99, 440.0, 587.33].forEach((f, i) => {
        this._tone(f, { peak: 0.020, dur: 1.25, type: "sine", filterHz: 1900, delay: i * 0.085 });
      });
    },

    // Distinct melodic chime per botanical species selection
    playSpecies(idx) {
      const f = this.scale[idx % this.scale.length];
      this._tone(f, { peak: 0.020, dur: 0.72, type: "sine", filterHz: 1700 });
      this._tone(f * 1.5, { peak: 0.009, dur: 0.90, type: "sine", filterHz: 2100, delay: 0.045 });
    },

    // Resonant kalimba water-droplet chord when clicking anywhere in the garden
    playGardenTap(nx, ny) {
      pulseSavedHeart();
      const idx = Math.max(0, Math.min(this.scale.length - 2, Math.floor(nx * (this.scale.length - 1))));
      const root = this.scale[idx];
      const harm = this.scale[Math.min(this.scale.length - 1, idx + 2)];
      const bright = 1200 + (1 - ny) * 1100;
      this._tone(root, { peak: 0.024, dur: 1.15, type: "sine", filterHz: bright });
      this._tone(harm, { peak: 0.012, dur: 1.35, type: "sine", filterHz: bright + 400, delay: 0.055 });
    },

    // Whisper-soft pentatonic breeze droplets as cursor glides through the meadow
    playMouseBreeze(x, y, w, h) {
      if (!this.enabled || this._isDuckingForYT()) return;
      if (!this.ctx || this.ctx.state !== "running") return;
      const now = performance.now();
      if (now - this.lastBreezeMs < 210) return;

      const dist = Math.hypot(x - this.lastMouseX, y - this.lastMouseY);
      this.lastMouseX = x;
      this.lastMouseY = y;
      if (dist < 28) return;

      this.lastBreezeMs = now;
      const nx = Math.max(0, Math.min(1, x / Math.max(1, w)));
      const ny = Math.max(0, Math.min(1, y / Math.max(1, h)));
      const idx = Math.floor(nx * this.scale.length) % this.scale.length;
      const freq = this.scale[idx] * (ny < 0.45 ? 1.5 : 1.0);
      this._tone(freq, { peak: 0.0075, dur: 0.65, type: "sine", filterHz: 1500 });
    },

    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        const ytActive = Boolean(AudioController && AudioController.isPlaying && state.youtubeId);
        this.ambientDucked = ytActive;
        this._ensureCtx();
        if (!ytActive) {
          if (this.ctx && this.ambientBus) {
            const now = this.ctx.currentTime;
            this.ambientBus.gain.cancelScheduledValues(now);
            this.ambientBus.gain.setValueAtTime(0, now);
            this.ambientBus.gain.linearRampToValueAtTime(1.0, now + 1.2);
          }
          this.startAmbientMusic();
          this._tone(587.33, { peak: 0.02, dur: 0.6, type: "sine" });
        }
      } else {
        clearTimeout(this.fadeOutStopTimer);
        if (this.ctx && this.ambientBus) {
          const now = this.ctx.currentTime;
          const cur = Math.max(0.0001, this.ambientBus.gain.value);
          this.ambientBus.gain.cancelScheduledValues(now);
          this.ambientBus.gain.setValueAtTime(cur, now);
          this.ambientBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
          this.ambientBus.gain.setValueAtTime(0, now + 0.38);
        }
        this.stopAmbientMusic();
      }
      const btn = document.getElementById("btn-soundscape");
      if (btn) btn.classList.toggle("sound-muted", !this.enabled);
      showToast(this.enabled ? t("toastSoundOn") : t("toastSoundOff"));
    }
  };

  // Unlock AudioContext & start relaxing ambient music cleanly on first gesture
  ["pointerdown", "keydown"].forEach((evt) => {
    window.addEventListener(evt, () => Soundscape._ensureCtx(), { once: true });
  });

  /* ==========================================================================
     3. COMPACT LZ-STRING URI-SAFE COMPRESSOR
     ========================================================================== */
  const LZ = (function () {
    const keyStrUriSafe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";
    const baseReverseDic = {};
    function getBaseValue(alphabet, character) {
      if (!baseReverseDic[alphabet]) {
        baseReverseDic[alphabet] = {};
        for (let i = 0; i < alphabet.length; i++) baseReverseDic[alphabet][alphabet.charAt(i)] = i;
      }
      return baseReverseDic[alphabet][character];
    }

    function _compress(uncompressed, bitsPerChar, getCharFromInt) {
      if (uncompressed == null) return "";
      let i, value;
      const context_dictionary = {}, context_dictionaryToCreate = {};
      let context_c = "", context_wc = "", context_w = "";
      let context_enlargeIn = 2, context_dictSize = 3, context_numBits = 2;
      const context_data = [];
      let context_data_val = 0, context_data_position = 0;

      for (let ii = 0; ii < uncompressed.length; ii += 1) {
        context_c = uncompressed.charAt(ii);
        if (!Object.prototype.hasOwnProperty.call(context_dictionary, context_c)) {
          context_dictionary[context_c] = context_dictSize++;
          context_dictionaryToCreate[context_c] = true;
        }
        context_wc = context_w + context_c;
        if (Object.prototype.hasOwnProperty.call(context_dictionary, context_wc)) {
          context_w = context_wc;
        } else {
          if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate, context_w)) {
            if (context_w.charCodeAt(0) < 256) {
              for (i = 0; i < context_numBits; i++) {
                context_data_val = context_data_val << 1;
                if (context_data_position === bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else context_data_position++;
              }
              value = context_w.charCodeAt(0);
              for (i = 0; i < 8; i++) {
                context_data_val = (context_data_val << 1) | (value & 1);
                if (context_data_position === bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else context_data_position++;
                value = value >> 1;
              }
            } else {
              value = 1;
              for (i = 0; i < context_numBits; i++) {
                context_data_val = (context_data_val << 1) | value;
                if (context_data_position === bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else context_data_position++;
                value = 0;
              }
              value = context_w.charCodeAt(0);
              for (i = 0; i < 16; i++) {
                context_data_val = (context_data_val << 1) | (value & 1);
                if (context_data_position === bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else context_data_position++;
                value = value >> 1;
              }
            }
            context_enlargeIn--;
            if (context_enlargeIn === 0) { context_enlargeIn = Math.pow(2, context_numBits); context_numBits++; }
            delete context_dictionaryToCreate[context_w];
          } else {
            value = context_dictionary[context_w];
            for (i = 0; i < context_numBits; i++) {
              context_data_val = (context_data_val << 1) | (value & 1);
              if (context_data_position === bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else context_data_position++;
              value = value >> 1;
            }
          }
          context_enlargeIn--;
          if (context_enlargeIn === 0) { context_enlargeIn = Math.pow(2, context_numBits); context_numBits++; }
          context_dictionary[context_wc] = context_dictSize++;
          context_w = String(context_c);
        }
      }

      if (context_w !== "") {
        if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate, context_w)) {
          if (context_w.charCodeAt(0) < 256) {
            for (i = 0; i < context_numBits; i++) {
              context_data_val = context_data_val << 1;
              if (context_data_position === bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else context_data_position++;
            }
            value = context_w.charCodeAt(0);
            for (i = 0; i < 8; i++) {
              context_data_val = (context_data_val << 1) | (value & 1);
              if (context_data_position === bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else context_data_position++;
              value = value >> 1;
            }
          } else {
            value = 1;
            for (i = 0; i < context_numBits; i++) {
              context_data_val = (context_data_val << 1) | value;
              if (context_data_position === bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else context_data_position++;
              value = 0;
            }
            value = context_w.charCodeAt(0);
            for (i = 0; i < 16; i++) {
              context_data_val = (context_data_val << 1) | (value & 1);
              if (context_data_position === bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else context_data_position++;
              value = value >> 1;
            }
          }
          context_enlargeIn--;
          if (context_enlargeIn === 0) { context_enlargeIn = Math.pow(2, context_numBits); context_numBits++; }
          delete context_dictionaryToCreate[context_w];
        } else {
          value = context_dictionary[context_w];
          for (i = 0; i < context_numBits; i++) {
            context_data_val = (context_data_val << 1) | (value & 1);
            if (context_data_position === bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else context_data_position++;
            value = value >> 1;
          }
        }
        context_enlargeIn--;
        if (context_enlargeIn === 0) { context_enlargeIn = Math.pow(2, context_numBits); context_numBits++; }
      }

      value = 2;
      for (i = 0; i < context_numBits; i++) {
        context_data_val = (context_data_val << 1) | (value & 1);
        if (context_data_position === bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else context_data_position++;
        value = value >> 1;
      }

      while (true) {
        context_data_val = context_data_val << 1;
        if (context_data_position === bitsPerChar - 1) { context_data.push(getCharFromInt(context_data_val)); break; } else context_data_position++;
      }
      return context_data.join("");
    }

    function _decompress(length, resetValue, getNextValue) {
      const dictionary = [];
      let next, enlargeIn = 4, dictSize = 4, numBits = 3, entry = "";
      const result = [];
      let i, w, bits, resb, maxpower, power, c;
      const data = { val: getNextValue(0), position: resetValue, index: 1 };
      for (i = 0; i < 3; i += 1) dictionary[i] = i;

      bits = 0; maxpower = 4; power = 1;
      while (power !== maxpower) {
        resb = data.val & data.position; data.position >>= 1;
        if (data.position === 0) { data.position = resetValue; data.val = getNextValue(data.index++); }
        bits |= (resb > 0 ? 1 : 0) * power; power <<= 1;
      }
      switch ((next = bits)) {
        case 0:
          bits = 0; maxpower = 256; power = 1;
          while (power !== maxpower) {
            resb = data.val & data.position; data.position >>= 1;
            if (data.position === 0) { data.position = resetValue; data.val = getNextValue(data.index++); }
            bits |= (resb > 0 ? 1 : 0) * power; power <<= 1;
          }
          c = String.fromCharCode(bits); break;
        case 1:
          bits = 0; maxpower = 65536; power = 1;
          while (power !== maxpower) {
            resb = data.val & data.position; data.position >>= 1;
            if (data.position === 0) { data.position = resetValue; data.val = getNextValue(data.index++); }
            bits |= (resb > 0 ? 1 : 0) * power; power <<= 1;
          }
          c = String.fromCharCode(bits); break;
        case 2: return "";
      }
      dictionary[3] = c; w = c; result.push(c);

      while (true) {
        if (data.index > length) return "";
        bits = 0; maxpower = Math.pow(2, numBits); power = 1;
        while (power !== maxpower) {
          resb = data.val & data.position; data.position >>= 1;
          if (data.position === 0) { data.position = resetValue; data.val = getNextValue(data.index++); }
          bits |= (resb > 0 ? 1 : 0) * power; power <<= 1;
        }
        switch ((c = bits)) {
          case 0:
            bits = 0; maxpower = 256; power = 1;
            while (power !== maxpower) {
              resb = data.val & data.position; data.position >>= 1;
              if (data.position === 0) { data.position = resetValue; data.val = getNextValue(data.index++); }
              bits |= (resb > 0 ? 1 : 0) * power; power <<= 1;
            }
            dictionary[dictSize++] = String.fromCharCode(bits);
            c = dictSize - 1; enlargeIn--; break;
          case 1:
            bits = 0; maxpower = 65536; power = 1;
            while (power !== maxpower) {
              resb = data.val & data.position; data.position >>= 1;
              if (data.position === 0) { data.position = resetValue; data.val = getNextValue(data.index++); }
              bits |= (resb > 0 ? 1 : 0) * power; power <<= 1;
            }
            dictionary[dictSize++] = String.fromCharCode(bits);
            c = dictSize - 1; enlargeIn--; break;
          case 2: return result.join("");
        }
        if (enlargeIn === 0) { enlargeIn = Math.pow(2, numBits); numBits++; }
        if (dictionary[c]) entry = dictionary[c];
        else if (c === dictSize) entry = w + w.charAt(0);
        else return null;
        result.push(entry);
        dictionary[dictSize++] = w + entry.charAt(0);
        enlargeIn--; w = entry;
        if (enlargeIn === 0) { enlargeIn = Math.pow(2, numBits); numBits++; }
      }
    }

    return {
      compress: (s) => (s ? _compress(s, 6, (a) => keyStrUriSafe.charAt(a)) : ""),
      decompress: (s) => {
        if (!s) return null;
        const n = s.replace(/ /g, "+");
        return _decompress(n.length, 32, (idx) => getBaseValue(keyStrUriSafe, n.charAt(idx)));
      }
    };
  })();

  /* ==========================================================================
     4. STATE MODEL & ZERO-DATABASE URL SERIALIZATION (?b=...)
     ========================================================================== */
  const DEFAULT_STATE = {
    lang: "es",
    species: "rose",
    roseColor: "classic",
    bouquetItems: ["rose", "tulip", "hyacinth"],
    palette: "botanical",
    salutation: I18N.es.defaultSalutation,
    message: I18N.es.defaultMessage,
    senderName: I18N.es.defaultSender,
    youtubeUrl: "",
    youtubeId: "",
    ytStart: 0,
    timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
    coordinates: "",
    unlockDate: "",
    passcode: ""
  };

  function parseYouTubeInput(raw) {
    if (!raw) return { id: "", start: null };
    const text = raw.trim();
    let start = null;
    const tMatch = text.match(/[?&#](?:t|start)=([0-9hms]+)/i);
    if (tMatch) {
      const val = tMatch[1];
      if (/^\d+$/.test(val)) start = parseInt(val, 10);
      else {
        const h = val.match(/(\d+)h/i);
        const m = val.match(/(\d+)m/i);
        const s = val.match(/(\d+)s/i);
        start = (h ? +h[1] * 3600 : 0) + (m ? +m[1] * 60 : 0) + (s ? +s[1] : 0);
      }
    }
    if (/^[a-zA-Z0-9_-]{11}$/.test(text)) return { id: text, start };
    const m = text.match(
      /(?:youtube\.com\/watch\?.*?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/|music\.youtube\.com\/watch\?.*?v=)([a-zA-Z0-9_-]{11})/i
    );
    return { id: m ? m[1] : "", start };
  }

  /* Lightweight salted hash so PIN isn't exposed in plain text inside ?b=... */
  function hashPasscode(pin) {
    const clean = String(pin || "").trim().toLowerCase();
    if (!clean) return "";
    const salted = `gc::v1::${clean}::onilabs`;
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < salted.length; i++) {
      const ch = salted.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return ((h2 >>> 0).toString(36) + (h1 >>> 0).toString(36)).slice(0, 12);
  }

  /* Seal letter text with the PIN so it can't be read from the link without the key.
     shortcut: light keyed character shift (romantic seal, not bank-grade); move to crypto.subtle AES-GCM if letters ever hold sensitive data. */
  const SEAL_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";
  function sealShift(str, pin, dir) {
    const key = hashPasscode(`seal::${pin}`);
    let s = 0;
    for (let i = 0; i < key.length; i++) s = Math.imul(s ^ key.charCodeAt(i), 2654435761) >>> 0;
    let out = "";
    for (let i = 0; i < str.length; i++) {
      s = (s + 0x6d2b79f5) >>> 0;
      let r = Math.imul(s ^ (s >>> 15), s | 1);
      r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
      const k = ((r ^ (r >>> 14)) >>> 0) % SEAL_ALPHABET.length;
      const idx = SEAL_ALPHABET.indexOf(str[i]);
      out += SEAL_ALPHABET[(idx + dir * k + SEAL_ALPHABET.length * 2) % SEAL_ALPHABET.length];
    }
    return out;
  }
  const sealLetter = (letter, pin) => sealShift(LZ.compress(JSON.stringify(letter)), pin, 1);
  function unsealLetter(sealed, pin) {
    try {
      const d = JSON.parse(LZ.decompress(sealShift(sealed, pin, -1)) || "null");
      return d && typeof d === "object" ? d : null;
    } catch (_) {
      return null;
    }
  }

  function packStateToParam(st) {
    const payload = {
      t: String(st.salutation || "").slice(0, 120),
      m: String(st.message || "").slice(0, 3500),
      f: String(st.senderName || "").slice(0, 120)
    };
    if (st.lang && st.lang !== "es") payload.l = st.lang;
    if (st.species && st.species !== "rose") payload.s = st.species;
    if (st.roseColor === "black") payload.rc = "black";
    if (st.palette && st.palette !== "botanical") payload.p = st.palette;
    if (st.species === "bouquet_mix") payload.q = st.bouquetItems.slice(0, 3);
    if (st.youtubeId) {
      payload.y = st.youtubeId;
      if (st.ytStart > 0) payload.ys = Math.min(86400, Math.floor(st.ytStart));
    }
    if (st.timestamp) payload.ts = String(st.timestamp).slice(0, 48);
    if (st.coordinates) payload.co = String(st.coordinates).slice(0, 64);
    if (st.unlockDate) payload.ud = String(st.unlockDate).slice(0, 32);
    if (st.passcode) {
      payload.ph = hashPasscode(st.passcode);
      // Letter body + signature travel sealed; only the right PIN can reveal them
      payload.x = sealLetter({ m: payload.m, f: payload.f }, st.passcode.trim().toLowerCase());
      delete payload.m;
      delete payload.f;
    }
    return LZ.compress(JSON.stringify(payload));
  }

  function unpackStateFromParam(bStr) {
    try {
      // Guard against oversized / malformed URL payloads
      if (!bStr || bStr.length > 16000) return null;
      const json = LZ.decompress(bStr);
      if (!json || json.length > 12000) return null;
      const d = JSON.parse(json);
      const validSpecies = SPECIES_CATALOG.some((sp) => sp.id === d.s) ? d.s : DEFAULT_STATE.species;
      const cleanYt = typeof d.y === "string" && /^[a-zA-Z0-9_-]{11}$/.test(d.y) ? d.y : "";
      const validStems = Array.isArray(d.q)
        ? d.q.filter((id) => id === "black_rose" || (id !== "bouquet_mix" && SPECIES_CATALOG.some((sp) => sp.id === id))).slice(0, 3)
        : [];
      const sealed = typeof d.x === "string" && typeof d.ph === "string" && d.x.length <= 12000 ? d.x : "";
      return {
        ...DEFAULT_STATE,
        lang: d.l === "en" ? "en" : "es",
        species: validSpecies,
        roseColor: d.rc === "black" ? "black" : "classic",
        bouquetItems: validStems.length ? validStems : DEFAULT_STATE.bouquetItems,
        palette: PALETTES[d.p] ? d.p : DEFAULT_STATE.palette,
        salutation: typeof d.t === "string" ? d.t.slice(0, 120) : DEFAULT_STATE.salutation,
        message: sealed ? "" : typeof d.m === "string" ? d.m.slice(0, 3500) : DEFAULT_STATE.message,
        senderName: sealed ? "" : typeof d.f === "string" ? d.f.slice(0, 120) : DEFAULT_STATE.senderName,
        sealedLetter: sealed,
        youtubeId: cleanYt,
        youtubeUrl: cleanYt ? `https://youtu.be/${cleanYt}` : "",
        ytStart: Math.max(0, Math.min(86400, Number(d.ys) || 0)),
        timestamp: typeof d.ts === "string" ? d.ts.slice(0, 48) : "",
        coordinates: typeof d.co === "string" ? d.co.slice(0, 64) : "",
        unlockDate: typeof d.ud === "string" ? d.ud.slice(0, 32) : "",
        passcode: typeof d.pc === "string" ? d.pc.slice(0, 32) : "",
        passcodeHash: typeof d.ph === "string" ? d.ph.slice(0, 24) : ""
      };
    } catch (_) {
      return null;
    }
  }

  const DRAFT_KEY = "gardencode_draft_v4";
  const urlParams = new URLSearchParams(window.location.search);
  const metaPayloadEl = document.querySelector('meta[name="gc-payload"]');
  const rawEncoded = (metaPayloadEl && metaPayloadEl.getAttribute("content")) || urlParams.get("b");
  const decodedFromUrl = rawEncoded ? unpackStateFromParam(rawEncoded) : null;
  const isRecipientMode = Boolean(decodedFromUrl);

  let state = decodedFromUrl || loadDraft();
  let currentLang = state.lang === "en" ? "en" : "es";

  function t(key) {
    const dict = I18N[currentLang] || I18N.es;
    return dict[key] !== undefined ? dict[key] : I18N.es[key];
  }

  function getSpeciesCode(spObj) {
    return currentLang === "en" ? (spObj.codeEn || spObj.code) : (spObj.codeEs || spObj.code);
  }
  function getSpeciesName(spObj) {
    return currentLang === "en" ? (spObj.nameEn || spObj.name) : spObj.name;
  }
  function getSpeciesDesc(spObj) {
    return currentLang === "en" ? (spObj.descEn || spObj.desc) : spObj.desc;
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = { ...DEFAULT_STATE, ...JSON.parse(raw) };
        if (!PALETTES[parsed.palette]) parsed.palette = "botanical";
        return parsed;
      }
    } catch (_) {}
    return { ...DEFAULT_STATE };
  }

  function saveDraft() {
    if (isRecipientMode) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  /* ==========================================================================
     5. YOUTUBE IFRAME AUDIO CONTROLLER (ONLY ACTIVE IN STUDIO / RECIPIENT!)
     ========================================================================== */
  const RECIPIENT_OPEN_VOLUME = 20; // gift opened: soft background song
  const RECIPIENT_LETTER_VOLUME = 15; // letter opened: 5 lower while reading
  const STUDIO_VOLUME = 35;
  const AudioController = {
    ytApiLoaded: false,
    ytApiReady: false,
    player: null,
    playerReady: false,
    currentVideoId: "",
    isPlaying: false,
    volume: STUDIO_VOLUME, // Gentle non-jarring default start volume
    fadeTimer: null,
    beatTimer: null,

    ensureYouTubeAPI() {
      if (this.ytApiLoaded) return;
      this.ytApiLoaded = true;
      window.onYouTubeIframeAPIReady = () => {
        this.ytApiReady = true;
        const iframe = document.getElementById("yt-iframe-el");
        if (iframe && !this.player) this._attachYTPlayer(iframe);
      };
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      document.head.appendChild(tag);
    },

    _fadeInGentleVolume() {
      clearInterval(this.fadeTimer);
      if (!this.player || !this.playerReady) return;
      const target = this.volume;
      let cur = Math.min(6, target);
      try {
        this.player.unMute();
        this.player.setVolume(cur);
      } catch (_) {}
      this.fadeTimer = setInterval(() => {
        if (!this.player || !this.playerReady || !this.isPlaying) {
          clearInterval(this.fadeTimer);
          return;
        }
        cur = Math.min(target, cur + Math.max(2, Math.ceil((target - cur) * 0.25)));
        try { this.player.setVolume(cur); } catch (_) {}
        if (cur >= target) clearInterval(this.fadeTimer);
      }, 90);
    },

    setVolume(val) {
      const clamped = Math.max(0, Math.min(100, Math.round(Number(val) || 0)));
      this.volume = clamped;
      clearInterval(this.fadeTimer);
      document.querySelectorAll(".vol-slider").forEach((s) => {
        if (Number(s.value) !== clamped) s.value = String(clamped);
      });
      if (this.player && this.playerReady) {
        try {
          if (clamped === 0) this.player.mute();
          else {
            this.player.unMute();
            this.player.setVolume(clamped);
          }
        } catch (_) {}
      }
    },

    _syncBeatTimer() {
      clearInterval(this.beatTimer);
      if (this.isPlaying) {
        pulseSavedHeart();
        this.beatTimer = setInterval(() => {
          if (this.isPlaying) pulseSavedHeart();
        }, 860);
      }
    },

    _buildEmbedSrc(videoId, startSec, autoplay) {
      const params = new URLSearchParams({
        enablejsapi: "1",
        autoplay: autoplay ? "1" : "0",
        start: String(Math.max(0, Math.floor(startSec || 0))),
        playsinline: "1",
        rel: "0",
        modestbranding: "1",
        loop: "1",
        playlist: videoId
      });
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        params.set("origin", window.location.origin);
      }
      return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
    },

    _attachYTPlayer(iframeEl) {
      if (!window.YT || !window.YT.Player || !iframeEl) return;
      try {
        this.player = new window.YT.Player(iframeEl, {
          events: {
            onReady: () => {
              this.playerReady = true;
              try { this.player.setVolume(this.volume); } catch (_) {}
              if (this.isPlaying) {
                try {
                  Soundscape.fadeOutAmbient(1.1);
                  this._fadeInGentleVolume();
                  this.player.playVideo();
                } catch (_) {}
              }
            },
            onStateChange: (ev) => {
              const S = window.YT.PlayerState;
              if (ev.data === S.PLAYING) {
                this.isPlaying = true;
                Soundscape.fadeOutAmbient(1.1);
                this._fadeInGentleVolume();
                document.getElementById("yt-dock-status").textContent = currentLang === "en" ? "♪ PLAYING" : "♪ SONANDO";
              } else if (ev.data === S.BUFFERING) {
                Soundscape.fadeOutAmbient(1.1);
              } else if (ev.data === S.PAUSED || ev.data === S.ENDED) {
                this.isPlaying = false;
                Soundscape.fadeInAmbient(1.8);
                document.getElementById("yt-dock-status").textContent = currentLang === "en" ? "♪ PAUSED" : "♪ PAUSA";
              }
              this._syncBeatTimer();
              this.updateUI();
            },
            onError: () => {
              this.isPlaying = false;
              Soundscape.fadeInAmbient(1.8);
              this._syncBeatTimer();
              this.updateUI();
              document.getElementById("yt-dock-status").textContent = "! RESTRICTED";
              showToast(t("toastYtBlocked"));
            }
          }
        });
      } catch (_) {}
    },

    _mountIframe(videoId, startSec, autoplayNow) {
      const host = document.getElementById("yt-player-host");
      if (!host) return;
      if (this.player) {
        try { this.player.destroy(); } catch (_) {}
        this.player = null;
        this.playerReady = false;
      }

      const iframe = document.createElement("iframe");
      iframe.id = "yt-iframe-el";
      iframe.width = "242";
      iframe.height = "136";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.setAttribute("allowfullscreen", "");
      iframe.src = this._buildEmbedSrc(videoId, startSec, autoplayNow);

      host.innerHTML = "";
      host.appendChild(iframe);
      this.currentVideoId = videoId;

      this.ensureYouTubeAPI();
      if (this.ytApiReady) this._attachYTPlayer(iframe);
    },

    prepareVideo(videoId, startSec = 0) {
      const dock = document.getElementById("yt-dock");
      if (!videoId) {
        this.stopYouTube();
        this.currentVideoId = "";
        dock.classList.remove("mounted", "minimized");
        this.updateUI();
        return;
      }
      if (this.currentVideoId !== videoId) {
        this.syncedOnce = false;
        this._mountIframe(videoId, startSec, false);
        dock.classList.add("minimized");
        dock.classList.remove("mounted");
      }
      this.updateUI();
    },

    playYouTubeNow({ showDock = true } = {}) {
      if (!state.youtubeId) return;
      const dock = document.getElementById("yt-dock");
      this.isPlaying = true;
      Soundscape.fadeOutAmbient(1.1);
      dock.classList.toggle("mounted", showDock);
      dock.classList.toggle("minimized", !showDock);
      document.getElementById("yt-dock-status").textContent = currentLang === "en" ? "♪ SYNCING..." : "♪ SINCRONIZANDO...";

      if (this.player && this.playerReady && this.currentVideoId === state.youtubeId) {
        try {
          this.player.seekTo(Math.floor(state.ytStart || 0), true);
          this._fadeInGentleVolume();
          this.player.playVideo();
          setTimeout(() => {
            if (!this.player || !this.isPlaying) return;
            try {
              const st = this.player.getPlayerState();
              if (st !== 1 && st !== 3) this._mountIframe(state.youtubeId, state.ytStart || 0, true);
            } catch (_) {}
          }, 650);
        } catch (_) {
          this._mountIframe(state.youtubeId, state.ytStart || 0, true);
        }
      } else {
        this._mountIframe(state.youtubeId, state.ytStart || 0, true);
      }
      this._syncBeatTimer();
      this.updateUI();
    },

    triggerSyncOnOpen() {
      // Show the player only the first time the letter opens; a gift's song (already playing) just softens
      if (!state.youtubeId || this.syncedOnce) return;
      this.syncedOnce = true;
      if (isRecipientMode || previewAsRecipient) this.volume = RECIPIENT_LETTER_VOLUME;
      if (this.isPlaying) {
        this.setVolume(this.volume);
        const dock = document.getElementById("yt-dock");
        dock.classList.add("mounted");
        dock.classList.remove("minimized");
      } else {
        this.playYouTubeNow({ showDock: true });
      }
    },

    // A gift starts its song softly as soon as it opens. Browsers only allow sound after a first
    // touch/click, so if autoplay is blocked the song starts on the recipient's first tap anywhere.
    startForRecipient() {
      if (!state.youtubeId) return;
      this.setVolume(RECIPIENT_OPEN_VOLUME);
      this.playYouTubeNow({ showDock: false });
      const kick = () => {
        ["pointerdown", "keydown", "touchstart"].forEach((ev) => document.removeEventListener(ev, kick, true));
        if (!this.player || !this.playerReady) { this.isPlaying = true; return; } // onReady plays it
        try { if (this.player.getPlayerState() === 1) return; } catch (_) {}
        this.playYouTubeNow({ showDock: document.body.classList.contains("letter-seen") });
      };
      ["pointerdown", "keydown", "touchstart"].forEach((ev) => document.addEventListener(ev, kick, true));
    },

    togglePlayPause() {
      if (!state.youtubeId) return;
      if (this.isPlaying) {
        if (this.player && this.playerReady) {
          try { this.player.pauseVideo(); } catch (_) {}
        }
        this.isPlaying = false;
        Soundscape.fadeInAmbient(1.8);
        this._syncBeatTimer();
        this.updateUI();
      } else {
        this.playYouTubeNow({ showDock: true });
      }
    },

    minimizeDock() {
      const dock = document.getElementById("yt-dock");
      dock.classList.remove("mounted");
      dock.classList.add("minimized");
    },

    stopYouTube() {
      if (this.player && this.playerReady) {
        try { this.player.pauseVideo(); } catch (_) {}
      }
      this.isPlaying = false;
      this._syncBeatTimer();
      Soundscape.fadeInAmbient(1.8);
    },

    updateUI() {
      const hasYT = Boolean(state.youtubeId);
      document.querySelectorAll(".audio-bar").forEach((bar) => {
        bar.classList.toggle("active", hasYT);
        bar.classList.toggle("playing", hasYT && this.isPlaying);
        const btn = bar.querySelector(".audio-toggle-mini");
        if (btn) btn.textContent = this.isPlaying ? "II" : "▶";
      });
    }
  };

  /* ==========================================================================
     6. ENGINE & MODE STATE
     ========================================================================== */
  const canvas = document.getElementById("garden-canvas");
  const elBloomStatus = document.getElementById("bloom-status");
  const elSavedModule = document.getElementById("saved-module");
  const elDrawer = document.getElementById("studio-drawer");
  const elModalBackdrop = document.getElementById("modal-backdrop");
  const elLetterView = document.getElementById("letter-content-view");
  const elLockView = document.getElementById("lock-view");

  let onLanding = !isRecipientMode;
  let drawerOpen = false;
  let previewAsRecipient = false;
  let passcodeUnlocked = false;
  let countdownTimer = null;

  const engine = new FloraEngine(canvas, {
    species: state.species,
    roseColor: state.roseColor,
    bouquetItems: state.bouquetItems,
    palette: state.palette,
    viewMode: onLanding ? "garden" : "focus",
    onBloomProgress(p) {
      if (p > 0.80) elBloomStatus.classList.add("done");
    },
    onBloomComplete() {
      elBloomStatus.classList.add("done");
      if (!onLanding) elSavedModule.classList.add("visible");
    }
  });

  function applyBodyModeClasses() {
    document.body.dataset.palette = state.palette;
    document.body.classList.toggle("landing-mode", onLanding && !isRecipientMode);
    document.body.classList.toggle("recipient-mode", isRecipientMode || previewAsRecipient);
    document.body.classList.toggle("preview-recipient", previewAsRecipient);

    const showingDrawer = !onLanding && !isRecipientMode && !previewAsRecipient && drawerOpen;
    document.body.classList.toggle("drawer-open", showingDrawer);
    elDrawer.classList.toggle("collapsed", !showingDrawer);

    if (showingDrawer && window.innerWidth > 820) {
      const drawerW = Math.min(414, window.innerWidth - 36) + 18;
      const visibleCenter = Math.max(0.24, (window.innerWidth - drawerW) / (2 * window.innerWidth));
      engine.setFocusFraming({ biasX: visibleCenter, biasY: 0.43, scaleMul: 1.0 });
      elSavedModule.style.left = `${(visibleCenter * 100).toFixed(1)}%`;
    } else if (showingDrawer && window.innerWidth <= 820) {
      // Lift flower cleanly into the upper 45% visible viewport above the mobile Studio bottom sheet!
      engine.setFocusFraming({ biasX: 0.5, biasY: 0.215, scaleMul: 0.65 });
      elSavedModule.style.left = "";
    } else if (window.innerWidth <= 820) {
      engine.setFocusFraming({ biasX: 0.5, biasY: 0.38, scaleMul: 0.94 });
      elSavedModule.style.left = "";
    } else {
      engine.setFocusFraming({ biasX: 0.5, biasY: 0.43, scaleMul: 1.0 });
      elSavedModule.style.left = "";
    }
  }

  function activateStudioTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.id === `pane-${tabName}`));
  }

  function enterStudioCloseUp() {
    Soundscape.playEnterGarden();
    onLanding = false;
    drawerOpen = true;
    // Always open on 01 Flora when starting to build flowers!
    activateStudioTab("flora");
    elBloomStatus.classList.remove("done");
    elSavedModule.classList.remove("visible");
    applyBodyModeClasses();
    engine.setViewMode("focus", { replay: true });
  }

  function returnToGardenLanding() {
    if (isRecipientMode || previewAsRecipient) return;
    Soundscape.playClose();
    closeMessageFlow(true);
    closeIGModal(true);
    AudioController.stopYouTube();
    AudioController.minimizeDock();
    onLanding = true;
    drawerOpen = false;
    elSavedModule.classList.remove("visible");
    applyBodyModeClasses();
    engine.setViewMode("garden", { replay: false });
  }

  /* ==========================================================================
     7. APPLY LANGUAGE (ES / EN) ACROSS ENTIRE INTERFACE
     ========================================================================== */
  function applyLanguage(lang, { userSwitched = false } = {}) {
    const prevLang = currentLang;
    currentLang = lang === "en" ? "en" : "es";
    state.lang = currentLang;
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");
    document.querySelector(".legal-link").href = `/legal.html#${currentLang}`;

    // If user hasn't customized default letter text yet, swap default letter to match language!
    if (userSwitched && prevLang !== currentLang && !isRecipientMode) {
      const prevDict = I18N[prevLang];
      const nextDict = I18N[currentLang];
      if (state.salutation === prevDict.defaultSalutation) state.salutation = nextDict.defaultSalutation;
      if (state.message === prevDict.defaultMessage) state.message = nextDict.defaultMessage;
      if (state.senderName === prevDict.defaultSender) state.senderName = nextDict.defaultSender;
      syncFormFromState();
    }
    saveDraft();

    document.querySelectorAll(".lang-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.lang === currentLang)
    );

    // Landing copy (brand `gardencode` never changes!)
    document.getElementById("landing-kicker").textContent = t("kicker");
    document.getElementById("landing-title").innerHTML = t("heroTitleHtml");
    document.getElementById("landing-sub").textContent = t("heroSub");
    document.getElementById("landing-cta-text").textContent = t("heroCta");
    document.getElementById("landing-footnote").textContent = t("heroFoot");
    document.getElementById("bloom-status").textContent = t("bloomStatus");

    // Studio UI
    document.getElementById("studio-sub").textContent = t("studioSub");
    document.getElementById("tab-flora").textContent = t("tabFlora");
    document.getElementById("tab-carta").textContent = t("tabCarta");
    document.getElementById("tab-sync").textContent = t("tabSync");
    document.getElementById("lbl-catalog").textContent = t("catalog");
    document.getElementById("lbl-species-count").textContent = t("speciesCount");
    const elRcLbl = document.getElementById("lbl-rose-color");
    if (elRcLbl) elRcLbl.textContent = t("roseColor");
    const elRcCnt = document.getElementById("lbl-rose-color-count");
    if (elRcCnt) elRcCnt.textContent = t("roseColorCount");
    const elRcClassic = document.getElementById("lbl-rose-classic");
    if (elRcClassic) elRcClassic.textContent = t("roseClassic");
    const elRcBlack = document.getElementById("lbl-rose-black");
    if (elRcBlack) elRcBlack.textContent = t("roseBlack");
    document.querySelectorAll(".slot-rc-txt").forEach((el) => {
      el.textContent = el.dataset.rc === "black" ? t("slotRoseBlack") : t("slotRoseClassic");
    });
    document.getElementById("lbl-bouquet-title").textContent = t("bouquetTitle");
    document.getElementById("lbl-stem-0").textContent = `${t("stem")} 01`;
    document.getElementById("lbl-stem-1").textContent = `${t("stem")} 02`;
    document.getElementById("lbl-stem-2").textContent = `${t("stem")} 03`;
    document.getElementById("lbl-palette").textContent = t("palette");
    document.getElementById("lbl-palette-count").textContent = t("paletteCount");

    document.getElementById("lbl-salutation").textContent = t("salutation");
    document.getElementById("in-salutation").placeholder = t("salutationPh");
    document.getElementById("lbl-message").textContent = t("message");
    document.getElementById("lbl-paragraph-hint").textContent = t("paragraphHint");
    document.getElementById("in-message").placeholder = t("messagePh");
    document.getElementById("lbl-sender").textContent = t("sender");
    document.getElementById("in-sender").placeholder = t("senderPh");

    document.getElementById("lbl-yt-song").textContent = t("ytSong");
    document.getElementById("lbl-yt-sync").textContent = t("ytSync");
    document.getElementById("btn-test-yt").textContent = t("ytTest");
    document.getElementById("lbl-yt-start").textContent = t("ytStart");
    document.getElementById("lbl-coords").textContent = t("coords");
    document.getElementById("lbl-timestamp").textContent = t("timestamp");
    document.getElementById("lbl-unlock-date").textContent = t("unlockDate");
    document.getElementById("lbl-passcode").textContent = t("passcode");

    document.getElementById("btn-generate-link").textContent = t("createLink");
    document.getElementById("btn-studio-ig").textContent = t("storyBtn");
    document.getElementById("btn-preview-recipient").textContent = t("previewBtn");
    document.getElementById("btn-copy-out").textContent = t("copyBtn");
    document.getElementById("preview-banner-label").textContent = t("previewBanner");
    document.getElementById("btn-exit-preview").textContent = t("exitPreview");

    // Recipient floating pill & Letter modal
    document.getElementById("saved-open-btn").textContent = t("openBtn");
    document.getElementById("btn-unlock-submit").textContent = t("openBtn");
    document.getElementById("lbl-signoff-prefix").textContent = t("signoffPrefix");
    const elEyebrow = document.getElementById("folio-eyebrow");
    if (elEyebrow) elEyebrow.textContent = t("folioEyebrow");
    document.getElementById("btn-modal-replay").textContent = t("replayBtn");
    document.getElementById("btn-modal-ig").textContent = t("shareBtn");
    document.getElementById("btn-admire-flower").textContent = t("viewFlower");

    // IG Modal
    document.getElementById("lbl-ig-title").textContent = t("igTitle");
    document.getElementById("lbl-ig-sub").textContent = t("igSub");
    document.getElementById("btn-fmt-story").textContent = t("igStory");
    document.getElementById("btn-fmt-feed").textContent = t("igFeed");
    document.getElementById("lbl-ig-quote").textContent = t("igQuote");
    document.getElementById("btn-share-story").textContent = t("igShareStory");
    document.getElementById("btn-dl-png").textContent = t("igPng");
    document.getElementById("btn-dl-video").textContent = pendingVideo ? t("igSaveVideo") : t("igVideo");
    const elWpLbl = document.getElementById("lbl-dl-wallpaper");
    if (elWpLbl) elWpLbl.textContent = t("igWallpaper");

    buildSpeciesUI();
    updateYouTubeStatusHint();
    syncHudMetadata();
    if (elIGBackdrop.classList.contains("open")) refreshIGPreview();
  }

  /* ==========================================================================
     8. BUILD STUDIO CONTROLS & METADATA
     ========================================================================== */
  function buildSpeciesUI() {
    const grid = document.getElementById("species-grid");
    grid.innerHTML = "";
    SPECIES_CATALOG.forEach((sp, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "species-card" + (sp.id === state.species ? " selected" : "");
      btn.dataset.species = sp.id;
      btn.innerHTML = `<span class="sp-code">${getSpeciesCode(sp).split(" // ")[0]}</span><span class="sp-name">${getSpeciesName(sp)}</span>`;
      btn.addEventListener("mouseenter", () => Soundscape.playHover());
      btn.addEventListener("click", () => {
        Soundscape.playSpecies(idx);
        state.species = sp.id;
        saveDraft();
        syncSpeciesSelection();
        engine.setConfig({ species: state.species, bouquetItems: state.bouquetItems, replay: true });
        elBloomStatus.classList.remove("done");
        elSavedModule.classList.remove("visible");
      });
      grid.appendChild(btn);
    });

    const singleSpecies = SPECIES_CATALOG.filter((s) => s.id !== "bouquet_mix");
    const slotRoseColors = [0, 1, 2].map((i) =>
      state.bouquetItems[i] === "black_rose" ? "black_rose" : "rose"
    );

    const syncBouquetRoseControls = () => {
      [0, 1, 2].forEach((i) => {
        const selEl = document.getElementById(`bouquet-slot-${i}`);
        const rcWrap = document.getElementById(`bouquet-rc-${i}`);
        if (!selEl || !rcWrap) return;
        const isRose = selEl.value === "rose";
        rcWrap.classList.toggle("visible", isRose);
        rcWrap.querySelectorAll(".slot-rc-btn").forEach((btn) => {
          btn.classList.toggle("selected", btn.dataset.val === slotRoseColors[i]);
        });
      });
    };

    const commitBouquetFromSlots = ({ replay = true } = {}) => {
      const picks = [0, 1, 2]
        .map((i) => {
          const v = document.getElementById(`bouquet-slot-${i}`).value;
          if (!v) return "";
          return v === "rose" ? slotRoseColors[i] : v;
        })
        .filter(Boolean);
      state.bouquetItems = picks.length ? picks : ["rose"];
      saveDraft();
      syncBouquetRoseControls();
      if (state.species === "bouquet_mix") {
        engine.setConfig({ species: "bouquet_mix", bouquetItems: state.bouquetItems, replay });
        if (replay) {
          elBloomStatus.classList.remove("done");
          elSavedModule.classList.remove("visible");
        }
      }
      syncHudMetadata();
    };

    [0, 1, 2].forEach((slotIdx) => {
      const sel = document.getElementById(`bouquet-slot-${slotIdx}`);
      const rawPrev = state.bouquetItems[slotIdx] || (slotIdx === 0 ? "rose" : "");
      const prevSelectVal = rawPrev === "black_rose" ? "rose" : rawPrev;
      sel.innerHTML = "";
      if (slotIdx > 0) {
        const empty = document.createElement("option");
        empty.value = "";
        empty.textContent = t("noneOption");
        sel.appendChild(empty);
      }
      singleSpecies.forEach((sp) => {
        const opt = document.createElement("option");
        opt.value = sp.id;
        opt.textContent = getSpeciesName(sp);
        sel.appendChild(opt);
      });
      sel.value = prevSelectVal;
      sel.onchange = () => {
        Soundscape.playClick();
        commitBouquetFromSlots({ replay: true });
      };

      const rcWrap = document.getElementById(`bouquet-rc-${slotIdx}`);
      if (rcWrap) {
        rcWrap.querySelectorAll(".slot-rc-btn").forEach((btn, bIdx) => {
          btn.onmouseenter = () => Soundscape.playHover();
          btn.onclick = () => {
            Soundscape.playTab(bIdx % 3);
            slotRoseColors[slotIdx] = btn.dataset.val === "black_rose" ? "black_rose" : "rose";
            commitBouquetFromSlots({ replay: false });
          };
        });
      }
    });

    syncBouquetRoseControls();
    syncSpeciesSelection();
  }

  function syncSpeciesSelection() {
    document.querySelectorAll(".species-card").forEach((el) => {
      el.classList.toggle("selected", el.dataset.species === state.species);
    });
    const isBlackRose = state.species === "rose" && state.roseColor === "black";
    const spObj = SPECIES_CATALOG.find((s) => s.id === state.species) || SPECIES_CATALOG[0];
    document.getElementById("species-desc-box").textContent = isBlackRose
      ? `${t("roseBlackCode")} — ${t("roseBlackDesc")}`
      : `${getSpeciesCode(spObj)} — ${getSpeciesDesc(spObj)}`;

    const rcBox = document.getElementById("rose-color-box");
    if (rcBox) {
      rcBox.classList.toggle("visible", state.species === "rose");
      rcBox.querySelectorAll(".rose-color-btn").forEach((btn) => {
        btn.classList.toggle("selected", btn.dataset.roseColor === (state.roseColor === "black" ? "black" : "classic"));
      });
    }
    document.getElementById("bouquet-box").classList.toggle("visible", state.species === "bouquet_mix");
    syncHudMetadata();
  }

  function buildPaletteUI() {
    const grid = document.getElementById("palette-grid");
    const swatchMap = {
      botanical: ["#F9FAFC", "#F46878", "#7B8BFF", "#5FB065"],
      lavender_coral: ["#F9FAFC", "#B996FC", "#F98652", "#A3F024"]
    };
    grid.innerHTML = "";
    Object.values(PALETTES).forEach((pal, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-btn" + (pal.id === state.palette ? " selected" : "");
      btn.dataset.palette = pal.id;
      const dots = (swatchMap[pal.id] || []).map((c) => `<i style="background:${c}"></i>`).join("");
      btn.innerHTML = `<div class="swatches">${dots}</div><span>${pal.name}</span>`;
      btn.addEventListener("mouseenter", () => Soundscape.playHover());
      btn.addEventListener("click", () => {
        Soundscape.playTab(idx % 3);
        state.palette = pal.id;
        saveDraft();
        document.querySelectorAll(".palette-btn").forEach((b) =>
          b.classList.toggle("selected", b.dataset.palette === state.palette)
        );
        applyBodyModeClasses();
        syncHudMetadata();
        engine.setConfig({ palette: state.palette, replay: false });
      });
      grid.appendChild(btn);
    });
  }

  function syncFormFromState() {
    document.getElementById("in-salutation").value = state.salutation;
    document.getElementById("in-message").value = state.message;
    document.getElementById("in-sender").value = state.senderName;
    document.getElementById("in-yt-url").value = state.youtubeUrl;
    document.getElementById("in-yt-start").value = state.ytStart || "";
    document.getElementById("in-coords").value = state.coordinates;
    document.getElementById("in-timestamp").value = state.timestamp;
    document.getElementById("in-unlock-date").value = state.unlockDate;
    document.getElementById("in-passcode").value = state.passcode;
    updateYouTubeStatusHint();
  }

  function updateYouTubeStatusHint() {
    const hint = document.getElementById("yt-status-hint");
    if (state.youtubeId) hint.textContent = t("ytHintReady")(state.youtubeId, state.ytStart || 0);
    else if (state.youtubeUrl.trim()) hint.textContent = t("ytHintInvalid");
    else hint.textContent = t("ytHintEmpty");
  }

  function syncHudMetadata() {
    const spObj = SPECIES_CATALOG.find((s) => s.id === state.species) || SPECIES_CATALOG[0];
    const isBlackRose = state.species === "rose" && state.roseColor === "black";
    const localizedCode = isBlackRose ? t("roseBlackCode") : getSpeciesCode(spObj);
    document.getElementById("hud-species-code").textContent = localizedCode;
    document.getElementById("letter-species-chip").textContent = localizedCode;

    // Update top-left species indicator dot color dynamically to match chosen flower!
    const dotEl = document.getElementById("hud-species-dot");
    if (dotEl) {
      const targetSp = isBlackRose
        ? "black_rose"
        : state.species === "bouquet_mix"
          ? (state.bouquetItems[0] || "bouquet_mix")
          : state.species;
      const dotColor =
        targetSp === "black_rose"
          ? "#1A1922"
          : state.palette === "lavender_coral"
            ? (["tulip", "strelitzia", "hibiscus", "amancaes", "cantuta", "sunflower", "lily", "petunia"].includes(state.species) ? "#F98652" : "#B996FC")
            : (SPECIES_DOT_COLORS[targetSp] || "#F46878");
      dotEl.style.setProperty("--species-dot", dotColor);
    }

    const tel = document.getElementById("hud-telemetry");
    const bits = [];
    if (state.coordinates) bits.push(state.coordinates);
    if (state.timestamp) bits.push(state.timestamp);
    if (bits.length) {
      tel.textContent = bits.join(" · ");
      tel.style.display = "";
    } else {
      tel.style.display = "none";
    }

    const cleanSalutation = (state.salutation || "").replace(/[,.:!]+$/, "").trim();
    let teaserTitle = t("forDefault");
    if (cleanSalutation) {
      if (/^(para|for)\s+/i.test(cleanSalutation)) teaserTitle = cleanSalutation;
      else if (/^(mi amor|my love)$/i.test(cleanSalutation)) teaserTitle = t("forMyLove");
      else teaserTitle = `${t("forPrefix")} ${cleanSalutation}`;
    }
    document.getElementById("saved-title").textContent = teaserTitle;

    const lockBadges = [];
    if (state.youtubeId) lockBadges.push("♪ YT");
    if (state.passcode || state.passcodeHash) lockBadges.push("PIN");
    if (isTimeLocked()) lockBadges.push("LOCK");
    document.getElementById("saved-meta-text").textContent =
      t("savedMeta") + (lockBadges.length ? ` · ${lockBadges.join(" · ")}` : "");

    document.getElementById("letter-salutation").textContent = state.salutation || t("defaultSalutation");
    document.getElementById("letter-signature").textContent = state.senderName || t("defaultSender");

    const bodyEl = document.getElementById("letter-body");
    bodyEl.innerHTML = "";
    const paragraphs = (state.message || "")
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    (paragraphs.length ? paragraphs : [t("messagePh")]).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      bodyEl.appendChild(p);
    });

    const letterTel = document.getElementById("letter-telemetry");
    if (state.coordinates || state.timestamp) {
      const telCoords = document.getElementById("tel-coords");
      telCoords.textContent = state.coordinates ? `LOC // ${state.coordinates} ↗` : "";
      if (state.coordinates) telCoords.href = mapsUrl(state.coordinates);
      else telCoords.removeAttribute("href");
      document.getElementById("tel-time").textContent = state.timestamp ? `TIME // ${state.timestamp}` : "";
      letterTel.classList.add("visible");
    } else {
      letterTel.classList.remove("visible");
    }
  }

  // "40.4168° N, 3.7038° W" or "-12.04, -77.03" -> exact pin; anything else is searched as a place name
  function mapsUrl(coords) {
    const m = coords.match(/(-?\d+(?:\.\d+)?)\s*°?\s*([NS])?\s*[,;\s]\s*(-?\d+(?:\.\d+)?)\s*°?\s*([EWO])?/i);
    const query = m
      ? `${/s/i.test(m[2] || "") ? -Math.abs(m[1]) : m[1]},${/[wo]/i.test(m[4] || "") ? -Math.abs(m[3]) : m[3]}`
      : coords;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  /* ==========================================================================
     9. LOCKS & LETTER MODAL
     ========================================================================== */
  function isTimeLocked() {
    if (!state.unlockDate) return false;
    const target = new Date(state.unlockDate).getTime();
    return Number.isFinite(target) && target > Date.now();
  }

  function isPasscodeLocked() {
    const hasPin = Boolean((state.passcode && state.passcode.trim()) || state.passcodeHash);
    return hasPin && !passcodeUnlocked;
  }

  function formatCountdown(ms) {
    const sec = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(sec / 86400);
    const h = Math.floor((sec % 86400) / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return `T-MINUS ${pad(d)}D ${pad(h)}H ${pad(m)}M ${pad(s)}S`;
  }

  function openMessageFlow() {
    Soundscape.playEnterGarden();
    syncHudMetadata();
    document.body.classList.add("letter-open");
    elModalBackdrop.classList.add("open");
    elModalBackdrop.setAttribute("aria-hidden", "false");
    elSavedModule.classList.add("hidden-for-card");
    clearInterval(countdownTimer);

    const enforceLocks = isRecipientMode || previewAsRecipient;
    if (enforceLocks && isTimeLocked()) { showLockScreen("time"); return; }
    if (enforceLocks && isPasscodeLocked()) { showLockScreen("passcode"); return; }

    elLockView.classList.remove("active");
    elLetterView.classList.remove("hidden");
    document.body.classList.add("letter-seen");
    AudioController.triggerSyncOnOpen();
  }

  function showLockScreen(mode) {
    elLetterView.classList.add("hidden");
    elLockView.classList.add("active");
    const tag = document.getElementById("lock-tag");
    const title = document.getElementById("lock-title");
    const desc = document.getElementById("lock-desc");
    const cdBox = document.getElementById("countdown-box");
    const pinForm = document.getElementById("passcode-form");
    document.getElementById("lock-error").textContent = "";

    if (mode === "time") {
      tag.textContent = t("lockTimeTag");
      title.textContent = t("lockTimeTitle");
      desc.textContent = t("lockTimeDesc");
      cdBox.style.display = "block";
      pinForm.style.display = "none";
      const updateCd = () => {
        const diff = new Date(state.unlockDate).getTime() - Date.now();
        if (diff <= 0) { clearInterval(countdownTimer); openMessageFlow(); }
        else cdBox.textContent = formatCountdown(diff);
      };
      updateCd();
      countdownTimer = setInterval(updateCd, 1000);
    } else {
      tag.textContent = t("lockPinTag");
      title.textContent = t("lockPinTitle");
      desc.textContent = t("lockPinDesc");
      cdBox.style.display = "none";
      pinForm.style.display = "flex";
      const pinInput = document.getElementById("in-unlock-pin");
      pinInput.value = "";
      setTimeout(() => pinInput.focus(), 80);
    }
  }

  function closeMessageFlow(silent = false) {
    if (!silent && elModalBackdrop.classList.contains("open")) Soundscape.playClose();
    clearInterval(countdownTimer);
    document.body.classList.remove("letter-open");
    elModalBackdrop.classList.remove("open");
    elModalBackdrop.setAttribute("aria-hidden", "true");
    elSavedModule.classList.remove("hidden-for-card");
  }

  /* ==========================================================================
     10. INSTAGRAM STORY / FEED EXPORTER
     ========================================================================== */
  const elIGBackdrop = document.getElementById("ig-backdrop");
  const elIGPreview = document.getElementById("ig-preview-canvas");
  let igFormat = "story";
  let igRecording = false;
  let pendingVideo = null; // iPhone: finished video waiting for a tap to open the save sheet

  function getIGDimensions(highRes = true, fmt = igFormat) {
    if (fmt === "feed") return highRes ? { w: 1080, h: 1350 } : { w: 720, h: 900 };
    return highRes ? { w: 1080, h: 1920 } : { w: 720, h: 1280 };
  }

  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const IS_ANDROID = /Android/i.test(navigator.userAgent);
  const fileSpecies = () => (state.species === "rose" && state.roseColor === "black" ? "black-rose" : state.species);
  const canShareFile = (file) => Boolean(navigator.canShare && navigator.share && navigator.canShare({ files: [file] }));

  // Synchronous PNG so navigator.share still runs inside the tap (iOS drops the gesture across awaits)
  function canvasToPngFile(canvas, name) {
    const bin = atob(canvas.toDataURL("image/png").split(",")[1]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new File([bytes], name, { type: "image/png" });
  }

  function downloadFile(file) {
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  // Websites cannot write to the photo gallery directly: on iPhone the share sheet's "Save Image/Video"
  // puts it in Photos; on Android a download lands in the gallery's Download album.
  function saveToGallery(file, desktopToast) {
    if (IS_IOS && canShareFile(file)) {
      showToast(t("toastPickSave"));
      navigator.share({ files: [file] }).catch((e) => { if (e && e.name !== "AbortError") downloadFile(file); });
      return;
    }
    downloadFile(file);
    showToast(IS_ANDROID ? t("toastGallery") : desktopToast);
  }

  function renderIGCanvas(fmt) {
    const { w, h } = getIGDimensions(true, fmt);
    const out = document.createElement("canvas");
    out.width = w;
    out.height = h;
    engine.renderIGFrame(out, {
      lang: currentLang,
      species: state.species,
      roseColor: state.roseColor,
      bouquetItems: state.bouquetItems,
      palette: state.palette,
      elapsed: 5.0,
      includeQuote: document.getElementById("chk-ig-quote").checked,
      salutation: state.salutation,
      message: state.message,
      senderName: state.senderName
    });
    return out;
  }

  // Instagram has no web upload API: the share sheet hands the 9:16 image to the Instagram app (then "Your story")
  function shareToIGStory() {
    Soundscape.playClick();
    const file = canvasToPngFile(renderIGCanvas("story"), `gardencode-${fileSpecies()}-story.png`);
    if (canShareFile(file)) {
      showToast(t("toastIgPick"));
      navigator.share({ files: [file] }).catch(() => {});
      return;
    }
    downloadFile(file);
    showToast(t("toastIgDesktop"));
  }

  function refreshIGPreview() {
    const dim = igFormat === "feed" ? { w: 540, h: 675 } : { w: 540, h: 960 };
    elIGPreview.width = dim.w;
    elIGPreview.height = dim.h;
    engine.renderIGFrame(elIGPreview, {
      lang: currentLang,
      species: state.species,
      roseColor: state.roseColor,
      bouquetItems: state.bouquetItems,
      palette: state.palette,
      elapsed: 5.0,
      includeQuote: document.getElementById("chk-ig-quote").checked,
      salutation: state.salutation,
      message: state.message,
      senderName: state.senderName
    });
  }

  function openIGModal() {
    Soundscape.playClick();
    elIGBackdrop.classList.add("open");
    elIGBackdrop.setAttribute("aria-hidden", "false");
    refreshIGPreview();
  }

  function closeIGModal(silent = false) {
    if (igRecording) return;
    if (!silent && elIGBackdrop.classList.contains("open")) Soundscape.playClose();
    elIGBackdrop.classList.remove("open");
    elIGBackdrop.setAttribute("aria-hidden", "true");
  }

  function downloadIGImage() {
    Soundscape.playClick();
    saveToGallery(canvasToPngFile(renderIGCanvas(igFormat), `gardencode-${fileSpecies()}-${igFormat}.png`), t("toastPng"));
  }

  /* Maximum-quality text-free mobile wallpaper (1440x3120, only very subtle isotype at bottom) */
  function downloadWallpaperHD() {
    Soundscape.playClick();
    const out = document.createElement("canvas");
    out.width = 1440;
    out.height = 3120;
    engine.renderWallpaperFrame(out, {
      species: state.species,
      roseColor: state.roseColor,
      bouquetItems: state.bouquetItems,
      palette: state.palette
    });
    saveToGallery(canvasToPngFile(out, `gardencode-wallpaper-${fileSpecies()}-hd.png`), t("toastWallpaper"));
  }

  function downloadIGVideo() {
    if (igRecording) return;
    Soundscape.playClick();
    if (pendingVideo) {
      const file = pendingVideo;
      pendingVideo = null;
      document.getElementById("btn-dl-video").textContent = t("igVideo");
      saveToGallery(file, t("toastVid")(file.name.split(".").pop().toUpperCase()));
      return;
    }
    if (typeof MediaRecorder === "undefined") { showToast(t("toastNoRec")); return; }

    const mimeCandidates = [
      "video/mp4;codecs=avc1.42E01E",
      "video/mp4",
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm"
    ];
    const chosenMime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || "";
    const ext = chosenMime.includes("mp4") ? "mp4" : "webm";

    const { w, h } = getIGDimensions(false);
    const recCanvas = document.createElement("canvas");
    recCanvas.width = w;
    recCanvas.height = h;

    const stream = recCanvas.captureStream(30);
    const chunks = [];
    const recorder = new MediaRecorder(
      stream,
      chosenMime ? { mimeType: chosenMime, videoBitsPerSecond: 4_500_000 } : undefined
    );
    recorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };

    const progWrap = document.getElementById("ig-progress");
    const progLabel = document.getElementById("ig-progress-label");
    const progFill = document.getElementById("ig-progress-fill");
    const btnVid = document.getElementById("btn-dl-video");

    igRecording = true;
    btnVid.disabled = true;
    progWrap.classList.add("visible");

    recorder.onstop = () => {
      const type = (chosenMime || "video/webm").split(";")[0];
      const file = new File(chunks, `gardencode-${fileSpecies()}-${igFormat}.${ext}`, { type });
      igRecording = false;
      btnVid.disabled = false;
      progWrap.classList.remove("visible");
      progFill.style.width = "0%";
      if (IS_IOS && canShareFile(file)) {
        // The 5 s recording used up the tap, and iOS only opens the save sheet from a fresh one
        pendingVideo = file;
        btnVid.textContent = t("igSaveVideo");
        showToast(t("toastVideoReady"));
      } else {
        saveToGallery(file, t("toastVid")(ext.toUpperCase()));
      }
    };

    const durationSec = 5.0;
    const startMs = performance.now();
    const includeQuote = document.getElementById("chk-ig-quote").checked;
    recorder.start(200);

    function stepRec(now) {
      const sec = (now - startMs) / 1000;
      const pct = Math.min(100, Math.round((sec / durationSec) * 100));
      progLabel.textContent = `${t("igRecording")} ${pct}%`;
      progFill.style.width = `${pct}%`;

      engine.renderIGFrame(recCanvas, {
        lang: currentLang,
        species: state.species,
        roseColor: state.roseColor,
        bouquetItems: state.bouquetItems,
        palette: state.palette,
        elapsed: sec,
        includeQuote,
        salutation: state.salutation,
        message: state.message,
        senderName: state.senderName
      });

      if (sec < durationSec) requestAnimationFrame(stepRec);
      else recorder.stop();
    }
    requestAnimationFrame(stepRec);
  }

  /* ==========================================================================
     11. WIRE ALL EVENTS & PLEASANT TACTILE AUDIO FEEDBACK
     ========================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2700);
  }

  const shortUrlCache = new Map();

  function generateShareUrl() {
    const compressed = packStateToParam(state);
    const base = window.location.origin && window.location.origin !== "null"
      ? `${window.location.origin}/`
      : window.location.href.split("?")[0].split("#")[0];
    return `${base}?b=${compressed}`;
  }

  async function generateShortShareUrl() {
    const compressed = packStateToParam(state);
    const fallbackUrl = generateShareUrl();
    if (shortUrlCache.has(compressed)) {
      return shortUrlCache.get(compressed);
    }
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
      return fallbackUrl;
    }
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ b: compressed }),
        signal: controller.signal
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.shortUrl === "string" && /^https?:\/\//i.test(data.shortUrl)) {
          if (data.mode !== "direct") shortUrlCache.set(compressed, data.shortUrl);
          return data.shortUrl;
        }
      }
    } catch (_) {}
    return fallbackUrl;
  }

  function spawnClickRipple(x, y) {
    const r = document.createElement("span");
    r.className = "click-ripple";
    r.style.left = `${x}px`;
    r.style.top = `${y}px`;
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 740);
  }

  function replayFocusBloom() {
    Soundscape.playEnterGarden();
    closeMessageFlow(true);
    elBloomStatus.classList.remove("done");
    elSavedModule.classList.remove("visible");
    engine.replayBloom();
  }

  function bindUI() {
    // Global gentle hover sound on all tactile buttons
    document.addEventListener("pointerenter", (e) => {
      if (e.target instanceof Element && e.target.closest("button")) {
        Soundscape.playHover();
      }
    }, true);

    // Whisper-soft mouse breeze droplets as cursor moves across canvas
    canvas.addEventListener("pointermove", (e) => {
      Soundscape.playMouseBreeze(e.clientX, e.clientY, window.innerWidth, window.innerHeight);
    });

    // True Multi-Touch support: tapping with 2+ fingers at once triggers simultaneous ripples & chords!
    let lastTouchTapMs = 0;
    canvas.addEventListener("touchstart", (e) => {
      Soundscape._ensureCtx();
      lastTouchTapMs = performance.now();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const tc = e.changedTouches[i];
        spawnClickRipple(tc.clientX, tc.clientY);
        Soundscape.playGardenTap(
          tc.clientX / Math.max(1, window.innerWidth),
          tc.clientY / Math.max(1, window.innerHeight)
        );
      }
    }, { passive: true });

    canvas.addEventListener("touchmove", (e) => {
      if (e.touches.length > 0) {
        const tc = e.touches[0];
        Soundscape.playMouseBreeze(tc.clientX, tc.clientY, window.innerWidth, window.innerHeight);
      }
    }, { passive: true });

    // Click anywhere on canvas -> tactile ripple + kalimba water-droplet chord
    canvas.addEventListener("click", (e) => {
      if (performance.now() - lastTouchTapMs < 450) return;
      spawnClickRipple(e.clientX, e.clientY);
      Soundscape.playGardenTap(
        e.clientX / Math.max(1, window.innerWidth),
        e.clientY / Math.max(1, window.innerHeight)
      );
    });

    // Language switcher ES / EN
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        Soundscape.playClick();
        applyLanguage(btn.dataset.lang, { userSwitched: true });
      });
    });

    // Subtle Soundscape toggle
    document.getElementById("btn-soundscape").addEventListener("click", () => Soundscape.toggle());

    // Landing "Cultivar detalle →" -> smooth close-up zoom into 01 Flora!
    document.getElementById("btn-enter-garden").addEventListener("click", (e) => {
      spawnClickRipple(e.clientX || window.innerWidth * 0.5, e.clientY || window.innerHeight * 0.5);
      enterStudioCloseUp();
    });

    // Top-left `gardencode` lockup
    document.getElementById("btn-brand-home").addEventListener("click", () => {
      // From a gift, the logo leads to a clean Gardencode home (nothing of the sender is kept)
      if (isRecipientMode) { window.location.href = "/"; return; }
      if (!onLanding) returnToGardenLanding();
      else {
        Soundscape.playGardenTap(0.5, 0.4);
        engine.spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.5, 18);
      }
    });

    // Rose color selector (Classic rose vs Black rose)
    document.querySelectorAll(".rose-color-btn").forEach((btn, idx) => {
      btn.addEventListener("mouseenter", () => Soundscape.playHover());
      btn.addEventListener("click", () => {
        Soundscape.playTab(idx % 3);
        state.roseColor = btn.dataset.roseColor === "black" ? "black" : "classic";
        saveDraft();
        syncSpeciesSelection();
        engine.setConfig({ roseColor: state.roseColor, replay: false });
      });
    });

    // Studio tabs
    document.querySelectorAll(".tab-btn").forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        Soundscape.playTab(idx);
        activateStudioTab(btn.dataset.tab);
      });
    });

    // Form inputs
    document.getElementById("in-salutation").addEventListener("input", (e) => {
      state.salutation = e.target.value; saveDraft(); syncHudMetadata();
    });
    document.getElementById("in-message").addEventListener("input", (e) => {
      state.message = e.target.value; saveDraft(); syncHudMetadata();
    });
    document.getElementById("in-sender").addEventListener("input", (e) => {
      state.senderName = e.target.value; saveDraft(); syncHudMetadata();
    });
    document.getElementById("in-yt-url").addEventListener("input", (e) => {
      state.youtubeUrl = e.target.value;
      const parsed = parseYouTubeInput(state.youtubeUrl);
      state.youtubeId = parsed.id;
      if (parsed.start !== null) {
        state.ytStart = parsed.start;
        document.getElementById("in-yt-start").value = parsed.start;
      }
      saveDraft();
      updateYouTubeStatusHint();
      syncHudMetadata();
      AudioController.prepareVideo(state.youtubeId, state.ytStart);
    });
    document.getElementById("in-yt-start").addEventListener("input", (e) => {
      state.ytStart = Math.max(0, parseInt(e.target.value, 10) || 0);
      saveDraft();
      updateYouTubeStatusHint();
    });
    document.getElementById("btn-test-yt").addEventListener("click", () => {
      Soundscape.playClick();
      if (!state.youtubeId) { showToast(t("toastYtNeedUrl")); return; }
      AudioController.playYouTubeNow({ showDock: true });
    });
    document.getElementById("btn-minimize-yt").addEventListener("click", () => {
      Soundscape.playClose();
      AudioController.minimizeDock();
    });

    document.getElementById("in-coords").addEventListener("input", (e) => {
      state.coordinates = e.target.value.trim(); saveDraft(); syncHudMetadata();
    });
    document.getElementById("in-timestamp").addEventListener("input", (e) => {
      state.timestamp = e.target.value.trim(); saveDraft(); syncHudMetadata();
    });
    document.getElementById("in-unlock-date").addEventListener("input", (e) => {
      state.unlockDate = e.target.value; saveDraft(); syncHudMetadata();
    });
    document.getElementById("in-passcode").addEventListener("input", (e) => {
      state.passcode = e.target.value.trim(); passcodeUnlocked = false; saveDraft(); syncHudMetadata();
    });

    document.getElementById("btn-geo").addEventListener("click", () => {
      Soundscape.playClick();
      if (!navigator.geolocation) { showToast(t("toastGeoErr")); return; }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude, lon = pos.coords.longitude;
          const formatted = `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? "N" : "S"}, ${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? "E" : "W"}`;
          state.coordinates = formatted;
          document.getElementById("in-coords").value = formatted;
          saveDraft(); syncHudMetadata();
          showToast(t("toastGeoOk"));
        },
        () => showToast(t("toastGeoErr"))
      );
    });

    // Studio toggle & close
    document.getElementById("btn-toggle-studio").addEventListener("click", () => {
      drawerOpen = !drawerOpen;
      if (drawerOpen) Soundscape.playClick(); else Soundscape.playClose();
      applyBodyModeClasses();
    });
    document.getElementById("btn-close-studio").addEventListener("click", () => {
      Soundscape.playClose();
      drawerOpen = false;
      applyBodyModeClasses();
    });

    // Replay bloom (HUD + inside opened letter modal!)
    document.getElementById("btn-replay").addEventListener("click", replayFocusBloom);
    document.getElementById("btn-modal-replay").addEventListener("click", replayFocusBloom);

    // YouTube equalizer toggle buttons + minimalist volume sliders
    document.querySelectorAll(".audio-toggle-mini").forEach((b) =>
      b.addEventListener("click", () => { Soundscape.playClick(); AudioController.togglePlayPause(); })
    );
    document.querySelectorAll(".vol-slider").forEach((slider) => {
      slider.addEventListener("input", (e) => {
        AudioController.setVolume(e.target.value);
      });
    });

    // Letter modal open/close
    document.getElementById("saved-pill").addEventListener("click", openMessageFlow);
    document.getElementById("saved-pill").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openMessageFlow(); }
    });
    document.getElementById("btn-close-modal").addEventListener("click", () => closeMessageFlow(false));
    document.getElementById("btn-admire-flower").addEventListener("click", () => closeMessageFlow(false));
    elModalBackdrop.addEventListener("click", (e) => { if (e.target === elModalBackdrop) closeMessageFlow(false); });

    // Passcode submit (supports hashed `ph` and legacy plain `pc`)
    let pinFails = 0;
    let pinBlockedUntil = 0;
    document.getElementById("passcode-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const elError = document.getElementById("lock-error");
      if (Date.now() < pinBlockedUntil) {
        elError.textContent = t("lockPinWait");
        return;
      }
      const entered = document.getElementById("in-unlock-pin").value.trim();
      const matchesHash = state.passcodeHash && hashPasscode(entered) === state.passcodeHash;
      const matchesPlain = state.passcode && entered.toLowerCase() === state.passcode.trim().toLowerCase();
      const letter = matchesHash && state.sealedLetter ? unsealLetter(state.sealedLetter, entered.toLowerCase()) : null;
      if ((matchesHash || matchesPlain) && (!state.sealedLetter || letter)) {
        if (letter) {
          state.message = typeof letter.m === "string" ? letter.m.slice(0, 3500) : "";
          state.senderName = typeof letter.f === "string" ? letter.f.slice(0, 120) : "";
        }
        pinFails = 0;
        passcodeUnlocked = true;
        openMessageFlow();
      } else {
        Soundscape.playClose();
        document.getElementById("in-unlock-pin").value = "";
        // Slow down guessing: after 5 wrong tries, pause 30 s
        if (++pinFails >= 5) {
          pinFails = 0;
          pinBlockedUntil = Date.now() + 30000;
          elError.textContent = t("lockPinWait");
        } else {
          elError.textContent = t("lockPinWrong");
        }
      }
    });

    // IG Story Export (only in Studio bottom footer + Letter modal — NO duplicate in top bar!)
    ["btn-studio-ig", "btn-modal-ig"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", openIGModal);
    });
    document.getElementById("btn-close-ig").addEventListener("click", () => closeIGModal(false));
    elIGBackdrop.addEventListener("click", (e) => { if (e.target === elIGBackdrop) closeIGModal(false); });
    document.querySelectorAll(".ig-fmt-btn").forEach((b) => {
      b.addEventListener("click", () => {
        Soundscape.playClick();
        igFormat = b.dataset.fmt;
        document.querySelectorAll(".ig-fmt-btn").forEach((x) => x.classList.toggle("selected", x === b));
        refreshIGPreview();
      });
    });
    document.getElementById("chk-ig-quote").addEventListener("change", () => { Soundscape.playClick(); refreshIGPreview(); });
    document.getElementById("btn-share-story").addEventListener("click", shareToIGStory);
    document.getElementById("btn-dl-png").addEventListener("click", downloadIGImage);
    document.getElementById("btn-dl-video").addEventListener("click", downloadIGVideo);
    document.getElementById("btn-dl-wallpaper").addEventListener("click", downloadWallpaperHD);

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (elIGBackdrop.classList.contains("open")) closeIGModal(false);
        else if (elModalBackdrop.classList.contains("open")) closeMessageFlow(false);
      }
    });

    // Generate shortened share URL (uses /api/shorten with graceful fallback)
    document.getElementById("btn-generate-link").addEventListener("click", async () => {
      Soundscape.playClick();
      if (!state.message.trim()) { showToast(t("toastWriteFirst")); return; }

      const btnGen = document.getElementById("btn-generate-link");
      const outBar = document.getElementById("link-output-bar");
      const outInput = document.getElementById("out-share-url");

      // The song being tested stops once the gift is sealed into a link
      AudioController.stopYouTube();
      AudioController.minimizeDock();
      AudioController.updateUI();
      btnGen.disabled = true;
      btnGen.textContent = t("shorteningLink");

      const urlPromise = generateShortShareUrl();
      let copiedViaItem = false;

      // Preserve iOS Safari user-gesture clipboard access across async fetch
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard && navigator.clipboard.write) {
        try {
          const item = new ClipboardItem({
            "text/plain": urlPromise.then((u) => new Blob([u], { type: "text/plain" }))
          });
          await navigator.clipboard.write([item]);
          copiedViaItem = true;
        } catch (_) {}
      }

      const url = await urlPromise;
      btnGen.disabled = false;
      btnGen.textContent = t("createLink");

      outInput.value = url;
      outBar.classList.add("visible");

      if (copiedViaItem) {
        showToast(t("toastCopied"));
      } else {
        try {
          await navigator.clipboard.writeText(url);
          showToast(t("toastCopied"));
        } catch (_) {
          outInput.select();
          showToast(t("toastReady"));
        }
      }
    });
    document.getElementById("btn-copy-out").addEventListener("click", async () => {
      Soundscape.playClick();
      const outInput = document.getElementById("out-share-url");
      if (!outInput.value) return;
      try { await navigator.clipboard.writeText(outInput.value); showToast(t("toastCopied")); }
      catch (_) { outInput.select(); }
    });

    // Preview Recipient Mode
    document.getElementById("btn-preview-recipient").addEventListener("click", () => {
      Soundscape.playEnterGarden();
      previewAsRecipient = true;
      passcodeUnlocked = false;
      AudioController.syncedOnce = false;
      document.body.classList.remove("letter-seen");
      closeMessageFlow(true);
      applyBodyModeClasses();
      elBloomStatus.classList.remove("done");
      elSavedModule.classList.remove("visible");
      engine.setViewMode("focus", { replay: true });
      AudioController.startForRecipient();
    });
    document.getElementById("btn-exit-preview").addEventListener("click", () => {
      Soundscape.playClose();
      previewAsRecipient = false;
      AudioController.setVolume(STUDIO_VOLUME);
      closeMessageFlow(true);
      applyBodyModeClasses();
    });
  }

  /* ==========================================================================
     12. BOOTSTRAP
     ========================================================================== */
  if (urlParams.get("ogpreview") === "1") {
    document.body.innerHTML = '<canvas id="og-out" width="1200" height="630" style="display:block;width:1200px;height:630px;margin:0;"></canvas>';
    const ogC = document.getElementById("og-out");
    const renderOG = () => engine.renderOGGiftCard(ogC);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(renderOG);
    else setTimeout(renderOG, 300);
    return;
  }

  buildPaletteUI();
  syncFormFromState();
  applyLanguage(currentLang);
  applyBodyModeClasses();
  window.addEventListener("resize", applyBodyModeClasses);
  bindUI();
  if (isRecipientMode) AudioController.startForRecipient();
  else if (state.youtubeId && !onLanding) AudioController.prepareVideo(state.youtubeId, state.ytStart);
  AudioController.updateUI();
})();
