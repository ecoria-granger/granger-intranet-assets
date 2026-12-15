// Decoración navideña para la intranet: guirnalda de luces, nieve y saludo en el encabezado.
// Se activa sola entre el 1 de diciembre y el 6 de enero.
// Para verla fuera de esas fechas, agregá ?navidad=1 a la URL.
(function() {
    var DESDE = { mes: 12, dia: 1 };   // 1 de diciembre
    var HASTA = { mes: 1,  dia: 6 };   // 6 de enero (Reyes)
    var SALUDO = 'Felices Fiestas';

    function enTemporada() {
        if (/[?&]navidad=1/.test(location.search)) return true;
        var h = new Date(), md = (h.getMonth() + 1) * 100 + h.getDate();
        var d = DESDE.mes * 100 + DESDE.dia, a = HASTA.mes * 100 + HASTA.dia;
        return d <= a ? (md >= d && md <= a) : (md >= d || md <= a);
    }

    function init() {
        var hero = document.querySelector('.ig-hero');
        if (!hero || !enTemporada() || document.getElementById('ig-xmas-css')) return;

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
            '@media (prefers-reduced-motion:reduce){.ig-xmas-bulb{animation:none;opacity:1;}}';
        document.head.appendChild(css);

        // ---- Saludo ----
        var badge = document.createElement('div');
        badge.className = 'ig-xmas-badge';
        badge.innerHTML = '<span>🎄</span><div><b>' + SALUDO + '</b> · Equipo Granger</div>';
        hero.appendChild(badge);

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
