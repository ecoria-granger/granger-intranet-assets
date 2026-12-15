// Decoración navideña para la intranet: guirnalda de luces, nieve y saludo en el encabezado,
// gorro de Papá Noel en el calendario, fiestas marcadas, acebo en las tarjetas y copitos en el fondo.
// Se activa sola entre el 1 de diciembre y el 6 de enero.
// Del 26/12 al 6/1 el saludo cambia a "¡Feliz <año>!".
// Para verla fuera de esas fechas: ?navidad=1 (Navidad) o ?navidad=nuevo (Año Nuevo) en la URL.
(function() {
    var DESDE = { mes: 12, dia: 1 };    // 1 de diciembre
    var NUEVO = { mes: 12, dia: 26 };   // desde acá, saludo de Año Nuevo
    var HASTA = { mes: 1,  dia: 6 };    // 6 de enero (Reyes)

    // Devuelve null (fuera de temporada), 'navidad' o 'nuevo'
    function modo() {
        var q = location.search;
        if (/[?&]navidad=nuevo/.test(q)) return 'nuevo';
        if (/[?&]navidad=1/.test(q)) return 'navidad';
        var h = new Date(), md = (h.getMonth() + 1) * 100 + h.getDate();
        var d = DESDE.mes * 100 + DESDE.dia, n = NUEVO.mes * 100 + NUEVO.dia, a = HASTA.mes * 100 + HASTA.dia;
        if (md >= n || md <= a) return 'nuevo';
        if (md >= d) return 'navidad';
        return null;
    }

    // Íconos dibujados (SVG) para no depender de imágenes externas
    var SVG_GORRO =
        '<svg viewBox="0 0 64 56" width="100%" height="100%" aria-hidden="true">' +
            '<path d="M8 42 C14 22 28 6 46 8 C54 9 58 16 56 24 C52 20 47 19 44 22 C46 30 50 36 54 42 Z" fill="#c81e1e"/>' +
            '<path d="M44 22 C47 19 52 20 56 24 C55 28 53 31 51 33 C49 30 46 26 44 22 Z" fill="#a51616"/>' +
            '<rect x="4" y="40" width="54" height="11" rx="5.5" fill="#fff" stroke="#e5e2da" stroke-width="1"/>' +
            '<circle cx="54" cy="30" r="6" fill="#fff" stroke="#e5e2da" stroke-width="1"/>' +
        '</svg>';
    var SVG_ACEBO =
        '<svg viewBox="0 0 34 18" width="26" height="14" aria-hidden="true" style="flex-shrink:0;">' +
            '<path d="M16 10 C12 4 6 2 1 4 C3 6 2 8 4 9 C3 11 5 12 6 13 C9 14 13 13 16 10 Z" fill="#15803d"/>' +
            '<path d="M18 10 C22 4 28 2 33 4 C31 6 32 8 30 9 C31 11 29 12 28 13 C25 14 21 13 18 10 Z" fill="#166534"/>' +
            '<circle cx="14.5" cy="11.5" r="3" fill="#dc2626"/><circle cx="19.5" cy="11.5" r="3" fill="#dc2626"/>' +
            '<circle cx="17" cy="7.5" r="3" fill="#ef4444"/>' +
        '</svg>';
    // Papá Noel en su trineo con dos renos (mira hacia la derecha, que es hacia donde vuela)
    var RENO =
        '<ellipse cx="0" cy="0" rx="19" ry="8.5" fill="#8b5a2b"/>' +
        '<path d="M-17 -2 Q-24 -6 -22 -10" stroke="#8b5a2b" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M14 -4 L24 -17" stroke="#8b5a2b" stroke-width="7" stroke-linecap="round"/>' +
        '<ellipse cx="28" cy="-19" rx="7.5" ry="5" fill="#8b5a2b"/>' +
        '<circle cx="27" cy="-21" r="1.1" fill="#22201c"/>' +
        '<path d="M24 -23 L20 -33 M21.5 -29 L16 -31 M27 -23 L28 -34 M27.6 -30 L33 -33" stroke="#6b4423" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<path d="M12 4 L24 10 M8 5 L18 14 M-12 4 L-24 9 M-8 5 L-18 13" stroke="#6b4423" stroke-width="2.6" stroke-linecap="round"/>';
    var SVG_TRINEO =
        '<svg viewBox="0 0 250 90" width="250" height="90" aria-hidden="true" style="overflow:visible;">' +
            // Estela de brillitos
            '<circle cx="-6" cy="58" r="2.2" fill="#f7e08f" opacity=".9"/>' +
            '<circle cx="-20" cy="54" r="1.7" fill="#f7e08f" opacity=".65"/>' +
            '<circle cx="-33" cy="57" r="1.3" fill="#f7e08f" opacity=".45"/>' +
            '<circle cx="-46" cy="52" r="1" fill="#f7e08f" opacity=".3"/>' +
            // Riendas
            '<path d="M86 42 Q130 30 178 44 M86 42 Q150 40 226 36" stroke="#c9a227" stroke-width="1.2" fill="none"/>' +
            // Renos
            '<g transform="translate(160 52)">' + RENO + '</g>' +
            '<g transform="translate(208 46)">' + RENO + '</g>' +
            '<circle cx="243" cy="27" r="2.6" fill="#ef4444"/>' +
            '<circle cx="243" cy="27" r="5" fill="#ef4444" opacity=".25"/>' +
            // Bolsa de regalos
            '<ellipse cx="30" cy="34" rx="15" ry="13" fill="#a0522d"/>' +
            '<path d="M24 22 Q30 16 36 22" stroke="#7a3e1f" stroke-width="2" fill="none"/>' +
            '<rect x="20" y="16" width="11" height="10" rx="1.5" fill="#15803d"/>' +
            '<rect x="24.6" y="16" width="1.8" height="10" fill="#f7e08f"/>' +
            // Papá Noel
            '<ellipse cx="62" cy="36" rx="13" ry="12" fill="#c81e1e"/>' +
            '<rect x="49" y="37" width="26" height="4" fill="#22201c"/>' +
            '<rect x="60" y="36.5" width="5" height="5" rx="1" fill="#c9a227"/>' +
            '<path d="M70 32 Q80 34 86 42" stroke="#c81e1e" stroke-width="5" fill="none" stroke-linecap="round"/>' +
            '<circle cx="86" cy="42" r="2.8" fill="#22201c"/>' +
            '<circle cx="66" cy="20" r="6.5" fill="#f5c9a5"/>' +
            '<path d="M59 21 Q60 33 66 34 Q73 33 73 21 Q70 26 66 25 Q62 26 59 21 Z" fill="#fff"/>' +
            '<circle cx="68.5" cy="18.5" r="1" fill="#22201c"/>' +
            '<path d="M58 15 Q60 4 52 2 Q66 0 73 14 Z" fill="#c81e1e"/>' +
            '<rect x="57" y="13" width="17" height="4.5" rx="2.2" fill="#fff"/>' +
            '<circle cx="51.5" cy="3" r="3.2" fill="#fff"/>' +
            // Trineo
            '<path d="M16 42 L92 42 Q102 42 100 54 Q97 64 82 64 L30 64 Q16 64 16 42 Z" fill="#c81e1e"/>' +
            '<path d="M16 42 Q8 32 18 27" stroke="#c81e1e" stroke-width="5" fill="none" stroke-linecap="round"/>' +
            '<path d="M19 50 L98 50" stroke="#c9a227" stroke-width="2.2"/>' +
            '<path d="M30 64 L30 74 M78 64 L78 74" stroke="#c9a227" stroke-width="2.4"/>' +
            '<path d="M8 74 L92 74 Q108 74 106 62" stroke="#c9a227" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '</svg>';

    // Copito para el fondo (va como data URI, por eso los # van como %23)
    var FONDO_COPOS = "url(\"data:image/svg+xml," +
        "%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E" +
        "%3Cg stroke='%23e6dcc6' stroke-width='1.4' stroke-linecap='round' fill='none'%3E" +
        "%3Cg transform='translate(30 34)'%3E%3Cpath d='M0-9V9M-7.8-4.5L7.8 4.5M-7.8 4.5L7.8-4.5'/%3E%3C/g%3E" +
        "%3Cg transform='translate(102 96) scale(.7)'%3E%3Cpath d='M0-9V9M-7.8-4.5L7.8 4.5M-7.8 4.5L7.8-4.5'/%3E%3C/g%3E" +
        "%3C/g%3E%3Ccircle cx='98' cy='26' r='1.6' fill='%23e6dcc6'/%3E%3Ccircle cx='38' cy='112' r='1.3' fill='%23e6dcc6'/%3E" +
        "%3C/svg%3E\")";

    function init() {
        var hero = document.querySelector('.ig-hero');
        var temporada = modo();
        if (!hero || !temporada || document.getElementById('ig-xmas-css')) return;

        // Que el calendario marque Nochebuena, Navidad y Fin de año
        window.IG_NAVIDAD = true;
        if (typeof window.igCalRefresh === 'function') window.igCalRefresh();

        var reducirMovimiento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // ---- Estilos ----
        var css = document.createElement('style');
        css.id = 'ig-xmas-css';
        css.textContent =
            '.ig-hero{padding-top:44px !important;}' +
            '.ig-hero > h1, .ig-hero > p, .ig-xmas-badge{position:relative;z-index:2;}' +
            '.ig-xmas-snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;}' +
            '.ig-xmas-lights{position:absolute;left:0;right:6px;top:0;height:30px;pointer-events:none;z-index:3;}' +
            '.ig-xmas-lights svg{position:absolute;left:0;top:0;}' +
            '.ig-xmas-bulb{position:absolute;width:9px;height:13px;margin-left:-4.5px;border-radius:50% 50% 50% 50% / 40% 40% 60% 60%;' +
                'animation:igXmasBlink 1.6s ease-in-out infinite alternate;}' +
            '.ig-xmas-bulb::before{content:"";position:absolute;left:2px;top:-3px;width:5px;height:4px;border-radius:1px;background:#5f5e5a;}' +
            '@keyframes igXmasBlink{0%{opacity:.35;box-shadow:none;}100%{opacity:1;box-shadow:0 0 8px 2px currentColor;}}' +
            '.ig-xmas-badge{position:absolute !important;right:34px;top:50%;margin-top:6px;transform:translateY(-50%);' +
                'display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;' +
                'background:rgba(255,255,255,0.06);border:1px solid rgba(241,138,0,0.45);' +
                'color:#fff;font-size:13px;font-weight:500;white-space:nowrap;}' +
            '.ig-xmas-badge b{color:#f18a00;font-weight:600;}' +
            '.ig-xmas-badge span{font-size:18px;line-height:1;}' +
            '@media (max-width:768px){' +
                '.ig-hero{padding-top:38px !important;}' +
                '.ig-xmas-badge{position:relative !important;right:auto;top:auto;margin-top:12px;transform:none;' +
                    'display:inline-flex;font-size:12px;padding:6px 12px;}' +
            '}' +
            '@media (prefers-reduced-motion:reduce){.ig-xmas-bulb{animation:none;opacity:1;}}' +
            // Fondo con copitos (selector más específico para ganarle al background de la página)
            'body #wrap{background-image:' + FONDO_COPOS + ' !important;background-repeat:repeat !important;}' +
            // Gorro de Papá Noel en la tarjeta del calendario
            '.ig-xmas-cal{position:relative;}' +
            '.ig-xmas-gorro{position:absolute;left:-16px;top:-22px;width:50px;height:44px;transform:rotate(-22deg);' +
                'pointer-events:none;z-index:2;filter:drop-shadow(0 2px 2px rgba(34,32,28,0.18));}' +
            // Acebo en los títulos de las tarjetas
            '.ig-xmas-acebo{display:inline-flex;margin-left:2px;}' +
            // Accesos: borde rojo al pasar el mouse
            '.ig-access-btn:hover, .ig-events-cta:hover{border-color:#c81e1e !important;}' +
            '.ig-access-btn:hover i{color:#c81e1e !important;}' +
            '@media (max-width:768px){.ig-xmas-gorro{left:-8px;top:-18px;width:40px;height:35px;}}' +
            // Escena de Papá Noel en trineo: llena el espacio libre debajo de los accesos
            '.ig-xmas-colfill{align-self:stretch;}' +
            '.ig-xmas-escena{flex:1;min-height:160px;position:relative;overflow:hidden;border-radius:14px;' +
                'background:linear-gradient(180deg,#16213e 0%,#1d2340 45%,#22201c 100%);' +
                'border:0.5px solid rgba(34,32,28,0.12);}' +
            '.ig-xmas-luna{position:absolute;right:28px;top:20px;width:34px;height:34px;border-radius:50%;' +
                'background:#f5ecd0;box-shadow:0 0 18px 6px rgba(245,236,208,0.25);}' +
            '.ig-xmas-luna::after{content:"";position:absolute;left:9px;top:-4px;width:34px;height:34px;border-radius:50%;background:#18213d;}' +
            '.ig-xmas-estrella{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;' +
                'animation:igXmasTitila 2.4s ease-in-out infinite alternate;}' +
            '@keyframes igXmasTitila{0%{opacity:.25;}100%{opacity:1;}}' +
            '.ig-xmas-vuelo{position:absolute;left:0;top:22%;width:100%;height:90px;' +
                'animation:igXmasVuelo 13s linear infinite;}' +
            '.ig-xmas-vuelo svg{animation:igXmasBalanceo 2.2s ease-in-out infinite alternate;}' +
            '@keyframes igXmasVuelo{0%{transform:translate(-300px,26px);}100%{transform:translate(100%,-18px);}}' +
            '@keyframes igXmasBalanceo{0%{transform:translateY(-5px) rotate(-2deg);}100%{transform:translateY(5px) rotate(1deg);}}' +
            '.ig-xmas-suelo{position:absolute;left:0;right:0;bottom:0;height:48px;}' +
            '@media (max-width:768px){.ig-xmas-escena{display:none;}}' +
            '@media (prefers-reduced-motion:reduce){' +
                '.ig-xmas-vuelo{animation:none;left:50%;margin-left:-125px;width:250px;}' +
                '.ig-xmas-vuelo svg, .ig-xmas-estrella{animation:none;}' +
            '}';
        document.head.appendChild(css);

        // ---- Saludo (Navidad o Año Nuevo) ----
        var badge = document.createElement('div');
        badge.className = 'ig-xmas-badge';
        if (temporada === 'nuevo') {
            var h = new Date();
            var anio = h.getMonth() === 11 ? h.getFullYear() + 1 : h.getFullYear();
            badge.innerHTML = '<span>🥂</span><div><b>¡Feliz ' + anio + '!</b> · Equipo Granger</div>';
        } else {
            badge.innerHTML = '<span>🎄</span><div><b>Felices Fiestas</b> · Equipo Granger</div>';
        }
        hero.appendChild(badge);

        // ---- Gorro en el calendario ----
        var grid = document.getElementById('ig-cal-grid');
        var cardCal = grid && grid.closest ? grid.closest('.ig-card') : null;
        if (cardCal) {
            cardCal.classList.add('ig-xmas-cal');
            var gorro = document.createElement('div');
            gorro.className = 'ig-xmas-gorro';
            gorro.innerHTML = SVG_GORRO;
            cardCal.appendChild(gorro);
        }

        // ---- Acebo en los títulos de las tarjetas ----
        var titulos = document.querySelectorAll('.ig-card-title');
        for (var k = 0; k < titulos.length; k++) {
            var acebo = document.createElement('span');
            acebo.className = 'ig-xmas-acebo';
            acebo.innerHTML = SVG_ACEBO;
            titulos[k].appendChild(acebo);
        }

        // ---- Papá Noel en trineo, debajo de las cards de la columna izquierda ----
        var colIzq = document.querySelector('.ig-col-left');
        if (colIzq) {
            colIzq.classList.add('ig-xmas-colfill');
            var escena = document.createElement('div');
            escena.className = 'ig-xmas-escena';
            var estrellas = '';
            for (var e = 0; e < 26; e++) {
                estrellas += '<span class="ig-xmas-estrella" style="left:' + (Math.random() * 100).toFixed(1) + '%;' +
                    'top:' + (Math.random() * 60).toFixed(1) + '%;animation-delay:' + (Math.random() * 2.4).toFixed(2) + 's;' +
                    (Math.random() < 0.3 ? 'width:3px;height:3px;' : '') + '"></span>';
            }
            escena.innerHTML = estrellas +
                '<div class="ig-xmas-luna"></div>' +
                '<div class="ig-xmas-vuelo">' + SVG_TRINEO + '</div>' +
                '<svg class="ig-xmas-suelo" viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true">' +
                    '<path d="M0 30 Q60 14 130 26 T270 22 T400 28 L400 48 L0 48 Z" fill="#f7f2e7" opacity=".9"/>' +
                    '<path d="M0 38 Q90 26 190 36 T400 34 L400 48 L0 48 Z" fill="#fff"/>' +
                    '<path d="M40 30 L48 12 L56 30 Z M44 22 L48 6 L52 22 Z" fill="#0f3d2e"/>' +
                    '<path d="M330 30 L340 8 L350 30 Z M335 20 L340 2 L345 20 Z" fill="#0f3d2e"/>' +
                    '<path d="M356 32 L363 18 L370 32 Z" fill="#14532d"/>' +
                '</svg>';
            colIzq.appendChild(escena);
        }

        // ---- Guirnalda de luces ----
        var lights = document.createElement('div');
        lights.className = 'ig-xmas-lights';
        hero.appendChild(lights);

        var COLORES = ['#ef4444', '#22c55e', '#f18a00', '#3b82f6', '#facc15'];
        function armarGuirnalda() {
            var w = lights.offsetWidth;
            if (!w) return;
            var tramo = w < 500 ? 44 : 58;
            var n = Math.max(4, Math.round(w / tramo));
            var seg = w / n, d = 'M0,2', html = '';
            for (var i = 0; i < n; i++) {
                var x0 = i * seg;
                d += ' Q' + (x0 + seg / 2).toFixed(1) + ',22 ' + (x0 + seg).toFixed(1) + ',2';
                var color = COLORES[i % COLORES.length];
                html += '<div class="ig-xmas-bulb" style="left:' + (x0 + seg / 2).toFixed(1) + 'px;top:14px;' +
                        'background:' + color + ';color:' + color + ';animation-delay:' + ((i % 3) * 0.55).toFixed(2) + 's;"></div>';
            }
            lights.innerHTML =
                '<svg width="' + w + '" height="30" viewBox="0 0 ' + w + ' 30">' +
                '<path d="' + d + '" fill="none" stroke="#5f5e5a" stroke-width="1.5"/></svg>' + html;
        }

        // ---- Nieve (solo en el encabezado oscuro) ----
        var canvas = document.createElement('canvas');
        canvas.className = 'ig-xmas-snow';
        hero.insertBefore(canvas, hero.firstChild);
        var ctx = canvas.getContext && canvas.getContext('2d');
        var copos = [], W = 0, H = 0;

        function armarNieve() {
            var dpr = window.devicePixelRatio || 1;
            W = hero.offsetWidth; H = hero.offsetHeight;
            canvas.width = W * dpr; canvas.height = H * dpr;
            if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            var cant = Math.round(W / 14);
            copos = [];
            for (var i = 0; i < cant; i++) {
                copos.push({
                    x: Math.random() * W, y: Math.random() * H,
                    r: 0.8 + Math.random() * 2,
                    v: 0.25 + Math.random() * 0.6,
                    fase: Math.random() * Math.PI * 2,
                    a: 0.35 + Math.random() * 0.5
                });
            }
        }

        function dibujar() {
            if (!ctx) return;
            ctx.clearRect(0, 0, W, H);
            for (var i = 0; i < copos.length; i++) {
                var c = copos[i];
                ctx.beginPath();
                ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255,255,255,' + c.a + ')';
                ctx.fill();
            }
        }

        function animar() {
            if (!document.hidden) {
                for (var i = 0; i < copos.length; i++) {
                    var c = copos[i];
                    c.fase += 0.01;
                    c.y += c.v;
                    c.x += Math.sin(c.fase) * 0.3;
                    if (c.y > H + 3) { c.y = -3; c.x = Math.random() * W; }
                }
                dibujar();
            }
            window.requestAnimationFrame(animar);
        }

        function armarTodo() { armarGuirnalda(); armarNieve(); dibujar(); }
        armarTodo();

        var t;
        window.addEventListener('resize', function() { clearTimeout(t); t = setTimeout(armarTodo, 150); });

        if (!reducirMovimiento && ctx) window.requestAnimationFrame(animar);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
