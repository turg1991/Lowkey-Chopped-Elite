
        // --- TMDB CONFIGURATION ---
const TMDB_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1M2Q0N2VjMzlmZDc4YWFmNGQ0YmNmYTIyYzYwNDAyNSIsIm5iZiI6MTc4Mjc5NjU1MS4wOTEsInN1YiI6IjZhNDM1MTA3MmU3MGQzNmFiNTJkNzliOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.TysLpuJRCHC8tDmOQyp-ePZD4NGPt_huy7DuSbJfZV4'; 

        let currentMediaTab = 'movie';
        let activeShowData = null;
        let animeListCache = null;
        try { const c = localStorage.getItem('anime_cache'); if (c) animeListCache = JSON.parse(c); } catch(e) {}

        const PLACEHOLDER_IMG = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='200' height='200' fill='%230f0025'/><text x='100' y='108' fill='%239d4edd' font-family='Arial' font-size='18' text-anchor='middle'>no image</text></svg>";
        const PLACEHOLDER_POSTER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='600'><rect width='400' height='600' fill='%230f0025'/><text x='200' y='308' fill='%239d4edd' font-family='Arial' font-size='24' text-anchor='middle'>no poster</text></svg>";

        let settings = { panicKey: '`', panicUrl: 'https://classroom.google.com/h', gradientSpeed: 22 };

        const gameList = [
            { n: "Retro Bowl", d: "New Star Games", i: "/images/retrobowl.png", u: "/games/retrobowl/index.html" },
            { n: "Geometry Dash", d: "RobTop", i: "/images/gd.png", u: "/games/gd/index.html" },
            { n: "Undertale", d: "Toby Fox", i: "/images/undertale.png?v=13", u: "/games/undertale/index.html" },
            { n: "Minecraft", d: "Mojang", i: "/images/minecraft.png", u: "/games/minecraft/index.html" },
            { n: "Pizza Tower", d: "McPig", i: "/images/pizzatower.png", u: "/games/pizzatower/index.html" },
            { n: "Sonic Mania", d: "Sega", i: "/images/sonicmania.png", u: "/games/sonicmania/index.html" },
            { n: "Sonic CD", d: "Sega", i: "/images/soniccd.png", u: "/games/soniccd/index.html" },
            { n: "Celeste", d: "Maddy Makes Games", i: "/images/celeste.png", u: "/games/celeste/index.html" },
            { n: "Superhot", d: "SUPERHOT Team", i: "/images/superhot.png", u: "/games/superhot/index.html" },
            { n: "Deltarune", d: "Toby Fox", i: "/images/deltarune.png", u: "/games/deltarune/index.html?v=2" },
            { n: "Five Nights At Freddy's", d: "Scott Cawthon", i: "/images/fnaf1.png", u: "/games/fnaf/index.html" },
            { n: "Drive Mad", d: "Martin Magni", i: "/images/drivemad.png", u: "/games/drivemad/index.html" },
            { n: "Brotato", d: "Blobfish", i: "/images/brotato.png", u: "/games/brotato/index.html" },
            { n: "Rocket Goal", d: "Pocket Haven Games", i: "/images/rocketgoal.png", u: "/games/rocketgoal/index.html" },
            { n: "Freddy In Space 2", d: "Scott Cawthon", i: "/images/fis2.png", u: "/games/freddyinspace2/index.html" },
            { n: "Friday Night Funkin", d: "The Funkin' Crew", i: "/images/fnf.png", u: "/games/fnf/index.html" },
            { n: "Balatro", d: "LocalThunk", i: "/images/balatro.png", u: "/games/balatro/index.html" },
            { n: "Ragdoll Hit", d: "Ericetto", i: "/images/ragdollhit.png", u: "/games/ragdollhit/index.html" },
            { n: "Ragdoll Archers", d: "Ericetto", i: "/images/ragdollarchers.png", u: "/games/ragdollarchers/index.html" },
            { n: "3Dash", d: "", i: "/images/3dash.png", u: "/games/3dash/index.html" },
            { n: "A Difficult Game About Climbing", d: "Pontypants", i: "/images/adifficultgameaboutclimbing.png", u: "/games/adifficultgameaboutclimbing/index.html" },
            { n: "Ages of Conflict", d: "Amplitude Studios", i: "/images/agesofconflict.png", u: "/games/agesofconflict/index.html" },
            { n: "AntonBlast", d: "Summitsphere", i: "/images/antonblast.png", u: "/games/antonblast/index.html" },
            { n: "Bad Monday Simulator", d: "DoomScythe", i: "/images/badmondaysimulator.png", u: "/games/badmondaysimulator/index.html" },
            { n: "Bad Parenting", d: "Mr. Red Face", i: "/images/badparenting.png", u: "/games/badparenting/index.html" },
            { n: "Bad Time Simulator", d: "jcw87", i: "/images/badtimesimulator.png", u: "/games/badtimesimulator/index.html" },
            { n: "Basket Bros", d: "Poki", i: "/images/basketbros.png", u: "/games/basketbros/index.html" },
            { n: "BFDI Branches", d: "BFDI Fanon", i: "/images/bfdibranches.png", u: "/games/bfdibranches/index.html" },
            { n: "Buckshot Roulette", d: "Mike Klubnika", i: "/images/buckshotroulette.png", u: "/games/buckshotroulette/index.html" },
            { n: "Buster Jam", d: "", i: "/images/busterjam.png", u: "/games/busterjam/index.html" },
            { n: "Cookie Clicker", d: "Orteil", i: "/images/cookieclicker.png", u: "/games/cookieclicker/index.html" },
            { n: "RunMan: Race Around The World", d: "Tom Sennett & Maddy Thorson", i: "/images/runman.png", u: "/games/runman/index.html" },
            { n: "Dashmetry", d: "", i: "/images/dashmetry.png", u: "/games/dashmetry/index.html" },
            { n: "Escape Road", d: "", i: "/images/escaperoad.png", u: "/games/escaperoad/index.html" },
            { n: "Escape Road City", d: "", i: "/images/escaperoadcity.png", u: "/games/escaperoadcity/index.html" },
            { n: "Five Nights at Shrek's Hotel", d: "Scott Cawthon", i: "/images/fivenightsatshrekshotel.png", u: "/games/fivenightsatshrekshotel/index.html" },
            { n: "Five Nights At Freddy's 2", d: "Scott Cawthon", i: "/images/fnaf2.png", u: "/games/fnaf2/index.html" },
            { n: "Five Nights At Freddy's 3", d: "Scott Cawthon", i: "/images/fnaf3.png", u: "/games/fnaf3/index.html" },
            { n: "Five Nights At Freddy's 4", d: "Scott Cawthon", i: "/images/fnaf4.png", u: "/games/fnaf4/index.html" },
            { n: "Five Nights At Freddy's 4: Halloween Edition", d: "Scott Cawthon", i: "/images/fnaf4halloween.png", u: "/games/fnaf4halloween/index.html" },
            { n: "Five Nights At Freddy's: Pizzeria Simulator", d: "Scott Cawthon", i: "/images/fnafpizzeriasimulator.png", u: "/games/fnafpizzeriasimulator/index.html" },
            { n: "Five Nights At Freddy's: Sister Location", d: "Scott Cawthon", i: "/images/fnafsisterlocation.png", u: "/games/fnafsisterlocation/index.html" },
            { n: "Five Nights At Freddy's: Ultimate Custom Night", d: "Scott Cawthon", i: "/images/fnafultimatecustomnight.png", u: "/games/fnafultimatecustomnight/index.html" },
            { n: "Five Nights At Freddy's World", d: "Scott Cawthon", i: "/images/fnafworld.png", u: "/games/fnafworld/index.html" },
            { n: "Football Bros", d: "Poki", i: "/images/footballbros.png", u: "/games/footballbros/index.html" },
            { n: "Geometry Dash Lite", d: "RobTop", i: "/images/gdlite.png", u: "/games/gdlite/index.html" },
            { n: "Geometry Dash SubZero", d: "RobTop", i: "/images/geometrydashsubzero.png", u: "/games/geometrydashsubzero/index.html" },
            { n: "Geometry Dash World", d: "RobTop", i: "/images/geometrydashworld.png", u: "/games/geometrydashworld/index.html" },
            { n: "Getting Over It", d: "Bennett Foddy", i: "/images/gettingoverit.png", u: "/games/gettingoverit/index.html" },
            { n: "Granny", d: "DVloper", i: "/images/granny.png", u: "/games/granny/index.html" },
            { n: "GunSpin", d: "", i: "/images/gunspin.png", u: "/games/gunspin/index.html" },
            { n: "Half-Life", d: "Valve", i: "/images/halflife.png", u: "/games/halflife/index.html" },
            { n: "Half-Life: Opposing Force", d: "Valve, Gearbox", i: "/images/halflifeopposingforce.png", u: "/games/halflifeopposingforce/index.html" },
            { n: "Hollow Knight", d: "Team Cherry", i: "/images/hollowknight.png", u: "/games/hollowknight/index.html" },
            { n: "Hollow Knight: Silksong", d: "Team Cherry", i: "/images/hollowknightsilksong.png", u: "/games/hollowknightsilksong/index.html" },
            { n: "Kindergarten", d: "Con Man Games", i: "/images/kindergarten.png", u: "/games/kindergarten/index.html" },
            { n: "Kindergarten 2", d: "Con Man Games", i: "/images/kindergarten2.png", u: "/games/kindergarten2/index.html" },
            { n: "Kindergarten 3", d: "Con Man Games", i: "/images/kindergarten3.png", u: "/games/kindergarten3/index.html" },
            { n: "Mad Skills Motocross 2", d: "Turborilla", i: "/images/madskillsmotocross2.png", u: "/games/madskillsmotocross2/index.html" },
            { n: "Mario vs Luigi", d: "", i: "/images/mariovsluigionline.png", u: "/games/mariovsluigionline/index.html" },
            { n: "Nazi Zombies Portable", d: "Cod4pt6", i: "/images/nazizombiesportable.png", u: "/games/nazizombiesportable/index.html" },
            { n: "Obby But You're On A Bike", d: "", i: "/images/obbybutyouronabike.png", u: "/games/obbybutyouronabike/index.html" },
            { n: "People Playground", d: "studio miniboss", i: "/images/peopleplayground.png", u: "/games/peopleplayground/index.html" },
            { n: "Pokemon Radical Red", d: "Soupercell", i: "/images/pokemonradicalred.png", u: "/games/pokemonradicalred/index.html" },
            { n: "Pokemon Fire Red", d: "Game Freak", i: "/images/pokemonfirered.png", u: "/games/pokemonfirered/index.html" },
            { n: "Pokemon Emerald", d: "Game Freak", i: "/images/pokemonemerald.png", u: "/games/pokemonemerald/index.html" },
            { n: "Pokemon Sapphire", d: "Game Freak", i: "/images/pokemonsapphire.png", u: "/games/pokemonsapphire/index.html" },
            { n: "Raze 3", d: "Sky9 Games", i: "/images/raze3.png", u: "/games/raze3/index.html" },
            { n: "R.E.P.O.", d: "semiwork", i: "/images/r.e.p.o.png", u: "/games/r.e.p.o/index.html" },
            { n: "Toss The Turtle", d: "Foreverkul", i: "/images/tosstheturtle.png", u: "/games/tosstheturtle/index.html" },
            { n: "Race Survival 3D", d: "", i: "/images/racesurvival3d.png", u: "/games/racesurvival3d/index.html" },
            { n: "Retro Bowl College", d: "New Star Games", i: "/images/retrobowlcollege.png", u: "/games/retrobowlcollege/index.html" },
            { n: "Retro Highway", d: "Witch Beam", i: "/images/retrohighway.png", u: "/games/retrohighway/index.html" },
            { n: "Run 3", d: "Player 03", i: "/images/run3.png", u: "/games/run3/index.html" },
            { n: "The Adventures Of Sir Kicksalot", d: "Stéphane Le Roy", i: "/images/sirkicksalot.png", u: "/games/sirkicksalot/index.html" },
            { n: "Sonic The Hedgehog 1", d: "Sega", i: "/images/sonic1.png", u: "/games/sonic1/index.html" },
            { n: "Sonic The Hedgehog 2", d: "Sega", i: "/images/sonic2.png", u: "/games/sonic2/index.html" },
            { n: "Sonic 3 A.I.R.", d: "Eukaryot", i: "/images/sonic3air.png", u: "/games/sonic3air/index.html" },
            { n: "Sonic Robo Blast 2", d: "Sonic Team Jr", i: "/images/srb2.png", u: "/games/srb2/index.html" },
            { n: "Sonic Robo Blast 2 Kart", d: "Kart Krew", i: "/images/srb2kart.png", u: "/games/srb2kart/index.html" },
            { n: "Stardew Valley", d: "ConcernedApe", i: "/images/stardewvalley.png", u: "/games/stardewvalley/index.html" },
            { n: "Stickman Hook", d: "Madbox", i: "/images/stickmanhook.png", u: "/games/stickmanhook/index.html" },
            { n: "Terraria", d: "Re-Logic", i: "/images/terraria.png", u: "/games/terraria/index.html" },
            { n: "The Impossible Quiz", d: "Splapp-Me-Do", i: "/images/theimpossiblequiz.png", u: "/games/theimpossiblequiz/index.html" },
            { n: "Tomb of the Mask", d: "Happymagenta", i: "/images/tombofthemask.png", u: "/games/tombofthemask/index.html" },
            { n: "Undertale Yellow", d: "Team UTY", i: "/images/undertaleyellow.png?v=13", u: "/games/undertaleyellow/index.html?v=2" },
            { n: "WaveDash", d: "", i: "/images/wavedash.png", u: "/games/wavedash/index.html" },
            { n: "YoHoHo.io", d: "", i: "/images/yohoho.io.png", u: "/games/yohoho.io/index.html?v=2" },
            { n: "Bloons TD 5", d: "", i: "/images/btd5.png", u: "/games/btd5/index.html" },
            { n: "Flood Runner 4", d: "", i: "/images/floodrunner4.png", u: "/games/floodrunner4/index.html" },
            { n: "Fancy Pants Adventures World 1", d: "Kongregate", i: "/images/fpa1.png", u: "/games/fpa1/index.html" },
            { n: "Fancy Pants Adventures World 2", d: "Kongregate", i: "/images/fpa2.png", u: "/games/fpa2/index.html" },
            { n: "Fancy Pants Adventures World 3", d: "Kongregate", i: "/images/fpa3.png", u: "/games/fpa3/index.html" },
            { n: "Henry Stickmin: Breaking The Bank", d: "PuffballsUnited", i: "/images/henrystickminbtb.png", u: "/games/henrystickminbtb/index.html" },
            { n: "Henry Stickmin: Escaping The Prison", d: "PuffballsUnited", i: "/images/henrystickminetp.png", u: "/games/henrystickminetp/index.html" },
            { n: "Henry Stickmin: Fleeing The Complex", d: "PuffballsUnited", i: "/images/henrystickminftc.png", u: "/games/henrystickminftc/index.html" },
            { n: "Henry Stickmin: Infiltrating The Airship", d: "PuffballsUnited", i: "/images/henrystickminita.png", u: "/games/henrystickminita/index.html" },
            { n: "Hole.io", d: "", i: "/images/hole.io.png", u: "/games/hole.io/index.html" },
            { n: "Jetpack Joyride", d: "Halfbrick", i: "/images/jetpackjoyride.png", u: "/games/jetpackjoyride/index.html" },
            { n: "Papa's Scooperia", d: "Flipline Studios", i: "/images/papascooperia.png", u: "/games/papascooperia/index.html" },
            { n: "Papa's Freezeria", d: "Flipline Studios", i: "/images/papasfreezeria.png", u: "/games/papasfreezeria/index.html" },
            { n: "Papa's Pizzeria", d: "Flipline Studios", i: "/images/papaspizzeria.png", u: "/games/papaspizzeria/index.html" },
            { n: "Slope", d: "", i: "/images/slope.png", u: "/games/slope/index.html" },
            { n: "Super Mario 63", d: "Runouw", i: "/images/supermario63.png", u: "/games/supermario63/index.html" },
            { n: "Omori", d: "OMOCAT", i: "/images/omori.png", u: "/games/omori/index.html" },
            { n: "Deltatraveler", d: "", i: "/images/deltatraveler.png", u: "/games/deltatraveler/index.html?v=4" },
        ];

        const appList = [
            { n: "Cloudmoon", d: "", i: "/images/cloudmoon.png", u: "/apps/cloudmoon/index.html" },
            { n: "Tiktok (Web Version)", d: "", i: "/images/tiktok.png", u: "/scramjet/embed.html#https://tiktok.com" },
            { n: "RetroArch", d: "", i: "/images/retroarch.png", u: "/apps/retroarch/index.html" },
            { n: "Dreamcast Emulator", d: "Sega, lucidx190", i: "/images/dreamcast.png", u: "/apps/dreamcast/index.html" },
        ];
        
        const teamList = [
            { n: "turg", r: "da creator", i: "/images/turg.png" },
            { n: "ktxojdev", r: "developer", i: "/images/ktxojdev.png" },
        ];

        function initElite() {
            const gameGrid = document.getElementById('gameGrid');
            const appGrid = document.getElementById('appGrid');
            const creds = document.getElementById('creditsGrid');

            const esc = (s) => (s || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
            const buildCards = (list) => list.map(g => `
                <div class="elite-card" onclick="openGame('${esc(g.u)}', '${esc(g.n)}', '${esc(g.i)}', '${esc(g.d)}')">
                    <div class="elite-thumb"><img src="${g.i}" loading="eager" crossorigin="anonymous" onerror="this.onerror=null;this.src=PLACEHOLDER_IMG"></div>
                    <div class="game-title">${g.n}</div>
                </div>
            `).join('');

            if(gameGrid) gameGrid.innerHTML = buildCards([...gameList].sort((a, b) => a.n.localeCompare(b.n, undefined, { sensitivity: 'base' })));
            if(appGrid) appGrid.innerHTML = buildCards(appList);
            if(creds) creds.innerHTML = teamList.map(t => `<div class="elite-card"><div class="elite-thumb"><img src="${t.i}" loading="eager" crossorigin="anonymous" onerror="this.onerror=null;this.src=PLACEHOLDER_IMG"></div><div class="credit-name">${t.n}</div><div class="credit-role" style="font-size: 0.7rem; opacity: 0.8; -webkit-text-fill-color: white;">${t.r}</div></div>`).join('');

            document.getElementById('panicBindBtn').innerText = settings.panicKey;
            document.getElementById('panicUrl').value = settings.panicUrl;

            try {
                const saved = parseInt(localStorage.getItem('bg_speed'), 10);
                if (saved) setGradientSpeed(saved);
            } catch(e) {}
            
            fetchTrendingMedia();
            try { setTimeout(fetchAnimeList, 500); } catch(e) {}
        }

        // --- TMDB SYSTEM ENGINES ---
        async function tmdbFetch(endpoint) {
            const options = {
                method: 'GET',
                headers: {
                    accept: 'application/json',
                    Authorization: `Bearer ${TMDB_TOKEN}`
                }
            };
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 6000);
            options.signal = controller.signal;
            try {
                const response = await fetch(`https://api.themoviedb.org/3${endpoint}`, options);
                clearTimeout(timer);
                return await response.json();
            } catch (error) {
                clearTimeout(timer);
                console.error('TMDB Error Engine:', error);
                return null;
            }
        }

        const ANILIST_API_URL = 'https://graphql.anilist.co';
const ANILIST_ACCESS_TOKEN = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImp0aSI6ImZiOTYzM2JkZDc3Njg4NTE4NmYzOGUyNzdhOTY2MWNlYmEyYzJkYzYwOWM0ZTUwN2Y2MGJmZjJkNDhiNWY5OGQ4NDFlNjI5N2RiNzVjZDVhIn0.eyJhdWQiOiI1MzUyMiIsImp0aSI6ImZiOTYzM2JkZDc3Njg4NTE4NmYzOGUyNzdhOTY2MWNlYmEyYzJkYzYwOWM0ZTUwN2Y2MGJmZjJkNDhiNWY5OGQ4NDFlNjI5N2RiNzVjZDVhIiwiaWF0IjoxNzkxNzU2NDgzLCJuYmYiOjE3OTE3NTY0ODMsImV4cCI6MTgyMzI5MjQ4Mywic3ViIjoiODMzOTA5MiIsInNjb3BlcyI6W119.GEXGZRYjShuKNie9cutL78JGodxd6zVzQY7v6XAHg9AsPZvcnIOmt2PWHhjV-9J06XOR2tDiHkpU3AygWTDfOEAWnEJ4V_irwkEEGIW9FT8LWXZyJW5vDVVNn4gyRrSGDr8Xh6C7BN6pIaaOiUAemFeiVCrozwokmtPH1aBgQr6dA55Zs0HkHtgdehRj_h0TgNSYvjOS5mbas0igps5uiAmJnOEOsjN8-ZvJnmg3qyreQ-IukT5QQvcKvQdoGOGLm7pU23tGKUGfih4fC1MrRbGvB9m00ayuB_ESsEBbMfvYvljbkfu-_DPyUzrcfdYYlsUQ4lyXRB-olzRQ3LBc5ANHglo9jpvpxz93yx7dyp1qSbGMzMhDbB7LDc4mtxZN0-tAvTHbwdRILQ-gRwdBTbRX78VsHx3Jus4F-fhxG-nsEVvUW6qwCqH5DfwOobtPoNKdUonYYQIL4u53BX-AHTGxjMqMsgb-lPEkdZ9V7sJbeb0gRYv-NYtcVmUDfWwjZkfXLL3paAQWCC7Jn4U60QGIlyQnixXsIiohbbOwyNbK1l8if4QNK77xzAT6P4xMPF9Aetee5kADC8q2kk5FmCG--tXoWp45NESOfjGmb_zhuK-zAF2AFSmggLvDiMYf2ZV1yb3hGJzRZCBTU5dnux1ZvDHXIcrNrdJz3H427jo';

        async function fetchAnimeList() {
            const movieGrid = document.getElementById('movieGrid');
            const isAnime = () => currentMediaTab === 'anime';
            if (animeListCache) {
                if (isAnime()) renderMediaItems(animeListCache);
            }
            try {
                if (movieGrid && isAnime() && !animeListCache) movieGrid.innerHTML = '<div style="color:#fff;padding:10px;grid-column:1/-1">Loading...</div>';
                if (typeof ANILIST_API_URL !== 'undefined' && ANILIST_API_URL) {
                    const opts = { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: null };
                    if (typeof ANILIST_ACCESS_TOKEN !== 'undefined' && ANILIST_ACCESS_TOKEN) {
                        opts.headers['Authorization'] = 'Bearer ' + ANILIST_ACCESS_TOKEN;
                    }
                    const all = [];
                    const sorts = ['POPULARITY_DESC', 'TRENDING_DESC', 'UPDATED_DESC'];
                    // fetch in parallel smaller batches to be faster
                    const requests = [];
                    for (let s of sorts) {
                        for (let page = 1; page <= 3; page++) {
                            const body = JSON.stringify({ query: `{Page(page:${page},perPage:50){media(type:ANIME,sort:${s},isAdult:false){id idMal title{romaji english}coverImage{large medium extraLarge} episodes nextAiringEpisode{episode}}}}` });
                            requests.push(fetch(ANILIST_API_URL, Object.assign({}, opts, { body })));
                        }
                    }
                    const results = await Promise.allSettled(requests);
                    for (let r of results) {
                        if (r.status === 'fulfilled' && r.value.ok) {
                            try {
                                const data = await r.value.json();
                                const items = data.data?.Page?.media || [];
                                all.push(...items);
                            } catch (e) {}
                        }
                    }
                    const seen = new Set();
                    const fresh = all.map(x => {
                        const c = x.coverImage || {};
                        const cover = (c.large || c.medium || c.extraLarge || '').replace(/^http:\/\//, 'https://');
                        const coverAlt = (c.medium || c.large || c.extraLarge || '').replace(/^http:\/\//, 'https://');
                        return {
                            id: x.id,
                            title: x.title?.english || x.title?.romaji || 'Unknown',
                            cover: cover,
                            coverAlt: coverAlt,
                            episodes: x.episodes || (x.nextAiringEpisode ? (x.nextAiringEpisode.episode - 1) : null)
                        };
                    }).filter(x => x.id && !seen.has(x.id) && seen.add(x.id));
                    if (fresh.length) {
                        animeListCache = fresh;
                        try { localStorage.setItem('anime_cache', JSON.stringify(animeListCache)); } catch(e) {}
                        if (isAnime()) renderMediaItems(animeListCache);
                    }
                    return;
                }
                // Fallback: empty list if no API provided
                if (!animeListCache) {
                    animeListCache = [];
                    if (isAnime()) renderMediaItems(animeListCache);
                }
            } catch (e) {
                console.error('Anime fetch error:', e);
                if (!animeListCache) {
                    animeListCache = [];
                    if (isAnime()) renderMediaItems(animeListCache);
                }
            }
        }

        async function fetchTrendingMedia() {
            if (currentMediaTab === 'anime') {
                if (animeListCache) {
                    renderMediaItems(animeListCache);
                    setTimeout(fetchAnimeList, 10); // refresh in background
                } else {
                    fetchAnimeList(); // fetch async
                }
                return;
            }
            const data = await tmdbFetch(`/trending/${currentMediaTab}/week?language=en-US`);
            if (data && data.results) {
                const filtered = data.results.filter(item => {
                    const genres = item.genre_ids || item.genres || [];
                    if (genres.includes(16)) return false;
                    const title = (item.title || item.name || '').toLowerCase();
                    if (title.includes('anime')) return false;
                    if (title.includes('boruto') || title.includes('naruto') || title.includes('bleach') || title.includes('one piece') || title.includes('dragon ball') || title.includes('attack on titan') || title.includes('demon slayer')) return false;
                    return true;
                });
                renderMediaItems(filtered);
            }
        }

        async function onMediaSearch() {
            const query = document.getElementById('mediaSearch').value.trim();
            if (!query) {
                fetchTrendingMedia();
                return;
            }
            if (currentMediaTab === 'anime') {
                const filtered = (animeListCache || []).filter(a => (a.title || '').toLowerCase().includes(query.toLowerCase()));
                renderMediaItems(filtered.map(a => ({ id: a.id, title: a.title, poster_path: a.cover ? String(a.cover).replace(/^http:\/\//, 'https://') : (a.image || null), coverAlt: a.coverAlt || '', isAnime: true })));
                return;
            }
            const data = await tmdbFetch(`/search/${currentMediaTab}?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`);
            if (data && data.results) {
                const filtered = data.results.filter(item => {
                    const genres = item.genre_ids || item.genres || [];
                    if (genres.includes(16)) return false;
                    const title = (item.title || item.name || '').toLowerCase();
                    if (title.includes('anime')) return false;
                    if (title.includes('boruto') || title.includes('naruto') || title.includes('bleach') || title.includes('one piece') || title.includes('dragon ball') || title.includes('attack on titan') || title.includes('demon slayer')) return false;
                    return true;
                });
                renderMediaItems(filtered);
            }
        }

        function switchMediaTab(tab) {
            currentMediaTab = tab;
            document.getElementById('tab-movie').classList.toggle('active', tab === 'movie');
            document.getElementById('tab-tv').classList.toggle('active', tab === 'tv');
            document.getElementById('tab-anime').classList.toggle('active', tab === 'anime');
            document.getElementById('mediaSearch').value = '';
            fetchTrendingMedia();
        }

        function renderMediaItems(items) {
            const movieGrid = document.getElementById('movieGrid');
            if (!movieGrid) return;

            movieGrid.innerHTML = items.map(m => {
                const title = m.title || m.name || m.title_english || m.title_romaji || "Unknown Title";
                let posterPath = m.poster_path ? (String(m.poster_path).startsWith('http') ? m.poster_path : `https://image.tmdb.org/t/p/w500${m.poster_path}`) : (m.cover || '');
                posterPath = posterPath ? String(posterPath).replace(/^http:\/\//, 'https://') : '';
                if (!posterPath) posterPath = PLACEHOLDER_POSTER;
                
                if (currentMediaTab === 'anime') {
                    return `
                        <div class="elite-card" onclick="openAnime('${m.id}', '${title.replace(/'/g, "\\'")}', '${posterPath.replace(/'/g, "\\'")}', '${m.episodes || ''}')">
                            <div class="movie-thumb"><img src="${posterPath}" data-alt="${(m.coverAlt || '').replace(/'/g, "\\'")}" loading="eager" referrerpolicy="no-referrer" onerror="if(this.dataset.alt&&this.src!==this.dataset.alt){this.src=this.dataset.alt}else{this.onerror=null;this.src=PLACEHOLDER_POSTER}"></div>
                            <div class="game-title">${title}</div>
                        </div>
                    `;
                } else if (currentMediaTab === 'movie') {
                    const embedUrl = `https://cinesrc.st/embed/movie/${m.id}`;
                    return `
                        <div class="elite-card" onclick="openGame('${embedUrl}', '${title.replace(/'/g, "\\'")}', '${posterPath}', '')">
                            <div class="movie-thumb"><img src="${posterPath}" loading="eager" referrerpolicy="no-referrer" crossorigin="anonymous" onerror="this.onerror=null;this.src=PLACEHOLDER_POSTER"></div>
                            <div class="game-title">${title}</div>
                        </div>
                    `;
                } else {
                    return `
                        <div class="elite-card" onclick="openTVShow('${m.id}', '${title.replace(/'/g, "\\'")}', '${posterPath}')">
                            <div class="movie-thumb"><img src="${posterPath}" loading="eager" referrerpolicy="no-referrer" crossorigin="anonymous" onerror="this.onerror=null;this.src=PLACEHOLDER_POSTER"></div>
                            <div class="game-title">${title}</div>
                        </div>
                    `;
                }
            }).join('');
        }


        // --- TV EPISODIC LOGIC ENGINE ---
        async function openTVShow(showId, title, icon) {
            if (isViewerLocked()) return;
            document.getElementById('activeGameTitle').innerText = title + " (loading...)";
            document.getElementById('activeGameIcon').src = icon;
            document.getElementById('activeGameDesc').innerText = '';
            
            const controlsBar = document.getElementById('showControlsBar');
            controlsBar.style.display = 'flex';

            const overlay = document.getElementById('gameOverlay');
            overlay.style.display = 'flex';
            setTimeout(() => overlay.classList.add('active'), 10);
            document.body.style.overflow = 'hidden';

            const showData = await tmdbFetch(`/tv/${showId}?language=en-US`);
            if (!showData || !showData.seasons || showData.seasons.length === 0) {
                document.getElementById('activeGameTitle').innerText = title;
            const url = `https://cinesrc.st/embed/tv/${showId}?s=1&e=1`;
            document.getElementById('gameFrame').src = url;
            if (isHost) {
                Object.values(dataConns).forEach(conn => { if (conn.open) conn.send({type: 'iframe', url, title, icon, desc: ''}); });
            }
            return;
        }

            activeShowData = showData;
            document.getElementById('activeGameTitle').innerText = title;

            const seasonSelect = document.getElementById('seasonSelect');
            seasonSelect.innerHTML = showData.seasons
                .filter(s => s.season_number > 0)
                .map(s => `<option value="${s.season_number}">${s.name}</option>`).join('');

            if(seasonSelect.innerHTML === "") {
                seasonSelect.innerHTML = showData.seasons.map(s => `<option value="${s.season_number}">${s.name}</option>`).join('');
            }

            await loadEpisodesForSelectedSeason();
            if (isHost) {
                const url = document.getElementById('gameFrame').src;
                if (url) {
                    Object.values(dataConns).forEach(conn => { if (conn.open) conn.send({type: 'iframe', url, title, icon, desc: ''}); });
                }
            }
        }

        async function loadEpisodesForSelectedSeason() {
            if (!activeShowData) return;
            const seasonNum = document.getElementById('seasonSelect').value;
            const episodeSelect = document.getElementById('episodeSelect');
            episodeSelect.innerHTML = '<option>Loading...</option>';

            const seasonData = await tmdbFetch(`/tv/${activeShowData.id}/season/${seasonNum}?language=en-US`);
            if (seasonData && seasonData.episodes) {
                episodeSelect.innerHTML = seasonData.episodes.map(e => 
                    `<option value="${e.episode_number}">Ep ${e.episode_number}: ${e.name || ('Episode ' + e.episode_number)}</option>`
                ).join('');
                
                updateTVFrameSource();
            } else {
                episodeSelect.innerHTML = '<option value="1">Episode 1</option>';
                updateTVFrameSource();
            }
        }





        function updateTVFrameSource() {
            if (!activeShowData) return;
            const id = activeShowData.id;
            const season = document.getElementById('seasonSelect').value;
            const episode = document.getElementById('episodeSelect').value;
            const url = `https://cinesrc.st/embed/tv/${id}?s=${season}&e=${episode}`;
            document.getElementById('gameFrame').src = url;
            if (isHost) {
                Object.values(dataConns).forEach(conn => { if (conn.open) conn.send({type: 'url', url}); });
            }
        }

        // --- BASELINE APP STRUCTS ---
        let currentAnimeData = { id: null, ep: 1, type: 'sub' };

        function buildAnimeUrl(id, ep, type) {
            return `https://megaplay.buzz/stream/ani/${id}/${ep}/${type}`;
        }

        function openAnime(id, title, icon, eps) {
            if (isViewerLocked()) return;
            const epCount = parseInt(eps) || null;
            currentAnimeData = { id, ep: 1, type: 'sub', eps: epCount };
            const controlsBar = document.getElementById('showControlsBar');
            controlsBar.style.display = 'flex';
            const seasonSelect = document.getElementById('seasonSelect');
            seasonSelect.innerHTML = '<option value="sub">Sub</option><option value="dub">Dub</option>';
            const episodeSelect = document.getElementById('episodeSelect');
            let html = '';
            const max = epCount && epCount > 0 ? epCount : 50;
            for (let i = 1; i <= max; i++) {
                html += `<option value="${i}">Episode ${i}</option>`;
            }
            episodeSelect.innerHTML = html;
            const overlay = document.getElementById('gameOverlay');
            document.getElementById('activeGameTitle').innerText = title;
            document.getElementById('activeGameIcon').src = icon;
            document.getElementById('activeGameDesc').innerText = '';
            const url = buildAnimeUrl(id, 1, 'sub');
            document.getElementById('gameFrame').src = url;
            overlay.style.display = 'flex';
            setTimeout(() => overlay.classList.add('active'), 10);
            document.body.style.overflow = 'hidden';
            if (isHost) {
                Object.values(dataConns).forEach(conn => { if (conn.open) conn.send({type: 'iframe', url, title, icon, desc: ''}); });
            }
        }

        function onSeasonChange() {
            if (currentMediaTab === 'anime' || currentAnimeData.id) {
                currentAnimeData.type = document.getElementById('seasonSelect').value;
                currentAnimeData.ep = document.getElementById('episodeSelect').value || 1;
                const url = buildAnimeUrl(currentAnimeData.id, currentAnimeData.ep, currentAnimeData.type);
                document.getElementById('gameFrame').src = url;
                if (isHost) Object.values(dataConns).forEach(conn => { if (conn.open) conn.send({type: 'url', url}); });
                return;
            }
            loadEpisodesForSelectedSeason();
        }

        function onEpisodeChange() {
            if (currentMediaTab === 'anime' || currentAnimeData.id) {
                currentAnimeData.type = document.getElementById('seasonSelect').value;
                currentAnimeData.ep = document.getElementById('episodeSelect').value || 1;
                const url = buildAnimeUrl(currentAnimeData.id, currentAnimeData.ep, currentAnimeData.type);
                document.getElementById('gameFrame').src = url;
                if (isHost) Object.values(dataConns).forEach(conn => { if (conn.open) conn.send({type: 'url', url}); });
                return;
            }
            updateTVFrameSource();
        }

        function openGame(url, title, icon, desc) {
            if (isViewerLocked()) return;
            document.getElementById('showControlsBar').style.display = 'none';
            activeShowData = null;
            currentAnimeData = { id: null, ep: 1, type: 'sub' };
            currentAnimeData = { id: null, ep: 1, type: 'sub' };

            const overlay = document.getElementById('gameOverlay');
            document.getElementById('activeGameTitle').innerText = title;
            document.getElementById('activeGameIcon').src = icon;
            document.getElementById('activeGameDesc').innerText = desc || '';
            document.getElementById('gameFrame').src = url;
            overlay.style.display = 'flex';
            setTimeout(() => overlay.classList.add('active'), 10);
            document.body.style.overflow = 'hidden';
            if (isHost) {
                Object.values(dataConns).forEach(conn => { if (conn.open) conn.send({type: 'iframe', url, title, icon, desc: desc || ''}); });
            }
        }

        function closeGame() {
            const overlay = document.getElementById('gameOverlay');
            overlay.classList.remove('active');
            setTimeout(() => { 
                overlay.style.display = 'none'; 
                document.getElementById('gameFrame').src = ''; 
                document.getElementById('showControlsBar').style.display = 'none';
                document.getElementById('activeGameDesc').innerText = '';
                activeShowData = null;
            }, 400);
            document.body.style.overflow = 'auto';
            leaveParty();
        }

        function toggleFullscreen() {
            const frame = document.getElementById('gameFrame');
            if (frame.requestFullscreen) frame.requestFullscreen();
            else if (frame.webkitRequestFullscreen) frame.webkitRequestFullscreen();
        }

        function showPage(p, b) {
            document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            document.getElementById(p).classList.add('active');
            b.classList.add('active');
            if (p === 'movies' && currentMediaTab !== 'movie') {
                switchMediaTab('movie');
            }
        }

        /* --- PARTY SYSTEM (ELITE v2) --- */
        let peer = null;
        let localStream = null;
        let screenStream = null;
        let activeCalls = {};
        let dataConns = {};
        let myDisplayName = "Guest";

        function togglePartyModal() { document.getElementById('partyModal').classList.toggle('active'); }
        function closePartyModal() { document.getElementById('partyModal').classList.remove('active'); }

        async function initCamera() {
            try {
                localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                const localVid = document.getElementById('localVideo');
                localVid.srcObject = localStream;
                localVid.onloadedmetadata = () => localVid.play();
                
                myDisplayName = document.getElementById('partyName').value || "Guest";
                document.getElementById('localNameLabel').innerText = myDisplayName + " (You)";
                document.getElementById('localPlaceholder').innerText = myDisplayName.charAt(0).toUpperCase();
                return true;
            } catch (err) {
                alert("Camera access denied. You can't join without a camera.");
                return false;
            }
        }

        async function startHost() {
            if (!(await initCamera())) return;
            isHost = true;
            const code = Math.floor(10000 + Math.random() * 90000).toString();
            if (typeof Peer === 'undefined') { alert('Party service failed to load. Please refresh and try again.'); leaveParty(); return; }
            peer = new Peer('elite-' + code);
            
            peer.on('error', (err) => { console.error('Peer error:', err); });
            peer.on('open', (id) => {
                document.getElementById('partyCodeDisplay').innerText = code;
                document.getElementById('partySidebar').classList.add('active');
                closePartyModal();
            });

            peer.on('connection', (conn) => {
                if (Object.keys(dataConns).length >= 3) {
                    conn.on('open', () => {
                        conn.send({type: 'error', msg: 'this is just a reminder there are 4+ people in this room so it will get laggy'});
                        setTimeout(() => conn.close(), 500);
                    });
                    return;
                }
                setupDataConn(conn);
                conn.on('open', () => {
                    try {
                        const url = document.getElementById('gameFrame').src;
                        if (url) {
                            conn.send({type: 'iframe', url, title: document.getElementById('activeGameTitle').innerText, icon: document.getElementById('activeGameIcon').src, desc: document.getElementById('activeGameDesc').innerText });
                        }
                    } catch(e) {}
                });
            });

            peer.on('call', (call) => {
                call.answer(localStream);
                handleCall(call);
            });
        }

        async function startJoin() {
            const code = document.getElementById('partyJoinCode').value;
            if (code.length !== 5) return alert("Enter 5-digit code");
            if (!(await initCamera())) return;
            isHost = false;
            if (typeof Peer === 'undefined') { alert('Party service failed to load. Please refresh and try again.'); leaveParty(); return; }
            peer = new Peer();
            peer.on('error', (err) => { console.error('Peer error:', err); });
            peer.on('open', (id) => {
                const conn = peer.connect('elite-' + code);
                setupDataConn(conn);
                conn.on('open', () => { try { conn.send({type: 'syncRequest'}); } catch(e) {} });
                const call = peer.call('elite-' + code, localStream);
                handleCall(call);
                
                document.getElementById('partyCodeDisplay').innerText = code;
                document.getElementById('partySidebar').classList.add('active');
                closePartyModal();
            });
        }

        let isHost = false;

        function isViewerLocked() {
            return peer && !isHost;
        }

        function setupDataConn(conn) {
            dataConns[conn.peer] = conn;
            conn.on('open', () => {
                conn.send({type: 'name', name: myDisplayName});
                if (isHost) {
                    try {
                        conn.send({type: 'iframe', url: document.getElementById('gameFrame').src, title: document.getElementById('activeGameTitle').innerText, icon: document.getElementById('activeGameIcon').src, desc: document.getElementById('activeGameDesc').innerText });
                    } catch(e) {}
                }
            });
            conn.on('data', (data) => {
                if(data.type === 'error') alert(data.msg);
                if(data.type === 'name') updatePeerLabel(conn.peer, data.name);
                if(data.type === 'chat') appendMsg(data.name, data.msg);
                if(isHost && data.type === 'syncRequest') {
                    try {
                        const url = document.getElementById('gameFrame').src;
                        if (url) conn.send({type: 'iframe', url, title: document.getElementById('activeGameTitle').innerText, icon: document.getElementById('activeGameIcon').src, desc: document.getElementById('activeGameDesc').innerText});
                    } catch(e) {}
                }
                if(!isHost && data.type === 'iframe') {
                    try {
                        document.getElementById('showControlsBar').style.display = 'none';
                        activeShowData = null;
                        currentAnimeData = { id: null, ep: 1, type: 'sub' };
                        const overlay = document.getElementById('gameOverlay');
                        document.getElementById('activeGameTitle').innerText = data.title || document.getElementById('activeGameTitle').innerText;
                        document.getElementById('activeGameIcon').src = data.icon || document.getElementById('activeGameIcon').src;
                        document.getElementById('activeGameDesc').innerText = data.desc || '';
                        document.getElementById('gameFrame').src = data.url;
                        overlay.style.display = 'flex';
                        setTimeout(() => overlay.classList.add('active'), 10);
                        document.body.style.overflow = 'hidden';
                    } catch(e) {}
                }
                if(!isHost && data.type === 'url') {
                    try { document.getElementById('gameFrame').src = data.url; } catch(e) {}
                }
            });
            conn.on('close', () => removePeer(conn.peer));
        }

        function handleCall(call) {
            activeCalls[call.peer] = call;
            call.on('stream', (remoteStream) => {
                if (document.getElementById('vid-' + call.peer)) return;
                const container = document.createElement('div');
                container.className = 'video-container';
                container.id = 'vid-' + call.peer;
                const video = document.createElement('video');
                video.srcObject = remoteStream;
                video.autoplay = true;
                video.playsInline = true;
                const placeholder = document.createElement('div');
                placeholder.className = 'cam-placeholder';
                placeholder.innerText = "?";
                const label = document.createElement('div');
                label.className = 'video-label';
                label.innerText = "Guest";
                container.append(video, placeholder, label);
                document.getElementById('videoGrid').appendChild(container);
                if (isHost) {
                    try {
                        const frameSrc = document.getElementById('gameFrame').src;
                        const title = document.getElementById('activeGameTitle').innerText;
                        const icon = document.getElementById('activeGameIcon').src;
                        const desc = document.getElementById('activeGameDesc').innerText;
                        if (frameSrc) {
                            Object.values(dataConns).forEach(conn => { if (conn.open) conn.send({type: 'iframe', url: frameSrc, title, icon, desc}); });
                        }
                    } catch(e) {}
                }
            });
            call.on('close', () => removePeer(call.peer));
        }

        function updatePeerLabel(peerId, name) {
            const el = document.getElementById('vid-' + peerId);
            if(el) {
                el.querySelector('.video-label').innerText = name;
                el.querySelector('.cam-placeholder').innerText = name.charAt(0).toUpperCase();
            }
        }

        function removePeer(peerId) {
            if(document.getElementById('vid-' + peerId)) document.getElementById('vid-' + peerId).remove();
            delete activeCalls[peerId];
            delete dataConns[peerId];
        }

        /* --- CONTROLS --- */
        function toggleMic() {
            const track = localStream.getAudioTracks()[0];
            track.enabled = !track.enabled;
            document.getElementById('micIcon').className = track.enabled ? 'fas fa-microphone' : 'fas fa-microphone-slash';
        }

        function toggleCam() {
            const track = localStream.getVideoTracks()[0];
            track.enabled = !track.enabled;
            document.getElementById('localVideo').style.opacity = track.enabled ? "1" : "0";
            document.getElementById('camIcon').className = track.enabled ? 'fas fa-video' : 'fas fa-video-slash';
        }

        async function toggleScreenShare() {
            if (screenStream) {
                screenStream.getTracks().forEach(t => t.stop());
                screenStream = null;
                replaceStream(localStream);
            } else {
                try {
                    screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
                    replaceStream(screenStream);
                    screenStream.getVideoTracks()[0].onended = () => toggleScreenShare();
                } catch (e) {}
            }
        }

        function replaceStream(stream) {
            document.getElementById('localVideo').srcObject = stream;
            Object.values(activeCalls).forEach(call => {
                const videoTrack = stream.getVideoTracks()[0];
                const sender = call.peerConnection.getSenders().find(s => s.track.kind === 'video');
                if (sender) sender.replaceTrack(videoTrack);
            });
        }

        /* --- CHAT --- */
        function sendChat() {
            const input = document.getElementById('chatInput');
            const msg = input.value.trim();
            if(!msg) return;
            appendMsg("You", msg);
            Object.values(dataConns).forEach(conn => conn.send({type: 'chat', name: myDisplayName, msg: msg}));
            input.value = "";
        }

        function appendMsg(user, msg) {
            const chatMsgs = document.getElementById('chatMsgs');
            const div = document.createElement('div');
            div.className = 'msg';
            div.innerHTML = `<span class="msg-user">${user}:</span> ${msg}`;
            chatMsgs.appendChild(div);
            chatMsgs.scrollTop = chatMsgs.scrollHeight;
        }

        function leaveParty() {
            if (peer) peer.destroy();
            if (localStream) localStream.getTracks().forEach(track => track.stop());
            if (screenStream) screenStream.getTracks().forEach(t => t.stop());
            document.getElementById('partySidebar').classList.remove('active');
            document.getElementById('videoGrid').innerHTML = `<div class="video-container" id="localVideoContainer"><video id="localVideo" autoplay muted playsinline></video><div class="cam-placeholder" id="localPlaceholder">?</div><div class="video-label" id="localNameLabel">You</div></div>`;
            document.getElementById('chatMsgs').innerHTML = "";
            activeCalls = {}; dataConns = {}; peer = null;
            isHost = false;
        }

        /* --- SETTINGS CONTROLS --- */
        function launchBlank() {
            const url = location.href;
            const w = window.open('about:blank');
            setTimeout(() => {
                if (w) w.document.write(`<script>location.replace(${JSON.stringify(url)});<\/script>`);
            }, 50);
        }

        function setGradientSpeed(val) {
            val = Math.min(60, Math.max(4, parseInt(val, 10) || 22));
            settings.gradientSpeed = val;
            document.documentElement.style.setProperty('--bg-speed', val + 's');
            const out = document.getElementById('bgSpeedValue');
            if (out) out.innerText = val + 's';
            const range = document.getElementById('bgSpeedRange');
            if (range) range.value = val;
            try { localStorage.setItem('bg_speed', val); } catch(e) {}
        }

        let panicBinding = false;
        function startBinding() {
            panicBinding = true;
            const btn = document.getElementById('panicBindBtn');
            btn.innerText = 'press a key...';
            btn.blur();
        }

        document.addEventListener('keydown', (e) => {
            if (panicBinding) {
                panicBinding = false;
                settings.panicKey = e.key;
                document.getElementById('panicBindBtn').innerText = settings.panicKey;
                e.preventDefault();
                return;
            }
            if (e.key === settings.panicKey) {
                window.location.href = settings.panicUrl;
            }
        });

        /* --- STARFIELD & SEARCH --- */
        const searchInput = document.getElementById('gameSearch');
        const dropdown = document.getElementById('searchDropdown');
        searchInput.addEventListener('input', () => {
            const val = searchInput.value.toLowerCase();
            dropdown.innerHTML = "";
            if (val.length < 1) { dropdown.style.display = 'none'; return; }
            const allItems = [...gameList, ...appList];
            const filtered = allItems.filter(item => item.n.toLowerCase().includes(val));
            if (filtered.length > 0) {
                dropdown.style.display = 'block';
                filtered.forEach(item => {
                    const div = document.createElement('div');
                    div.className = 'search-item';
                    div.innerHTML = `<img src="${item.i}" onerror="this.style.display='none'"><span>${item.n}</span>`;
                    div.onclick = () => { openGame(item.u, item.n, item.i, item.d || ''); dropdown.style.display='none'; };
                    dropdown.appendChild(div);
                });
            } else { dropdown.style.display = 'none'; }
        });

        initElite();
    



    