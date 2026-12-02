// Tiempo profundo, especies, documentos explicados y carriles de la línea de tiempo.
const HOY = 2027;

const CARRILES = [
  { id: "suelo", t: "Suelo y relieve", c: "#c98b4a" },
  { id: "agua", t: "Agua y clima", c: "#39c6d6" },
  { id: "veg", t: "Vegetación", c: "#c8f04a" },
  { id: "fauna", t: "Fauna", c: "#ff8a3c" },
  { id: "pueblos", t: "Pueblos y poblamiento", c: "#e8a98f" },
  { id: "gente", t: "Gente y ciudad", c: "#f6f1df" },
  { id: "norma", t: "Norma y tierra", c: "#b07cff" },
  { id: "ciencia", t: "Ciencia y proyecto", c: "#5fd3a0" },
  { id: "gestion", t: "Gestión y comunidad", c: "#e9c46a" }
];

// a, b: años antes del presente (a = inicio, b = fin). Un solo valor = hecho puntual.
const PROFUNDO = [
  { l: "suelo", a: 15e6, b: 9e6, t: "El mar Paranaense", x: "En el Mioceno un mar poco profundo cubre la llanura chacopampeana. Sus sedimentos quedan debajo de todo lo que vendrá después.", s: "Contexto regional (literatura geológica general)" },
  { l: "suelo", a: 2.6e6, b: 11700, t: "El loess pampeano", x: "Durante el Pleistoceno el viento trae polvo desde el oeste y lo deposita como un manto continuo: la Formación Pampeano. En la cuenca media del Luján hay capas eólicas y fluviales datadas entre 56.400 y 32.500 años. Sobre ese manto se apoya la Pampa Ondulada, y Giles queda en la divisoria entre las cabeceras del Luján y las del Areco: un territorio de cabeceras, sin barrancas donde aflore el registro.", s: "Blasi et al. (2010); Fidalgo, De Francesco y Pascual (1975); Toledo (2011); Corte estratigráfico del poblamiento (J. P. Addesso, tesis doctoral, USAL)" },
  { l: "suelo", a: 130000, b: 8000, t: "Los valles se encajan en el loess", x: "Ríos y arroyos excavan sus valles en el manto de loess y los rellenan con depósitos fluviales: el «piso Lujanense» que Ameghino describió en el valle del Luján, a pocos kilómetros de Giles.", s: "Contexto regional (estratigrafía del Lujanense)" },
  { l: "suelo", a: 11700, b: 0, t: "Nacen los suelos pampeanos", x: "Con el clima húmedo del Holoceno el pastizal convierte el loess en Molisoles: Argiudoles típicos en las lomas y Natracuoles en los bajos. Son los suelos de la Reserva.", s: "Plan de Manejo, cap. III (3.4)" },
  { l: "suelo", a: 127, b: 43, t: "Hornos de ladrillo y pisoteo", x: "La actividad ladrillera remueve el perfil del suelo y el ganado lo compacta. La topografía actual de la Reserva guarda esas marcas. Cota media: 43 msnm.", s: "Plan de Manejo, cap. III; «Creación del Parque y orillas» (2008)" },

  { l: "agua", a: 30000, b: 18000, t: "El último máximo glacial", x: "Clima frío y seco en la llanura: más viento, más polvo, menos agua en superficie.", s: "Contexto regional (paleoclima pampeano)" },
  { l: "agua", a: 13000, b: 12500, t: "Vuelve el agua", x: "Un cambio climático abrupto aumenta la humedad. Los ambientes se transforman y comienza el proceso que termina con la megafauna.", s: "Contexto regional (registro paleoclimático de las pampas)" },
  { l: "agua", a: 11700, b: 0, t: "Un clima templado y húmedo", x: "El Holoceno estabiliza el régimen actual. En Giles llueven hoy unos 1.014 mm por año (serie 1991–2000), dentro del rango regional de 950 a 1.100 mm.", s: "Plan de Manejo, cap. III (nota técnica de clima)" },
  { l: "agua", a: 6450, b: 4350, f: "6.370 – 4.270 años ¹⁴C AP", t: "El mar entra por el Areco", x: "En el óptimo climático del Holoceno medio el mar penetra por la depresión del río Areco, la cuenca a la que pertenece el arroyo de Giles, y forma un paleoestuario: hay depósitos costeros en la cuenca baja entre 6.370 ± 90 y 4.270 ± 70 años AP. Donde hoy hay campos de trigo hubo estuario.", s: "Fucks et al. (2011); Corte estratigráfico del poblamiento (J. P. Addesso, tesis doctoral, USAL)" },
  { l: "agua", a: 9000, b: 0, t: "Dos cañadas con meandros", x: "El arroyo de Giles nace a la altura de la ciudad y corre al nor-noreste por un cauce embarrancado. Un afluente se le une en la Reserva: de ahí «Las Dos Cañadas». El humedal amortigua las crecidas.", s: "Plan de Manejo, cap. II y III" },
  { l: "agua", a: 100, b: 43, t: "El arroyo rectificado", x: "El cauce se endereza en el tramo urbano. Los sobrantes de esa obra son hoy la base dominial del Paseo de la Cañada.", s: "«Creación del Parque y orillas» (2008); plano de rectificación (sin fecha visible)" },

  { l: "veg", a: 11700, b: 0, t: "El pastizal pampeano", x: "Gramíneas y hierbas cubren la llanura. En Buenos Aires, Entre Ríos y Uruguay se cuentan 553 especies de gramíneas. Las tierras bajas de la cañada nunca se forestaron y por eso conservan sus rasgos.", s: "Plan de Manejo, cap. II; «Creación del Parque y orillas»" },
  { l: "veg", a: 6000, b: 0, t: "Talas en las barrancas", x: "El tala forma bosquecillos sobre los suelos más altos y sueltos. La Reserva guarda uno.", s: "Plan de Manejo, cap. III", sp: "Celtis ehrenbergiana" },
  { l: "veg", a: 447, b: 0, t: "Llegan las exóticas", x: "Con la colonización entran cardos, cardas y pastos europeos. En 2022 la mitad de las especies relevadas eran exóticas.", s: "Plan de Manejo, cap. I; informe UNLu", sp: "Dipsacus fullonum" },
  { l: "veg", a: 80, b: 0, t: "Acacia negra y ligustro", x: "Dos leñosas invasoras ocupan los bosquecillos. La acacia negra es muy difícil de erradicar; el plan propone su control selectivo.", s: "Informe UNLu; Plan de Manejo, cap. IV y VI", sp: "Gleditsia triacanthos" },

  { l: "fauna", a: 3e6, b: 2.4e6, t: "El gran intercambio americano", x: "El istmo de Panamá une los continentes y las faunas del norte y del sur se cruzan. De esa mezcla sale la fauna pampeana.", s: "Contexto regional (paleontología general)" },
  { l: "fauna", a: 130000, b: 6000, t: "La megafauna lujanense", x: "Gliptodontes, megaterios, toxodontes y caballos americanos pastan estos valles y conviven con los primeros cazadores. Desaparecen hacia 8.000–6.000 años AP, con participación parcial de la caza humana. La llanura sin grandes animales que hoy parece natural es un producto tardío.", s: "Politis, Messineo y Kaufmann (2004); Toledo (2005); Corte estratigráfico del poblamiento (J. P. Addesso, tesis doctoral, USAL)" },
  { l: "fauna", a: 447, b: 0, t: "Vacas y caballos", x: "La ocupación española introduce el ganado, que se vuelve el gran modelador del pastizal. En el predio de la Reserva hubo pastoreo vacuno hasta hace pocos años.", s: "Plan de Manejo, cap. I" },
  { l: "fauna", a: 10, b: 0, t: "117 aves en el listado", x: "Un grupo de observadores, en una salida con Aves Argentinas por el arroyo de Giles, listó las aves de la zona: 117 especies tras quitar las que no tienen registros en Giles ni en los partidos vecinos. Para anfibios, reptiles y mamíferos solo hay especies esperables según el Plan.", s: "Listado de aves de San Andrés de Giles (salida con Aves Argentinas); Plan de Manejo, cap. III (3.7)", sp: "Chauna torquata" },

  { l: "pueblos", a: 14200, b: 8000, f: "Desde ca. 12.300 años ¹⁴C AP (unos 14.000 años)", t: "Los primeros pobladores", x: "Las llanuras pampeanas se pueblan hacia 12.300 años radiocarbónicos AP. La evidencia está en Tandilia y en el área Interserrana (Arroyo Seco 2, Cerro La China, Cueva Tixi). En la Pampa Ondulada no hay todavía ningún sitio de esa antigüedad aceptado: presentes en la región, ausentes en el registro local.", s: "Politis, Messineo y Kaufmann (2004); Toledo (2005, 2011); Corte estratigráfico del poblamiento (J. P. Addesso, tesis doctoral, USAL)" },
  { l: "pueblos", a: 2210, b: 2070, f: "2.130 – 1.990 años ¹⁴C AP", t: "Cerámica y boleadoras en el Areco", x: "Hacia el año 100 a. C. la cuenca del Areco estaba habitada: en Cañada Honda 1 (Baradero) hay cerámica, tembetás, bolas de boleadora, fogones y enterratorios, datados en 2.130 ± 60 y 2.030 ± 100 AP. Hunter, en la cuenca del Arrecifes, da 1.990 ± 40 AP. Entre Cañada de Rocha (Luján) y Hunter no hay un solo sitio publicado, y Giles queda en el medio.", s: "Lanzelotti et al. (2011); Acosta, Buc y Loponte (2020); Corte estratigráfico del poblamiento (J. P. Addesso, tesis doctoral, USAL)" },
  { l: "pueblos", a: 1080, b: 580, f: "1.000 – 500 años ¹⁴C AP", t: "Una llanura de caminos", x: "En la llanura no hay piedra: la ftanita y la ortocuarcita llegan desde Tandilia, a más de 400 km. Giles está sobre el corredor que unía esas canteras con el humedal del Paraná inferior, donde se concentran los sitios mejor conocidos del nordeste bonaerense. No era periferia: era tránsito.", s: "Loponte (2008); Bonomo et al. (2019); Colombo (2011); Corte estratigráfico del poblamiento (J. P. Addesso, tesis doctoral, USAL)" },
  { l: "pueblos", a: 680, b: 580, f: "ca. 600 – 500 años ¹⁴C AP", t: "Llegan los guaraníes", x: "Poblaciones guaraníes alcanzan el estuario después de recorrer más de 2.500 km desde el sudoeste amazónico, con maíz, mandioca, zapallo y alfarería corrugada. Hacia 1500 el nordeste bonaerense es un mosaico de pueblos en tensión.", s: "Loponte et al. (2025); Loponte, Acosta y Musali (2016); Corte estratigráfico del poblamiento (J. P. Addesso, tesis doctoral, USAL)" },
  { l: "pueblos", a: 511, b: 447, t: "El contacto", x: "Entre la llegada de Solís (1516) y la segunda fundación de Buenos Aires (1580). En 1536, cerca del río Luján, querandíes, guaraníes, timbúes y chanás combaten juntos contra los españoles en Corpus Christi. «Querandí» fue un nombre puesto desde afuera.", s: "Schmidl (1567); Latini (2011); Sánchez (2019); Corte estratigráfico del poblamiento (J. P. Addesso, tesis doctoral, USAL)" },
  { l: "gente", a: 447, b: 446, t: "Las mercedes de Garay", x: "El reparto de tierras de 1580 fija la geometría de la propiedad. La merced del pago de Areco (1635) abarca toda la cuenca.", s: "Plan de Manejo, cap. II (2.3)" },
  { l: "pueblos", a: 412, b: 281, t: "La reducción de Baradero", x: "En 1615–1616 los franciscanos fundan Santiago del Baradero, a unos 60 km de Giles, y agrupan a chanás, timbúes y mbeguás. En 130 años pasa de unos 250 habitantes a casi ninguno. El ADN del cementerio indígena muestra continuidad biológica: no desaparecieron, dejaron de ser nombrados.", s: "Sarkis (2019); Corte estratigráfico del poblamiento (J. P. Addesso, tesis doctoral, USAL)" },
  { l: "gente", a: 236, b: 234, t: "El «terreno del santo»", x: "El sacerdote Vicente Piñeiro impulsa la creación de Giles con la donación del terreno del santo. El acta de donación (8 de octubre de 1791) mide el pueblo desde la cañada; el Plan de Manejo fecha el impulso en 1793. La mensura se presenta como fundación, pero debajo hay más de dos mil años de ocupación en la cuenca del Areco.", s: "Plan de Manejo, cap. II (2.3); acta citada en «Creación del Parque y orillas» (2008); Corte estratigráfico del poblamiento (J. P. Addesso, tesis doctoral, USAL)" },
];

const ESPECIES = [
  { n: "Tala", s: "Celtis ehrenbergiana", o: "nativa", g: "Árbol", d: "Forma el bosquecillo de la Reserva. Especie emblema de los talares bonaerenses." },
  { n: "Cortadera", s: "Cortaderia selloana", o: "nativa", g: "Pasto", d: "Matas altas en los bajos. Protegida por el Anexo I de la Ordenanza 92/21." },
  { n: "Chilca", s: "Baccharis punctulata", o: "nativa", g: "Arbusto", d: "La más citada en el relevamiento de la UNLu. Primera lámina del herbario del Plan." },
  { n: "Verbena", s: "Verbena bonariensis", o: "nativa", g: "Herbácea", d: "Flores violetas en verano, muy visitadas por mariposas." },
  { n: "Vara de oro", s: "Solidago chilensis", o: "nativa", g: "Herbácea", d: "Florece amarilla a fines del verano." },
  { n: "Mburucuyá", s: "Passiflora caerulea", o: "nativa", g: "Trepadora", d: "Trepadora de los bosquecillos; su fruto alimenta aves." },
  { n: "Serruchera", s: "Eryngium paniculatum", o: "nativa", g: "Herbácea", d: "Hojas con borde aserrado, típica del pastizal." },
  { n: "Duraznillo negro", s: "Cestrum parqui", o: "nativa", g: "Arbusto", d: "Arbusto de bordes y bosquecillos." },
  { n: "Molle", s: "Schinus longifolia", o: "nativa", g: "Arbusto", d: "Acompaña al tala en los talares." },
  { n: "Totora", s: "Typha domingensis", o: "nativa", g: "Palustre", d: "Vegetación del humedal; filtra el agua." },
  { n: "Junco", s: "Schoenoplectus californicus", o: "nativa", g: "Palustre", d: "Juncales en los canales y el arroyo." },
  { n: "Acacia negra", s: "Gleditsia triacanthos", o: "exótica invasora", g: "Árbol", d: "Muy invasiva y difícil de erradicar, advierte la UNLu. Control selectivo previsto." },
  { n: "Ligustro", s: "Ligustrum lucidum", o: "exótica invasora", g: "Árbol", d: "Invade los bosquecillos y desplaza a las nativas." },
  { n: "Carda", s: "Dipsacus fullonum", o: "exótica", g: "Herbácea", d: "Sus cabezuelas secas marcan el paisaje de invierno." },
  { n: "Botón de oro", s: "Senecio madagascariensis", o: "exótica", g: "Herbácea", d: "De origen africano, frecuente en el relevamiento." },
  { n: "Álamo plateado", s: "Populus alba", o: "exótica", g: "Árbol", d: "Forma bosquecillos junto a la acacia negra." },
  { n: "Paraíso", s: "Melia azedarach", o: "exótica", g: "Árbol", d: "Árbol de las viejas quintas, asilvestrado." },
  { n: "Escuerzo", s: "Ceratophrys ornata", o: "fauna", g: "Anfibio", d: "Especie bandera de los anfibios del plan. Vulnerable en la Argentina." },
  { n: "Coipo", s: "Myocastor coypus", o: "fauna", g: "Mamífero", d: "Roedor del humedal." },
  { n: "Lagarto overo", s: "Salvator merianae", o: "fauna", g: "Reptil", d: "El mayor reptil esperable en la Reserva." },
  { n: "Espartillero enano", s: "Spartonoica maluroides", o: "fauna", g: "Ave", d: "Ave de pajonal, indicadora, vulnerable según la UICN." },
  { n: "Tero", s: "Vanellus chilensis", o: "fauna", g: "Ave", d: "Ave de pastizal abierto." },
  { n: "Hornero", s: "Furnarius rufus", o: "fauna", g: "Ave", d: "Ave de talar y de borde urbano." },
  { n: "Tortuga de laguna", s: "Phrynops hilarii", o: "fauna", g: "Reptil", d: "Tortuga de los cursos de agua." }
];

const TEMAS_DOC = [
  { id: "norma", t: "La norma", x: "Qué dice la ley, quién decide y con qué instrumentos." },
  { id: "ciencia", t: "El conocimiento", x: "Lo que se midió y lo que falta medir." },
  { id: "obra", t: "El proyecto", x: "De la idea de 2008 a los senderos construidos." },
  { id: "plan", t: "El plan", x: "El documento que debe ordenar todo lo anterior." }
];

const DOCUMENTOS = [
  { id: "ordenanza-92-2021-y-decreto-2683", tema: "norma", t: "Ordenanza 92/21 y Decreto 2683/21", a: "2021", q: "Honorable Concejo Deliberante · Departamento Ejecutivo", p: 5,
    que: "La primera norma de protección. Incorpora las Reservas y Parques Urbanos Naturales al registro del Patrimonio Cultural del Partido.",
    imp: "Convierte una zonificación de 2001 en una obligación: delimitar, señalizar, proteger especies y retirar ocupaciones del espacio público.",
    cl: ["Protege 33 especies nativas listadas en el Anexo I.", "Manda designar un equipo multidisciplinario para el plan de manejo.", "Promulgada el 20 de octubre de 2021."] },
  { id: "ordenanza-2619-2023", tema: "norma", t: "Ordenanza 2619/23", a: "2023", q: "Honorable Concejo Deliberante", p: 2,
    que: "Declara la Reserva Urbana Natural sobre 15,47 ha municipales y crea su Consejo de Administración.",
    imp: "Le da a la Reserva un gobierno propio y un mandato: el plan de manejo participativo.",
    cl: ["Nueve integrantes: tres del Ejecutivo, tres del Concejo y tres de organizaciones vecinales.", "Categoría equiparable al Paisaje Protegido."] },
  { id: "2024-reglamento-interno-consejo", tema: "norma", t: "Reglamento Interno del Consejo", a: "2024", q: "Dirección de Ambiente", p: 5,
    que: "Las reglas de funcionamiento del Consejo de Administración.",
    imp: "Define cómo se toman las decisiones sobre la Reserva.",
    cl: ["Reuniones ordinarias cada treinta días.", "Quórum de más de la mitad; libro de actas.", "Mandatos honorarios de dos años."] },
  { id: "ley-10907-reservas-naturales-pba", tema: "norma", t: "Ley provincial 10.907", a: "1990", q: "Legislatura de la Provincia de Buenos Aires", p: 11,
    que: "El régimen provincial de reservas y parques naturales.",
    imp: "Es el paraguas bajo el cual el plan propone consolidar la Reserva.",
    cl: ["Define categorías de manejo y zonificación.", "Admite reservas municipales reconocidas por la Provincia."] },
  { id: "2023-informe-final-unlu-flora", tema: "ciencia", t: "Relevamiento florístico", a: "2023", q: "Universidad Nacional de Luján", p: 11,
    que: "Tres recorridos de campo en 2022 con el listado de especies de cada uno.",
    imp: "Es el único inventario hecho en el terreno. El plan todavía no lo integra.",
    cl: ["78, 107 y 82 especies según la estación.", "Cerca de la mitad son nativas.", "Alerta sobre la acacia negra."] },
  { id: "listado-aves-san-andres-de-giles", tema: "ciencia", t: "Listado de aves de San Andrés de Giles", a: "s/f", q: "Grupo de observadores · salida con Aves Argentinas", p: 7,
    que: "Las aves registradas en la zona de San Andrés de Giles en una salida con Aves Argentinas por el arroyo de Giles, ordenadas por familia.",
    imp: "Es el primer inventario de fauna con registro propio del lugar. Reemplaza las «especies esperables» del plan en el caso de las aves.",
    cl: ["125 especies en el original; 117 tras contrastarlo con eBird.", "Un tercio son aves acuáticas y de humedal.", "Sin fecha ni autores en el documento: conviene completarlos."] },
  { id: "2008-creacion-del-parque-y-orillas", tema: "obra", t: "Creación del Parque y orillas", a: "2008", q: "Dirección de Planeamiento y Obras Particulares", p: 6,
    que: "El documento de intenciones presentado al programa PROMHIB.",
    imp: "Es el origen del proyecto: 40 ha de parque y reserva y un paseo de 650 m.",
    cl: ["«Nuestro pueblo nace de la cañada».", "Dos etapas: Paseo de la Cañada y Parque y Reserva.", "Senderos interpretativos para las escuelas."] },
  { id: "2023-proyecto-run-obras", tema: "obra", t: "Proyecto de obras de la Reserva", a: "2023", q: "Dirección de Planeamiento y Obras Particulares", p: 3,
    que: "Memoria y planos de la primera infraestructura.",
    imp: "Hace visible la Reserva mientras se escribe el plan.",
    cl: ["504 m de senderos de hormigón con sellos de flora y fauna.", "Puente mirador y cuatro puestos de mirador.", "Mojones de maderas recicladas y ocho carteles en los límites."] },
  { id: "2024-proyecto-sendero-madera", tema: "obra", t: "Sendero elevado de madera", a: "2024", q: "Dirección de Planeamiento y Obras Particulares", p: 1,
    que: "Memoria constructiva del tramo sobre el humedal.",
    imp: "Deja pasar el agua en las crecidas: la obra se adapta al valle de inundación.",
    cl: ["Pilotes de eucalipto en las zonas bajas."] },
  { id: "2025-proyecto-parque-urbano-natural", tema: "obra", t: "Parque Urbano Natural", a: "2025", q: "Dirección de Planeamiento y Obras Particulares", p: 5,
    que: "Anteproyecto del parque vecino a la Reserva.",
    imp: "Define el borde urbano: lo que rodea a la Reserva también la decide.",
    cl: ["Doce hectáreas con pastizales en lugar de forestación.", "Centro de Interpretación y Vivero Municipal de Nativas.", "Los convenios suman 70 viviendas."] },
  { id: "2026-plan-de-manejo-version-revisada-en-proyecto", tema: "plan", t: "Plan de Manejo, versión revisada", a: "2026", q: "Consejo de Administración · revisión técnica", p: 42,
    que: "El documento de trabajo completo, con los capítulos agregados en julio de 2026.",
    imp: "Todavía no está aprobado. Es la base de la discusión con la comunidad.",
    cl: ["Ocho capítulos y un capítulo de servicios ecosistémicos.", "Corrige el dato de lluvias.", "Falta el inventario de campo y el consenso."] }
];
