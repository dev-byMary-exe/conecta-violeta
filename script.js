/* CONECTA VIOLETA V2: INTERFAZ / MODO DEMOSTRACION
   Sin credenciales, endpoints de n8n ni peticiones a Supabase.
   La fuente de datos de demostración es una copia local de 32 registros aportados por el proyecto.
   En el siguiente paso sustituiremos este conjunto por consultas reales de forma segura. */

const ORGANIZACIONES_DEMO = [
 {
  "id": "4",
  "nombre": "Oficina Jurídica para la Mujer",
  "descripción": "Patrocinio legal a mujeres, niñas y adolescentes víctimas de violencia.",
  "sitio_web": "https://ojmbolivia.org/",
  "teléfono": "4-4228928 / 4-4251551",
  "ciudad": "Cochabamba",
  "dirección": "Av. Ayacucho 628, entre Ladislao Cabrera y Uruguay.",
  "departamento": "Cochabamba",
  "tipo_servicio": "Patrocinio legal; consulta jurídico-psicológica; promoción de derechos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": null
 },
 {
  "id": "1",
  "nombre": "Casa de la Mujer",
  "descripción": "Organización feminista que brinda acompañamiento legal, psicológico, médico y social a mujeres en situación de violencia. Cuenta con refugio temporal.",
  "sitio_web": "https://casadelamujerbolivia.org/",
  "teléfono": "WhatsApp: +591 620 01850",
  "ciudad": "Santa Cruz de la Sierra",
  "dirección": "Oficina administrativa: Tercer anillo interno, avenida Hernando Sanabria (ex Centenario), frente al mercado 4 de Noviembre. Esta dirección no corresponde al refugio.",
  "departamento": "Santa Cruz",
  "tipo_servicio": "Orientación; asesoría legal; atención psicológica; atención médica; refugio temporal; acompañamiento social",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": null
 },
 {
  "id": "37",
  "nombre": "Defensoría del Pueblo – Oficina Chapare",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "4-4136334",
  "ciudad": "Villa Tunari",
  "dirección": "Calle Hans Grether N.º 10",
  "departamento": "Cochabamba",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "38",
  "nombre": "Defensoría del Pueblo – Oficina Cobija",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "3-8423888",
  "ciudad": "Cobija",
  "dirección": "Calle Cochabamba N.º 86, detrás del templo Nuestra Señora del Pilar",
  "departamento": "Pando",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "39",
  "nombre": "Defensoría del Pueblo – Oficina Cochabamba",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "4-4140745 / 4-4140751",
  "ciudad": "Cochabamba",
  "dirección": "Calle 16 de Julio N.º 680, Plazuela Constitución",
  "departamento": "Cochabamba",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "40",
  "nombre": "Defensoría del Pueblo – Oficina Desaguadero",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "73210241",
  "ciudad": "Desaguadero",
  "dirección": "Avenida La Paz, esquina calle Boliviana, cerca de la parada de minibús",
  "departamento": "La Paz",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "41",
  "nombre": "Defensoría del Pueblo – Oficina El Alto",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "2-2112572 / 2-2112573",
  "ciudad": "El Alto",
  "dirección": "Avenida Juan Pablo II, esquina calle 6, N.º 75, altura de la Cruz Papal",
  "departamento": "La Paz",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "42",
  "nombre": "Defensoría del Pueblo – Oficina La Paz",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "2113588",
  "ciudad": "La Paz",
  "dirección": "Calle Capitán Ravelo, quinto piso del edificio de la Universidad Real",
  "departamento": "La Paz",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "43",
  "nombre": "Defensoría del Pueblo – Oficina Llallagua",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "2-5821538",
  "ciudad": "Llallagua",
  "dirección": "Calle Oruro N.º 29, entre Bolívar y Cochabamba",
  "departamento": "Potosí",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "44",
  "nombre": "Defensoría del Pueblo – Oficina Monteagudo",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "4-6473352",
  "ciudad": "Monteagudo",
  "dirección": "Barrio Paraíso, avenida Costanera, sin número",
  "departamento": "Chuquisaca",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "45",
  "nombre": "Defensoría del Pueblo – Oficina Nacional",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "2113600 / 2112600 / 800108004 / WhatsApp 72006607",
  "ciudad": "La Paz",
  "dirección": "Calle Colombia N.º 440, zona San Pedro",
  "departamento": "La Paz",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "46",
  "nombre": "Defensoría del Pueblo – Oficina Oruro",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "2-5112471 / 2-5112927",
  "ciudad": "Oruro",
  "dirección": "Calle Soria Galvarro N.º 5212, entre Tupiza y León, Plaza de La Ranchería",
  "departamento": "Oruro",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "47",
  "nombre": "Defensoría del Pueblo – Oficina Potosí",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "2-6120805 / 2-6124744",
  "ciudad": "Potosí",
  "dirección": "Avenida Serrudo N.º 143, casi esquina Arce, edificio Renovación",
  "departamento": "Potosí",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "48",
  "nombre": "Defensoría del Pueblo – Oficina Puerto Suárez",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "67290016",
  "ciudad": "Puerto Suárez",
  "dirección": "Avenida 6 de Agosto N.º 29, entre La Paz y Santa Cruz, media cuadra de la Plaza 10 de Noviembre",
  "departamento": "Santa Cruz",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "49",
  "nombre": "Defensoría del Pueblo – Oficina Riberalta",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "73993148",
  "ciudad": "Riberalta",
  "dirección": "Avenida Plácido Méndez N.º 948, edificio Hotel Campos, entre Plácido Oyola y Cosme Gutiérrez, zona Barrio Arroyito",
  "departamento": "Beni",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "50",
  "nombre": "Defensoría del Pueblo – Oficina Santa Cruz",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "3-3111695 / 70982840",
  "ciudad": "Santa Cruz de la Sierra",
  "dirección": "Calle Andrés Ibáñez N.º 241",
  "departamento": "Santa Cruz",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "51",
  "nombre": "Defensoría del Pueblo – Oficina Sucre",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "4-6918054 / 4-6916115",
  "ciudad": "Sucre",
  "dirección": "Calle J.J. Pérez N.º 602, esquina Trinidad, zona San Roque",
  "departamento": "Chuquisaca",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "52",
  "nombre": "Defensoría del Pueblo – Oficina Tarija",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "4-6116444 / 4-6112441",
  "ciudad": "Tarija",
  "dirección": "Calle Ingavi N.º 789, esquina Ramón Rojas, El Molino",
  "departamento": "Tarija",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "53",
  "nombre": "Defensoría del Pueblo – Oficina Trinidad",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "3-4652200 / 3-4652401",
  "ciudad": "Trinidad",
  "dirección": "Calle Félix Pinto Saucedo N.º 68, entre Nicolás Suárez y 18 de Noviembre",
  "departamento": "Beni",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "54",
  "nombre": "Defensoría del Pueblo – Oficina Yacuiba",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "4-6822142 / 4-6827166",
  "ciudad": "Yacuiba",
  "dirección": "Calle Juan XXII, entre Cornelio Ríos y Martín Borroso",
  "departamento": "Tarija",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "55",
  "nombre": "Defensoría del Pueblo – Oficina Yungas/Caranavi",
  "descripción": "Recepción de quejas por vulneraciones de derechos humanos y orientación defensorial. La institución aclara que no brinda patrocinio legal ni conciliación.",
  "sitio_web": "https://www.defensoria.gob.bo/",
  "teléfono": "2-8243934",
  "ciudad": "Caranavi",
  "dirección": "Calle Tocopilla s/n, edificio COSAPAC, piso 1, zona Central",
  "departamento": "La Paz",
  "tipo_servicio": "Recepción de quejas; orientación defensorial; defensa y promoción de derechos humanos",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_consulta_2026"
 },
 {
  "id": "94",
  "nombre": "SEPDAVI – Coordinación Santa Cruz Norte",
  "descripción": "Asistencia jurídica en el área penal, psicológica y social a personas de escasos recursos económicos víctimas de un delito.",
  "sitio_web": "https://sepdavi.gob.bo/",
  "teléfono": null,
  "ciudad": "Santa Cruz de la Sierra",
  "dirección": "Manuel José Justiniano N.º 0",
  "departamento": "Santa Cruz",
  "tipo_servicio": "Asistencia jurídica penal; atención psicológica; atención social",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_2026"
 },
 {
  "id": "89",
  "nombre": "SEPDAVI – Central La Paz",
  "descripción": "Asistencia jurídica en el área penal, psicológica y social a personas de escasos recursos económicos víctimas de un delito.",
  "sitio_web": "https://sepdavi.gob.bo/",
  "teléfono": null,
  "ciudad": "La Paz",
  "dirección": "Zona Central, avenida Mariscal Santa Cruz, esquina Colombia N.º 1392",
  "departamento": "La Paz",
  "tipo_servicio": "Asistencia jurídica penal; atención psicológica; atención social",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_2026"
 },
 {
  "id": "90",
  "nombre": "SEPDAVI – Coordinación Chuquisaca",
  "descripción": "Asistencia jurídica en el área penal, psicológica y social a personas de escasos recursos económicos víctimas de un delito.",
  "sitio_web": "https://sepdavi.gob.bo/",
  "teléfono": null,
  "ciudad": "Sucre",
  "dirección": "La Rotonda, Gregorio Mendizábal N.º 325",
  "departamento": "Chuquisaca",
  "tipo_servicio": "Asistencia jurídica penal; atención psicológica; atención social",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_2026"
 },
 {
  "id": "91",
  "nombre": "SEPDAVI – Coordinación Cochabamba",
  "descripción": "Asistencia jurídica en el área penal, psicológica y social a personas de escasos recursos económicos víctimas de un delito.",
  "sitio_web": "https://sepdavi.gob.bo/",
  "teléfono": null,
  "ciudad": "Cochabamba",
  "dirección": "Zona Central, Salamanca N.º 625",
  "departamento": "Cochabamba",
  "tipo_servicio": "Asistencia jurídica penal; atención psicológica; atención social",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_2026"
 },
 {
  "id": "92",
  "nombre": "SEPDAVI – Coordinación Oruro",
  "descripción": "Asistencia jurídica en el área penal, psicológica y social a personas de escasos recursos económicos víctimas de un delito.",
  "sitio_web": "https://sepdavi.gob.bo/",
  "teléfono": null,
  "ciudad": "Oruro",
  "dirección": "Zona Oeste, 6 de Octubre, entre calles Junín y Ayacucho N.º 1369",
  "departamento": "Oruro",
  "tipo_servicio": "Asistencia jurídica penal; atención psicológica; atención social",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_2026"
 },
 {
  "id": "93",
  "nombre": "SEPDAVI – Coordinación Potosí",
  "descripción": "Asistencia jurídica en el área penal, psicológica y social a personas de escasos recursos económicos víctimas de un delito.",
  "sitio_web": "https://sepdavi.gob.bo/",
  "teléfono": null,
  "ciudad": "Potosí",
  "dirección": "Zona Ferroviaria, Villazón N.º 242",
  "departamento": "Potosí",
  "tipo_servicio": "Asistencia jurídica penal; atención psicológica; atención social",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_2026"
 },
 {
  "id": "95",
  "nombre": "SEPDAVI – Coordinación Tarija",
  "descripción": "Asistencia jurídica en el área penal, psicológica y social a personas de escasos recursos económicos víctimas de un delito.",
  "sitio_web": "https://sepdavi.gob.bo/",
  "teléfono": null,
  "ciudad": "Tarija",
  "dirección": "Zona Central, Virginio Lema esquina Sucre N.º 0",
  "departamento": "Tarija",
  "tipo_servicio": "Asistencia jurídica penal; atención psicológica; atención social",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_2026"
 },
 {
  "id": "96",
  "nombre": "SEPDAVI – Representación El Alto",
  "descripción": "Asistencia jurídica en el área penal, psicológica y social a personas de escasos recursos económicos víctimas de un delito.",
  "sitio_web": "https://sepdavi.gob.bo/",
  "teléfono": null,
  "ciudad": "El Alto",
  "dirección": "Zona 12 de Octubre, Franco Valle N.º 825",
  "departamento": "La Paz",
  "tipo_servicio": "Asistencia jurídica penal; atención psicológica; atención social",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_2026"
 },
 {
  "id": "97",
  "nombre": "SEPDAVI – Representación La Chimba",
  "descripción": "Asistencia jurídica en el área penal, psicológica y social a personas de escasos recursos económicos víctimas de un delito.",
  "sitio_web": "https://sepdavi.gob.bo/",
  "teléfono": null,
  "ciudad": "Cochabamba",
  "dirección": "San Pedro, Circunvalación e Ismael Céspedes N.º 0",
  "departamento": "Cochabamba",
  "tipo_servicio": "Asistencia jurídica penal; atención psicológica; atención social",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_2026"
 },
 {
  "id": "98",
  "nombre": "SEPDAVI – Representación Montero",
  "descripción": "Asistencia jurídica en el área penal, psicológica y social a personas de escasos recursos económicos víctimas de un delito.",
  "sitio_web": "https://sepdavi.gob.bo/",
  "teléfono": null,
  "ciudad": "Montero",
  "dirección": "Zona Aguaí, Betania N.º 0",
  "departamento": "Santa Cruz",
  "tipo_servicio": "Asistencia jurídica penal; atención psicológica; atención social",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_2026"
 },
 {
  "id": "99",
  "nombre": "Servicio Plurinacional de la Mujer y de la Despatriarcalización (SEPMUD)",
  "descripción": "Servicio público nacional que articula instituciones y políticas para fortalecer la ruta crítica de atención a casos de feminicidio y violencia.",
  "sitio_web": "https://www.sepmud.gob.bo/",
  "teléfono": "2-2154184 / 64056272",
  "ciudad": "La Paz",
  "dirección": "Avenida 20 de Octubre esquina Fernando Guachalla N.º 2230, piso 4, edificio SEPMUD.",
  "departamento": "La Paz",
  "tipo_servicio": "Articulación interinstitucional; políticas públicas; coordinación de la ruta crítica de atención a violencia",
  "estado_verificacion": "verificado",
  "fecha_verificacion": "2026-12-08",
  "nivel_verificacion": "oficial_vigente_2026"
 }
];

// Fuentes documentales del lote importado. Estas NO significan confirmación telefónica actual.
const FUENTES_DEMO={"misión internacional de justicia (mij)|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","ceprosi – la paz|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","ceprosi – el alto|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","sepamos – la paz|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","sepamos – el alto|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","fundación esperanza desarrollo y dignidad|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","capacitación y derechos ciudadanos (cdc)|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","adesproc libertad glbt|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","fundación la paz para el desarrollo y la participación|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","mujeres creando – la paz|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","organización de mujeres aymaras del kollasuyo (omak)|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","fundación voces libres – el alto|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","ong igual|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","observatorio para la exigibilidad de los derechos de las mujeres|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","comunidad de derechos humanos – alianza libres sin violencia|la paz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","oficina jurídica para la mujer|cochabamba":"https://ojmbolivia.org/contactanos/","fundación jatun warmis|cochabamba":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","fundación voces libres – cochabamba|cochabamba":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","fundación una brisa de esperanza (fube)|cochabamba":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","casa de la mujer|santa cruz":"https://casadelamujerbolivia.org/contacto","mujeres creando – santa cruz|santa cruz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","red ciudadana contra el infanticidio y el abuso sexual infantil|santa cruz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","comisión de defensa de derechos de igualdad de género y defensa de la mujer – colegio de abogados de santa cruz|santa cruz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","población trans – casa trans|santa cruz":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","coomujer|beni":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","alianza libres sin violencia pando|pando":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","centro juana azurduy|chuquisaca":"https://www.centrojuanaazurduy.org/","red de lucha contra la violencia yacuiba|tarija":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","colectivo angirü|tarija":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","fundación ivi maraei – justicia restaurativa y conciliación|por confirmar":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","centro de estudios regionales para el desarrollo de tarija (cerdet)|tarija":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","fundación voces libres – potosí|potosí":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","mujer de plata|potosí":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","articulación de mujeres por la equidad y la igualdad (amupei) – foro ciudadano|oruro":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","alianza libres sin violencia oruro|oruro":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","defensoría de la mujer – oruro|oruro":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","colectivo feminista la tribu oruro|oruro":"https://comunidad.org.bo/assets/archivos/publicacion/b8c64557e9f022a9462a737718a5c729.pdf","colectivo diversidades sexuales y género (colectivo dsg de cochabamba)|cochabamba":"https://ceb.bo/wp-content/uploads/2023/03/directorio-sobre-insituciones-contra-la-violencia-de-genero.pdf","colectivo mujeres de fuego|cochabamba":"https://ceb.bo/wp-content/uploads/2023/03/directorio-sobre-insituciones-contra-la-violencia-de-genero.pdf","femidiskas|la paz":"https://ceb.bo/wp-content/uploads/2023/03/directorio-sobre-insituciones-contra-la-violencia-de-genero.pdf","femidiskas|santa cruz":"https://ceb.bo/wp-content/uploads/2023/03/directorio-sobre-insituciones-contra-la-violencia-de-genero.pdf","femidiskas|tarija":"https://ceb.bo/wp-content/uploads/2023/03/directorio-sobre-insituciones-contra-la-violencia-de-genero.pdf","femidiskas|chuquisaca":"https://ceb.bo/wp-content/uploads/2023/03/directorio-sobre-insituciones-contra-la-violencia-de-genero.pdf","sepdavi – central la paz|la paz":"https://www.gob.bo/entidades/servicio-plurinacional-de-asistencia-a-la-victima","sepdavi – representación el alto|la paz":"https://www.gob.bo/entidades/servicio-plurinacional-de-asistencia-a-la-victima","sepdavi – coordinación oruro|oruro":"https://www.gob.bo/entidades/servicio-plurinacional-de-asistencia-a-la-victima","sepdavi – coordinación potosí|potosí":"https://www.gob.bo/entidades/servicio-plurinacional-de-asistencia-a-la-victima","sepdavi – coordinación chuquisaca|chuquisaca":"https://www.gob.bo/entidades/servicio-plurinacional-de-asistencia-a-la-victima","sepdavi – coordinación tarija|tarija":"https://www.gob.bo/entidades/servicio-plurinacional-de-asistencia-a-la-victima","sepdavi – coordinación cochabamba|cochabamba":"https://www.gob.bo/entidades/servicio-plurinacional-de-asistencia-a-la-victima","sepdavi – coordinación santa cruz norte|santa cruz":"https://www.gob.bo/entidades/servicio-plurinacional-de-asistencia-a-la-victima","sepdavi – representación montero|santa cruz":"https://www.gob.bo/entidades/servicio-plurinacional-de-asistencia-a-la-victima","sepdavi – representación la chimba|cochabamba":"https://www.gob.bo/entidades/servicio-plurinacional-de-asistencia-a-la-victima","defensoría del pueblo – oficina nacional|la paz":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina la paz|la paz":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina el alto|la paz":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina yungas/caranavi|la paz":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina cochabamba|cochabamba":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina chapare|cochabamba":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina santa cruz|santa cruz":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina puerto suárez|santa cruz":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina llallagua|potosí":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina oruro|oruro":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina sucre|chuquisaca":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina potosí|potosí":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina monteagudo|chuquisaca":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina cobija|pando":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina tarija|tarija":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina yacuiba|tarija":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina trinidad|beni":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina riberalta|beni":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","defensoría del pueblo – oficina desaguadero|la paz":"https://www.defensoria.gob.bo/contenido/preguntas-frecuentes","servicio plurinacional de la mujer y de la despatriarcalización (sepmud)|la paz":"https://www.sepmud.gob.bo/comunicacion/sepmud-impulsa-el-dialogo-interinstitucional-para-fortalecer-la-ruta-critica-de-atencion-a-casos-de-feminicidio-y-violencia","unidad de protección a víctimas y testigos (upavt) – fiscalía general del estado|nacional":"https://fiscalia.gob.bo/quienes-somos/direccion-de-proteccion-a-victimas-testigos-y-miembros-del-ministerio-publico","fuerza especial de lucha contra la violencia (felcv) – línea gratuita nacional|nacional":"https://www.policia.bo/wp-content/uploads/2023/12/PORTAFOLIO-DE-SERVICIOS-OFICIAL-APROBADO-2023-ELVIN-1.pdf","felcv – la paz centro|la paz":"https://mujersegura.org.bo/","felcv – la paz zona sur|la paz":"https://mujersegura.org.bo/","felcv – el alto|la paz":"https://mujersegura.org.bo/","felcv – santa cruz|santa cruz":"https://mujersegura.org.bo/","felcv – cochabamba|cochabamba":"https://mujersegura.org.bo/","felcv – beni|beni":"https://mujersegura.org.bo/","felcv – pando|pando":"https://mujersegura.org.bo/","felcv – potosí|potosí":"https://mujersegura.org.bo/","felcv – oruro|oruro":"https://mujersegura.org.bo/","felcv – chuquisaca|chuquisaca":"https://mujersegura.org.bo/","felcv – tarija|tarija":"https://mujersegura.org.bo/","sijplu – la paz centro|la paz":"https://mujersegura.org.bo/","sijplu – la paz chorolque|la paz":"https://mujersegura.org.bo/","sijplu – el alto ceja|la paz":"https://mujersegura.org.bo/","sijplu – el alto distrito 2|la paz":"https://mujersegura.org.bo/","sijplu – el alto distrito 8|la paz":"https://mujersegura.org.bo/","sijplu – el alto distrito 6|la paz":"https://mujersegura.org.bo/","sijplu – el alto distrito 7|la paz":"https://mujersegura.org.bo/","sijplu – cochabamba centro|cochabamba":"https://mujersegura.org.bo/","sijplu – cochabamba coña coña|cochabamba":"https://mujersegura.org.bo/","sijplu – santa cruz plan 3000|santa cruz":"https://mujersegura.org.bo/","sijplu – sucre|chuquisaca":"https://mujersegura.org.bo/","sijplu – oruro|oruro":"https://mujersegura.org.bo/","sijplu – riberalta|beni":"https://mujersegura.org.bo/","sijplu – tupiza|potosí":"https://mujersegura.org.bo/","fundación construir|nacional":"https://www.sepmud.gob.bo/comunicacion/sepmud-impulsa-el-dialogo-interinstitucional-para-fortalecer-la-ruta-critica-de-atencion-a-casos-de-feminicidio-y-violencia","red nacional de promotoras comunitarias de prevención de la violencia en razón de género|nacional":"https://www.sepmud.gob.bo/comunicacion/sepmud-impulsa-el-dialogo-interinstitucional-para-fortalecer-la-ruta-critica-de-atencion-a-casos-de-feminicidio-y-violencia","urbanas|nacional":"https://www.sepmud.gob.bo/comunicacion/sepmud-impulsa-el-dialogo-interinstitucional-para-fortalecer-la-ruta-critica-de-atencion-a-casos-de-feminicidio-y-violencia","confederación de mujeres interculturales de bolivia – tarija|tarija":"https://www.sepmud.gob.bo/comunicacion/sepmud-impulsa-el-dialogo-interinstitucional-para-fortalecer-la-ruta-critica-de-atencion-a-casos-de-feminicidio-y-violencia","coniof confederación|nacional":"https://www.sepmud.gob.bo/comunicacion/sepmud-impulsa-el-dialogo-interinstitucional-para-fortalecer-la-ruta-critica-de-atencion-a-casos-de-feminicidio-y-violencia","qhamasa warmi|nacional":"https://www.sepmud.gob.bo/comunicacion/sepmud-impulsa-el-dialogo-interinstitucional-para-fortalecer-la-ruta-critica-de-atencion-a-casos-de-feminicidio-y-violencia","colectivo tlgb de bolivia|nacional":"https://www.sepmud.gob.bo/comunicacion/sepmud-impulsa-el-dialogo-interinstitucional-para-fortalecer-la-ruta-critica-de-atencion-a-casos-de-feminicidio-y-violencia","fundación levántate mujer|nacional":"https://www.sepmud.gob.bo/comunicacion/sepmud-impulsa-el-dialogo-interinstitucional-para-fortalecer-la-ruta-critica-de-atencion-a-casos-de-feminicidio-y-violencia","fundación enda el alto|la paz":"https://www.sepmud.gob.bo/comunicacion/sepmud-impulsa-el-dialogo-interinstitucional-para-fortalecer-la-ruta-critica-de-atencion-a-casos-de-feminicidio-y-violencia"};
function fuenteOrg(o){
 const key=(o.nombre+'|'+o.departamento).toLocaleLowerCase('es');
 if(FUENTES_DEMO[key]) return FUENTES_DEMO[key];
 if(o.nombre.startsWith('Defensoría del Pueblo')) return 'https://www.defensoria.gob.bo/contenido/preguntas-frecuentes';
 if(o.nombre.startsWith('SEPDAVI')) return 'https://www.gob.bo/entidades/servicio-plurinacional-de-asistencia-a-la-victima';
 return o.sitio_web || '';
}
function googleMapsOrg(o){
 // Buscador externo por NOMBRE + DIRECCIÓN PÚBLICA, nunca ubicación supuesta de un refugio.
 const direccion=(o['dirección']||'').replace(/^Oficina administrativa:\s*/i,'').replace(/Esta dirección no corresponde al refugio\.?/i,'').trim();
 const consulta=[o.nombre,direccion,o.ciudad,o.departamento,'Bolivia'].filter(Boolean).join(', ');
 return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(consulta);
}
function accionesOrg(o){
 const maps=googleMapsOrg(o),source=fuenteOrg(o);
 return `<div class="org-actions">
   <a href="${escapeHtml(maps)}" target="_blank" rel="noopener noreferrer" class="action-link">📍 ${escapeHtml(t('maps_action'))} ↗</a>
   ${urlSegura(source)?`<a href="${escapeHtml(source)}" target="_blank" rel="noopener noreferrer" class="action-link source-link">🔎 ${escapeHtml(t('source_action'))} ↗</a>`:''}
 </div>`;
}

// Redes sociales documentadas públicamente. La vigencia NO está confirmada.
const COMUNIDADES=[
  {
    "nombre": "Coordinadora de la Mujer",
    "depto": "La Paz",
    "ciudad": "La Paz",
    "categoria": "Red nacional de derechos de las mujeres",
    "descripcion": "Red de organizaciones que promueve derechos, participación y una vida libre de violencia.",
    "fb": "https://www.facebook.com/CoordinadoraBO/",
    "ig": "https://www.instagram.com/coordinadorabo/",
    "web": "https://www.coordinadoradelamujer.org.bo/",
    "fuente": "https://www.coordinadoradelamujer.org.bo/web/files/DIRECTORIO_DIGITAL.pdf"
  },
  {
    "nombre": "Oficina Jurídica para la Mujer",
    "depto": "Cochabamba",
    "ciudad": "Cochabamba",
    "categoria": "Defensa de derechos y orientación",
    "descripcion": "Organización de promoción y defensa de derechos de mujeres.",
    "fb": "https://www.facebook.com/OficinaJuridicaParaLaMujer",
    "web": "https://ojmbolivia.org/",
    "fuente": "https://www.coordinadoradelamujer.org.bo/web/files/DIRECTORIO_DIGITAL.pdf"
  },
  {
    "nombre": "Casa de la Mujer",
    "depto": "Santa Cruz",
    "ciudad": "Santa Cruz de la Sierra",
    "categoria": "Atención y defensa de derechos",
    "descripcion": "Acompañamiento social y defensa de derechos de mujeres en Santa Cruz.",
    "fb": "https://www.facebook.com/CasadeLaMujersczbo/",
    "ig": "https://www.instagram.com/casadelamujerbolivia/",
    "web": "https://casadelamujerbolivia.org/",
    "fuente": "https://casadelamujerbolivia.org/"
  },
  {
    "nombre": "Centro Juana Azurduy",
    "depto": "Chuquisaca",
    "ciudad": "Sucre",
    "categoria": "Formación y defensa de derechos",
    "descripcion": "Impulsa formación y acompañamiento multidisciplinario.",
    "fb": "https://www.facebook.com/Centro-Juana-Azurduy-Bolivia-269393446440891/",
    "ig": "https://www.instagram.com/centroculturaljuanaazurduy/",
    "web": "https://www.centrojuanaazurduy.org/",
    "fuente": "https://www.coordinadoradelamujer.org.bo/web/files/DIRECTORIO_DIGITAL.pdf"
  },
  {
    "nombre": "Foro Ciudadano AMUPEI",
    "depto": "Oruro",
    "ciudad": "Oruro",
    "categoria": "Incidencia y prevención",
    "descripcion": "Plataforma de mujeres que trabaja en igualdad y prevención de violencia.",
    "fb": "https://www.facebook.com/Foro-Ciudadano-Amu-pei-101552137989775",
    "fuente": "https://www.coordinadoradelamujer.org.bo/web/files/DIRECTORIO_DIGITAL.pdf"
  },
  {
    "nombre": "Mujer de Plata",
    "depto": "Potosí",
    "ciudad": "Potosí",
    "categoria": "Colectiva de derechos",
    "descripcion": "Colectiva centrada en derechos, autocuidado y acompañamiento.",
    "fb": "https://www.facebook.com/mujerdeplatapotosi",
    "fuente": "https://www.coordinadoradelamujer.org.bo/web/files/DIRECTORIO_DIGITAL.pdf"
  },
  {
    "nombre": "Equipo de Comunicación Alternativa con Mujeres (ECAM)",
    "depto": "Tarija",
    "ciudad": "Tarija",
    "categoria": "Comunicación y autonomía",
    "descripcion": "Organización civil que trabaja por derechos y autonomía de las mujeres.",
    "fb": "https://www.facebook.com/EcamTarijaONG",
    "ig": "https://www.instagram.com/ecam.tarija/",
    "web": "https://ecam.org.bo/",
    "fuente": "https://www.coordinadoradelamujer.org.bo/web/files/DIRECTORIO_DIGITAL.pdf"
  },
  {
    "nombre": "COOMUJER Beni",
    "depto": "Beni",
    "ciudad": "Trinidad",
    "categoria": "Articulación de organizaciones",
    "descripcion": "Red de articulación de movimientos y organizaciones de mujeres del Beni.",
    "fb": "https://www.facebook.com/coomujer.bo/",
    "fuente": "https://www.coordinadoradelamujer.org.bo/web/files/DIRECTORIO_DIGITAL.pdf"
  },
  {
    "nombre": "Colectivo TLGB Pando",
    "depto": "Pando",
    "ciudad": "Cobija",
    "categoria": "Diversidad y derechos",
    "descripcion": "Articulación comunitaria que trabaja por el respeto de derechos de personas diversas.",
    "fb": "https://www.facebook.com/Colectivo-TLGB-Pando-348266922273755/",
    "fuente": "https://www.coordinadoradelamujer.org.bo/web/files/DIRECTORIO_DIGITAL.pdf"
  },
  {
    "nombre": "Alianza Libres Sin Violencia",
    "depto": "Nacional",
    "ciudad": "Bolivia",
    "categoria": "Articulación por una vida libre de violencia",
    "descripcion": "Alianza interinstitucional por acceso a justicia y prevención de violencia.",
    "fb": "https://www.facebook.com/alianzalibressinviolencia/",
    "fuente": "https://www.coordinadoradelamujer.org.bo/web/files/DIRECTORIO_DIGITAL.pdf"
  }
];

// Coordenadas aproximadas de CENTROS DE CIUDAD, nunca oficinas ni refugios.


// El texto en Quechua es una maqueta preliminar para revisión lingüística.
// No utilizarlo como orientación sensible hasta que lo revise una persona que domine el quechua boliviano.
const I18N={
 es:{
 nav_caption:'TU ESPACIO',nav_inicio:'Inicio',nav_chat:'Chat de orientación',nav_directorio:'Directorio de apoyo',nav_categorias:'Tipos de violencia',nav_recursos:'Recursos',nav_alertas:'Alertas digitales',nav_recomendaciones:'Recomendaciones',nav_comunidad:'Comunidad',privacy_title:'Privacidad y seguridad',quick_exit:'Salida rápida',demo_chip:'Vista previa',
 hero_kicker:'CONECTA VIOLETA · BOLIVIA',hero_title:'Tu espacio <em>seguro</em><br>de orientación digital.',hero_sub:'Información, prevención y apoyo para mujeres de toda Bolivia. Diferentes historias, una misma red de acompañamiento.',start_chat:'Iniciar orientación',view_directory:'Explorar el directorio',value_private:'Privacidad primero',value_inclusive:'Inclusivo y cercano',
 tool_kicker:'HERRAMIENTAS',explore_title:'Explora tu espacio ✿',explore_desc:'Un lugar para informarte, aprender y encontrar apoyo a tu ritmo.',feature_chat:'Chat con IA',feature_chat_desc:'Orientación para tus dudas.',feature_map:'Directorio de apoyo',feature_map_desc:'Instituciones de apoyo en Bolivia.',feature_types:'Tipos de violencia',feature_types_desc:'Identifica señales de riesgo.',feature_resources:'Recursos',feature_resources_desc:'Guías y consejos de prevención.',
 community_kicker:'JUNTAS SOMOS MÁS FUERTES',community_banner_title:'Diversas, fuertes y <em>conectadas.</em>',community_banner_desc:'Una plataforma pensada para mujeres de diferentes culturas, edades y realidades.',community_cta:'Conoce nuestro propósito',mini_one_title:'Un espacio sin juicios',mini_one:'Información respetuosa y cercana.',mini_two_title:'Tu seguridad importa',mini_two:'Opciones para cuidar tu privacidad.',mini_three_title:'Con identidad boliviana',mini_three:'Diversidad, respeto y pertenencia.',
 orientation_kicker:'ORIENTACIÓN DIGITAL',chat_title:'Chat de orientación',chat_sub:'Un espacio de escucha, información y acompañamiento.',chat_demo_status:'Integración con n8n · en pruebas',clear_chat:'Limpiar chat',chat_greeting:'¡Hola! 💜 Soy Violeta. Puedes preguntarme sobre seguridad digital y recursos de apoyo. Esta conexión está en pruebas.',chat_prompt1:'¿Dónde encuentro apoyo?',chat_prompt2:'Quiero cuidar mis cuentas',chat_prompt3:'Tipos de violencia digital',chat_side_title:'Tu tranquilidad importa',chat_side_desc:'Durante las pruebas, tus mensajes se envían a n8n y pueden procesarse mediante un modelo de IA. No compartas nombres reales, claves ni datos íntimos.',chat_side_btn:'Ver instituciones de apoyo',chat_input:'Escribe tu consulta...',chat_not_connected:'Esta es una vista previa del diseño. Todavía no está conectado a n8n y no puedo responder tu consulta; cuando hagamos la integración, verás la respuesta real aquí.',
 national_kicker:'RED DE APOYO EN BOLIVIA',directory_title:'Directorio de apoyo',directory_sub:'Explora instituciones de apoyo por departamento, ciudad y servicio.',directory_demo_notice:'Vista previa con registros exportados, todavía sin conexión en vivo a Supabase. Usa los botones Google Maps y Ver fuente de cada institución. Confirma teléfonos y direcciones antes de acudir.',search_label:'Buscar institución',search_placeholder:'Nombre, ciudad o servicio...',department:'Departamento',service:'Servicio',all_depts:'Todos los departamentos',all_services:'Todos los servicios',reset:'Limpiar filtros',map_label:'Ubicaciones aproximadas por ciudad',results:'resultados',no_results:'No se encontraron instituciones con esos filtros.',view_details:'Ver detalles',approx_loc:'Punto aproximado: centro de la ciudad, no dirección exacta',not_registered:'No registrado',
 learn_kicker:'CONOCE TUS DERECHOS',categories_title:'Tipos de violencia digital',categories_sub:'Identifica distintas formas de violencia y reconoce sus señales.',category_intro_title:'Identificar también es protegerse.',category_intro_text:'Cada situación merece escucha y orientación sin juicios. Selecciona una tarjeta para conocer una explicación básica.',learn_more:'Conocer más',
 learning_kicker:'APRENDIZAJE Y PREVENCIÓN',resources_title:'Recursos para tu seguridad',resources_sub:'Guías prácticas, consejos y herramientas que puedes explorar.',prevent_kicker:'CUIDA TU VIDA DIGITAL',alerts_title:'Alertas digitales',alerts_sub:'Ejemplos educativos de riesgos frecuentes y señales de alerta.',alert_demo_notice:'Estos son ejemplos educativos, no alertas oficiales en tiempo real. Después conectaremos fuentes y un proceso de revisión.',safety_kicker:'PRIVACIDAD Y AUTOCUIDADO',safety_title:'Recomendaciones de seguridad',safety_sub:'Acciones sencillas para reducir riesgos y proteger tu información.',safety_note_title:'Tu seguridad es lo primero.',safety_note_desc:'Si estás en peligro inmediato, busca ayuda de los servicios de emergencia locales. La plataforma no sustituye la atención profesional ni los servicios de emergencia.',
 together_kicker:'DIVERSIDAD E INCLUSIÓN',community_title:'Diferentes voces, una misma red',community_sub:'Conecta Violeta busca ser un espacio donde todas las mujeres se sientan representadas.',community_quote:'La diversidad nos conecta. El respeto nos hace más fuertes.',community_quote_sub:'Bolivia es un país de muchas historias, lenguas y culturas. Nuestro diseño celebra esa diversidad sin reducirla a una sola identidad.',cvalue1:'Diversidad',cvalue1_desc:'Distintas culturas, edades y experiencias.',cvalue2:'Respeto',cvalue2_desc:'Información sin juicios ni estereotipos.',cvalue3:'Accesibilidad',cvalue3_desc:'Español y una versión de quechua en desarrollo.',footer_left:' · Hecho para acompañar con respeto.',footer_right:'Interfaz demostrativa · Bolivia · Sin conexión al backend todavía',close:'Cerrar',name:'Nombre',municipality:'Municipio',address:'Dirección',phone:'Teléfono',website:'Sitio web',service_type:'Servicios',verification:'Registro de verificación',verify_warning:'Datos recogidos de fuentes consultadas. Confirma vigencia y horarios directamente con la institución.',maps_action:'Buscar en Google Maps',source_action:'Ver fuente',community_network_kicker:'COMUNIDADES POR DEPARTAMENTO',community_network_title:'Redes de mujeres y colectivas',community_network_desc:'Descubre organizaciones de Bolivia y encuentra sus perfiles sociales públicos.',community_pdf:'Consultar directorio nacional (PDF)',community_old_source:'Perfiles publicados en directorios de 2022–2023 o sitios institucionales. Las redes pueden haber cambiado y no todas brindan atención directa. Confirma antes de escribir.',community_search:'Buscar comunidad',community_search_placeholder:'Nombre, actividad o ciudad...',community_none:'No encontramos comunidades con esos filtros.',community_records:'comunidades mostradas'
 },
 qu:{
 nav_caption:'QANPA KITIYKI',nav_inicio:'Qallariy',nav_chat:'Rimanakuy',nav_directorio:'Yanapakuq wasikuna · Mapa',nav_categorias:'Mana allin ruwanakuykuna',nav_recursos:'Yanapakuykuna',nav_alertas:'Digital willakuykuna',nav_recomendaciones:'Yuyaychaykuna',nav_comunidad:'Ayllu',privacy_title:'Pakaywan waqaychay',quick_exit:'Utqaylla lluqsiy',demo_chip:'Qhawarinapaq',
 hero_kicker:'CONECTA VIOLETA · BOLIVIA',hero_title:'Qanpaq <em>waqaychasqa</em><br>digital yanapakuy kiti.',hero_sub:'Boliviapi warmikunapaq willakuy, harkay, yanapakuy. Imaymana kawsaykuna, huklla yanapanakuy.',start_chat:'Rimanakuyta qallariy',view_directory:'Yanapakuq wasikunata qhaway',value_private:'Pakayta waqaychay',value_inclusive:'Llapa warmikunapaq',
 tool_kicker:'YANAPAKUYKUNA',explore_title:'Kaypi qhaway ✿',explore_desc:'Yachay, willakuy, yanapakuyta tariy.',feature_chat:'IA-wan rimanakuy',feature_chat_desc:'Tapukuyniykikunapaq yanapakuy.',feature_map:'Mapa · Wasikuna',feature_map_desc:'Boliviapi yanapakuq wasikuna.',feature_types:'Digital sasachakuykuna',feature_types_desc:'Mana allin señalkunata riqsiy.',feature_resources:'Yachachikuykuna',feature_resources_desc:'Yachaykunawan yuyaychaykuna.',
 community_kicker:'HUÑUSQA ASWAN SINCHIM',community_banner_title:'Imaymana warmikuna, <em>huñusqa.</em>',community_banner_desc:'Imaymana llaqtamanta, watayuq warmikunapaq ruwasqa.',community_cta:'Imapaq kasqanchikta riqsiy',mini_one_title:'Mana huchachaspa',mini_one:'Allin sonqowan willakuy.',mini_two_title:'Waqaychayniyki ancha chaninniyuq',mini_two:'Pakayniykita waqaychay.',mini_three_title:'Bolivia suyunchik',mini_three:'Imaymana kawsay, yupaychay.',
 orientation_kicker:'DIGITAL YANAPAKUY',chat_title:'Yanapakuy rimanakuy',chat_sub:'Uyariy, willakuy, yanapakuy.',chat_demo_status:'Qhawarinapaq · n8n manaraq tinkisqa',clear_chat:'Rimanakuyta pichay',chat_greeting:'Allin p’unchay! 💜 Violeta kani. Kayqa qhawarinapaqllam; IA-wan manaraq tinkisqachu.',chat_prompt1:'Maypitaq yanapakuy kan?',chat_prompt2:'Yupayniykunata waqaychay',chat_prompt3:'Digital sasachakuykuna',chat_side_title:'Allin kayniyki ancha chaninniyuq',chat_side_desc:'Kay qhawarinapi willakuyniykikuna mana n8n-man apachisqachu, nitaq Supabase-pi waqaychasqachu. Pakasqa willakuykunata ama qillqaychu.',chat_side_btn:'Yanapakuq wasikunata qhaway',chat_input:'Tapukuyniykita qillqay (demo)...',chat_not_connected:'Kayqa qhawarinapaqllam. n8n-man manaraq tinkisqachu; chiqap kutichiyta qhipaman churasaqku.',
 national_kicker:'BOLIVIAPI YANAPANAKUY',directory_title:'Yanapakuq wasikuna · Mapa',directory_sub:'Suyu, llaqta, yanapakuy nisqaman hina mask’ay.',directory_demo_notice:'Kayqa qhawarinapaqllam; Supabase-wan manaraq tinkisqachu. Mapaqa llaqtapa chawpinta qhawachin, mana wasipa chiqap tiyaynintachu. Riqsichiykunata chiqaqchay.',search_label:'Yanapakuq wasita mask’ay',search_placeholder:'Suti, llaqta, yanapakuy...',department:'Suyu',service:'Yanapakuy',all_depts:'Llapa suyukuna',all_services:'Llapa yanapakuykuna',reset:'Wakmanta qallariy',map_label:'Llaqtakunapa chawpi markakuna',results:'tarikusqakuna',no_results:'Mana tarikusqachu.',view_details:'Astawan qhaway',approx_loc:'Llaqtapa chawpinllam; mana chiqap wasi tiyayninchu',not_registered:'Mana qillqasqachu',
 learn_kicker:'DERECHOSNIYKITA RIQSIY',categories_title:'Digital sasachakuykunapa laya',categories_sub:'Imaymana digital sasachakuykunata riqsiy.',category_intro_title:'Riqsiyqa waqaychaymi.',category_intro_text:'Sapanka runa allin uyarisqa kanan tiyan. Tarjetata akllay.',learn_more:'Astawan yachay',
 learning_kicker:'YACHAY HARKAY',resources_title:'Waqaychanaykipaq yanapakuykuna',resources_sub:'Yuyaychaykunata qhaway.',prevent_kicker:'DIGITAL KAWSAYNIYKITA WAQAYCHAY',alerts_title:'Digital willakuykuna',alerts_sub:'Riesgokunapa yachachiy rikchaynin.',alert_demo_notice:'Kaykunaqa yachachiy ejemplokunallam; mana kunan pacha alerta oficialchu.',safety_kicker:'PAKAYWAN WAQAYCHAY',safety_title:'Waqaychanaykipaq yuyaychaykuna',safety_sub:'Willakuyniykita waqaychanaykipaq ruwaykuna.',safety_note_title:'Waqaychayniyki ñawpaqpi.',safety_note_desc:'Sasachakuy kaptinqa qaylla yanapakuq serviciokunata mask’ay. Kay plataformaqa mana profesional yanapakuyta rantinchu.',
 together_kicker:'IMAYMANA KAWSAYKUNA',community_title:'Imaymana rimaykuna, huklla yanapakuy',community_sub:'Llapa warmikuna kaypi riqsisqa kananpaq.',community_quote:'Imaymana kawsay huñuwanchik. Yupaychayqa sinchiyachiwanchik.',community_quote_sub:'Boliviapi askha rimaykuna, kawsaykuna kan. Kay diseñoykuqa chaykunata yupaychan.',cvalue1:'Imaymana kawsay',cvalue1_desc:'Imaymana llaqta, watay, kawsay.',cvalue2:'Yupaychay',cvalue2_desc:'Mana huchachaspa willakuy.',cvalue3:'Aypaylla kay',cvalue3_desc:'Españolwan quechuawan ruwachkanchik.',footer_left:' · Yupaychaywan yanapakuy.',footer_right:'Qhawarinapaqllam · Bolivia · backend manaraq tinkisqa',close:'Wisqay',name:'Suti',municipality:'Llaqta',address:'Maypi kasqan',phone:'Telefono',website:'Web',service_type:'Yanapakuykuna',verification:'Riqsichiy estado',verify_warning:'Wasiwan chiqaqchay manaraq rishaspa.',maps_action:'Google Maps-pi mask’ay',source_action:'Pukyu willakuyta qhaway',community_network_kicker:'SUYUKUNAPI HUÑUNAKUYKUNA',community_network_title:'Warmikunapa huñunakuyninkuna',community_network_desc:'Boliviapi huñunakuqkunata, red social nisqakunata qhaway.',community_pdf:'Llapanchikpa directorio PDF',community_old_source:'Kay enlacekunaqa ñawpaq wata (2022–2023) willakuykunamanta. Kunan kasqanta chiqaqchay.',community_search:'Aylluta mask’ay',community_search_placeholder:'Suti, llaqta...',community_none:'Mana tarisqachu.',community_records:'huñunakuykuna'
 }
};
const DIAGNOSTICO_CATEGORIAS=[
 {code:'ACOSO_PERSISTENTE',emoji:'💬',name:'Acoso persistente',desc:'Mensajes o contactos repetidos e indeseados que afectan tu tranquilidad.'},
 {code:'HOSTIGAMIENTO',emoji:'📣',name:'Hostigamiento',desc:'Conductas ofensivas o intimidatorias reiteradas a través de medios digitales.'},
 {code:'ACECHO_DIGITAL',emoji:'👁️',name:'Acecho digital',desc:'Vigilancia y seguimiento insistente de las actividades de una persona en línea.'},
 {code:'ACOSO_SEXUAL',emoji:'🚫',name:'Acoso sexual en línea',desc:'Insinuaciones, mensajes o solicitudes sexuales no deseadas.'},
 {code:'AMENAZAS',emoji:'⚠️',name:'Amenazas',desc:'Mensajes que anuncian daños o buscan generar miedo.'},
 {code:'SEXTORSION',emoji:'🔒',name:'Sextorsión',desc:'Coacción o amenazas relacionadas con material íntimo.'},
 {code:'DIFUSION_INTIMA',emoji:'🖼️',name:'Difusión íntima no consentida',desc:'Compartir imágenes o videos íntimos sin el consentimiento de la persona.'},
 {code:'SUPLANTACION',emoji:'🎭',name:'Suplantación de identidad',desc:'Creación o uso de perfiles que se hacen pasar por otra persona.'},
 {code:'EXPOSICION_DATOS',emoji:'🪪',name:'Exposición de datos',desc:'Difundir información personal sin permiso para perjudicar o intimidar.'},
 {code:'DESPRESTIGIO',emoji:'🗣️',name:'Desprestigio digital',desc:'Publicaciones destinadas a afectar la imagen o reputación de una persona.'},
 {code:'ACOSO_COLECTIVO',emoji:'👥',name:'Acoso colectivo',desc:'Ataques digitales coordinados de múltiples personas.'},
 {code:'INTRUSION_DIGITAL',emoji:'🛡️',name:'Intrusión digital',desc:'Acceso no autorizado a cuentas, dispositivos o información personal.'},
 {code:'SIN_CLASIFICAR',emoji:'✨',name:'Otras situaciones',desc:'Experiencias que todavía no encajan claramente en una categoría.'}
];
const RECURSOS=[
 {emoji:'📱',tag:'GUÍA PRÁCTICA',title:'Protege tus cuentas',desc:'Hábitos útiles para contraseñas, verificación en dos pasos y recuperación de acceso.',body:'Usa contraseñas distintas y largas. Activa la verificación en dos pasos. Revisa las sesiones abiertas y mantén tus medios de recuperación actualizados.'},
 {emoji:'📸',tag:'EVIDENCIAS',title:'Cómo conservar pruebas digitales',desc:'Qué conviene guardar si recibes mensajes o publicaciones que te afectan.',body:'Conserva capturas con fecha, nombre de cuenta y enlace cuando sea seguro hacerlo. Guarda copias en un lugar protegido. No difundas material íntimo de otras personas.'},
 {emoji:'🧠',tag:'BIENESTAR',title:'Cuidado emocional',desc:'Sugerencias para buscar apoyo y manejar situaciones de estrés digital.',body:'Considera hablar con una persona de confianza o un profesional. Tú decides cuánto contar y a quién. En una emergencia, contacta servicios locales.'},
 {emoji:'🔐',tag:'PRIVACIDAD',title:'Configura tu privacidad',desc:'Revisa quién ve tu información en redes y plataformas.',body:'Comprueba la visibilidad de tu perfil, permisos de aplicaciones, ubicación compartida y solicitudes de seguimiento. Ajusta tu configuración según tus necesidades.'},
 {emoji:'📢',tag:'PREVENCIÓN',title:'Reconoce perfiles falsos',desc:'Señales habituales para identificar intentos de suplantación o engaño.',body:'Desconfía de solicitudes de códigos, contraseñas o transferencias urgentes. Contacta por un canal conocido y no compartas datos sensibles.'},
 {emoji:'🧭',tag:'ORIENTACIÓN',title:'Busca apoyo cercano',desc:'Conoce el directorio y las distintas funciones de las instituciones.',body:'Revisa el tipo de servicio antes de acudir. Confirma horarios y que la institución atienda tu situación. La vista previa muestra ubicaciones por ciudad, no direcciones exactas en el mapa.'}
];
const ALERTAS=[
 {emoji:'🔑',title:'Mensajes que piden códigos de verificación',desc:'Ejemplo de intento de acceso indebido a tus cuentas.',body:'No compartas códigos temporales ni contraseñas. Si alguien los solicita con urgencia, verifica por un canal independiente.'},
 {emoji:'🎭',title:'Perfiles que se hacen pasar por conocidos',desc:'Ejemplo frecuente de suplantación en redes sociales.',body:'Confirma la identidad por otro medio antes de compartir datos o dinero. Reporta cuentas que usen tus fotos sin autorización.'},
 {emoji:'💌',title:'Amenazas con difundir contenido privado',desc:'Ejemplo de extorsión digital que requiere atención cuidadosa.',body:'Prioriza tu seguridad. Conserva evidencia si es seguro, evita transferencias bajo coacción y busca asesoría especializada.'},
 {emoji:'📍',title:'Compartir la ubicación sin darse cuenta',desc:'Ejemplo de riesgo relacionado con privacidad y seguimiento.',body:'Revisa qué aplicaciones pueden acceder a tu ubicación y con quién compartes datos de localización.'}
];
const CONSEJOS=[
 {emoji:'🔐',title:'Contraseñas seguras',desc:'Utiliza contraseñas únicas para cada cuenta y un gestor confiable si tienes acceso a uno.'},
 {emoji:'🛡️',title:'Verificación en dos pasos',desc:'Activa una segunda comprobación para proteger tus cuentas importantes.'},
 {emoji:'👀',title:'Permisos y privacidad',desc:'Revisa periódicamente qué personas y aplicaciones pueden ver tu información.'},
 {emoji:'💾',title:'Guarda evidencias con cuidado',desc:'Si es seguro, conserva fechas, enlaces y mensajes relevantes sin volver a difundir contenido íntimo.'},
 {emoji:'🤝',title:'Red de confianza',desc:'Identifica personas o instituciones que puedan acompañarte sin exponerte a más riesgos.'},
 {emoji:'📞',title:'Confirma antes de acudir',desc:'Verifica teléfonos, direcciones, horarios y servicios de cada institución.'}
];

let idioma='es';let vista='inicio';let filtroResultado=[];let toastHandle;
const $=id=>document.getElementById(id);
const t=k=>(I18N[idioma]||I18N.es)[k]||I18N.es[k]||k;
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const urlSegura=u=>/^https?:\/\//i.test(u||'')?u:null;
function aviso(txt){const el=$('toast');el.textContent=txt;el.classList.add('visible');clearTimeout(toastHandle);toastHandle=setTimeout(()=>el.classList.remove('visible'),3200)}
function cambiarIdioma(nuevo){idioma=(nuevo==='qu'?'qu':'es');document.documentElement.lang=idioma==='qu'?'qu-BO':'es';$('languageSelect').value=idioma;try{localStorage.setItem('cv-idioma',idioma)}catch(e){}
 document.querySelectorAll('[data-i18n]').forEach(el=>{const val=t(el.dataset.i18n);if(['hero_title','community_banner_title'].includes(el.dataset.i18n)){el.innerHTML=val}else{el.textContent=val}});
 $('langNotice').hidden=idioma!=='qu';$('chatInput').placeholder=t('chat_input');$('searchOrg').placeholder=t('search_placeholder');$('departmentFilter').options[0].text=t('all_depts');$('serviceFilter').options[0].text=t('all_services');$('communityDepartment').options[0].text=t('all_depts');$('communitySearch').placeholder=t('community_search_placeholder');
 pintarCategorias();pintarRecursos();pintarAlertas();pintarConsejos();renderDirectorio();pintarComunidades();actualizarBreadcrumb();
}
function actualizarBreadcrumb(){const n='nav_'+vista;$('breadcrumbTitle').textContent=t(n)}
function irAPagina(page,actualizaHash=true){if(!document.getElementById('page-'+page))page='inicio';vista=page;document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+page));document.querySelectorAll('[data-page].nav-link').forEach(b=>b.classList.toggle('selected',b.dataset.page===page));actualizarBreadcrumb();cerrarMenu();if(actualizaHash&&location.hash!=='#'+page)history.replaceState(null,'','#'+page);window.scrollTo({top:0,behavior:'instant'});if(page==='directorio')renderDirectorio()}
function cerrarMenu(){$('sidebar').classList.remove('open');$('mobileShade').classList.remove('show')}
function mostrarModal(titulo,html){$('modalTitle').textContent=titulo;$('modalBody').innerHTML=html;$('detailModal').showModal()}
function mostrarOrganizacion(org){
 const filas=[['name',org.nombre],['municipality',org.ciudad],['department',org.departamento],['service_type',org.tipo_servicio],['address',org['dirección']],['phone',org['teléfono']||t('not_registered')],['verification',org.estado_verificacion]];
 let html=`<p>${escapeHtml(org['descripción'])}</p><dl>${filas.map(([k,v])=>`<dt>${escapeHtml(t(k))}</dt><dd>${escapeHtml(v)}</dd>`).join('')}`;
 if(urlSegura(org.sitio_web))html+=`<dt>${escapeHtml(t('website'))}</dt><dd><a target="_blank" rel="noopener noreferrer" href="${escapeHtml(org.sitio_web)}">${escapeHtml(org.sitio_web)}</a></dd>`;
 html+='</dl>'+accionesOrg(org)+`<p class="detail-warning">⚠️ ${escapeHtml(t('verify_warning'))}</p>`;
 mostrarModal(org.nombre,html);
}
function iniciarComunidades(){
 const el=$('communityDepartment');
 const all=[...new Set(COMUNIDADES.map(c=>c.depto))].sort((a,b)=>a.localeCompare(b,'es'));
 for(const name of all){const option=document.createElement('option');option.value=name;option.textContent=name;el.appendChild(option)}
}
function pintarComunidades(){
 const grid=$('communityNetworkGrid');if(!grid)return;
 const q=normalize($('communitySearch').value),dept=$('communityDepartment').value;
 const list=COMUNIDADES.filter(c=>(!dept||c.depto===dept)&&(!q||normalize(`${c.nombre} ${c.depto} ${c.ciudad} ${c.categoria} ${c.descripcion}`).includes(q)));
 grid.textContent='';
 if(!list.length){grid.innerHTML=`<div class="empty-results">${escapeHtml(t('community_none'))}</div>`}
 for(const c of list){
  const item=document.createElement('article');item.className='community-network-card';
  const safe=(key,label,icon)=>urlSegura(c[key])?`<a href="${escapeHtml(c[key])}" target="_blank" rel="noopener noreferrer" class="social-chip">${icon} ${label} ↗</a>`:'';
  item.innerHTML=`<div class="community-card-top"><span class="community-card-bloom">✿</span><div><span class="network-place">📍 ${escapeHtml(c.ciudad)} · ${escapeHtml(c.depto)}</span><h3>${escapeHtml(c.nombre)}</h3></div></div><p>${escapeHtml(c.descripcion)}</p><span class="network-category">${escapeHtml(c.categoria)}</span><div class="social-list">${safe('fb','Facebook','ⓕ')}${safe('ig','Instagram','◎')}${safe('web','Página web','↗')}${safe('fuente',t('source_action'),'🔎')}</div>`;
  grid.appendChild(item)
 }
 $('communityCount').textContent=`${list.length} ${t('community_records')}`;
}
function pintarCategorias(){const e=$('categoryGrid');e.textContent='';DIAGNOSTICO_CATEGORIAS.forEach((c)=>{const b=document.createElement('button');b.className='category-card';b.innerHTML=`<span class="category-emoji" aria-hidden="true">${c.emoji}</span><strong>${escapeHtml(c.name)}</strong><span>${escapeHtml(t('learn_more'))} →</span>`;b.onclick=()=>mostrarModal(c.name,`<p>${escapeHtml(c.desc)}</p><p>${escapeHtml((idioma==='qu'?'Yanapakuyta munaspayki, yanapakuq wasikunata qhaway.':'Si necesitas apoyo, busca orientación en el directorio de instituciones.'))}</p>`);e.appendChild(b)})}
function pintarRecursos(){const e=$('resourcesGrid');e.textContent='';RECURSOS.forEach(r=>{const card=document.createElement('article');card.className='resource-card';card.innerHTML=`<div class="resource-art" aria-hidden="true">${r.emoji}</div><div class="resource-body"><span class="tag">${escapeHtml(r.tag)}</span><h3>${escapeHtml(r.title)}</h3><p>${escapeHtml(r.desc)}</p><button class="secondary-btn">${escapeHtml(t('learn_more'))} →</button></div>`;card.querySelector('button').onclick=()=>mostrarModal(r.title,`<p>${escapeHtml(r.body)}</p>`);e.appendChild(card)})}
function pintarAlertas(){const e=$('alertsList');e.textContent='';ALERTAS.forEach(r=>{const el=document.createElement('article');el.className='alert-card';el.innerHTML=`<div class="alert-symbol" aria-hidden="true">${r.emoji}</div><div><h3>${escapeHtml(r.title)}</h3><p>${escapeHtml(r.desc)}</p></div><button class="secondary-btn">${escapeHtml(t('learn_more'))} →</button>`;el.querySelector('button').onclick=()=>mostrarModal(r.title,`<p>${escapeHtml(r.body)}</p><p><strong>${escapeHtml(t('alert_demo_notice'))}</strong></p>`);e.appendChild(el)})}
function pintarConsejos(){const e=$('tipsGrid');e.textContent='';CONSEJOS.forEach(r=>{const el=document.createElement('article');el.className='tip-card';el.innerHTML=`<div class="tip-symbol" aria-hidden="true">${r.emoji}</div><h3>${escapeHtml(r.title)}</h3><p>${escapeHtml(r.desc)}</p>`;e.appendChild(el)})}
function initDepartamentos(){const e=$('departmentFilter');const names=[...new Set(ORGANIZACIONES_DEMO.map(o=>o.departamento))].sort((a,b)=>a.localeCompare(b,'es'));for(const n of names){const op=document.createElement('option');op.value=n;op.textContent=n;e.appendChild(op)}}
function filtrar(){const q=normalize($('searchOrg').value),d=$('departmentFilter').value,s=$('serviceFilter').value;
 return ORGANIZACIONES_DEMO.filter(o=>{if(d&&o.departamento!==d)return false;
  if(q&&!normalize(`${o.nombre} ${o.ciudad} ${o.departamento} ${o.tipo_servicio}`).includes(q))return false;
  if(s){const servicio=normalize(o.tipo_servicio);const patterns={juridica:/juridic|legal|penal|patrocinio/,psicologica:/psicol/,defensorial:/defensorial|derechos humanos|quejas/,social:/social/};if(!patterns[s].test(servicio))return false}
  return true})}
function renderDirectorio(){
 filtroResultado=filtrar();const e=$('orgList');e.textContent='';$('resultCount').textContent=`${filtroResultado.length} ${t('results')}`;
 if(!filtroResultado.length){e.innerHTML=`<div class="empty-results">${escapeHtml(t('no_results'))}</div>`;return}
 for(const o of filtroResultado){
  const article=document.createElement('article');article.className='org-card';
  const subt=`${o.ciudad}, ${o.departamento}`;const tipo=(o.tipo_servicio||'').split(';').slice(0,2);
  article.innerHTML=`<button class="org-card-open" aria-label="${escapeHtml(t('view_details')+' '+o.nombre)}"><div class="org-card-top"><span class="org-card-icon"><svg class="icon"><use href="#i-map"/></svg></span><span class="org-card-main"><strong>${escapeHtml(o.nombre)}</strong><small>${escapeHtml(subt)}</small></span><span class="org-card-arrow">›</span></div><div class="org-card-tags">${tipo.map(x=>`<span>${escapeHtml(x.trim())}</span>`).join('')}</div></button>${accionesOrg(o)}`;
  article.querySelector('.org-card-open').onclick=()=>mostrarOrganizacion(o);e.appendChild(article)
 }
 
}
function insertarTextoConEnlaces(contenedor, texto) {
  const contenido = String(texto ?? '');
  const patron = /https?:\/\/[^\s<>"']+/gi;
  let cursor = 0;
  let coincidencia;

  while ((coincidencia = patron.exec(contenido)) !== null) {
    const inicio = coincidencia.index;
    const urlOriginal = coincidencia[0];
    let url = urlOriginal;
    let puntuacionFinal = '';

    // La puntuación que sigue a una URL no debe formar parte del enlace.
    while (/[.,!?;:]$/.test(url)) {
      puntuacionFinal = url.slice(-1) + puntuacionFinal;
      url = url.slice(0, -1);
    }

    // Conserva paréntesis/corchetes de cierre cuando no pertenecen a la URL.
    for (const [cierre, apertura] of [[')', '('], [']', '['], ['}', '{']]) {
      while (
        url.endsWith(cierre) &&
        (url.split(cierre).length - 1) > (url.split(apertura).length - 1)
      ) {
        puntuacionFinal = cierre + puntuacionFinal;
        url = url.slice(0, -1);
      }
    }

    contenedor.appendChild(
      document.createTextNode(contenido.slice(cursor, inicio))
    );

    let urlValida = false;
    try {
      const analizada = new URL(url);
      urlValida = analizada.protocol === 'http:' || analizada.protocol === 'https:';
    } catch (_) {
      urlValida = false;
    }

    if (urlValida) {
      const enlace = document.createElement('a');
      enlace.className = 'chat-url';
      enlace.href = url;
      enlace.target = '_blank';
      enlace.rel = 'noopener noreferrer';
      enlace.textContent = url;
      enlace.title = 'Abrir sitio web en una pestaña nueva';
      enlace.style.color = '#8736a8';
      enlace.style.textDecoration = 'underline';
      enlace.style.textUnderlineOffset = '3px';
      enlace.style.fontWeight = '600';
      enlace.style.overflowWrap = 'anywhere';
      contenedor.appendChild(enlace);
    } else {
      contenedor.appendChild(document.createTextNode(url));
    }

    if (puntuacionFinal) {
      contenedor.appendChild(document.createTextNode(puntuacionFinal));
    }

    cursor = inicio + urlOriginal.length;
  }

  contenedor.appendChild(document.createTextNode(contenido.slice(cursor)));
}

function appendChat(texto, role) {
  const div = document.createElement('div');
  div.className = 'chat-bubble ' + role;

  const bubble = document.createElement('div');
  bubble.className = 'bubble-text';

  // Solo las respuestas de Violeta convierten direcciones web en enlaces.
  // Se crean nodos de texto y elementos <a>; nunca se interpreta HTML recibido.
  if (role === 'assistant') {
    insertarTextoConEnlaces(bubble, texto);
  } else {
    bubble.textContent = texto;
  }

  if (role !== 'user') {
    const av = document.createElement('span');
    av.className = 'mini-avatar';
    av.textContent = '✿';
    div.appendChild(av);
  }

  div.appendChild(bubble);
  $('chatMessages').appendChild(div);
  $('chatMessages').scrollTop = $('chatMessages').scrollHeight;
}
function reiniciarChat(){$('chatMessages').innerHTML='';appendChat(t('chat_greeting'),'assistant');$('chatInput').value=''}
function salidaRapida(){// Nota: navegar no elimina el historial del navegador.
 window.location.replace('https://www.google.com/');}
function enlazarEventos(){document.querySelectorAll('[data-page]').forEach(el=>el.addEventListener('click',()=>irAPagina(el.dataset.page)));
 $('mobileMenu').addEventListener('click',()=>{$('sidebar').classList.add('open');$('mobileShade').classList.add('show')});$('mobileShade').addEventListener('click',cerrarMenu);
 $('quickExitTop').addEventListener('click',salidaRapida);$('quickExitSide').addEventListener('click',salidaRapida);
 $('languageSelect').addEventListener('change',e=>{cambiarIdioma(e.target.value);reiniciarChat()});
 // Chat en vivo: reemplaza el controlador de demostración, sin duplicar eventos.
 const CHAT_URL_N8N = 'https://mary098.app.n8n.cloud/webhook/357849af-fcf5-4466-aa94-29cf26aba415/chat';
 const crearIdSesion = () => (typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `cv-${Date.now()}-${Math.random().toString(36).slice(2)}`);
 let chatSessionId;
 try {
   chatSessionId = sessionStorage.getItem('cv-n8n-session') || crearIdSesion();
   sessionStorage.setItem('cv-n8n-session', chatSessionId);
 } catch (_) {
   chatSessionId = crearIdSesion();
 }

 $('chatForm').addEventListener('submit', async (e) => {
   e.preventDefault();
   const campo = $('chatInput');
   const mensaje = campo.value.trim();
   const enviar = $('chatForm').querySelector('.send-btn');
   if (!mensaje || (enviar && enviar.disabled)) return;

   appendChat(mensaje, 'user');
   campo.value = '';
   if (enviar) enviar.disabled = true;
   campo.disabled = true;
   // Indicador de búsqueda mientras n8n prepara una respuesta.
   const indicador = document.createElement('div');
   indicador.className = 'chat-thinking';
   indicador.setAttribute('role', 'status');
   indicador.innerHTML = `<span class="thinking-avatar">✿</span>
     <div class="thinking-content"><strong>Violeta está preparando tu respuesta</strong>
     <div class="thinking-dots"><span></span><span></span><span></span></div></div>`;
   $('chatMessages').appendChild(indicador);
   $('chatMessages').scrollTop = $('chatMessages').scrollHeight;
   try {
     const respuestaHTTP = await fetch(CHAT_URL_N8N, {
       method: 'POST',
       headers: {'Content-Type': 'application/json'},
       body: JSON.stringify({
         action: 'sendMessage',
         sessionId: chatSessionId,
         chatInput: mensaje
       })
     });
     if (!respuestaHTTP.ok) throw new Error('HTTP ' + respuestaHTTP.status);
     const datos = await respuestaHTTP.json();
     const respuestaNodo = Array.isArray(datos) ? datos[0] : datos;
     const respuesta = respuestaNodo?.output ?? respuestaNodo?.text ??
                       respuestaNodo?.response ?? respuestaNodo?.message ??
                       respuestaNodo?.data?.output;
     if (typeof respuesta !== 'string' || !respuesta.trim()) {
       throw new Error('n8n no devolvió el texto de la respuesta');
     }
     appendChat(respuesta, 'assistant');
   } catch (error) {
     console.error('Conecta Violeta: error en el chat de n8n', error);
     appendChat('No pude conectar con Violeta en este momento. Comprueba que el flujo esté publicado y vuelve a intentar.', 'assistant');
   } finally {
     indicador.remove();
     if (enviar) enviar.disabled = false;
     campo.disabled = false;
     campo.focus();
   }
 });
 $('clearChat').addEventListener('click', () => {
   chatSessionId = crearIdSesion();
   try { sessionStorage.setItem('cv-n8n-session', chatSessionId); } catch (_) {}
   reiniciarChat();
 });
 document.querySelectorAll('[data-demo-prompt]').forEach(btn=>btn.addEventListener('click',()=>{const v=btn.dataset.demoPrompt;irAPagina(v==='help'?'directorio':v==='security'?'recomendaciones':'categorias')}));
 ['searchOrg','departmentFilter','serviceFilter'].forEach(id=>$(id).addEventListener(id==='searchOrg'?'input':'change',renderDirectorio));
 $('resetFilters').addEventListener('click',()=>{$('searchOrg').value='';$('departmentFilter').value='';$('serviceFilter').value='';renderDirectorio()});
 ['communitySearch','communityDepartment'].forEach(id=>$(id).addEventListener(id==='communitySearch'?'input':'change',pintarComunidades));
 $('modalClose').addEventListener('click',()=>$('detailModal').close());$('modalDone').addEventListener('click',()=>$('detailModal').close());
 window.addEventListener('hashchange',()=>{const pg=location.hash.replace('#','');if(pg!==vista&&document.getElementById('page-'+pg))irAPagina(pg,false)});
}
function arrancar(){initDepartamentos();iniciarComunidades();enlazarEventos();let guardado='es';try{guardado=localStorage.getItem('cv-idioma')||'es'}catch(e){}cambiarIdioma(guardado);reiniciarChat();const initial=location.hash.replace('#','');irAPagina(initial||'inicio',false)}
document.addEventListener('DOMContentLoaded',arrancar);


/* V4: Mascota animada y voz femenina explícita. No envía mensajes a n8n. */
function activarVozVioleta(){
  const barra=document.querySelector('.chat-toolbar');
  const formulario=$('chatForm');
  const entrada=$('chatInput');
  const mensajes=$('chatMessages');
  if(!barra||!formulario||!entrada||!mensajes)return;
  const motor=window.speechSynthesis;
  let vozHabilitada=false;
  let vocesDisponibles=[];
  const avisoVoz=txt=>aviso(txt);
  const idiomaActual=()=>$('languageSelect').value;
  const boton=document.createElement('button');
  boton.className='boton-voz';boton.type='button';boton.textContent='🔊 Voz';
  boton.title='Activar lectura de las respuestas';boton.setAttribute('aria-pressed','false');
  const seleccionar=document.createElement('select');
  seleccionar.className='voz-selector';seleccionar.setAttribute('aria-label','Elegir voz femenina para Violeta');
  const prueba=document.createElement('button');
  prueba.className='boton-voz';prueba.type='button';prueba.textContent='▶ Probar';
  barra.insertBefore(boton,$('clearChat'));
  barra.insertBefore(seleccionar,$('clearChat'));
  barra.insertBefore(prueba,$('clearChat'));
  const micro=document.createElement('button');
  micro.className='boton-voz';micro.type='button';micro.textContent='🎙️';
  micro.setAttribute('aria-label','Dictar un mensaje por micrófono');
  micro.title='Usar reconocimiento de voz (puede usar un servicio de tu navegador)';
  formulario.insertBefore(micro,formulario.querySelector('.send-btn'));

  const nombresFemeninos=/helena|sabina|paulina|m[oó]nica|maria|mar[ií]a|sofia|sof[ií]a|luciana|isabela|elvira|conchita|carmen|alba|in[eé]s|catalina|dalia|nuria|lola|laura|gabriela|marisol|camila|paloma|lupe|luc[ií]a|female|femenin|woman/i;
  function actualizarVoces(){
    if(!motor)return;
    const disponibles=motor.getVoices().filter(v=>/^es([_-]|$)/i.test(v.lang));
    vocesDisponibles=disponibles.filter(v=>nombresFemeninos.test(v.name));
    const anterior=seleccionar.value;
    seleccionar.innerHTML='';
    const placeholder=document.createElement('option');placeholder.value='';
    placeholder.textContent=vocesDisponibles.length?'Elige voz femenina':'Sin voz femenina instalada';
    seleccionar.appendChild(placeholder);
    vocesDisponibles.forEach(v=>{
      const option=document.createElement('option');option.value=v.voiceURI;
      option.textContent=v.name;seleccionar.appendChild(option);
    });
    if(vocesDisponibles.some(v=>v.voiceURI===anterior))seleccionar.value=anterior;
    else if(vocesDisponibles.length===1)seleccionar.value=vocesDisponibles[0].voiceURI;
    prueba.disabled=!vocesDisponibles.length;
    boton.disabled=!vocesDisponibles.length;
  }
  function hablar(texto,previa=false){
    if(!motor||(!vozHabilitada&&!previa))return;
    if(idiomaActual()==='qu'){
      avisoVoz('La voz en quechua necesita una solución lingüística propia.');return;
    }
    const seleccion=vocesDisponibles.find(v=>v.voiceURI===seleccionar.value);
    if(!seleccion){avisoVoz('Selecciona una voz femenina disponible antes de activar el audio.');return;}
    motor.cancel();
    const frase=new SpeechSynthesisUtterance(texto);
    frase.voice=seleccion;frase.lang=seleccion.lang;frase.rate=.93;frase.pitch=1.05;
    motor.speak(frase);
  }
  boton.addEventListener('click',()=>{
    if(!seleccionar.value){avisoVoz('Primero elige una voz femenina y prueba cómo suena.');return;}
    if(idiomaActual()==='qu'){avisoVoz('La voz en quechua todavía no está implementada.');return;}
    vozHabilitada=!vozHabilitada;boton.classList.toggle('activo',vozHabilitada);
    boton.setAttribute('aria-pressed',String(vozHabilitada));
    if(vozHabilitada)hablar('Hola, soy Violeta, tu asistente de orientación.');else motor?.cancel();
  });
  prueba.addEventListener('click',()=>hablar('Hola, soy Violeta. Puedes escuchar mi voz.',true));
  seleccionar.addEventListener('change',()=>{
    vozHabilitada=false;boton.classList.remove('activo');boton.setAttribute('aria-pressed','false');motor?.cancel();
  });
  actualizarVoces();
  if(motor){motor.addEventListener?.('voiceschanged',actualizarVoces)}
  const observer=new MutationObserver(mutations=>{
    for(const m of mutations){
      for(const node of m.addedNodes){
        if(!(node instanceof HTMLElement)||!node.matches('.chat-bubble.assistant'))continue;
        const carita=node.querySelector('.mini-avatar');
        if(carita)carita.classList.add('celebrar');
        const contenido=node.querySelector('.bubble-text')?.textContent?.trim();
        if(contenido)hablar(contenido);
      }
    }
  });
  observer.observe(mensajes,{childList:true});
  const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Speech){micro.addEventListener('click',()=>avisoVoz('Tu navegador no admite dictado. Prueba una versión compatible de Chrome.'));return;}
  const reconocimiento=new Speech();reconocimiento.lang='es-BO';reconocimiento.interimResults=false;
  reconocimiento.onstart=()=>micro.classList.add('grabando');
  reconocimiento.onend=()=>micro.classList.remove('grabando');
  reconocimiento.onresult=e=>{entrada.value=e.results[0][0].transcript;entrada.focus();};
  reconocimiento.onerror=e=>avisoVoz('No se pudo dictar: '+e.error+'. Revisa permisos y conexión.');
  micro.addEventListener('click',()=>{
    if(idiomaActual()==='qu'){avisoVoz('El dictado en quechua aún no está disponible.');return;}
    try{if(micro.classList.contains('grabando'))reconocimiento.stop();else reconocimiento.start();}
    catch(e){avisoVoz('No se pudo iniciar el micrófono.');}
  });
  // No conserva audio del usuario; en ciertos navegadores el dictado puede procesarse en servidores externos.
}
document.addEventListener('DOMContentLoaded',activarVozVioleta);

/* ==========================================================
   CONEXIÓN DIRECTORIO EN VIVO — n8n → Supabase → página
   No modifica el Chat Trigger ni necesita credenciales privadas.
   ========================================================== */
const URL_DIRECTORIO_VIOLETA =
  'https://mary098.app.n8n.cloud/webhook/conecta-violeta-directorio';

// Actualizamos los avisos viejos de «demostración» del chat que ya está conectado.
I18N.es.chat_demo_status = 'Conectado a n8n';
I18N.es.chat_greeting = '¡Hola! 💜 Soy Violeta. Puedo orientarte y buscar instituciones de apoyo en Bolivia. Evita compartir contraseñas o datos íntimos.';
I18N.es.chat_side_desc = 'Tus mensajes se envían a n8n para generar orientación. No compartas contraseñas, imágenes íntimas ni datos sensibles durante esta demostración.';
I18N.es.chat_input = 'Escribe tu consulta a Violeta…';
I18N.es.footer_right = 'Conecta Violeta · Versión de prueba · Bolivia';
I18N.es.demo_chip = 'Versión de prueba';
I18N.qu.chat_demo_status = 'n8n-wan tinkisqa';
I18N.qu.chat_input = 'Tapukuyniykita qillqay…';
I18N.qu.demo_chip = 'Qhawarinapaq';

// Pequeño estilo incorporado para mantener el indicador de búsqueda funcionando
// aunque se use el CSS original sin las últimas modificaciones.
const estilosBuscando = document.createElement('style');
estilosBuscando.textContent = `
.chat-thinking{display:flex;align-items:center;gap:12px;margin:10px 0;padding:14px;
 background:#f5e8fc;border:1px solid #e6cef3;border-radius:18px;
 width:fit-content;max-width:90%;}
.thinking-avatar{flex-shrink:0;width:39px;height:39px;display:grid;place-items:center;
 border-radius:50%;background:linear-gradient(135deg,#da9fee,#8741af);color:#fff;font-size:25px}
.thinking-content strong{color:#683583;font-size:12px;font-weight:600}
.thinking-dots{display:flex;gap:5px;margin-top:9px}
.thinking-dots span{width:8px;height:8px;background:#a65ac5;border-radius:50%;
 animation:puntosVioleta 1.2s infinite ease-in-out}
.thinking-dots span:nth-child(2){animation-delay:.2s}
.thinking-dots span:nth-child(3){animation-delay:.4s}
@keyframes puntosVioleta{0%,60%,100%{opacity:.3;transform:translateY(0)}
 30%{opacity:1;transform:translateY(-6px)}}
@media(prefers-reduced-motion:reduce){.thinking-dots span{animation:none;opacity:1}}
`;
document.head.appendChild(estilosBuscando);

// Si hay problemas de red, dejamos claramente identificados los datos antiguos.
let estadoFuenteDirectorio = 'cargando';
let cantidadFuenteDirectorio = 0;

function informarFuenteDirectorio() {
  const campo = document.querySelector('#directoryNotice [data-i18n="directory_demo_notice"]');
  if (!campo) return;
  const textos = idioma === 'qu'
    ? {
        cargando: 'Suyay… yanapakuq wasikunata mask’achkanchik.',
        conectado: `${cantidadFuenteDirectorio} wasikuna Supabase-manta n8n-nintin tarisqa. Manaraq rishaspa willakuyta chiqaqchay.`,
        error: 'Mana kunanpacha tinkisqachu. Kayqa ñawpaq qhawarinapaq willakuykuna. Chiqaqchay.'
      }
    : {
        cargando: 'Consultando instituciones verificadas en Supabase…',
        conectado: `Directorio conectado a Supabase mediante n8n: ${cantidadFuenteDirectorio} instituciones registradas como verificadas. Consulta la fuente y confirma horarios antes de acudir.`,
        error: 'No fue posible actualizar el directorio. Se muestran registros de referencia guardados previamente; pueden estar desactualizados. Revisa la conexión antes de utilizarlos.'
      };
  campo.textContent = textos[estadoFuenteDirectorio];
  campo.setAttribute('aria-live','polite');
}

async function consultarDirectorioReal() {
  estadoFuenteDirectorio = 'cargando';
  informarFuenteDirectorio();
  const abortar = new AbortController();
  const limite = setTimeout(() => abortar.abort(), 15000);
  try {
    const respuesta = await fetch(URL_DIRECTORIO_VIOLETA, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      signal: abortar.signal
    });
    if (!respuesta.ok) throw new Error(`Error de n8n: HTTP ${respuesta.status}`);
    const json = await respuesta.json();
    const registros = Array.isArray(json) ? json :
                      (Array.isArray(json.data) ? json.data : null);
    if (!registros) throw new Error('n8n no devolvió una lista JSON');

    // Importante: el flujo nuevo devuelve campos SIN TILDE (descripcion,
    // direccion, telefono), pero la interfaz usa claves CON TILDE.
    const lista = registros
      .filter(o => o && o.estado_verificacion === 'verificado' &&
                   typeof o.nombre === 'string' && o.nombre.trim())
      .map(o => ({
        id: String(o.id ?? ''),
        nombre: String(o.nombre),
        'descripción': String(o.descripcion ?? o['descripción'] ?? ''),
        ciudad: String(o.ciudad ?? ''),
        departamento: String(o.departamento ?? ''),
        'dirección': String(o.direccion ?? o['dirección'] ?? ''),
        'teléfono': o.telefono ?? o['teléfono'] ?? null,
        tipo_servicio: String(o.tipo_servicio ?? ''),
        sitio_web: o.sitio_web ?? null,
        fuente_url: o.fuente_url ?? null,
        estado_verificacion: 'verificado'
      }));
    if (!lista.length) throw new Error('El directorio no contiene registros verificados');

    // Se conserva la misma variable que usa el diseño para tarjetas,
    // búsquedas, detalles y Google Maps, sin reescribir los componentes.
    ORGANIZACIONES_DEMO.splice(0, ORGANIZACIONES_DEMO.length, ...lista);
    for (const org of lista) {
      const clave = `${org.nombre}|${org.departamento}`.toLocaleLowerCase('es');
      if (urlSegura(org.fuente_url)) FUENTES_DEMO[clave] = org.fuente_url;
    }

    // Actualizar departamentos disponibles sin crear filtros repetidos.
    const combo = $('departmentFilter');
    const anterior = combo.value;
    combo.options.length = 1;
    initDepartamentos();
    if ([...combo.options].some(op => op.value === anterior)) combo.value = anterior;
    else combo.value = '';

    cantidadFuenteDirectorio = lista.length;
    estadoFuenteDirectorio = 'conectado';
    renderDirectorio();
    informarFuenteDirectorio();
    console.info(`Conecta Violeta: directorio actualizado (${lista.length} instituciones).`);
  } catch (e) {
    estadoFuenteDirectorio = 'error';
    informarFuenteDirectorio();
    console.error('Conecta Violeta: no se pudo cargar el directorio de n8n:', e);
  } finally {
    clearTimeout(limite);
  }
}

// El primer DOMContentLoaded inicializa las pantallas originales;
// este segundo listener busca las organizaciones sin interferir con el chat.
document.addEventListener('DOMContentLoaded', () => {
  informarFuenteDirectorio();
  $('languageSelect').addEventListener('change', informarFuenteDirectorio);
  consultarDirectorioReal();
});

/* ESCRITURA MULTILÍNEA DEL CHAT */

document.addEventListener('DOMContentLoaded', () => {

  const caja = document.getElementById('chatInput');
  const formulario = document.getElementById('chatForm');

  if (!caja || !formulario) return;

  function ajustarAltura() {
    caja.style.height = '48px';

    const nuevaAltura = Math.min(caja.scrollHeight, 160);

    caja.style.height = nuevaAltura + 'px';

    caja.style.overflowY =
      caja.scrollHeight > 160 ? 'auto' : 'hidden';
  }

  caja.addEventListener('input', ajustarAltura);

  // Volver al tamaño original después de enviar
  formulario.addEventListener('submit', () => {
    requestAnimationFrame(ajustarAltura);
  });

  ajustarAltura();
});
