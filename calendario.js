(function() {
    var MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    var DIAS_CORTOS = ['L','M','X','J','V','S','D'];

    // ---- Colores para cumpleaños (cambialos si querés verde en vez de celeste) ----
    var BDAY_COLOR = '#0369a1';   // color del número (celeste oscuro)
    var BDAY_BG    = '#e0f2fe';   // background del badge
    // Alternativa en verde: BDAY_COLOR = '#15803d';  BDAY_BG = '#dcfce7';

    // ---- Despedida de fin de año: color propio + cuenta regresiva ----
    var DESPEDIDA_FECHA = '2026-12-18';
    var DESPEDIDA_HORA  = '00:00';       // hora a la que llega a cero el cronómetro (ej: '20:30')
    var DESPEDIDA_BG    = '#16130e';  // negro (fondo de la tarjeta, la celda y el badge)
    var DESPEDIDA_COLOR = '#e8c766';  // dorado claro (textos y números)
    var DESPEDIDA_ORO   = '#c9a227';  // dorado intenso (bordes y brillos)

    // ---- Fiestas: solo se marcan cuando navidad.js activa la temporada (window.IG_NAVIDAD) ----
    var FIESTAS = {
        '12-24': { nombre: 'Nochebuena', emoji: '🎄', bg: '#15803d' },  // verde
        '12-25': { nombre: 'Navidad',    emoji: '🎄', bg: '#c81e1e' },  // rojo
        '12-31': { nombre: 'Fin de año', emoji: '🥂', bg: '#15803d' }   // verde
    };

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
        '2026-12-18': 'Fiesta de fin de Año',
        '2026-12-25': 'Navidad'
    };

    var hoy = new Date();
    var curYear = hoy.getFullYear();
    var curMonth = hoy.getMonth();

    function pad(n) { return n < 10 ? '0' + n : '' + n; }

    // ---- Cronómetro de cuenta regresiva a la despedida (arriba de la grilla) ----
    function despedidaDate() {
        var p = DESPEDIDA_FECHA.split('-');
        var h = DESPEDIDA_HORA.split(':');
        return new Date(+p[0], +p[1] - 1, +p[2], +h[0] || 0, +h[1] || 0, 0);
    }

    function cdUnidad(key, label) {
        return '<div style="flex:1;min-width:0;padding:6px 0 5px;border-radius:8px;text-align:center;' +
                   'background:rgba(201,162,39,0.08);border:1px solid rgba(201,162,39,0.38);">' +
                   '<div data-cd="' + key + '" style="font-size:20px;font-weight:800;line-height:1;' +
                       'font-variant-numeric:tabular-nums;color:' + DESPEDIDA_COLOR + ';' +
                       'background:linear-gradient(180deg,#f7e08f 0%,' + DESPEDIDA_ORO + ' 100%);' +
                       '-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;">--</div>' +
                   '<div style="font-size:8.5px;text-transform:uppercase;letter-spacing:0.7px;color:#b5a57e;margin-top:3px;">' + label + '</div>' +
               '</div>';
    }

    function renderCountdown() {
        var grid = document.getElementById('ig-cal-grid');
        if (!grid || !grid.parentNode) return;

        var box = document.getElementById('ig-cal-countdown');
        var evento = despedidaDate();
        var ahora = new Date();
        var finDelDia = new Date(evento.getFullYear(), evento.getMonth(), evento.getDate() + 1);

        // Ya pasó el día de la despedida: sacamos el cronómetro
        if (ahora >= finDelDia) {
            if (box && box.parentNode) box.parentNode.removeChild(box);
            return;
        }

        if (!box) {
            box = document.createElement('div');
            box.id = 'ig-cal-countdown';
            box.style.cssText =
                'margin:0 0 10px 0;padding:10px 12px 12px;border-radius:10px;color:' + DESPEDIDA_COLOR + ';font-family:inherit;' +
                'background:radial-gradient(circle at 100% 0%,rgba(201,162,39,0.22) 0%,rgba(201,162,39,0) 55%),' +
                    'linear-gradient(135deg,#2a241a 0%,' + DESPEDIDA_BG + ' 55%,#0a0906 100%);' +
                'border:1px solid rgba(201,162,39,0.55);' +
                'box-shadow:0 4px 14px rgba(0,0,0,0.25);';
            grid.parentNode.insertBefore(box, grid);
        }

        var faltan = evento - ahora;

        // Llegó la hora: mensaje de festejo
        if (faltan <= 0) {
            if (box.getAttribute('data-modo') !== 'fiesta') {
                box.setAttribute('data-modo', 'fiesta');
                box.innerHTML =
                    '<div style="display:flex;align-items:center;gap:10px;">' +
                        '<div style="font-size:28px;line-height:1;">🎉</div>' +
                        '<div style="line-height:1.3;">' +
                            '<div style="font-size:13px;font-weight:700;">¡Hoy es la despedida!</div>' +
                            '<div style="font-size:11px;color:#b5a57e;">Fiesta de fin de Año · ¡A festejar!</div>' +
                        '</div>' +
                    '</div>';
            }
            return;
        }

        // Armamos la estructura una sola vez; después solo cambian los números
        if (box.getAttribute('data-modo') !== 'crono') {
            box.setAttribute('data-modo', 'crono');
            var DIAS_SEM = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
            var fechaTxt = DIAS_SEM[evento.getDay()] + ' ' + evento.getDate() + ' de ' + MESES[evento.getMonth()];
            box.innerHTML =
                '<div style="font-size:12px;font-weight:700;line-height:1.3;">🎉 ' + FERIADOS[DESPEDIDA_FECHA] + '</div>' +
                '<div style="font-size:10.5px;color:#b5a57e;margin-bottom:8px;">' + fechaTxt + '</div>' +
                '<div style="display:flex;gap:5px;">' +
                    cdUnidad('d', 'días') + cdUnidad('h', 'horas') + cdUnidad('m', 'min') + cdUnidad('s', 'seg') +
                '</div>';
        }

        var seg = Math.floor(faltan / 1000);
        var valores = {
            d: Math.floor(seg / 86400),
            h: pad(Math.floor(seg % 86400 / 3600)),
            m: pad(Math.floor(seg % 3600 / 60)),
            s: pad(seg % 60)
        };
        var celdas = box.querySelectorAll('[data-cd]');
        for (var i = 0; i < celdas.length; i++) {
            celdas[i].textContent = valores[celdas[i].getAttribute('data-cd')];
        }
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
                el.style.background = 'linear-gradient(135deg, #2a241a, ' + DESPEDIDA_BG + ')';
                el.style.color = DESPEDIDA_COLOR;
                el.style.borderRadius = '4px';
                el.style.fontWeight = '700';
                el.style.boxShadow = 'inset 0 0 0 1px ' + DESPEDIDA_ORO + ', 0 1px 4px rgba(0,0,0,0.25)';
                if (isToday) el.style.outline = '2px solid #BA7517';
                el.title = '🎉 ' + FERIADOS[dateKey];
            }

            var fiesta = window.IG_NAVIDAD && FIESTAS[mmddKey];
            if (fiesta) {
                el.style.background = fiesta.bg;
                el.style.color = '#ffffff';
                el.style.borderRadius = '4px';
                el.style.fontWeight = '700';
                if (isToday) el.style.outline = '2px solid #f18a00';
                el.title = fiesta.emoji + ' ' + (isHoliday || fiesta.nombre);
                if (isHoliday) {
                    holidaysThisMonth[holidaysThisMonth.length - 1].fiesta = fiesta;
                } else {
                    holidaysThisMonth.push({ day: day, name: fiesta.nombre, fiesta: fiesta });
                }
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
                    : h.fiesta
                    ? '<span style="background:' + h.fiesta.bg + ';color:#fff;border-radius:4px;padding:2px 6px;font-weight:600;min-width:24px;text-align:center;">' + h.day + '</span>' + h.fiesta.emoji + ' ' + h.name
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

    // Para que navidad.js (u otro script) pueda volver a dibujar el mes actual
    window.igCalRefresh = function() { renderCal(curYear, curMonth); };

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
        // Actualiza el cronómetro cada segundo
        setInterval(renderCountdown, 1000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
