(function() {
    var MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    var DIAS_CORTOS = ['L','M','X','J','V','S','D'];

    // ---- Colores para cumpleaños (cambialos si querés verde en vez de celeste) ----
    var BDAY_COLOR = '#0369a1';   // color del número (celeste oscuro)
    var BDAY_BG    = '#e0f2fe';   // background del badge
    // Alternativa en verde: BDAY_COLOR = '#15803d';  BDAY_BG = '#dcfce7';

    // ---- Despedida de fin de año: color propio + cuenta regresiva ----
    var DESPEDIDA_FECHA = '2026-12-18';
    var DESPEDIDA_BG    = '#6d28d9';  // violeta (fondo de la celda)
    var DESPEDIDA_COLOR = '#ffffff';  // número en blanco
    var DESPEDIDA_SOFT  = '#ede9fe';  // violeta clarito (badges)

    var FERIADOS = {
        '2026-01-01': 'Año Nuevo',
        '2026-02-16': 'Carnaval',
        '2026-02-17': 'Carnaval',
        '2026-03-20': 'Día Nacional de la Memoria',
        '2026-04-02': 'Día del Veterano de Malvinas',
        '2026-04-03': 'Viernes Santo',
        '2026-05-01': 'Día del Trabajador',
        '2026-05-25': 'Día de la Revolución de Mayo',
        '2026-06-15': 'Paso a la Inmortalidad del Gral. Güemes',
        '2026-06-20': 'Día de la Bandera',
        '2026-07-09': 'Día de la Independencia',
        '2026-08-17': 'Paso a la Inmortalidad del Gral. San Martín',
        '2026-10-12': 'Día del Respeto a la Diversidad Cultural',
        '2026-11-09': 'Visita del papa a la Argentina',
        '2026-11-23': 'Día de la Soberanía Nacional',
        '2026-12-08': 'Inmaculada Concepción de María',
        '2026-12-18': 'Despedida fin de Año Granger',
        '2026-12-25': 'Navidad'
    };

    var hoy = new Date();
    var curYear = hoy.getFullYear();
    var curMonth = hoy.getMonth();

    function pad(n) { return n < 10 ? '0' + n : '' + n; }

    // ---- Cuenta regresiva a la despedida (se muestra arriba de la grilla) ----
    function renderCountdown() {
        var grid = document.getElementById('ig-cal-grid');
        if (!grid || !grid.parentNode) return;

        var box = document.getElementById('ig-cal-countdown');
        var p = DESPEDIDA_FECHA.split('-');
        var evento = new Date(+p[0], +p[1] - 1, +p[2]);
        var ahora = new Date();
        var hoy0 = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
        var dias = Math.round((evento - hoy0) / 86400000);

        // Ya pasó: no mostramos nada
        if (dias < 0) { if (box) box.parentNode.removeChild(box); return; }

        if (!box) {
            box = document.createElement('div');
            box.id = 'ig-cal-countdown';
            box.style.cssText =
                'display:flex;align-items:center;gap:12px;margin:0 0 10px 0;padding:10px 12px;' +
                'border-radius:10px;color:#fff;font-family:inherit;' +
                'background:linear-gradient(135deg,#7c3aed 0%,' + DESPEDIDA_BG + ' 60%,#4c1d95 100%);' +
                'box-shadow:0 4px 12px rgba(109,40,217,0.25);';
            grid.parentNode.insertBefore(box, grid);
        }

        var DIAS_SEM = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
        var fechaTxt = DIAS_SEM[evento.getDay()] + ' ' + evento.getDate() + ' de ' + MESES[evento.getMonth()];

        if (dias === 0) {
            box.innerHTML =
                '<div style="font-size:28px;line-height:1;">🎉</div>' +
                '<div style="line-height:1.3;">' +
                    '<div style="font-size:13px;font-weight:700;">¡Hoy es la despedida!</div>' +
                    '<div style="font-size:11px;opacity:0.85;">Despedida fin de Año Granger · ¡A festejar!</div>' +
                '</div>';
            return;
        }

        box.innerHTML =
            '<div style="flex:0 0 auto;min-width:46px;padding:4px 6px;border-radius:8px;text-align:center;' +
                'background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.25);">' +
                '<div style="font-size:24px;font-weight:800;line-height:1;">' + dias + '</div>' +
                '<div style="font-size:9px;text-transform:uppercase;letter-spacing:0.6px;opacity:0.9;margin-top:2px;">' +
                    (dias === 1 ? 'día' : 'días') + '</div>' +
            '</div>' +
            '<div style="line-height:1.3;min-width:0;">' +
                '<div style="font-size:12px;font-weight:700;">🎉 ' + (dias === 1 ? '¡Mañana es la despedida!' : 'Faltan ' + dias + ' días para la despedida') + '</div>' +
                '<div style="font-size:11px;opacity:0.85;">Fin de Año Granger · ' + fechaTxt + '</div>' +
            '</div>';
    }

    function renderCal(year, month) {
        var titleEl = document.getElementById('ig-cal-title');
        var grid = document.getElementById('ig-cal-grid');
        var holidayDiv = document.getElementById('ig-cal-holidays');
        var birthdayDiv = document.getElementById('ig-cal-birthdays');

        if (!titleEl || !grid || !holidayDiv) return;

        var CUMPLES = window.CUMPLES || {};

        titleEl.textContent = MESES[month] + ' ' + year;
        grid.innerHTML = '';

        DIAS_CORTOS.forEach(function(d) {
            var el = document.createElement('div');
            el.className = 'ig-cal-dn';
            el.textContent = d;
            grid.appendChild(el);
        });

        var firstDay = new Date(year, month, 1).getDay();
        var firstDayMon = (firstDay === 0) ? 6 : firstDay - 1;
        var daysInMonth = new Date(year, month + 1, 0).getDate();

        for (var i = 0; i < firstDayMon; i++) {
            var empty = document.createElement('div');
            empty.className = 'ig-cal-d empty';
            empty.textContent = '.';
            grid.appendChild(empty);
        }

        var holidaysThisMonth = [];
        var birthdaysThisMonth = [];

        for (var day = 1; day <= daysInMonth; day++) {
            var el = document.createElement('div');
            var dateKey = year + '-' + pad(month + 1) + '-' + pad(day);
            var mmddKey = pad(month + 1) + '-' + pad(day);
            var dayOfWeek = new Date(year, month, day).getDay();
            var isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
            var isHoliday = FERIADOS[dateKey];
            var birthdayNames = CUMPLES[mmddKey];
            var isToday = (year === hoy.getFullYear() && month === hoy.getMonth() && day === hoy.getDate());

            if (isToday) {
                el.className = 'ig-cal-d today';
            } else if (isHoliday) {
                el.className = 'ig-cal-d holiday';
            } else if (isWeekend) {
                el.className = 'ig-cal-d weekend';
            } else {
                el.className = 'ig-cal-d';
            }
            el.textContent = day;

            if (isHoliday) {
                holidaysThisMonth.push({ day: day, name: FERIADOS[dateKey] });
            }

            if (birthdayNames && birthdayNames.length > 0) {
                // Fondo celeste en la celda del cumpleañero, número en negro
                el.style.background = BDAY_BG;
                el.style.color = '#3D3935';
                el.style.borderRadius = '4px';
                el.style.fontWeight = '700';
                birthdaysThisMonth.push({ day: day, names: birthdayNames });
            }

            if (dateKey === DESPEDIDA_FECHA) {
                el.style.background = 'linear-gradient(135deg, #7c3aed, ' + DESPEDIDA_BG + ')';
                el.style.color = DESPEDIDA_COLOR;
                el.style.borderRadius = '4px';
                el.style.fontWeight = '700';
                el.style.boxShadow = '0 1px 4px rgba(109,40,217,0.35)';
                if (isToday) el.style.outline = '2px solid #BA7517';
                el.title = '🎉 ' + FERIADOS[dateKey];
            }

            grid.appendChild(el);
        }

        // ---- Feriados ----
        holidayDiv.innerHTML = '';
        if (holidaysThisMonth.length > 0) {
            holidaysThisMonth.forEach(function(h) {
                var isDesp = (year + '-' + pad(month + 1) + '-' + pad(h.day)) === DESPEDIDA_FECHA;
                var row = document.createElement('div');
                row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:4px 0;font-size:11px;color:#3D3935;';
                row.innerHTML = isDesp
                    ? '<span style="background:' + DESPEDIDA_BG + ';color:' + DESPEDIDA_COLOR + ';border-radius:4px;padding:2px 6px;font-weight:600;min-width:24px;text-align:center;">' + h.day + '</span>🎉 ' + h.name
                    : '<span style="background:#faeeda;color:#BA7517;border-radius:4px;padding:2px 6px;font-weight:600;min-width:24px;text-align:center;">' + h.day + '</span>' + h.name;
                holidayDiv.appendChild(row);
            });
        } else {
            holidayDiv.innerHTML = '<span style="font-size:11px;color:#B4B2A9;">Sin feriados este mes</span>';
        }

        // ---- Cumpleaños ----
        var targetBday = birthdayDiv || holidayDiv;
        if (birthdayDiv) {
            birthdayDiv.innerHTML = '';
        }

        if (birthdaysThisMonth.length > 0) {
            if (!birthdayDiv) {
                var sep = document.createElement('div');
                sep.style.cssText = 'margin-top:10px;padding-top:6px;border-top:1px dashed #EAE7DE;font-size:10px;color:#B4B2A9;text-transform:uppercase;letter-spacing:0.5px;font-weight:600;';
                sep.textContent = 'Cumpleaños';
                targetBday.appendChild(sep);
            }

            birthdaysThisMonth.forEach(function(b) {
                b.names.forEach(function(name) {
                    var isTodayBday = (year === hoy.getFullYear() && month === hoy.getMonth() && b.day === hoy.getDate());
                    var row = document.createElement('div');
                    row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:4px 0;font-size:11px;color:#3D3935;' + (isTodayBday ? 'font-weight:700;' : '');
                    row.innerHTML =
                        '<span style="background:' + BDAY_BG + ';color:' + BDAY_COLOR + ';border-radius:4px;padding:2px 6px;font-weight:600;min-width:24px;text-align:center;">' + b.day + '</span>' +
                        '<span>🎂 ' + name + '</span>';
                    targetBday.appendChild(row);
                });
            });
        } else if (birthdayDiv) {
            birthdayDiv.innerHTML = '<span style="font-size:11px;color:#B4B2A9;">Sin cumpleaños este mes</span>';
        }
    }

    window.igCalPrev = function() {
        curMonth--;
        if (curMonth < 0) { curMonth = 11; curYear--; }
        renderCal(curYear, curMonth);
    };

    window.igCalNext = function() {
        curMonth++;
        if (curMonth > 11) { curMonth = 0; curYear++; }
        renderCal(curYear, curMonth);
    };

    function init() {
        renderCal(curYear, curMonth);
        renderCountdown();
        // Re-chequea cada minuto para que el número baje solo al pasar la medianoche
        setInterval(renderCountdown, 60000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
