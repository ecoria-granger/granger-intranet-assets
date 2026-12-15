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
            '@media (max-width:768px){.ig-xmas-gorro{left:-8px;top:-18px;width:40px;height:35px;}}';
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
