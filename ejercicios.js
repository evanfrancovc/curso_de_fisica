// Arma los ejercicios: preguntas de preguntas.js y problemas con números al azar. No toca la pantalla.
// Cuentas en enteros siempre que se puede, para no arrastrar errores de decimales.

// Azar con semilla: el mismo número da siempre la misma hoja.
function azar(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function revolver(l,r){const a=l.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const entre=(r,a,b)=>a+Math.floor(r()*(b-a+1)),uno=(r,l)=>l[Math.floor(r()*l.length)];

// 72000 -> "72 000", 0.5 -> "0,5", -3 -> "−3". El espacio no se parte al final del renglón.
function num(x){
 const [ent,dec]=String(+Math.abs(x).toFixed(6)).split(".");
 return(x<0?"−":"")+(ent.length>4?ent.replace(/\B(?=(\d{3})+$)/g,"\u00a0"):ent)+(dec?","+dec:"");
}
const con=(x,u)=>num(x)+(u?"\u00a0"+u:"");
// Problema con respuesta v. "malas" son errores típicos; se quitan las repetidas y las iguales a la correcta.
function problema(r,t,v,u,malas,exp){
 const a=con(v,u),lista=[...new Set(malas.map(m=>con(m,u)))].filter(m=>m!==a);
 for(const f of[2,10,3])if(lista.length<2){const m=con(v*f+(v===0?f:0),u);if(m!==a&&!lista.includes(m))lista.push(m)}
 return{numero:true,t,a,ops:[a,...lista.slice(0,2)],exp};
}

// Redondea un número escrito con coma ("3,476") a n decimales, cifra por cifra.
function redondear(txt,n){
 const [e,d]=txt.split(","),sube=+d[n]>=5?1:0,s=String(+(e+d.slice(0,n))+sube).padStart(n+1,"0");
 return n?s.slice(0,-n)+","+s.slice(-n):s;
}
const cuantasCifras=t=>t.replace(",","").replace(/^0+/,"").length;

const CAMBIOS=[["km","m",1000],["m","cm",100],["kg","g",1000],["L","mL",1000],["cm","mm",10],["h","min",60],["min","s",60]];
const MOVILES=[["Un ciclista",3,8],["Una corredora",3,7],["Un minibús",8,20],["Un perro",4,9],["Un tren",15,30]];
const COSAS=[["Una mochila",2,8],["Una silla",3,7],["Una caja",4,20],["Una bicicleta",9,15],["Un saco de papas",20,46]];
const APARATOS=[["Un televisor",100],["Un ventilador",50],["Una licuadora",400],["Una plancha",1000],["Un foco",10],["Una ducha eléctrica",5000]];

const PROBLEMAS={
medir:[
 r=>{const a=entre(r,1,6),l=entre(r,3,12);return problema(r,`Un objeto empieza en la marca de ${a} cm de la regla y termina en la de ${a+l} cm. ¿Cuánto mide?`,l,"cm",[a+l,2*a+l],`No empieza en 0, así que se resta: ${a+l} − ${a} = ${l} cm.`)},
 r=>{const m=entre(r,20,90),d=entre(r,1,4),l=revolver([m-d,m,m+d],r);return problema(r,`Mides tres veces una mesa y obtienes ${l[0]} cm, ${l[1]} cm y ${l[2]} cm. ¿Cuál es el promedio?`,m,"cm",[m*3,m+d],`Suma: ${l.join(" + ")} = ${3*m}. Divide entre 3: ${m} cm.`)}],
unidades:[
 r=>{const [g,p,f]=uno(r,CAMBIOS),n=entre(r,2,12),otro=f===60?100:f===10?100:f===100?1000:100;return problema(r,`Convierte ${con(n,g)} a ${p}.`,n*f,p,[n*otro,n+f],`De una unidad grande a una pequeña se multiplica. 1 ${g} = ${num(f)} ${p}, entonces ${n} × ${num(f)} = ${num(n*f)} ${p}.`)},
 r=>{const [g,p,f]=uno(r,CAMBIOS),n=entre(r,2,12),otro=f===60?100:f===10?100:f===100?10:100;return problema(r,`Convierte ${con(n*f,p)} a ${g}.`,n,g,[n*f/otro,n*10],`De una unidad pequeña a una grande se divide. ${num(n*f)} ÷ ${num(f)} = ${n} ${g}.`)},
 r=>{const m=entre(r,1,7)*5;return problema(r,`Un vehículo va a ${num(m*18/5)} km/h. ¿Cuánto es en m/s?`,m,"m/s",[m*324/25,m*18/5*10],`Divide entre 3,6: ${num(m*18/5)} ÷ 3,6 = ${m} m/s.`)}],
cifras:[
 r=>{const n=entre(r,1,2),e=entre(r,1,40),d=String(entre(r,10**n,10**(n+1)-1)),t=`${e},${d}`,a=redondear(t,n),corta=`${e},${d.slice(0,n)}`,sube=+d[n]>=5;
  // La opción falsa es el error de no subir, o el de subir cuando no toca.
  const otra=sube?corta:redondear(`${corta}9`,n),lejos=redondear(`${e+1},${d}`,n);
  return{numero:true,t:`Redondea ${t} a ${n===1?"una cifra decimal":"dos cifras decimales"}.`,a,ops:[a,otra,lejos],exp:`La cifra que sigue es ${d[n]}. ${sube?"Es 5 o más: se suma 1.":"Es menor que 5: queda igual."} Resultado: ${a}.`}},
 r=>{const a=entre(r,1,9),b=entre(r,1,9);
  const [t,porque]=uno(r,[[`${a}0${b}`,"El cero está entre otras cifras: cuenta."],[`${a},${b}0`,"El cero final después de la coma cuenta."],[`0,0${a}${b}`,"Los ceros del principio no cuentan."],[`0,${a}`,"El cero del principio no cuenta."],[`${a}${b},${a}`,"Todas las cifras del 1 al 9 cuentan."],[`${a},00${b}`,"Los ceros entre otras cifras cuentan."],[`0,00${a}0`,"Los ceros del principio no cuentan, pero el del final sí."]]);
  const n=cuantasCifras(t),todas=t.replace(",","").length;
  return problema(r,`¿Cuántas cifras significativas tiene ${t}?`,n,"",[todas,n+1,n>1?n-1:n+2],`${porque} Tiene ${n}.`)}],
movimiento:[
 r=>{const [q,a,b]=uno(r,MOVILES),v=entre(r,a,b),t=entre(r,2,12)*5;return problema(r,`${q} recorre ${num(v*t)} m en ${t} s. ¿Cuál es su velocidad promedio?`,v,"m/s",[v*t-t,v+5],`v = d ÷ t = ${num(v*t)} ÷ ${t} = ${v} m/s.`)},
 r=>{const [q,a,b]=uno(r,MOVILES),v=entre(r,a,b),t=entre(r,3,12)*5;return problema(r,`${q} va a ${v} m/s sin cambiar de velocidad. ¿Qué distancia recorre en ${t} s?`,v*t,"m",[v+t,v*t*10],`d = v × t = ${v} × ${t} = ${num(v*t)} m.`)},
 r=>{const v=uno(r,[40,50,60,80]),t=entre(r,2,6);return problema(r,`Un bus viaja a ${v} km/h. ¿Cuánto tarda en recorrer ${v*t} km?`,t,"h",[t*10,t+2],`t = d ÷ v = ${v*t} ÷ ${v} = ${t} h.`)}],
fuerzas:[
 r=>{const [q,a,b]=uno(r,COSAS),m=entre(r,a,b);return problema(r,`${q} tiene ${m} kg de masa. ¿Cuánto pesa en la Tierra? Usa 10 N por kilogramo.`,m*10,"N",[m,m+10],`Peso = masa × gravedad = ${m} × 10 = ${m*10} N.`)},
 r=>{const a=entre(r,3,9)*10,b=entre(r,1,a/10-1)*10;return problema(r,`Jalan una caja con ${a} N hacia la derecha y con ${b} N hacia la izquierda. ¿Cuánto vale la fuerza neta?`,a-b,"N",[a+b,a],`Van en sentidos contrarios: ${a} − ${b} = ${a-b} N, hacia la derecha.`)},
 r=>{const a=entre(r,2,9)*10,b=entre(r,2,9)*10;return problema(r,`Dos personas empujan un auto hacia el mismo lado, con ${a} N y ${b} N. ¿Cuánto vale la fuerza neta?`,a+b,"N",[Math.abs(a-b),a+b+10],`Van hacia el mismo lado: ${a} + ${b} = ${a+b} N.`)},
 r=>{const m=entre(r,3,12),a=entre(r,2,5);return problema(r,`¿Qué fuerza neta necesita un carrito de ${m} kg para acelerar a ${a} m/s²? (m/s² es la unidad de aceleración.)`,m*a,"N",[m+a,m*a*10],`Fuerza = masa × aceleración = ${m} × ${a} = ${m*a} N.`)}],
energia:[
 r=>{const m=entre(r,2,12),h=entre(r,2,9);return problema(r,`Subes una caja de ${m} kg a ${h} m de altura. ¿Cuánta energía potencial gana? Usa 10 para la gravedad.`,m*10*h,"J",[m*h,m*10+h],`Ep = masa × gravedad × altura = ${m} × 10 × ${h} = ${num(m*10*h)} J.`)},
 r=>{const f=entre(r,2,12)*10,d=entre(r,2,9);return problema(r,`Empujas un mueble con ${f} N y se mueve ${d} m en esa dirección. ¿Cuánto trabajo haces?`,f*d,"J",[f+d,f*d*10],`Trabajo = fuerza × distancia = ${f} × ${d} = ${num(f*d)} J.`)},
 r=>{const e=entre(r,4,10)*10,l=entre(r,1,e/10-2)*10;return problema(r,`Un foco recibe ${e} J de energía eléctrica y da ${l} J de luz. Si el resto pasa a calor, ¿cuántos julios son?`,e-l,"J",[e+l,e],`La energía total no cambia: ${e} − ${l} = ${e-l} J de calor.`)}],
calor:[
 r=>{const c=entre(r,-10,95);return problema(r,`¿Cuánto es ${con(c,"°C")} en kelvin? Usa 273.`,c+273,"K",[273-c,c+100],`Se suma 273: ${num(c)} + 273 = ${c+273} K.`)},
 r=>{const c=entre(r,1,95);return problema(r,`¿Cuánto es ${c+273} K en grados Celsius? Usa 273.`,c,"°C",[c+546,c+32],`Se resta 273: ${c+273} − 273 = ${c} °C.`)},
 r=>{const c=entre(r,0,20)*5;return problema(r,`¿Cuánto es ${c} °C en grados Fahrenheit?`,c*9/5+32,"°F",[c+32,c*9/5],`${c} × 1,8 = ${c*9/5}, y ${c*9/5} + 32 = ${c*9/5+32} °F.`)},
 r=>{const a=entre(r,-8,4),b=entre(r,8,24);return problema(r,`En el altiplano amanece a ${con(a,"°C")} y al mediodía hay ${b} °C. ¿Cuánto subió la temperatura?`,b-a,"°C",[a===0?b+10:b+a,b+Math.abs(a)+10],`${b} − ${a<0?`(${num(a)})`:a} = ${b-a} °C.`)}],
electricidad:[
 r=>{const i=entre(r,1,6),o=entre(r,2,12);return problema(r,`Se conecta una fuente de ${i*o} V a una resistencia de ${o} Ω. ¿Qué corriente pasa?`,i,"A",[i*o*o,i*o+o],`Corriente = voltaje ÷ resistencia = ${i*o} ÷ ${o} = ${i} A.`)},
 r=>{const i=entre(r,2,6),o=entre(r,2,12);return problema(r,`Por una resistencia de ${o} Ω pasan ${i} A. ¿Cuál es el voltaje?`,i*o,"V",[i+o,i*o*10],`Voltaje = corriente × resistencia = ${i} × ${o} = ${i*o} V.`)},
 r=>{const [q,w]=uno(r,APARATOS),h=entre(r,2,6);return problema(r,`${q} usa ${con(w,"W")} (vatios) y funciona ${h} horas. ¿Cuánta energía usa, en vatios-hora (Wh)?`,w*h,"Wh",[w+h,w*h*10],`Energía = potencia × tiempo = ${num(w)} × ${h} = ${con(w*h,"Wh")}. La potencia, en vatios, dice cuánta energía usa en cada segundo.`)}]
};

const NOMBRE=Object.fromEntries(LECCIONES.map(l=>[l.id,l.t]));
const itemPregunta=([k,t,a,falsas,exp])=>({k,t,a,ops:[a,...falsas],exp});
// Todas las preguntas por su nombre fijo, para el repaso de las 5 cajas.
const BANCO=new Map(Object.values(PREGUNTAS).flat().map(q=>[q[0],itemPregunta(q)]));
const conOpciones=(x,r)=>Object.assign({},x,{ops:revolver(x.ops,r)});
// n problemas sin repetir enunciado, pasando por todos los tipos del tema.
function problemas(tema,n,r){
 const tipos=revolver(PROBLEMAS[tema],r),lista=[];
 for(let i=0;lista.length<n&&i<200;i++){const e=tipos[lista.length%tipos.length](r);if(!lista.some(x=>x.t===e.t))lista.push(e)}
 return lista;
}
// "vista" (opcional) dice qué preguntas ya salieron: las nuevas van primero.
function preguntas(tema,n,r,vista){
 const l=revolver(PREGUNTAS[tema].map(itemPregunta),r);
 return(vista?[...l.filter(x=>!vista(x.k)),...l.filter(x=>vista(x.k))]:l).slice(0,n);
}
// 10 ejercicios: mitad preguntas y mitad problemas. "mezclado" toma de todos los temas.
function tanda(tema,semilla,vista){
 const r=azar(semilla);let base;
 if(tema==="mezclado"){const ids=revolver(LECCIONES.map(l=>l.id),r);base=[...ids.slice(0,5).flatMap(t=>preguntas(t,1,r,vista)),...[...ids.slice(5),...ids.slice(0,2)].flatMap(t=>problemas(t,1,r))]}
 else base=[...preguntas(tema,5,r,vista),...problemas(tema,5,r)];
 return revolver(base,r).map(x=>conOpciones(x,r));
}
function tandaRepaso(claves,semilla){const r=azar(semilla);return revolver(claves,r).map(k=>conOpciones(BANCO.get(k),r))}
