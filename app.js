(() => {
  const I18N = {
    en: {
      navPreview: 'Hear it live',
      navScreens: 'Interface',
      navPricing: 'Free vs Pro',
      navEngineering: 'Engineering',
      navFaq: 'FAQ',
      navCta: 'Get Free',
      heroBadge: 'Windows 10 & 11 · 2.9 MB · 100% Offline',
      heroTitle: 'Binaural beats, isochronic tones, and colored noise. Synthesized live.',
      heroSub:
        'A minimalist Windows focus audio synthesizer built in Rust. No looped MP3s, no YouTube ads, no accounts, and no monthly subscriptions—free forever for daily sessions.',
      heroPrimaryCta: 'Download Free on Microsoft Store',
      heroSecondaryCta: 'Try Live Audio Preview',
      metaFree: 'Free forever core',
      metaOffline: 'Zero ads or tracking',
      copy: 'Copy',
      copied: 'Copied',
      previewKicker: 'LIVE BROWSER SYNTHESIS',
      previewTitle: 'Hear Resona before you install',
      previewDesc:
        'Click any mode below to synthesize clean audio live in your browser—no audio files or MP3 loops. Use headphones for Binaural, or laptop speakers for Isochronic and Brown noise.',
      synthIdle: 'Paused · Select a preset to listen',
      synthPlaying: (name) => `Playing live · ${name}`,
      volumeLabel: 'Volume',
      stopBtn: 'Stop',
      preset1Name: 'BETA · Isochronic (15 Hz)',
      preset1Note: 'Smooth rhythmic pulse · works on speakers',
      preset2Name: 'ALPHA · Binaural (10 Hz)',
      preset2Note: '200 Hz L / 210 Hz R · use headphones',
      preset3Name: 'Brown Noise',
      preset3Note: 'Deep, warm real-time ambient masking',
      preset4Name: 'Focus Mix · Beta + Pink',
      preset4Note: 'Isochronic Beta layered with soft pink noise',
      synthFoot:
        'Browser preview runs on Web Audio API. The native Windows app synthesizes on a dedicated Rust + WASAPI engine with zero browser overhead.',
      screensKicker: 'INTERFACE',
      screensTitle: 'Monochrome calm, built to stay out of your way',
      screensDesc:
        'Start a session in one click, collapse controls when you focus, or minimize cleanly to the Windows System Tray.',
      tabControls: 'Cycle Controls',
      tabMain: 'Main Sequencer',
      tabRoutines: 'Routines',
      tabSettings: 'Settings & Sleep Timer',
      whyKicker: 'WHY RESONA',
      whyTitle: 'Engineered for unbroken focus',
      pillar1Title: 'Click-free transitions, never looped MP3s',
      pillar1Body:
        'Every tone and colored noise layer is generated sample by sample in Rust with smooth f64 frequency and gain ramps—zero sudden jumps or audible clicks.',
      pillar2Title: 'Binaural + Isochronic, tuned for Bluetooth',
      pillar2Body:
        'Switch live between Binaural beats for stereo headphones and Isochronic tones for laptop speakers or one earbud. Native WASAPI Push prevents Bluetooth crackles.',
      pillar3Title: '2.9 MB MSIX, 100% offline forever',
      pillar3Body:
        'No login wall, no cloud telemetry, no ads, and no 300 MB Electron footprint. Your routines and focus stats stay purely on your own PC.',
      pricingKicker: 'HONEST PRICING',
      pricingTitle: 'Free forever for daily focus. Optional one-time Pro.',
      pricingDesc:
        'No monthly subscriptions, no trial countdowns, and no session time caps. Keep using the core app free forever, or unlock Pro once and own it permanently.',
      freePlanName: 'Resona Free',
      freePlanPrice: '$0 · Forever',
      freePlanSub: 'Complete real-time audio quality with zero ads and unlimited listening time.',
      freeItem1: 'Full 48 kHz Rust DSP + native Windows WASAPI engine',
      freeItem2: 'Both Binaural Beats and Isochronic Tones (live toggle)',
      freeItem3: 'All 5 brainwave bands (Delta, Theta, Alpha, Beta, Gamma)',
      freeItem4: 'White, Pink, and Brown noise with independent volume',
      freeItem5: 'Unlimited durations (incl. Indefinite), sleep timer & System Tray',
      freeItem6: '4 built-in routines (incl. Pomodoro demo) + editable 1-cycle sessions',
      freeCta: 'Download Free on Microsoft Store',
      proPlanPrice: '$4.99 · One-time',
      proPlanSub:
        'Introductory launch price (no recurring fees). Unlocked directly inside the app via Microsoft Store.',
      proItem1: 'Everything in Free, forever offline after purchase',
      proItem2: 'Unlimited custom routines & multi-cycle sequencer (add, edit, reorder)',
      proItem3: 'Gradual stage transition ramps (30 s, 1 min, or 2 min glides)',
      proItem4: 'Custom beat/pulse Hz (0.5–60 Hz) with auto brainwave band detection',
      proItem5: 'Musical presets (432 Hz, C4, A4…) & custom carrier Hz + Blue & Violet noise',
      proItem6: 'Local JSON routine backup/import & focus history (Today / 7 days / Streak)',
      proCta: 'Install Free & Upgrade Inside App',
      engKicker: 'UNDER THE HOOD',
      engTitle: 'Curious how a 2.9 MB Rust audio app avoids Bluetooth crackles?',
      engDesc:
        'Read the technical breakdown: replacing cpal with native WASAPI Push, diagnosing Windows Bluetooth SBC subband starvation on pure sine waves, f64 DSP ramp precision, and deadlock-free StoreContext IAP in Tauri v2.',
      engBtn: 'Read Engineering Notes',
      faqTitle: 'Common questions',
      faq1Q: 'Do I need headphones to use Resona?',
      faq1A:
        'Only for Binaural Beats (which send slightly different frequencies to each ear). Isochronic Tones and all Colored Noise layers work directly on laptop speakers, desktop monitors, or a single earbud—and you can switch modes live while playing.',
      faq2Q: 'Is Resona Pro a subscription?',
      faq2A:
        'No. Resona Pro is a single one-time purchase handled securely by the Microsoft Store. There are no recurring monthly or yearly charges, and your license stays cached locally on Windows for 100% offline use.',
      faq3Q: 'Does Resona require an internet connection or account?',
      faq3A:
        'Never during use. Once installed from the Microsoft Store, Resona works 100% offline with zero accounts, zero cloud sync, and zero telemetry.',
      faq4Q: 'Is Resona a medical device?',
      faq4A:
        'No. Resona is an acoustic focus, study, and relaxation sound synthesizer, not a medical or therapeutic device. Keep volume at a comfortable level and avoid relaxation waves while driving or operating machinery.',
      footerPrivacy: 'Privacy Policy',
    },
    es: {
      navPreview: 'Escúchalo en vivo',
      navScreens: 'Interfaz',
      navPricing: 'Gratis vs Pro',
      navEngineering: 'Ingeniería',
      navFaq: 'Preguntas',
      navCta: 'Descargar gratis',
      heroBadge: 'Windows 10 y 11 · 2.9 MB · 100 % Offline',
      heroTitle: 'Ondas binaurales, tonos isocrónicos y ruido de color. Sintetizados en vivo.',
      heroSub:
        'Un sintetizador minimalista de audio en Rust para concentración y estudio en Windows. Sin MP3 en bucle, sin anuncios de YouTube, sin cuentas ni suscripciones: gratis para siempre.',
      heroPrimaryCta: 'Descargar gratis en Microsoft Store',
      heroSecondaryCta: 'Probar audio en vivo aquí',
      metaFree: 'Núcleo gratis para siempre',
      metaOffline: 'Sin anuncios ni rastreo',
      copy: 'Copiar',
      copied: 'Copiado',
      previewKicker: 'SÍNTESIS EN VIVO EN EL NAVEGADOR',
      previewTitle: 'Escucha Resona antes de instalar',
      previewDesc:
        'Haz clic en cualquier preset para sintetizar audio limpio en tiempo real (sin archivos MP3). Usa auriculares para Binaural, o parlantes para Isocrónico y Ruido Marrón.',
      synthIdle: 'Pausado · Elige un preset para escuchar',
      synthPlaying: (name) => `Sonando en vivo · ${name}`,
      volumeLabel: 'Volumen',
      stopBtn: 'Detener',
      preset1Name: 'BETA · Isocrónico (15 Hz)',
      preset1Note: 'Pulso rítmico suave · funciona en parlantes',
      preset2Name: 'ALPHA · Binaural (10 Hz)',
      preset2Note: '200 Hz I / 210 Hz D · usa auriculares',
      preset3Name: 'Ruido Marrón',
      preset3Note: 'Enmascaramiento grave y cálido en vivo',
      preset4Name: 'Mezcla Estudio · Beta + Rosa',
      preset4Note: 'Beta isocrónico mezclado con ruido rosa suave',
      synthFoot:
        'Esta vista previa usa Web Audio API en tu navegador. La app nativa de Windows corre en un motor dedicado en Rust + WASAPI sin consumo de navegador.',
      screensKicker: 'INTERFAZ',
      screensTitle: 'Minimalismo monocromático que no te distrae',
      screensDesc:
        'Inicia tu sesión en un clic, minimiza controles mientras trabajas o déjala sonando en la bandeja del sistema de Windows.',
      tabControls: 'Controles de ciclo',
      tabMain: 'Secuenciador',
      tabRoutines: 'Rutinas',
      tabSettings: 'Ajustes y apagado',
      whyKicker: 'POR QUÉ RESONA',
      whyTitle: 'Diseñada para concentración sin interrupciones',
      pillar1Title: 'Transiciones sin clics, nunca MP3 en bucle',
      pillar1Body:
        'Cada tono y capa de ruido se genera muestra a muestra en Rust con rampas f64 suaves en frecuencia y volumen: cero cortes bruscos ni chasquidos.',
      pillar2Title: 'Binaural + Isocrónico, optimizado para Bluetooth',
      pillar2Body:
        'Cambia en vivo entre ondas Binaurales para auriculares y tonos Isocrónicos para parlantes o un solo audífono. Salida nativa WASAPI Push pensada para Bluetooth.',
      pillar3Title: '2.9 MB MSIX, 100 % offline para siempre',
      pillar3Body:
        'Sin cuentas, sin nube, sin anuncios y sin 300 MB de Electron. Tus rutinas y estadísticas se quedan exclusivamente en tu PC.',
      pricingKicker: 'PRECIO TRANSPARENTE',
      pricingTitle: 'Gratis para siempre para uso diario. Pro opcional de pago único.',
      pricingDesc:
        'Sin suscripciones mensuales, sin vencimientos ni límites de tiempo por sesión. Usa el núcleo gratis para siempre o desbloquea Pro una sola vez.',
      freePlanName: 'Resona Gratis',
      freePlanPrice: '$0 · Para siempre',
      freePlanSub: 'Calidad de audio completa en tiempo real, sin anuncios y sin tope de duración.',
      freeItem1: 'Motor completo Rust DSP a 48 kHz + Windows WASAPI nativo',
      freeItem2: 'Modos Binaural e Isocrónico con cambio en vivo',
      freeItem3: 'Las 5 bandas cerebrales (Delta, Theta, Alpha, Beta, Gamma)',
      freeItem4: 'Ruido Blanco, Rosa y Marrón con volumen independiente',
      freeItem5: 'Duración sin límite (∞), temporizador de apagado y bandeja del sistema',
      freeItem6: '4 rutinas base (incl. demo Pomodoro) + sesiones de 1 ciclo editables',
      freeCta: 'Descargar gratis en Microsoft Store',
      proPlanPrice: '$4.99 · Pago único',
      proPlanSub:
        'Precio introductorio de lanzamiento (sin cobros recurrentes). Se desbloquea directo dentro de la app vía Microsoft Store.',
      proItem1: 'Todo lo incluido en Gratis, 100 % offline tras la compra',
      proItem2: 'Rutinas personalizadas ilimitadas y secuenciador multi-ciclo (añadir, editar, reordenar)',
      proItem3: 'Rampas graduales entre ciclos (deslizamiento de 30 s, 1 min o 2 min)',
      proItem4: 'Pulso personalizado (0.5–60 Hz) con detección automática de banda cerebral',
      proItem5: 'Notas musicales (432 Hz, C4, A4…) y portadora manual + ruido Azul y Violeta',
      proItem6: 'Respaldo/importación JSON local e historial de foco (Hoy / 7 días / Racha)',
      proCta: 'Instalar gratis y mejorar dentro de la app',
      engKicker: 'BAJO EL CAPÓ',
      engTitle: '¿Cómo logra una app Rust de 2.9 MB audio sin chasquidos en Bluetooth?',
      engDesc:
        'Lee las notas técnicas completas: por qué reemplacé cpal por WASAPI Push nativo, el bug de subbandas SBC en Bluetooth, precisión f64 en rampas de 2 min e IAP StoreContext en Tauri v2.',
      engBtn: 'Leer notas técnicas',
      faqTitle: 'Preguntas frecuentes',
      faq1Q: '¿Necesito auriculares para usar Resona?',
      faq1A:
        'Solo para ondas Binaurales (que envían frecuencias distintas a cada oído). Los tonos Isocrónicos y todos los ruidos de color funcionan directo en parlantes o con un solo audífono, y puedes cambiar de modo en vivo.',
      faq2Q: '¿Resona Pro es una suscripción?',
      faq2A:
        'No. Resona Pro es un único pago gestionado por Microsoft Store, sin cobros mensuales ni anuales. Windows guarda la licencia en caché local para que siga funcionando 100 % offline.',
      faq3Q: '¿Requiere internet o crear una cuenta?',
      faq3A:
        'Nunca durante el uso. Una vez instalada desde Microsoft Store, Resona funciona 100 % sin conexión, sin cuentas y sin telemetría.',
      faq4Q: '¿Resona es un dispositivo médico?',
      faq4A:
        'No. Resona es una herramienta acústica de concentración, estudio y relajación, no un dispositivo médico. Mantén un volumen cómodo y evita ondas relajantes al conducir.',
      footerPrivacy: 'Política de privacidad',
    },
  };

  let lang = 'en';
  let activeShot = 'controls';
  let activePreset = null;

  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const savedLang = (() => {
    try {
      return localStorage.getItem('resona_site_lang');
    } catch {
      return null;
    }
  })();
  if (urlLang === 'es' || urlLang === 'en') {
    lang = urlLang;
  } else if (savedLang === 'es' || savedLang === 'en') {
    lang = savedLang;
  } else if (navigator.language?.toLowerCase().startsWith('es')) {
    lang = 'es';
  }

  const presetLabelKey = {
    'beta-iso': 'preset1Name',
    'alpha-bin': 'preset2Name',
    brown: 'preset3Name',
    'focus-mix': 'preset4Name',
  };

  function applyLang(nextLang) {
    lang = nextLang === 'es' ? 'es' : 'en';
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('resona_site_lang', lang);
    } catch {
      // ignore storage errors
    }
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const val = dict[key];
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });
    document.querySelectorAll('a[href^="engineering.html"]').forEach((a) => {
      a.setAttribute('href', `engineering.html?lang=${lang}`);
    });
    document.querySelectorAll('a[href^="privacy.html"]').forEach((a) => {
      a.setAttribute('href', `privacy.html?lang=${lang}`);
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
    updateShot();
    updateSynthStatus();
  }

  function updateShot() {
    const img = document.getElementById('showcase-img');
    if (img) {
      img.src = `assets/${lang}-${activeShot}.png`;
    }
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.shot === activeShot));
    });
  }

  function updateSynthStatus() {
    const statusEl = document.getElementById('synth-status');
    const dotEl = document.getElementById('live-dot');
    const stopBtn = document.getElementById('synth-stop');
    const dict = I18N[lang];
    if (activePreset) {
      const label = dict[presetLabelKey[activePreset]];
      statusEl.textContent = dict.synthPlaying(label);
      dotEl.classList.add('playing');
      stopBtn.disabled = false;
    } else {
      statusEl.textContent = dict.synthIdle;
      dotEl.classList.remove('playing');
      stopBtn.disabled = true;
    }
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.preset === activePreset));
    });
  }

  // --- Real-Time Web Audio Synthesizer (zero MP3s, seamless integer-cycle buffers) ---
  let audioCtx = null;
  let masterGain = null;
  let analyser = null;
  let currentSource = null;
  let currentNodeGain = null;
  const bufferCache = new Map();

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return (((t ^ (t >>> 14)) >>> 0) / 4294967296) * 2 - 1;
    };
  }

  function buildPresetBuffer(ctx, preset) {
    if (bufferCache.has(preset)) return bufferCache.get(preset);
    const sr = ctx.sampleRate;
    const durationSec = 4;
    const length = sr * durationSec;
    const buffer = ctx.createBuffer(2, length, sr);
    const L = buffer.getChannelData(0);
    const R = buffer.getChannelData(1);
    const TWO_PI = Math.PI * 2;

    const randL = mulberry32(1337);
    const randR = mulberry32(7331);
    let b0L = 0, b1L = 0, b2L = 0, b3L = 0, b4L = 0, b5L = 0, b6L = 0;
    let b0R = 0, b1R = 0, b2R = 0, b3R = 0, b4R = 0, b5R = 0, b6R = 0;
    let brL = 0, brR = 0;

    // Warm-up noise filters so start of buffer matches steady state cleanly
    for (let w = 0; w < 2048; w++) {
      const nL = randL();
      const nR = randR();
      brL = (brL + 0.025 * nL) * 0.992;
      brR = (brR + 0.025 * nR) * 0.992;
    }

    for (let i = 0; i < length; i++) {
      const t = i / sr;

      if (preset === 'beta-iso') {
        // Exact Resona C^inf raised-cosine-squared envelope @ 15 Hz on 200 Hz carrier (mono-coherent)
        const u = 0.5 * (1 - Math.cos(TWO_PI * 15 * t));
        const s = Math.sin(TWO_PI * 200 * t) * (u * u) * 0.34;
        L[i] = s;
        R[i] = s;
      } else if (preset === 'alpha-bin') {
        // Exact stereo binaural: 200 Hz L / 210 Hz R (10 Hz Alpha)
        L[i] = Math.sin(TWO_PI * 200 * t) * 0.28;
        R[i] = Math.sin(TWO_PI * 210 * t) * 0.28;
      } else if (preset === 'brown') {
        const wL = randL();
        const wR = randR();
        brL = (brL + 0.025 * wL) * 0.992;
        brR = (brR + 0.025 * wR) * 0.992;
        L[i] = Math.max(-0.9, Math.min(0.9, brL * 2.4));
        R[i] = Math.max(-0.9, Math.min(0.9, brR * 2.4));
      } else {
        // Focus Mix: Isochronic Beta (15 Hz) + soft Paul Kellet Pink Noise
        const wL = randL();
        b0L = 0.99886 * b0L + wL * 0.0555179;
        b1L = 0.99332 * b1L + wL * 0.0750759;
        b2L = 0.969 * b2L + wL * 0.153852;
        b3L = 0.8665 * b3L + wL * 0.3104856;
        b4L = 0.55 * b4L + wL * 0.5329522;
        b5L = -0.7616 * b5L - wL * 0.016898;
        const pinkL = (b0L + b1L + b2L + b3L + b4L + b5L + b6L + wL * 0.5362) * 0.045;
        b6L = wL * 0.115926;

        const wR = randR();
        b0R = 0.99886 * b0R + wR * 0.0555179;
        b1R = 0.99332 * b1R + wR * 0.0750759;
        b2R = 0.969 * b2R + wR * 0.153852;
        b3R = 0.8665 * b3R + wR * 0.3104856;
        b4R = 0.55 * b4R + wR * 0.5329522;
        b5R = -0.7616 * b5R - wR * 0.016898;
        const pinkR = (b0R + b1R + b2R + b3R + b4R + b5R + b6R + wR * 0.5362) * 0.045;
        b6R = wR * 0.115926;

        const u = 0.5 * (1 - Math.cos(TWO_PI * 15 * t));
        const tone = Math.sin(TWO_PI * 200 * t) * (u * u) * 0.26;
        L[i] = tone + pinkL;
        R[i] = tone + pinkR;
      }
    }

    // Apply 40 ms equal-power loop seam crossfade for noise presets so loop boundary is 100% inaudible
    if (preset === 'brown' || preset === 'focus-mix') {
      const fadeLen = Math.floor(sr * 0.04);
      for (let i = 0; i < fadeLen; i++) {
        const p = i / fadeLen;
        const tailIdx = length - fadeLen + i;
        L[i] = L[i] * p + L[tailIdx] * (1 - p);
        R[i] = R[i] * p + R[tailIdx] * (1 - p);
      }
    }

    bufferCache.set(preset, buffer);
    return buffer;
  }

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      const volInput = document.getElementById('synth-vol');
      masterGain.gain.value = Number(volInput?.value ?? 0.45);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 1024;
      masterGain.connect(analyser);
      analyser.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
  }

  function stopCurrent(fadeSec = 0.22) {
    if (!audioCtx || !currentSource || !currentNodeGain) return;
    const now = audioCtx.currentTime;
    const src = currentSource;
    const gain = currentNodeGain;
    currentSource = null;
    currentNodeGain = null;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + fadeSec);
    setTimeout(() => {
      try {
        src.stop();
        src.disconnect();
        gain.disconnect();
      } catch {
        // already stopped
      }
    }, Math.ceil(fadeSec * 1000) + 40);
  }

  function playPreset(preset) {
    if (activePreset === preset) {
      stopCurrent();
      activePreset = null;
      updateSynthStatus();
      return;
    }
    ensureAudio();
    stopCurrent(0.18);

    const src = audioCtx.createBufferSource();
    src.buffer = buildPresetBuffer(audioCtx, preset);
    src.loop = true;

    const nodeGain = audioCtx.createGain();
    const now = audioCtx.currentTime;
    nodeGain.gain.setValueAtTime(0, now);
    nodeGain.gain.linearRampToValueAtTime(1, now + 0.24);

    src.connect(nodeGain);
    nodeGain.connect(masterGain);
    src.start();

    currentSource = src;
    currentNodeGain = nodeGain;
    activePreset = preset;
    updateSynthStatus();
  }

  // --- Oscilloscope Canvas Animation ---
  const canvas = document.getElementById('synth-canvas');
  const ctx2d = canvas?.getContext('2d');
  const timeData = new Uint8Array(1024);
  let idlePhase = 0;

  function drawWave() {
    if (canvas && ctx2d) {
      const w = canvas.width;
      const h = canvas.height;
      const mid = h / 2;
      ctx2d.clearRect(0, 0, w, h);

      // Subtle center hairline
      ctx2d.strokeStyle = 'rgba(63, 63, 70, 0.45)';
      ctx2d.lineWidth = 1;
      ctx2d.beginPath();
      ctx2d.moveTo(0, mid);
      ctx2d.lineTo(w, mid);
      ctx2d.stroke();

      ctx2d.beginPath();
      if (analyser && activePreset) {
        analyser.getByteTimeDomainData(timeData);
        ctx2d.strokeStyle = '#fafafa';
        ctx2d.lineWidth = 2;
        const step = w / timeData.length;
        for (let i = 0; i < timeData.length; i++) {
          const v = (timeData[i] - 128) / 128;
          const y = mid + v * (h * 0.72);
          if (i === 0) ctx2d.moveTo(0, y);
          else ctx2d.lineTo(i * step, y);
        }
      } else {
        idlePhase += 0.018;
        ctx2d.strokeStyle = 'rgba(161, 161, 170, 0.45)';
        ctx2d.lineWidth = 1.6;
        for (let x = 0; x <= w; x += 4) {
          const y = mid + Math.sin((x / w) * Math.PI * 6 + idlePhase) * 14;
          if (x === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
      }
      ctx2d.stroke();
    }
    requestAnimationFrame(drawWave);
  }
  requestAnimationFrame(drawWave);

  // --- Event Listeners ---
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeShot = btn.dataset.shot;
      updateShot();
    });
  });

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => playPreset(btn.dataset.preset));
  });

  document.getElementById('synth-stop')?.addEventListener('click', () => {
    stopCurrent();
    activePreset = null;
    updateSynthStatus();
  });

  document.getElementById('synth-vol')?.addEventListener('input', (e) => {
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(Number(e.target.value), audioCtx.currentTime, 0.02);
    }
  });

  document.getElementById('copy-winget')?.addEventListener('click', async () => {
    const stateEl = document.getElementById('winget-state');
    try {
      await navigator.clipboard.writeText('winget install 9PF4B525NNM7');
      if (stateEl) stateEl.textContent = I18N[lang].copied;
      setTimeout(() => {
        if (stateEl) stateEl.textContent = I18N[lang].copy;
      }, 1800);
    } catch {
      // ignore
    }
  });

  applyLang(lang);
})();
