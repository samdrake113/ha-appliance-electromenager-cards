/* Read-only drawings of energy equipment. The animated rails are card overlays,
 * not representations of undocumented manufacturer LED patterns. */
(() => {
'use strict';
const TAG = 'appliance-energy-equipment-card';
if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;
const T = {"en":{"name":"Energy equipment","model":"Model","power":"Power","soc":"Charge","energy":"Energy","status":"Status sensor","charging":"Charging","discharging":"Discharging","idle":"Idle","active":"Production","drawing":"Drawing from grid","injecting":"Exporting","fault":"Error","unavailable":"Unavailable","unknown":"Unknown","off":"Off","standby":"Standby","paused":"Paused","grid":"Grid","offgrid":"Off-grid"},"cs":{"name":"Energetické zařízení","model":"Model","power":"Výkon","soc":"Nabití","energy":"Energie","status":"Senzor stavu","charging":"Nabíjí se","discharging":"Vybíjí se","idle":"Nečinná","active":"Výroba","drawing":"Odběr ze sítě","injecting":"Přetok do sítě","fault":"Chyba","unavailable":"Nedostupné","unknown":"Neznámé","off":"Vypnuto","standby":"Pohotovost","paused":"Pozastaveno","grid":"Síť","offgrid":"Ostrovní provoz"},"da":{"name":"Energiudstyr","model":"Model","power":"Effekt","soc":"Opladning","energy":"Energi","status":"Statussensor","charging":"Oplader","discharging":"Aflader","idle":"Inaktiv","active":"Produktion","drawing":"Køber fra nettet","injecting":"Eksporterer","fault":"Fejl","unavailable":"Utilgængelig","unknown":"Ukendt","off":"Slukket","standby":"Standby","paused":"På pause","grid":"Net","offgrid":"Off-grid"},"de":{"name":"Energiegeräte","model":"Modell","power":"Leistung","soc":"Ladestand","energy":"Energie","status":"Statussensor","charging":"Lädt","discharging":"Entlädt","idle":"Ruhe","active":"Erzeugung","drawing":"Netzbezug","injecting":"Einspeisung","fault":"Fehler","unavailable":"Nicht verfügbar","unknown":"Unbekannt","off":"Aus","standby":"Standby","paused":"Pausiert","grid":"Netz","offgrid":"Inselbetrieb"},"es":{"name":"Equipos de energía","model":"Modelo","power":"Potencia","soc":"Carga","energy":"Energía","status":"Sensor de estado","charging":"Cargando","discharging":"Descargando","idle":"Inactiva","active":"Producción","drawing":"Consumiendo de la red","injecting":"Inyectando","fault":"Error","unavailable":"No disponible","unknown":"Desconocido","off":"Apagado","standby":"En espera","paused":"En pausa","grid":"Red","offgrid":"Sin red"},"fr":{"name":"Équipement énergétique","model":"Modèle","power":"Puissance","soc":"Charge","energy":"Énergie","status":"Capteur d'état","charging":"En charge","discharging":"En décharge","idle":"Repos","active":"Production","drawing":"Soutirage réseau","injecting":"Injection","fault":"Erreur","unavailable":"Indisponible","unknown":"Inconnu","off":"Éteint","standby":"Veille","paused":"En pause","grid":"Réseau","offgrid":"Hors réseau"},"hu":{"name":"Energiaberendezés","model":"Modell","power":"Teljesítmény","soc":"Töltöttség","energy":"Energia","status":"Állapot szenzor","charging":"Töltés","discharging":"Kisütés","idle":"Tétlen","active":"Termelés","drawing":"Hálózatról vételez","injecting":"Betáplál","fault":"Hiba","unavailable":"Nem elérhető","unknown":"Ismeretlen","off":"Ki","standby":"Készenlét","paused":"Szüneteltetve","grid":"Hálózat","offgrid":"Szigetüzem"},"it":{"name":"Dispositivi energetici","model":"Modello","power":"Potenza","soc":"Carica","energy":"Energia","status":"Sensore di stato","charging":"In carica","discharging":"In scarica","idle":"Inattiva","active":"Produzione","drawing":"Prelievo dalla rete","injecting":"Immissione","fault":"Errore","unavailable":"Non disponibile","unknown":"Sconosciuto","off":"Spento","standby":"Stand-by","paused":"In pausa","grid":"Rete","offgrid":"Off-grid"},"nb":{"name":"Energiutstyr","model":"Modell","power":"Effekt","soc":"Ladning","energy":"Energi","status":"Statussensor","charging":"Lader","discharging":"Utlader","idle":"Inaktiv","active":"Produksjon","drawing":"Kjøper fra nettet","injecting":"Eksporterer","fault":"Feil","unavailable":"Utilgjengelig","unknown":"Ukjent","off":"Av","standby":"Hvilemodus","paused":"Pause","grid":"Nett","offgrid":"Uten nett"},"nl":{"name":"Energieapparatuur","model":"Model","power":"Vermogen","soc":"Lading","energy":"Energie","status":"Statussensor","charging":"Laden","discharging":"Ontladen","idle":"Inactief","active":"Opwekking","drawing":"Afname van het net","injecting":"Terugleveren","fault":"Fout","unavailable":"Niet beschikbaar","unknown":"Onbekend","off":"Uit","standby":"Stand-by","paused":"Gepauzeerd","grid":"Net","offgrid":"Off-grid"},"pl":{"name":"Urządzenia energetyczne","model":"Model","power":"Moc","soc":"Ładowanie","energy":"Energia","status":"Czujnik statusu","charging":"Ładowanie","discharging":"Rozładowywanie","idle":"Bezczynny","active":"Produkcja","drawing":"Pobór z sieci","injecting":"Oddawanie do sieci","fault":"Błąd","unavailable":"Niedostępny","unknown":"Nieznany","off":"Wył.","standby":"Czuwanie","paused":"Wstrzymano","grid":"Sieć","offgrid":"Off-grid"},"pt-BR":{"name":"Equipamento de energia","model":"Modelo","power":"Potência","soc":"Carga","energy":"Energia","status":"Sensor de estado","charging":"Carregando","discharging":"Descarregando","idle":"Inativo","active":"Produção","drawing":"Consumindo da rede","injecting":"Injetando","fault":"Erro","unavailable":"Indisponível","unknown":"Desconhecido","off":"Desligado","standby":"Em espera","paused":"Em pausa","grid":"Rede","offgrid":"Fora da rede"},"pt-PT":{"name":"Equipamento de energia","model":"Modelo","power":"Potência","soc":"Carga","energy":"Energia","status":"Sensor de estado","charging":"A carregar","discharging":"A descarregar","idle":"Inativo","active":"Produção","drawing":"A consumir da rede","injecting":"A injetar","fault":"Erro","unavailable":"Indisponível","unknown":"Desconhecido","off":"Desligado","standby":"Em espera","paused":"Em pausa","grid":"Rede","offgrid":"Fora da rede"},"ro":{"name":"Echipament energetic","model":"Model","power":"Putere","soc":"Încărcare","energy":"Energie","status":"Senzor de stare","charging":"Se încarcă","discharging":"Se descarcă","idle":"Repaus","active":"Producție","drawing":"Consumă din rețea","injecting":"Injectează","fault":"Eroare","unavailable":"Indisponibil","unknown":"Necunoscut","off":"Oprit","standby":"Standby","paused":"În pauză","grid":"Rețea","offgrid":"Off-grid"},"ru":{"name":"Энергетическое оборудование","model":"Модель","power":"Мощность","soc":"Заряд","energy":"Энергия","status":"Датчик статуса","charging":"Зарядка","discharging":"Разрядка","idle":"Простой","active":"Генерация","drawing":"Потребление из сети","injecting":"Отдача в сеть","fault":"Ошибка","unavailable":"Недоступно","unknown":"Неизвестно","off":"Выкл.","standby":"Ожидание","paused":"Пауза","grid":"Сеть","offgrid":"Автономно"},"sr":{"name":"Енергетска опрема","model":"Модел","power":"Снага","soc":"Напуњеност","energy":"Енергија","status":"Сензор статуса","charging":"Пуњење","discharging":"Пражњење","idle":"Мировање","active":"Производња","drawing":"Преузимање из мреже","injecting":"Предаја у мрежу","fault":"Грешка","unavailable":"Недоступно","unknown":"Непознато","off":"Искључено","standby":"Приправност","paused":"Паузирано","grid":"Мрежа","offgrid":"Ван мреже"},"sr-Latn":{"name":"Energetska oprema","model":"Model","power":"Snaga","soc":"Napunjenost","energy":"Energija","status":"Senzor statusa","charging":"Punjenje","discharging":"Pražnjenje","idle":"Mirovanje","active":"Proizvodnja","drawing":"Preuzimanje iz mreže","injecting":"Predaja u mrežu","fault":"Greška","unavailable":"Nedostupno","unknown":"Nepoznato","off":"Isključeno","standby":"Pripravnost","paused":"Pauzirano","grid":"Mreža","offgrid":"Van mreže"},"sv":{"name":"Energiutrustning","model":"Modell","power":"Effekt","soc":"Laddning","energy":"Energi","status":"Statussensor","charging":"Laddar","discharging":"Laddar ur","idle":"Inaktiv","active":"Produktion","drawing":"Tar från nätet","injecting":"Exporterar","fault":"Fel","unavailable":"Otillgänglig","unknown":"Okänd","off":"Av","standby":"Viloläge","paused":"Pausad","grid":"Elnät","offgrid":"Fristående"},"tr":{"name":"Enerji ekipmanı","model":"Model","power":"Güç","soc":"Şarj","energy":"Enerji","status":"Durum sensörü","charging":"Şarj oluyor","discharging":"Deşarj oluyor","idle":"Boşta","active":"Üretim","drawing":"Şebekeden çekiyor","injecting":"Şebekeye veriyor","fault":"Hata","unavailable":"Kullanılamıyor","unknown":"Bilinmiyor","off":"Kapalı","standby":"Beklemede","paused":"Duraklatıldı","grid":"Şebeke","offgrid":"Şebeke dışı"},"uk":{"name":"Енергетичне обладнання","model":"Модель","power":"Потужність","soc":"Заряд","energy":"Енергія","status":"Датчик стану","charging":"Заряджається","discharging":"Розряджається","idle":"Очікування","active":"Генерація","drawing":"Споживання з мережі","injecting":"Віддача в мережу","fault":"Помилка","unavailable":"Недоступно","unknown":"Невідомо","off":"Вимк.","standby":"Режим очікування","paused":"На паузі","grid":"Мережа","offgrid":"Автономно"}};
const MODELS = Object.create(null);
const add = (id, label, shape, kind, detail='') => { MODELS[id] = { label, shape, kind, detail }; };
add('tesla_powerwall_2','Tesla Powerwall 2','pw2','battery');
add('tesla_powerwall_3','Tesla Powerwall 3','pw3','battery');
add('tesla_powerwall_3_expansion','Tesla Powerwall 3 Expansion','pw3exp','battery');
add('tesla_backup_gateway_2','Tesla Backup Gateway 2','gw2','meter');
add('tesla_gateway_3','Tesla Gateway 3','gw3','meter');
const ids = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/_$/,'');
const series = (prefix, label, items, shape, kind='inverter') => items.forEach(v => add(prefix+'_'+ids(v),label+' '+v,shape,kind,v));
series('fronius_primo','Fronius Primo',['3.0-1','3.5-1','3.6-1','4.0-1','4.6-1','5.0-1','5.0-1 AUS','5.0-1 SC','6.0-1','8.2-1'],'snap');
series('fronius_primo','Fronius Primo',['3.8-1 208-240','5.0-1 208-240','6.0-1 208-240','7.6-1 208-240','8.2-1 208-240','10.0-1 208-240','11.4-1 208-240','12.5-1 208-240','15.0-1 208-240'],'snap');
series('fronius_symo','Fronius Symo',['3.0-3-S','3.0-3-M','3.7-3-S','3.7-3-M','4.5-3-S','4.5-3-M','5.0-3-M','6.0-3-M','7.0-3-M','8.2-3-M'],'snap');
series('fronius_symo','Fronius Symo',['10.0-3-M','12.5-3-M','15.0-3-M','17.5-3-M','20.0-3-M'],'snaplarge');
series('fronius_primo_gen24_plus','Fronius Primo GEN24 Plus',['3.0','3.6','4.0','4.6','5.0','6.0','8.0','10.0'],'gen24');
series('fronius_symo_gen24_plus','Fronius Symo GEN24 Plus',['3.0','4.0','5.0','6.0','8.0','10.0','12.0'],'gen24');
series('fronius_verto','Fronius Verto',['15.0','17.5','20.0','25.0 400'],'verto_small');
series('fronius_verto','Fronius Verto',['25.0 SPD 1+2','27.0 SPD 1+2','30.0 SPD 1+2','33.3 SPD 1+2'],'verto');
series('fronius_verto_plus','Fronius Verto Plus',['15.0','17.5','20.0','25.0','30.0','33.3'],'verto');
series('fronius_smart_meter','Fronius Smart Meter',['63A-1','63A-3','TS 100A-1','TS 65A-3','IP 5kA-3'],'meter','meter');
add('fronius_datamanager_2','Fronius Datamanager 2.0','datamanager','monitor');
add('solaredge_hd_wave','SolarEdge HD-Wave (LCD)','se_lcd','inverter');
add('solaredge_home_wave_1p','SolarEdge Home Wave single-phase','se_wave','inverter');
add('solaredge_home_wave_3p','SolarEdge Home Wave three-phase','se_3p','inverter');
add('solaredge_home_hub_1p','SolarEdge Home Hub single-phase','se_hub','inverter');
add('solaredge_home_hub_3p','SolarEdge Home Hub three-phase','se_hub3','inverter');
add('solaredge_home_battery_400v','SolarEdge Home Battery 400V / Energy Bank (BAT-10K1P)','se_bat','battery');
add('solaredge_home_battery_48v','SolarEdge Home Battery 48V','se_stack','battery');
series('solaredge_home_wave_1p','SolarEdge Home Wave single-phase',['SE2200H','SE3000H','SE3500H','SE3680H','SE4000H','SE5000H','SE6000H','SE8000H','SE10000H'],'se_wave');
series('solaredge_home_hub_1p','SolarEdge Home Hub single-phase',['SE2200H','SE3000H','SE3680H','SE4000H','SE5000H','SE6000H','SE8000H','SE10000H'],'se_hub');
series('solaredge_home_wave_3p','SolarEdge Home Wave three-phase',['SE3K','SE4K','SE5K','SE6K','SE7K','SE8K','SE9K','SE10K','SE12.5K','SE16K','SE17K'],'se_3p');
series('solaredge_home_hub_3p','SolarEdge Home Hub three-phase',['SE5K-RWB48','SE8K-RWB48','SE10K-RWB48'],'se_hub3');
add('solaredge_home_battery_bat_05k48m0b_02','SolarEdge Home Battery BAT-05K48M0B-02','se_stack','battery');

const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const equipment = m => {
 const logo = (x,y,s,c='#26323a',z=9) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${z}" fill="${c}" font-weight="700">${esc(s)}</text>`;
 const body=(x,y,w,h,r=6,fill='url(#body)') => `<rect x="${x+4}" y="${y+3}" width="${w}" height="${h}" rx="${r}" fill="#48505a" opacity=".4"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="#a2a9b0" stroke-width=".8"/><path d="M${x+r} ${y+2}H${x+w-r}" stroke="white" opacity=".65"/>`;
 const vents=(x,y,w,n=6)=> Array.from({length:n},(_,i)=>`<rect x="${x}" y="${y+i*3}" width="${w}" height="1" rx=".5" fill="#59616a" opacity=".72"/>`).join('');
 const display=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#2b353e"/><rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" rx="1" fill="#819198" opacity=".8"/>`;
 const feet=(x,y,w)=>`<rect x="${x+8}" y="${y}" width="7" height="3" rx="1" fill="#59616a"/><rect x="${x+w-15}" y="${y}" width="7" height="3" rx="1" fill="#59616a"/>`;
 switch(m.shape){
 case 'pw2': return body(45,8,91,139,13)+logo(90,24,'TESLA','#9f2029',8)+`<path d="M130 28 V130" stroke="#7e858d" stroke-width="2" opacity=".45"/>`+feet(45,147,91);
 case 'pw3':case 'pw3exp':return body(48,5,82,149,5)+`<g fill="#34383d" transform="translate(83 16)"><path d="M0 0Q6 -3 12 0L11 2Q6 0 1 2Z"/><path d="M4.5 3H7.5L6 11Z"/></g><rect x="124" y="8" width="4" height="141" rx="1" fill="#333b42" opacity=".8"/>`+feet(48,154,82);
 case 'gw2':case 'gw3':return body(48,10,86,133,3)+logo(91,25,'TESLA','#303338',8)+`<rect x="128" y="11" width="6" height="131" rx="1" fill="${m.shape==='gw2'?'#30343a':'#8b9298'}"/><rect x="52" y="13" width="78" height="126" rx="2" fill="none" stroke="#bcc1c5"/><rect x="126" y="66" width="2" height="14" rx="1" fill="#747b80"/>`;
 case 'snap':case 'snaplarge': {
   const x=m.shape==='snaplarge'?39:44,w=m.shape==='snaplarge'?101:91;
   return body(x,6,w,140,4,'#e7e8eb')+`<rect x="${x+1}" y="7" width="${w-2}" height="39" rx="4" fill="#b5222b"/>`+logo(89,30,'FRONIUS','#fff',10)+display(64,60,50,25)+[0,1,2,3].map(i=>`<circle cx="${73+i*11}" cy="91" r="2.6" fill="#838b92"/>`).join('')+vents(x+7,118,w-14,6)+feet(x,146,w);
 }
 case 'gen24':return body(42,8,96,141,7,'url(#body)')+`<circle cx="90" cy="61" r="30" fill="#353b40" stroke="#a2a9af" stroke-width="2"/>
   <circle cx="90" cy="61" r="26" fill="#23282c"/>
   ${Array.from({length:9},(_,i)=>`<path d="M90 35V87" stroke="#59636a" stroke-width="1.8" transform="rotate(${20*i} 90 61)"/>`).join('')}
   <circle cx="90" cy="61" r="5" fill="#5f686e"/><circle cx="50" cy="70" r="5" fill="#a0a6ab" stroke="#60666a"/>
   <rect x="43" y="112" width="94" height="35" rx="3" fill="#32383e"/>`+logo(90,132,'FRONIUS','#d83c44',10)+logo(123,143,m.label.includes('Symo')?'SYMO':'PRIMO','#eee',5)+feet(42,149,96);
 case 'verto_small':case 'verto':{
   const w=m.shape==='verto_small'?103:92,x=(180-w)/2;
   return body(x,10,w,139,6,'url(#body)')+logo(90,30,'FRONIUS','#b5242e',11)+`<rect x="${x+1}" y="115" width="${w-2}" height="32" rx="4" fill="#373d43"/>`+logo(x+w-21,134,'Verto','#f1f3f5',7)+feet(x,149,w);
 }
 case 'datamanager':return body(64,32,52,91,3,'#d8e2d4')+`<rect x="70" y="37" width="40" height="47" rx="2" fill="#446f50"/>`+[0,1,2].map(i=>`<rect x="${72+i*12}" y="92" width="9" height="16" fill="#303a41"/>`).join('')+logo(90,77,'FRONIUS','#fff',7);
 case 'meter': {
   const one=/63A-1|100A-1/.test(m.label), ip=/5kA/.test(m.label), w=one?52:ip?100:80,x=(180-w)/2;
   return body(x,25,w,107,2,'#eef0ed')+`<rect x="${x+3}" y="30" width="${w-6}" height="13" fill="#d0d6d6"/>`+logo(90,43,'FRONIUS','#b4222e',7)+(ip?`<rect x="${x+10}" y="61" width="${w-20}" height="8" rx="1" fill="#3b4147"/>`:display(x+7,58,w-14,22))+`<rect x="${x+4}" y="110" width="${w-8}" height="15" fill="#a8b1b5"/>`+Array.from({length:one?2:4},(_,i)=>`<circle cx="${x+12+i*(w-24)/(one?1:3)}" cy="117" r="3.2" fill="#6b7378"/>`).join('');
 }
 case 'se_hub3':return body(63,4,54,151,3)+logo(90,28,'SolarEdge','#c02b31',8)+`<rect x="64" y="105" width="52" height="49" rx="2" fill="#d6dadd" stroke="#a7aeb4"/>`+vents(70,125,40,8)+feet(63,155,54);
 case 'se_lcd':case 'se_wave':case 'se_hub':case 'se_3p':{
   const wide=m.shape==='se_3p'||m.shape==='se_hub',x=wide?38:45,w=wide?104:90;
   const h=m.shape==='se_hub'?110:139;
   return body(x,9,w,h,5)+`<g fill="#7b858b">${[0,1].map(i=>[0,1].map(j=>`<circle cx="${x+6+i*(w-12)}" cy="${15+j*(h-12)}" r="1.3"/>`).join('')).join('')}</g>`+logo(x+26,9+h-15,'SolarEdge','#c02b31',8)+(m.shape==='se_lcd'?display(64,67,52,22):'')+
   (m.shape==='se_hub'?body(x+5,119,w-10,26,3,'#e8ebed')+`<g fill="#373c42">${[0,1,2,3].map(i=>`<rect x="${x+15+17*i}" y="143" width="7" height="5" rx="1"/>`).join('')}</g>`:'')+feet(x,148,w);
 }
 case 'se_bat':return body(45,8,90,139,5)+logo(90,29,'SolarEdge','#bd262d',10)+feet(45,147,90);
 case 'se_stack':return body(47,12,86,137,4)+`<rect x="48" y="77" width="84" height="3" fill="#383d41"/><rect x="116" y="43" width="4" height="23" rx="1" fill="#40464a"/><rect x="116" y="108" width="4" height="23" rx="1" fill="#40464a"/>`+logo(74,27,'SolarEdge','#bd262d',7)+feet(47,149,86);
 }
};
const CSS = `
:host{display:block}ha-card{padding:10px 12px 12px;overflow:hidden;box-sizing:border-box}
.head{display:flex;align-items:center;justify-content:space-between;gap:5px;flex-wrap:wrap}.title{font-size:14px;font-weight:500;flex:1;min-width:8em}.badge{font-size:11px;font-weight:600;border-radius:12px;padding:2px 8px;background:var(--secondary-background-color)}
svg{display:block;width:100%;max-width:calc(240px * var(--illus-scale,1));height:auto;margin:3px auto 0}.rail{stroke:#879099;stroke-width:2;fill:none;opacity:.65}.flow{stroke:#49b97c;stroke-width:2.5;stroke-dasharray:5 9;fill:none;opacity:0;stroke-linecap:round}
.active .flow,.charging .flow,.discharging .flow,.drawing .flow,.injecting .flow{opacity:1;animation:energy-flow 1.4s linear infinite}.discharging .flow,.injecting .flow{stroke:#259cf1;animation-direction:reverse}
@keyframes energy-flow{to{stroke-dashoffset:-28}}.active .badge,.charging .badge,.drawing .badge{color:#17734c}.discharging .badge,.injecting .badge{color:#2081bf}.fault .badge{color:var(--error-color,#d74336);background:color-mix(in srgb,var(--error-color,#d74336) 15%,transparent)}.unavailable .equipment{opacity:.30;filter:grayscale(1)}.unknown .equipment{opacity:.65;filter:grayscale(.8)}.state-sign{fill:var(--secondary-text-color)}.state-sign text{font-size:12px;font-weight:700;text-anchor:middle;fill:var(--primary-text-color)}.fault .equipment{filter:drop-shadow(0 0 2px #d74336)}
.soc-bg{fill:var(--secondary-background-color,#aaa);stroke:#777;stroke-width:.6}.soc-bar{fill:#49b97c}.soc-bar.low{fill:#e6a334}.soc-read,.power-read{font-family:monospace;fill:var(--primary-text-color);text-anchor:middle;font-size:9px}.grid-sign{fill:var(--secondary-text-color)}.grid-sign.offgrid{fill:#d74336}.fault-sign{display:none;fill:#d74336}.fault .fault-sign{display:block}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(85px,1fr));gap:6px;margin-top:6px}.tile{background:var(--ac-tile-bg,rgba(127,127,127,.09));padding:5px 7px;border-radius:10px;min-width:0;text-align:center;cursor:pointer}.tile .l{font-size:11px;color:var(--secondary-text-color)}.tile .v{font-size:14px;font-weight:600;overflow-wrap:anywhere}.hide{display:none}.noanim *{animation:none!important;transition:none!important}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
class EnergyEquipment extends HTMLElement{
 static get deviceRules(){return {entity_soc:'sensor@battery:state_of_charge|battery_percentage|battery_level|percentage+one',entity_status:'sensor:operating_state|inverter_status|status+one',entity_fault:'binary_sensor@problem+one'};}
 get _config(){return this._c}
 setConfig(c){
  if(!c||typeof c!=='object')throw Error('Invalid configuration');
  if(c.model!=null&&!MODELS[c.model])throw Error('Choose an energy equipment model');
  this._c={model:'tesla_powerwall_2',show_status:true,show_power:true,show_soc:true,show_energy:true,...c,extra_controls:[]};
  window.applianceSize(this,c);
  if(this._hass)this._build();
 }
 set hass(h){const changed=this._c&&window.applianceChanged(this,h,this._c);this._hass=h;if(changed)this._build();}
 getCardSize(){return 4}
 getGridOptions(){return {columns:6,min_columns:3,rows:'auto',min_rows:1}}
 _t(k){return T[window.applianceLang(T,this._c,this._hass)][k]??T.en[k]??k}
 _s(key){return this._hass?.states?.[this._c[key]]}
 _number(key){const s=this._s(key);return s&&s.state!==''&&Number.isFinite(Number(s.state))?Number(s.state):NaN}
 _watts(key){const s=this._s(key),v=this._number(key),u=s?.attributes?.unit_of_measurement?.toLowerCase();return Number.isFinite(v)&&['w','kw','mw'].includes(u)?v*({w:1,kw:1000,mw:1e6}[u]):NaN}
 _status(m,p){const raw=this._s('entity_status')?.state?.toLowerCase(),fault=this._s('entity_fault')?.state;
  if(fault==='on'||['fault','error','failure','faulted'].includes(raw))return 'fault';
  if(raw==='unavailable'||(this._c.entity_fault&&fault==='unavailable')||(!Number.isFinite(p)&&this._c.entity_power&&(!this._s('entity_power')||this._s('entity_power').state==='unavailable')))return 'unavailable';
  if(raw==='unknown'||(this._c.entity_fault&&(!fault||fault==='unknown'))||(this._c.entity_status&&!raw))return 'unknown';
  if(['paused','standby','off','sleep','sleeping','idle','shutdown','shut_down','stopped','preserving_charge','power_saving','starting','initializing','shutting_down'].includes(raw))return raw==='paused'?'paused':raw==='off'||raw==='shutdown'||raw==='shut_down'?'off':raw==='idle'?'idle':'standby';
  if(!Number.isFinite(p))return 'unknown';
  if(Math.abs(p)<=Math.max(0,Number(this._c.threshold??10)||0))return 'idle';
  if(m.kind==='battery')return p>0?'charging':'discharging';
  if(m.kind==='meter')return p>0?'drawing':'injecting';
  return p>0?'active':'unknown';
 }
 _build(){
  const c=this._c,m=MODELS[c.model],p=this._watts('entity_power')*(c.invert_power?-1:1),soc=this._number('entity_soc'),validSoc=Number.isFinite(soc)&&soc>=0&&soc<=100,st=this._status(m,p),title=c.name||m.label;
  const r=this.shadowRoot||this.attachShadow({mode:'open'}),fmt=(n,d=0)=>Number.isFinite(n)?n.toLocaleString(window.applianceLocale(c,this._hass),{maximumFractionDigits:d}):'—';
  const powerText=Number.isFinite(p)?Math.abs(p)>=1000?fmt(p/1000,2)+' kW':fmt(p)+' W':'—';
  const grid=this._s('entity_grid_status')?.state,gridText=grid==='on'?this._t('grid'):grid==='off'?this._t('offgrid'):this._t('unknown');
  const nrg=this._number('entity_energy'),nrgU=this._s('entity_energy')?.attributes?.unit_of_measurement||'';
  const tile=(key,label,val,show)=>c[key]&&show!==false?`<div class="tile" data-field="${key}"><div class="l">${esc(this._t(label))}</div><div class="v">${esc(val)}</div></div>`:'';
  r.innerHTML=`<style>${CSS}</style><ha-card class="${st} ${c.animations===false?'noanim':''}"><div class="head"><div class="title">${esc(title)}</div><span class="badge ${c.show_status===false?'hide':''}">${esc(this._t(st))}</span></div>
  <svg viewBox="0 0 240 180" role="img" aria-label="${esc(title+' – '+this._t(st))}">
  <defs><linearGradient id="body" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".61" stop-color="#e7e9eb"/><stop offset="1" stop-color="#bdc4c9"/></linearGradient></defs>
  <g class="equipment" transform="translate(30 3)">${equipment(m)}</g><path class="rail" d="M20 161H220"/><path class="flow" d="M20 161H220"/>
  ${['unknown','unavailable','off','standby','paused','idle'].includes(st)?`<g class="state-sign" transform="translate(209 15)"><circle r="11" fill="var(--secondary-background-color)" stroke="var(--secondary-text-color)"/>${st==='unknown'?'<text y="4">?</text>':st==='unavailable'?'<path d="M-5 -5L5 5M5 -5L-5 5" stroke="currentColor" stroke-width="2"/>':st==='paused'?'<rect x="-4" y="-5" width="3" height="10"/><rect x="1" y="-5" width="3" height="10"/>':st==='off'?'<path d="M0 -6v7M-4 -3a6 6 0 1 0 8 0" fill="none" stroke="currentColor" stroke-width="1.5"/>':st==='standby'?'<path d="M1 -6a6 6 0 1 0 5 10Q-1 5 1 -6z"/>':'<circle r="3"/>'}</g>`:''}
  <path class="fault-sign" d="M209 8l11 20h-22z"/><text class="fault-sign" x="209" y="24" text-anchor="middle" font-size="9" style="fill:#fff">!</text>
  ${m.kind==='battery'? `<rect class="soc-bg" x="195" y="51" width="14" height="75" rx="4"/>${validSoc?`<rect class="soc-bar ${soc<20?'low':''}" x="197" y="${124-.71*soc}" width="10" height="${.71*soc}" rx="2"/>`:''}<text class="soc-read" x="202" y="138">${validSoc?fmt(soc)+'%':'—'}</text>`:''}
  ${c.entity_grid_status?`<g class="grid-sign ${grid==='off'?'offgrid':''}" transform="translate(17 40)"><path d="M0 20l7-19 7 19M2 15h10M4 9h6M-2 4h18" fill="none" stroke="currentColor" stroke-width="1.5"/>${grid==='off'?'<path d="M-2 2l18 19M16 2L-2 21" stroke="#d74336" stroke-width="2"/>':grid!=='on'?'<text x="7" y="15" text-anchor="middle" fill="var(--primary-text-color)">?</text>':''}</g>`:''}<text class="power-read" x="120" y="176">${esc(powerText)}</text></svg>
  <div class="tiles">${tile('entity_power','power',powerText,c.show_power)}${tile('entity_soc','soc',validSoc?fmt(soc)+'%':'—',c.show_soc)}${tile('entity_energy','energy',fmt(nrg,2)+' '+nrgU,c.show_energy)}${tile('entity_status','status',this._s('entity_status')?.state||'—',true)}${tile('entity_grid_status','grid',gridText,true)}</div></ha-card>`;
  r.querySelectorAll('.tile').forEach(el=>el.addEventListener('click',()=>this._more(c[el.dataset.field])));
  r.querySelector('svg').addEventListener('click',()=>this._more(c.entity_power||c.entity_status||c.entity_soc));
 }
 _more(id){if(id)this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}))}
 static getStubConfig(){return {model:'tesla_powerwall_2'}}
 static getConfigElement(){return document.createElement(TAG+'-editor')}
}
class EnergyEquipmentEditor extends HTMLElement{
 setConfig(c){this._c=c;this._draw()}
 set hass(h){this._hass=h;if(this._form)this._form.hass=h}
 _draw(){
  if(!this._form){this._form=document.createElement('ha-form');this._form.addEventListener('value-changed',e=>{this._c=e.detail.value;this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:this._c},bubbles:true,composed:true}))});this.appendChild(this._form);}
  const ent=(name,domain)=>({name,selector:{entity:{domain}}}),bool=name=>({name,selector:{boolean:{}}});
  this._form.hass=this._hass;this._form.data=this._c;
  this._form.schema=[{name:'model',selector:{select:{mode:'dropdown',options:Object.entries(MODELS).map(([value,m])=>({value,label:m.label}))}}},{name:'device',selector:{device:{multiple:true}}},{name:'name',selector:{text:{}}},ent('entity_power','sensor'),ent('entity_soc','sensor'),ent('entity_energy','sensor'),ent('entity_status','sensor'),ent('entity_fault','binary_sensor'),ent('entity_grid_status','binary_sensor'),{name:'threshold',selector:{number:{min:0,max:1000,step:1,unit_of_measurement:'W',mode:'box'}}},bool('invert_power'),bool('show_status'),bool('show_power'),bool('show_soc'),bool('show_energy'),bool('animations'),window.applianceLanguageField(T)];
  this._form.computeLabel=s=>s.name==='entity_grid_status'?T[window.applianceLang(T,this._c,this._hass)].grid:s.name==='model'?(T[window.applianceLang(T,this._c,this._hass)]?.model||T.en.model):window.applianceEditorLabel(s.name,this._hass);
 }
}
(window.__acDefine||customElements.define.bind(customElements))(TAG,EnergyEquipment);(window.__acDefine||customElements.define.bind(customElements))(TAG+'-editor',EnergyEquipmentEditor);
window.customCards=window.customCards||[];window.customCards.push({type:TAG,name:'Appliance – '+T.en.name+' / '+T.fr.name,names:Object.fromEntries(Object.entries(T).map(([l,p])=>[l,p.name])),description:'Read-only animated solar inverters, batteries and meters.',preview:true,documentationURL:'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/energy-equipment.md'});
})();
