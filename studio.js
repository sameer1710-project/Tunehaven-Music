/* ---------- Tunehaven / Meld Studio Catalogue: 10 Global Albums, 50 Songs, Synced Lyrics & Web Audio Engine ---------- */
const MOODS = {
  dawn:   { name: 'First Light',      note: 'Soft keys and warm sunrise ambience',      hue: 28,  wave: 'sine',     drum: 0, scale: [0, 2, 4, 7, 9],  genre: 'Ambient',    lang: 'English' },
  noon:   { name: 'Auto Rickshaw',    note: 'Bright electro beats for moving forward',  hue: 165, wave: 'triangle', drum: 2, scale: [0, 2, 4, 7, 9],  genre: 'Electronic', lang: 'Hindi' },
  dusk:   { name: 'Chai at Six',      note: 'Mellow lo-fi grooves for golden hour',     hue: 335, wave: 'triangle', drum: 1, scale: [0, 3, 5, 7, 10], genre: 'Lo-Fi',      lang: 'Hindi' },
  night:  { name: 'Terrace Nights',   note: 'Slow nocturnal pieces for late hours',     hue: 245, wave: 'sine',     drum: 1, scale: [0, 2, 3, 7, 8],  genre: 'Downtempo',  lang: 'English' },
  pulse:  { name: 'Monsoon Pulse',    note: 'Deep rhythmic house and tropical bass',    hue: 195, wave: 'sawtooth', drum: 2, scale: [0, 3, 5, 7, 10], genre: 'Deep House', lang: 'Instrumental' },
  velvet: { name: 'Velvet Horizon',   note: 'Smooth R&B chords and dreamy synths',      hue: 300, wave: 'sine',     drum: 1, scale: [0, 2, 4, 7, 11], genre: 'R&B / Soul', lang: 'English' },
  seoul:  { name: 'Seoul Neon',       note: 'Glossy synth-pop hooks and crisp claps',   hue: 315, wave: 'triangle', drum: 2, scale: [0, 2, 4, 7, 9],  genre: 'K-Pop',      lang: 'Korean' },
  tokyo:  { name: 'Shibuya Rain',     note: 'City-pop jazz chords & midnight sparkle',  hue: 210, wave: 'sine',     drum: 1, scale: [0, 2, 5, 7, 9],  genre: 'J-Pop',      lang: 'Japanese' },
  sahara: { name: 'Desert Mirage',    note: 'Phrygian melodies and warm percussion',    hue: 40,  wave: 'triangle', drum: 1, scale: [0, 1, 4, 5, 7],  genre: 'Arabic',     lang: 'Arabic' },
  rio:    { name: 'Rio Carnaval',     note: 'Sun-drenched Latin & Afrobeats bounce',    hue: 120, wave: 'triangle', drum: 2, scale: [0, 2, 4, 7, 9],  genre: 'Latin',      lang: 'Spanish' }
};

const STUDIO_ALBUMS = [
  { id: 'alb-first-light',    title: 'First Light',         artist: 'Asha Varnam',    year: 2026, genre: 'Ambient',    lang: 'English',      mood: 'dawn',   hue: 28,  seed: 101, description: 'Gentle acoustic-inspired tones and morning chimes composed for quiet starts.' },
  { id: 'alb-neon-rickshaw',  title: 'Neon Rickshaw',       artist: 'Kite District',  year: 2026, genre: 'Electronic', lang: 'Hindi',        mood: 'noon',   hue: 165, seed: 209, description: 'Kinetic daytime rhythms, bright synth hooks and sunlit street energy.' },
  { id: 'alb-chai-at-six',    title: 'Chai at Six',         artist: 'The Low Tide',   year: 2025, genre: 'Lo-Fi',      lang: 'Hindi',        mood: 'dusk',   hue: 335, seed: 317, description: 'Warm vinyl-style chords and relaxed evening grooves for study and unwind.' },
  { id: 'alb-terrace-nights', title: 'Terrace Nights',      artist: 'Neel Harbor',    year: 2026, genre: 'Downtempo',  lang: 'English',      mood: 'night',  hue: 245, seed: 433, description: 'Midnight city lights, soft sub-bass and contemplative late-night melodies.' },
  { id: 'alb-monsoon-freq',   title: 'Monsoon Frequencies', artist: 'Pixel Monsoon',  year: 2026, genre: 'Deep House', lang: 'Instrumental', mood: 'pulse',  hue: 195, seed: 547, description: 'Driving raindrop arpeggios and crisp club percussion built for momentum.' },
  { id: 'alb-velvet-horizon', title: 'Velvet Horizon',      artist: 'Studio Meld',    year: 2025, genre: 'R&B / Soul', lang: 'English',      mood: 'velvet', hue: 300, seed: 661, description: 'Lush seventh chords, slow pocket drums and floating synth textures.' },
  { id: 'alb-seoul-skyline',  title: 'Seoul Skyline',       artist: 'Hana & Minho',   year: 2026, genre: 'K-Pop',      lang: 'Korean',       mood: 'seoul',  hue: 315, seed: 773, description: 'Uplifting Korean synth-pop anthems and shimmering chorus hooks.' },
  { id: 'alb-shibuya-drift',  title: 'Shibuya Drift',       artist: 'Ren Takahashi',  year: 2026, genre: 'J-Pop',      lang: 'Japanese',     mood: 'tokyo',  hue: 210, seed: 887, description: 'Late-night Tokyo city-pop chords, neon reflections and smooth basslines.' },
  { id: 'alb-desert-stars',   title: 'Desert Stars',        artist: 'Zayd Al-Noor',   year: 2026, genre: 'Arabic',     lang: 'Arabic',       mood: 'sahara', hue: 40,  seed: 991, description: 'Hypnotic Hijaz-inspired scales over deep nocturnal grooves.' },
  { id: 'alb-sol-de-rio',     title: 'Sol de Rio',          artist: 'Mateo Silva',    year: 2026, genre: 'Latin',      lang: 'Spanish',      mood: 'rio',    hue: 120, seed: 1093, description: 'Vibrant coastal rhythms, tropical melodies and sunset dance grooves.' }
];

const RAW_TRACKS = [
  // First Light (English)
  ['Marigold Morning',      'Asha Varnam',   'alb-first-light',    'dawn',   72,  60, ['Gold light spills across the sill', 'Quiet streets before the rush begins', 'Warm air rising over terracotta', 'Every breath slows down to match the breeze', 'First light holds the morning still']],
  ['Dew on the Railing',    'Asha Varnam',   'alb-first-light',    'dawn',   66,  65, ['Silver drops along the iron rail', 'Soft piano echoes down the lane', 'Morning mist drifts past the courtyard trees', 'Nothing hurried in this early hour', 'Sunlight dries the quiet stone']],
  ['Temple Road, 6 AM',     'Asha Varnam',   'alb-first-light',    'dawn',   78,  62, ['Bells ring softly from the corner shrine', 'Footsteps steady on the waking road', 'Incense curls into the pale blue sky', 'A brand new day opens wide', 'Peaceful rhythm carries us along']],
  ['Open Window',           'Asha Varnam',   'alb-first-light',    'dawn',   70,  58, ['Curtains lift in the early wind', 'Distant birds trace circles in the air', 'Soft chords linger in the sunlit room', 'Leave yesterday outside the frame', 'Breathe in the open sky']],
  ['Paper Lantern Dawn',    'Asha Varnam',   'alb-first-light',    'dawn',   74,  63, ['Fading embers of the night sky', 'Amber glow above the rooftops', 'Gentle arpeggios wake the pulse', 'Horizon turns from slate to rose', 'Daylight settles in']],

  // Neon Rickshaw (Hindi)
  ['Yellow Meter',          'Kite District', 'alb-neon-rickshaw',  'noon',   112, 57, ['Meter clicks and we are rolling fast', 'Weaving through the midday avenue', 'Bright horns singing in syncopated time', 'Green lights flashing down the boulevard', 'Keep the tempo climbing higher']],
  ['Mango Cart',            'Kite District', 'alb-neon-rickshaw',  'noon',   104, 62, ['Sunlit market at the crossroads', 'Sweet spice floating in the warm air', 'Bassline bouncing off the painted walls', 'Every corner hums a different tune', 'Summer afternoon in full bloom']],
  ['Signal Turns Green',    'Kite District', 'alb-neon-rickshaw',  'noon',   120, 55, ['Engines hum along the overpass', 'Signal turns green and the city moves', 'Synth leads soaring over crisp snares', 'No looking back when the beat drops in', 'Full speed toward the evening']],
  ['Paper Kites',           'Kite District', 'alb-neon-rickshaw',  'noon',   108, 64, ['Bright paper dancing in the updraft', 'Strings pulled tight against the blue', 'Chasing shadows across the rooftops', 'Melody lifting off the ground', 'High above the afternoon noise']],
  ['Crosswalk Groove',      'Kite District', 'alb-neon-rickshaw',  'noon',   116, 60, ['Painted stripes beneath our sneakers', 'Four-on-the-floor in broad daylight', 'Glass towers catch the noon reflection', 'Rhythm locks into the city stride', 'Keep moving to the pulse']],

  // Chai at Six (Hindi)
  ['Cutting Chai',          'The Low Tide',  'alb-chai-at-six',    'dusk',   86,  57, ['Steam rises from the small glass cup', 'Cardamom and ginger in the evening air', 'Dusty chords mellow out the day', 'Traffic fades into a gentle hum', 'Six o clock feels just right']],
  ['Last Local Train',      'The Low Tide',  'alb-chai-at-six',    'dusk',   92,  55, ['Platform lights flicker in the dusk', 'Steel wheels rolling in steady 4/4', 'Headphones on while the city blurs', 'Warm lo-fi static hugs the beat', 'Almost home tonight']],
  ['Orange Sky Parking',    'The Low Tide',  'alb-chai-at-six',    'dusk',   82,  60, ['Sunset painted across the top deck', 'Amber clouds melting into violet', 'Subtle bassline holds the pocket', 'Talking low until the stars appear', 'Hold onto this golden light']],
  ['Rain Check',            'The Low Tide',  'alb-chai-at-six',    'dusk',   88,  53, ['First drops tapping on the tin roof', 'Cancel every plan and stay indoors', 'Warm triangle wave fills the room', 'Soft snare brushes through the haze', 'Let the evening take its time']],
  ['Sidewalk Glow',         'The Low Tide',  'alb-chai-at-six',    'dusk',   84,  59, ['Shopfronts turning on their neon signs', 'Puddles mirror all the passing lights', 'Mellow Rhodes notes drift in stereo', 'Unwind the tension from the afternoon', 'Dusk turns quietly to dark']],

  // Terrace Nights (English)
  ['Water Tank Stars',      'Neel Harbor',   'alb-terrace-nights', 'night',  64,  57, ['Up the concrete stairs to the roof', 'City skyline blinking miles away', 'Slow chords floating under open stars', 'Cool breeze sweeps the quiet terrace', 'Time stands still above the street']],
  ['Ceiling Fan',           'Neel Harbor',   'alb-terrace-nights', 'night',  60,  55, ['Three blades turning in steady calm', 'Midnight shadows cross the plaster wall', 'Deep sine bass breathes in and out', 'Thoughts drift off into ambient space', 'Rest easy through the night']],
  ['Blue Streetlight',      'Neel Harbor',   'alb-terrace-nights', 'night',  74,  52, ['Sodium glow along the empty lane', 'Echoes lingering behind each note', 'Nocturnal pulse inside the headphones', 'Every shadow holds a melody', 'Walking slow beneath the blue']],
  ['After the Power Cut',   'Neel Harbor',   'alb-terrace-nights', 'night',  68,  50, ['Every window dark across the block', 'Sudden silence reveals the night sky', 'Warm low tones hum like candlelight', 'Stars look sharper when the grid goes down', 'Quiet magic in the dark']],
  ['2 AM Radio',            'Neel Harbor',   'alb-terrace-nights', 'night',  70,  54, ['Dialing through the static late at night', 'A distant station plays a gentle theme', 'Analog warmth in every passing bar', 'Dreaming wide awake till dawn', 'Static fades to silence']],

  // Monsoon Frequencies (Instrumental)
  ['Thunderhead',           'Pixel Monsoon', 'alb-monsoon-freq',   'pulse',  124, 55, ['Dark clouds gather on the coastline', 'Deep bass rumbles underneath the mix', 'Crisp hi-hats scatter like first rain', 'Energy builds across sixteen bars', 'The storm breaks into light']],
  ['Cloudburst Avenue',     'Pixel Monsoon', 'alb-monsoon-freq',   'pulse',  126, 58, ['Neon reflections on wet asphalt', 'Four-on-the-floor drives through the downpour', 'Arpeggios shimmer like falling drops', 'Hands up in the midnight rain', 'Pure electric atmosphere']],
  ['Harbor Mist',           'Pixel Monsoon', 'alb-monsoon-freq',   'pulse',  118, 60, ['Foghorn echoes far across the bay', 'Deep house chords ripple on the water', 'Steady groove keeps the ship on course', 'Cool ocean spray against the glass', 'Drifting past the lighthouse beam']],
  ['Tidal Echo',            'Pixel Monsoon', 'alb-monsoon-freq',   'pulse',  122, 57, ['Waves roll in and pull back out', 'Delay trails bounce from left to right', 'Driving kick anchors every turn', 'Lost inside the rhythmic tide', 'Endless motion on the floor']],
  ['Afterstorm Clear',      'Pixel Monsoon', 'alb-monsoon-freq',   'pulse',  120, 62, ['Clouds part to reveal a silver moon', 'Cool air washes every street clean', 'Bright synth pads bloom in stereo', 'One last chorus before sunrise', 'Clear skies ahead']],

  // Velvet Horizon (English)
  ['Silk & Static',         'Studio Meld',   'alb-velvet-horizon', 'velvet', 90,  58, ['Warm seventh chords wrap the room', 'Soft snap groove on two and four', 'Velvet basslines glide below the keys', 'Close your eyes and let it play', 'Smooth frequencies all night']],
  ['Midnight Espresso',     'Studio Meld',   'alb-velvet-horizon', 'velvet', 94,  60, ['Late night talk at the corner booth', 'Rich espresso and a vinyl spin', 'Dreamy bells chime over deep pads', 'Every bar lands right in the pocket', 'Stay a little longer here']],
  ['Rose Gold Skyline',     'Studio Meld',   'alb-velvet-horizon', 'velvet', 88,  63, ['Horizon blushing at the edge of night', 'Smooth synth brass swells in the chorus', 'Heartfelt harmony in stereo width', 'City lights reflect in rose and gold', 'Floating on the evening air']],
  ['Slow Motion',           'Studio Meld',   'alb-velvet-horizon', 'velvet', 82,  55, ['Everything slows down to half-time', 'Deep sub-bass warms the speaker cone', 'Delicate notes fall like feathers', 'No rush to reach the final bar', 'Just stay in this moment']],
  ['Velvet Encore',         'Studio Meld',   'alb-velvet-horizon', 'velvet', 92,  61, ['Curtain call beneath the spotlight haze', 'Every melody returns one more time', 'Lush harmonies resolve to home', 'Hold the last chord in the air', 'Until we press play again']],

  // Seoul Skyline (Korean)
  ['Han River Lights',      'Hana & Minho',  'alb-seoul-skyline',  'seoul',  118, 62, ['Bridge reflections shimmer on the Han', 'Neon signs glow through Seoul tonight', 'Synth chords lift us off the street', 'Dancing under purple city skies', 'Hold this midnight feeling close']],
  ['Cherry Blossom Beat',   'Hana & Minho',  'alb-seoul-skyline',  'seoul',  114, 64, ['Pink petals drift across Hongdae', 'Bright rhythm sparkling in spring air', 'Every step syncs with the bassline', 'Laughing till the subway stops', 'Youthful echoes never fade']],
  ['Starlight Subway',      'Hana & Minho',  'alb-seoul-skyline',  'seoul',  122, 60, ['Train doors close on Line Two', 'Headphones turned up to the sky', 'Electric hooks race through the dark', 'Next stop shines in neon pink', 'Ride the beat around the loop']],
  ['Namsan Afterglow',      'Hana & Minho',  'alb-seoul-skyline',  'seoul',  106, 59, ['City lights spread out below the tower', 'Warm pads melt the evening chill', 'Sweet harmonies echo in the breeze', 'Stars above the skyline shine', 'Stay until the morning comes']],
  ['Encore in Gangnam',     'Hana & Minho',  'alb-seoul-skyline',  'seoul',  124, 65, ['Spotlights sweep across the avenue', 'Hands raised high in four-four time', 'Drop hits clean with crystal synths', 'One more chorus for the night', 'Seoul is wide awake with us']],

  // Shibuya Drift (Japanese)
  ['Midnight Crossing',     'Ren Takahashi', 'alb-shibuya-drift',  'tokyo',  102, 60, ['Raindrops gleam on Shibuya asphalt', 'City pop chords float above the crowd', 'Smooth basslines glide past neon glass', 'Every umbrella catches rose light', 'Lost inside the Tokyo groove']],
  ['Tokyo Tower Breeze',    'Ren Takahashi', 'alb-shibuya-drift',  'tokyo',  96,  62, ['Orange beacon glowing in the mist', 'Rhodes keys whisper through the dark', 'Quiet train glides past the bay', 'Memories spin like vinyl wax', 'Soft horizon fades to blue']],
  ['Vinyl in Shimokita',    'Ren Takahashi', 'alb-shibuya-drift',  'tokyo',  92,  58, ['Crates of records in a tiny shop', 'Warm needle drops on classic wax', 'Seventh chords fill up the wooden room', 'Coffee cools beside the turntable', 'Timeless rhythm keeps us warm']],
  ['Yamanote Loop',         'Ren Takahashi', 'alb-shibuya-drift',  'tokyo',  108, 63, ['Station chimes ring out so clear', 'Thirty stops around the midnight city', 'Arpeggios shimmer like rail lights', 'Gliding smoothly into dawn', 'Round and round the golden track']],
  ['Sakura Reverie',        'Ren Takahashi', 'alb-shibuya-drift',  'tokyo',  88,  57, ['Soft wind carries blossoms down the stream', 'Gentle bells chime in open fifths', 'Dreamy echo trails across the sky', 'Quiet peace at daybreak hour', 'Spring awakens in the sound']],

  // Desert Stars (Arabic)
  ['Dune Horizon',          'Zayd Al-Noor',  'alb-desert-stars',   'sahara', 96,  57, ['Golden sand beneath a velvet sky', 'Phrygian notes drift on the evening wind', 'Deep pulse echoes through the canyon', 'Lanterns flicker at the oasis edge', 'Ancient scales meet modern sound']],
  ['Oasis Midnight',        'Zayd Al-Noor',  'alb-desert-stars',   'sahara', 90,  55, ['Palm shadows dance on silver water', 'Cool night air after the blazing sun', 'Hypnotic melodies weave in stereo', 'Stars ignite across the endless arch', 'Peaceful silence holds the beat']],
  ['Cairo Rooftop',         'Zayd Al-Noor',  'alb-desert-stars',   'sahara', 104, 60, ['Nile breeze rises to the terrace', 'City voices blend with warm percussion', 'Strings and synths call back and forth', 'Amber lights reflect on timeless stone', 'Rhythm carries through the night']],
  ['Saffron Moon',          'Zayd Al-Noor',  'alb-desert-stars',   'sahara', 86,  58, ['Crescent moon hangs low in saffron haze', 'Subtle drums mark steady heartbeat time', 'Resonant chords shimmer like desert heat', 'Dreams travel far beyond the dunes', 'Softly fades into the dawn']],
  ['Red Sea Echo',          'Zayd Al-Noor',  'alb-desert-stars',   'sahara', 110, 62, ['Waves lap gently on the coral shore', 'Bright arpeggios sparkle like salt spray', 'Driving groove lifts spirits higher', 'Horizon glows with rising light', 'Music bridges every shore']],

  // Sol de Rio (Spanish / Latin)
  ['Brisa del Mar',         'Mateo Silva',   'alb-sol-de-rio',     'rio',    106, 60, ['Ocean breeze across the boardwalk', 'Warm guitar-like plucks dance in sun', 'Feet move naturally to the groove', 'Golden hour paints the harbor bright', 'Sing along under open skies']],
  ['Noche en Copacabana',   'Mateo Silva',   'alb-sol-de-rio',     'rio',    114, 62, ['Torches glow along the crescent beach', 'Syncopated kicks invite everyone in', 'Melodies soar over tropical bass', 'Laughter echoes past midnight waves', 'Summer lives inside this song']],
  ['Ritmo Tropical',        'Mateo Silva',   'alb-sol-de-rio',     'rio',    118, 57, ['Bright brass synths open the chorus', 'Crisp percussion snaps left and right', 'Colors burst across the festival square', 'Every heartbeat answers the drum', 'Dance until the morning sun']],
  ['Calle Luna',            'Mateo Silva',   'alb-sol-de-rio',     'rio',    98,  59, ['Cobblestones shine beneath warm lamps', 'Slow romantic chords fill the balcony', 'Gentle groove sways side to side', 'Moonlight rests upon the rooftops', 'Melody lingers in the air']],
  ['Amanecer Dorado',       'Mateo Silva',   'alb-sol-de-rio',     'rio',    102, 64, ['First golden rays touch the hillside', 'Soft bells welcome a brand new day', 'Warm bass holds the final harmony', 'Every language shares one rhythm', 'Music unites the world']]
];

const ALBUM_MAP = new Map(STUDIO_ALBUMS.map(a => [a.id, a]));

const TRACKS = RAW_TRACKS.map((r, i) => {
  const album = ALBUM_MAP.get(r[2]);
  const dur = Math.round(16 * 4 * 60 / r[4] + 2);
  const lines = r[6] || [];
  const step = dur / Math.max(lines.length, 1);
  const lyrics = lines.map((text, idx) => ({ t: Math.round(idx * step * 10) / 10, text }));
  return {
    id: 't' + i,
    title: r[0],
    artist: r[1],
    albumId: r[2],
    album: album ? album.title : 'Tunehaven Studio',
    year: album ? album.year : 2026,
    genre: album ? album.genre : MOODS[r[3]].genre,
    lang: album ? album.lang : MOODS[r[3]].lang,
    mood: r[3],
    bpm: r[4],
    root: r[5],
    seed: i * 977 + 13,
    dur,
    lyrics
  };
});

const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

async function compose(t) {
  const m = MOODS[t.mood] || MOODS.dawn;
  const r = rng(t.seed);
  const sr = 32000;
  const beat = 60 / t.bpm;
  const BARS = 16;
  const O = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const c = new O(2, Math.ceil(sr * (BARS * 4 * beat + 2)), sr);
  const master = c.createDynamicsCompressor();
  master.threshold.value = -14;
  master.ratio.value = 4;
  master.connect(c.destination);

  const toneFilter = c.createBiquadFilter();
  toneFilter.type = 'lowpass';
  toneFilter.frequency.value = m.wave === 'sawtooth' ? 3200 : 5200;
  toneFilter.connect(master);

  const echo = c.createDelay(2), fb = c.createGain(), wet = c.createGain();
  echo.delayTime.value = beat * 0.75;
  fb.gain.value = 0.34;
  wet.gain.value = 0.32;
  echo.connect(fb).connect(echo);
  echo.connect(wet).connect(toneFilter);

  const hz = n => 440 * Math.pow(2, (n - 69) / 12);

  function note(n, at, len, type, vol, attack, pan = 0, send = false) {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.value = hz(n);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vol, at + attack);
    g.gain.exponentialRampToValueAtTime(0.001, at + Math.max(len, attack + 0.04));
    let out = g;
    if (c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.value = pan;
      g.connect(p);
      out = p;
    }
    o.connect(g);
    out.connect(toneFilter);
    if (send) out.connect(echo);
    o.start(at);
    o.stop(at + len + 0.06);
  }

  const noise = c.createBuffer(1, sr, sr), d = noise.getChannelData(0);
  for (let i = 0; i < sr; i++) d[i] = r() * 2 - 1;

  function hit(at, len, freq, vol) {
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noise;
    f.type = 'highpass';
    f.frequency.value = freq;
    g.gain.setValueAtTime(vol, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + len);
    s.connect(f).connect(g).connect(master);
    s.start(at);
    s.stop(at + len);
  }

  function kick(at) {
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(135, at);
    o.frequency.exponentialRampToValueAtTime(44, at + 0.14);
    g.gain.setValueAtTime(0.52, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + 0.26);
    o.connect(g).connect(master);
    o.start(at);
    o.stop(at + 0.3);
  }

  const minor = m.scale.includes(3) || m.scale.includes(1);
  const progs = minor
    ? [[0, 8, 3, 10], [0, 5, 8, 7], [0, 10, 8, 10]]
    : [[0, 7, 9, 5], [0, 5, 9, 7], [0, 9, 5, 7]];
  const prog = progs[Math.floor(r() * progs.length)];
  const third = off => minor ? ([0, 5, 7].includes(off) ? 3 : 4) : (off === 9 ? 3 : 4);
  const seventh = off => (minor ? 10 : ([0, 5].includes(off) ? 11 : 10));
  const motif = () => Array.from({ length: 8 }, () => r() < 0.36 ? null : Math.floor(r() * 8));
  const A = motif(), B = motif();

  for (let bar = 0; bar < BARS; bar++) {
    const at = bar * 4 * beat;
    const off = prog[bar % 4];
    const base = t.root + off;
    const full = bar >= 2 && bar < 14;
    const chordTones = (t.mood === 'velvet' || t.mood === 'tokyo') ? [0, third(off), 7, seventh(off)] : [0, third(off), 7];

    chordTones.forEach((iv, i) => note(base + iv, at, 4 * beat * 1.04, 'triangle', 0.048, 0.24, (i - 1) * 0.45));
    [0, 2, 2.5].forEach(b => note(base - 24, at + b * beat, beat * 0.88, 'sine', 0.22, 0.02));

    if (bar >= 4 && bar < 14) {
      for (let stepIdx = 0; stepIdx < 4; stepIdx++) {
        const arpNote = base + 12 + chordTones[stepIdx % chordTones.length];
        note(arpNote, at + stepIdx * beat, beat * 0.65, 'sine', 0.04, 0.02, stepIdx % 2 ? 0.38 : -0.38, true);
      }
    }

    if (bar >= 2 && bar < 15) {
      ((bar % 8) < 6 ? A : B).forEach((s, i) => {
        if (s === null) return;
        const n = t.root + 12 + m.scale[s % 5] + 12 * Math.floor(s / 5);
        const leadVol = m.wave === 'sawtooth' ? 0.045 : m.wave === 'square' ? 0.035 : 0.11;
        note(n, at + i * beat / 2, beat * (m.drum === 2 ? 0.62 : 1.25), m.wave, leadVol, 0.014, r() * 0.6 - 0.3, true);
      });
    }

    if (m.drum && full) {
      for (let i = 0; i < 8; i++) {
        const x = at + i * beat / 2;
        if (i === 0 || i === 4 || (m.drum === 2 && (i === 2 || i === 6)) || (i === 5 && r() < 0.38)) kick(x);
        if (i === 2 || i === 6) hit(x, 0.16, 1500, 0.13);
        hit(x, 0.04, 7000, i % 2 ? 0.07 : 0.035);
      }
    }
  }
  note(t.root, BARS * 4 * beat, 2.2, 'triangle', 0.14, 0.03);
  return c.startRendering();
}

function toWav(b) {
  const n = b.length, ab = new ArrayBuffer(44 + n * 4), v = new DataView(ab);
  const w = (o, s) => [...s].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); w(8, 'WAVEfmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
  v.setUint32(24, b.sampleRate, true); v.setUint32(28, b.sampleRate * 4, true);
  v.setUint16(32, 4, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 4, true);
  const L = b.getChannelData(0), R = b.getChannelData(1);
  let o = 44;
  for (let i = 0; i < n; i++) {
    for (const s of [L[i], R[i]]) {
      v.setInt16(o, Math.max(-1, Math.min(1, s)) * 32767, true);
      o += 2;
    }
  }
  return new Blob([ab], { type: 'audio/wav' });
}

function peaksOf(b, n = 90) {
  const d = b.getChannelData(0), step = Math.max(1, Math.floor(d.length / n)), p = [];
  for (let i = 0; i < n; i++) {
    let s = 0, count = 0;
    for (let j = 0; j < step; j += 16) { s += d[i * step + j] ** 2; count++; }
    p.push(Math.sqrt(s / Math.max(1, count)));
  }
  const max = Math.max(...p, 0.001);
  return p.map(x => x / max);
}

/* ---------- Cover Art Generator ---------- */
function art(cv, seed, hue) {
  const x = cv.getContext('2d'), w = cv.width, h = cv.height, r = rng(seed * 31 + 7);
  const bg = x.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, `hsl(${hue} 58% 24%)`);
  bg.addColorStop(1, `hsl(${(hue + 42) % 360} 62% 13%)`);
  x.fillStyle = bg;
  x.fillRect(0, 0, w, h);

  const gx = w * (0.25 + r() * 0.5), gy = h * (0.24 + r() * 0.25), rad = w * (0.18 + r() * 0.16);
  const orb = x.createRadialGradient(gx, gy, 2, gx, gy, rad * 1.8);
  orb.addColorStop(0, `hsla(${(hue + 35) % 360} 92% 68% / 0.95)`);
  orb.addColorStop(1, `hsla(${(hue + 35) % 360} 90% 58% / 0)`);
  x.fillStyle = orb;
  x.beginPath(); x.arc(gx, gy, rad * 1.8, 0, Math.PI * 2); x.fill();

  for (let k = 0; k < 5; k++) {
    const y = h * (0.48 + k * 0.11), a = h * (0.02 + r() * 0.065), f = 1 + r() * 2.5, p = r() * 7;
    x.beginPath(); x.moveTo(0, h);
    for (let i = 0; i <= 40; i++) x.lineTo(i / 40 * w, y + Math.sin(i / 40 * f * 6.28 + p) * a);
    x.lineTo(w, h);
    x.fillStyle = `hsl(${(hue + k * 14) % 360} ${58 - k * 4}% ${46 - k * 7}%)`;
    x.fill();
  }
}

const cover = (seed, hue, size = 300) => `<canvas width="${size}" height="${size}" data-seed="${seed}" data-hue="${hue}" aria-hidden="true"></canvas>`;
const hueOf = t => t.mood && MOODS[t.mood] ? MOODS[t.mood].hue : (t.hue ?? 200);
