// Catálogo de equipamiento de esgrima.
// eur = el costo más barato encontrado para ese producto (11/12/2026).
// donde: Allstar = allstar.de / ZD Sport (con IVA) · PBT = shop.pbtfencing.com (con IVA) · Grant = grantesgrima.com, Barcelona (sin IVA).
// Para cambiar todos los precios: tocá EUR_USD (cotización) o MARGEN.
window.TIENDA = {
  EUR_USD: 1.13,      // dólares por euro
  MARGEN: 0.18,       // 18% sobre el costo
  WHATSAPP: "5491128950748",
  MOSTRAR_GANANCIA: true, // poner false antes de lanzar
};

// Categorías en el orden en que se muestran
// Orden de los subgrupos dentro de Hojas.
window.SUBGRUPOS = ["FIE completas", "FIE solas, sin cable ni punta", "No FIE completas", "No FIE solas, sin cable ni punta"];
window.CATEGORIAS = [
  "Hojas",
  "Armas completas",
  "Uniformes",
  "Chaquetillas eléctricas",
  "Cazoletas y empuñaduras",
  "Pasantes y cables",
  "Puntas y repuestos",
  "Guantes",
  "Protección",
  "Medias",
];

// arma: e = espada, f = florete, s = sable
// opc: corte (hombre/mujer), mano (diestro/zurdo), talle, grip (francesa/anatómica)
window.PRODUCTOS = [
  // Hojas
  { id: "hoja-espada-vniti", cat: "Hojas", sub: "FIE completas", marca: "VNiti", donde: "Grant", nombre: "Hoja de espada VNiti (completa: con cable y punta)", fie: true, eur: 142, arma: "e", img: "hoja-espada-vniti", opc: [], txt: "" },
  { id: "hoja-espada-bf", cat: "Hojas", sub: "FIE completas", marca: "BF", donde: "Grant", nombre: "Hoja de espada BF (completa: con cable y punta)", fie: true, eur: 171, arma: "e", img: "hoja-espada-bf", opc: [], txt: "" },
  { id: "hoja-florete-bf", cat: "Hojas", sub: "FIE completas", marca: "BF", donde: "Grant", nombre: "Hoja de florete BF (completa: con cable y punta)", fie: true, eur: 126, arma: "f", img: "hoja-florete-bf", opc: [], txt: "" },
  { id: "hoja-sable-bf", cat: "Hojas", sub: "FIE completas", marca: "BF", donde: "Grant", nombre: "Hoja de sable BF (completa: el sable no lleva cable ni punta)", fie: true, eur: 126, arma: "s", img: "hoja-sable-bf", opc: [], txt: "" },
  { id: "hoja-espada-vniti-sola", cat: "Hojas", sub: "FIE solas, sin cable ni punta", marca: "VNiti", donde: "Grant", nombre: "Hoja de espada VNiti (sola: sin cable ni punta)", fie: true, eur: 124, arma: "e", img: "hoja-espada-vniti-sola", opc: [], txt: "" },
  { id: "hoja-espada-bf-sola", cat: "Hojas", sub: "FIE solas, sin cable ni punta", marca: "BF", donde: "Grant", nombre: "Hoja de espada BF (sola: sin cable ni punta)", fie: true, eur: 153, arma: "e", img: "hoja-espada-bf-sola", opc: [], txt: "" },
  { id: "hoja-florete-bf-sola", cat: "Hojas", sub: "FIE solas, sin cable ni punta", marca: "BF", donde: "Grant", nombre: "Hoja de florete BF (sola: sin cable ni punta)", fie: true, eur: 112, arma: "f", img: "hoja-florete-bf-sola", opc: [], txt: "" },
  { id: "hoja-espada-stm", cat: "Hojas", sub: "No FIE completas", marca: "StM", donde: "Grant", nombre: "Hoja de espada StM (completa: con cable y punta)", fie: false, eur: 57, arma: "e", img: "hoja-espada-stm", opc: [], txt: "" },
  { id: "hoja-espada-allstar", cat: "Hojas", sub: "No FIE completas", marca: "Allstar", donde: "Allstar", nombre: "Hoja de espada Allstar (completa: con cable y punta)", fie: false, eur: 61.8, arma: "e", img: "hoja-espada-allstar", opc: [], txt: "" },
  { id: "hoja-florete-stm", cat: "Hojas", sub: "No FIE completas", marca: "StM", donde: "Grant", nombre: "Hoja de florete StM (completa: con cable y punta)", fie: false, eur: 56, arma: "f", img: "hoja-florete-stm", opc: [], txt: "" },
  { id: "hoja-florete-allstar", cat: "Hojas", sub: "No FIE completas", marca: "Allstar", donde: "Allstar", nombre: "Hoja de florete Allstar (completa: con cable y punta)", fie: false, eur: 57.4, arma: "f", img: "hoja-florete-allstar", opc: [], txt: "" },
  { id: "hoja-sable-stm", cat: "Hojas", sub: "No FIE completas", marca: "StM", donde: "Grant", nombre: "Hoja de sable StM (completa: el sable no lleva cable ni punta)", fie: false, eur: 40, arma: "s", img: "hoja-sable-stm", opc: [], txt: "" },
  { id: "hoja-sable-allstar", cat: "Hojas", sub: "No FIE completas", marca: "Allstar", donde: "Allstar", nombre: "Hoja de sable Allstar (completa: el sable no lleva cable ni punta)", fie: false, eur: 42, arma: "s", img: "hoja-sable-allstar", opc: [], txt: "" },
  { id: "hoja-espada-stm-sola", cat: "Hojas", sub: "No FIE solas, sin cable ni punta", marca: "StM", donde: "Grant", nombre: "Hoja de espada StM (sola: sin cable ni punta)", fie: false, eur: 40, arma: "e", img: "hoja-espada-stm-sola", opc: [], txt: "" },
  { id: "hoja-florete-stm-sola", cat: "Hojas", sub: "No FIE solas, sin cable ni punta", marca: "StM", donde: "Grant", nombre: "Hoja de florete StM (sola: sin cable ni punta)", fie: false, eur: 38, arma: "f", img: "hoja-florete-stm-sola", opc: [], txt: "" },

  // Armas completas
  { id: "espada-allstar", cat: "Armas completas", marca: "Allstar", donde: "Allstar", nombre: "Espada eléctrica completa", fie: false, eur: 97.7, arma: "e", img: "espada-allstar", opc: ["mano", "grip"], txt: "Hoja Allstar con punta, cazoleta y empuñadura. Para entrenar y torneos sin exigencia FIE." },
  { id: "espada-pbt-stm", cat: "Armas completas", marca: "StM", donde: "Grant", nombre: "Espada eléctrica completa StM", fie: false, eur: 91, arma: "e", img: "espada-pbt-stm", opc: ["mano", "grip"], txt: "Hoja StM, armada y lista para usar." },
  { id: "espada-pbt-vniti", cat: "Armas completas", marca: "PBT", donde: "Grant", nombre: "Espada maraging completa VNiti", fie: true, eur: 177, arma: "e", img: "espada-pbt-vniti", opc: ["mano", "grip"], txt: "Hoja maraging VNiti homologada FIE." },
  { id: "espada-bf", cat: "Armas completas", marca: "BF", donde: "Grant", nombre: "Espada maraging completa BF", fie: true, eur: 207, arma: "e", img: "espada-bf", opc: ["mano", "grip"], txt: "Hoja maraging BF (Italia), homologada FIE." },
  { id: "florete-stm", cat: "Armas completas", marca: "StM", donde: "Grant", nombre: "Florete eléctrico completo StM", fie: false, eur: 81, arma: "f", img: "florete-stm", opc: ["mano", "grip"], txt: "Hoja StM, armado y listo para usar." },
  { id: "florete-ecostar", cat: "Armas completas", marca: "Allstar", donde: "Allstar", nombre: "Florete eléctrico completo Ecostar", fie: false, eur: 74.4, arma: "f", img: "florete-ecostar", opc: ["mano", "grip"], txt: "El florete eléctrico más económico de Allstar." },
  { id: "florete-allstar", cat: "Armas completas", marca: "Allstar", donde: "Allstar", nombre: "Florete eléctrico completo", fie: false, eur: 85.3, arma: "f", img: "florete-allstar", opc: ["mano", "grip"], txt: "Hoja Allstar con punta, cazoleta y empuñadura." },
  { id: "florete-bf", cat: "Armas completas", marca: "BF", donde: "Grant", nombre: "Florete maraging completo BF", fie: true, eur: 151, arma: "f", img: "florete-bf", opc: ["mano", "grip"], txt: "Hoja maraging BF, homologada FIE." },
  { id: "sable-allstar-mec", cat: "Armas completas", marca: "Allstar", donde: "Allstar", nombre: "Sable de entrenamiento (no eléctrico)", fie: false, eur: 74.6, arma: "s", img: "sable-allstar-mec", opc: ["mano"], txt: "Sable mecánico para clase." },
  { id: "sable-pbt-stm", cat: "Armas completas", marca: "StM", donde: "Grant", nombre: "Sable eléctrico completo StM", fie: false, eur: 81, arma: "s", img: "sable-pbt-stm", opc: ["mano"], txt: "Hoja Y StM, cazoleta eléctrica aislada." },
  { id: "sable-bf", cat: "Armas completas", marca: "BF", donde: "Grant", nombre: "Sable maraging completo BF", fie: true, eur: 165, arma: "s", img: "sable-bf", opc: ["mano"], txt: "Hoja maraging BF, homologada FIE." },

  // Uniformes
  { id: "chaqueta-lyon", cat: "Uniformes", marca: "Allstar", donde: "Allstar", nombre: "Chaqueta 350N Lyon", fie: false, eur: 78, arma: "efs", img: "chaqueta-lyon", opc: ["corte", "mano", "talle"], txt: "350N, para entrenar y torneos sin exigencia FIE." },
  { id: "pantalon-lyon", cat: "Uniformes", marca: "Allstar", donde: "Allstar", nombre: "Pantalón 350N Lyon", fie: false, eur: 53, arma: "efs", img: "pantalon-lyon", opc: ["corte", "talle"], txt: "Par de la chaqueta Lyon." },
  { id: "chaqueta-alpha", cat: "Uniformes", marca: "Allstar", donde: "Allstar", nombre: "Chaqueta 350N Alpha", fie: false, eur: 110, arma: "efs", img: "chaqueta-alpha", opc: ["corte", "mano", "talle"], txt: "350N elástica." },
  { id: "pantalon-alpha", cat: "Uniformes", marca: "Allstar", donde: "Allstar", nombre: "Pantalón 350N Alpha", fie: false, eur: 76.7, arma: "efs", img: "pantalon-alpha", opc: ["corte", "talle"], txt: "Par de la chaqueta Alpha." },
  { id: "chaqueta-ecostar", cat: "Uniformes", marca: "Allstar", donde: "Allstar", nombre: "Chaqueta 800N Ecostar", fie: true, eur: 179, arma: "efs", img: "chaqueta-ecostar", opc: ["corte", "mano", "talle"], txt: "Homologada FIE." },
  { id: "pantalon-ecostar", cat: "Uniformes", marca: "Allstar", donde: "Allstar", nombre: "Pantalón 800N Ecostar", fie: true, eur: 119, arma: "efs", img: "pantalon-ecostar", opc: ["corte", "talle"], txt: "Homologado FIE." },
  { id: "chaqueta-ecostar-ninos", cat: "Uniformes", marca: "Allstar", donde: "Allstar", nombre: "Chaqueta 800N Ecostar niños", fie: true, eur: 161.1, arma: "efs", img: "chaqueta-ecostar-ninos", opc: ["corte", "mano", "talle"], txt: "Talles infantiles, homologada FIE." },
  { id: "pantalon-ecostar-ninos", cat: "Uniformes", marca: "Allstar", donde: "Allstar", nombre: "Pantalón 800N Ecostar niños", fie: true, eur: 107.1, arma: "efs", img: "pantalon-ecostar-ninos", opc: ["talle"], txt: "Talles infantiles, homologado FIE." },
  { id: "chaqueta-pbt-stretchfit", cat: "Uniformes", marca: "PBT", donde: "PBT", nombre: "Chaqueta 800N Stretchfit", fie: true, eur: 185.42, arma: "efs", img: "chaqueta-pbt-stretchfit", opc: ["corte", "mano", "talle"], txt: "Tela elástica, homologada FIE." },
  { id: "pantalon-pbt-stretchfit", cat: "Uniformes", marca: "PBT", donde: "PBT", nombre: "Pantalón 800N Stretchfit", fie: true, eur: 125.73, arma: "efs", img: "pantalon-pbt-stretchfit", opc: ["corte", "talle"], txt: "Par de la chaqueta Stretchfit." },
  { id: "chaqueta-startex", cat: "Uniformes", marca: "Allstar", donde: "Allstar", nombre: "Chaqueta 800N Startex", fie: true, eur: 309, arma: "efs", img: "chaqueta-startex", opc: ["corte", "mano", "talle"], txt: "Línea de competencia, tela elástica en todas direcciones." },
  { id: "pantalon-startex", cat: "Uniformes", marca: "Allstar", donde: "Allstar", nombre: "Pantalón 800N Startex", fie: true, eur: 209, arma: "efs", img: "pantalon-startex", opc: ["corte", "talle"], txt: "Par de la chaqueta Startex." },

  // Chaquetillas eléctricas
  { id: "lame-florete-pbt", cat: "Chaquetillas eléctricas", marca: "PBT", donde: "PBT", nombre: "Chaquetilla eléctrica de florete Inox", eur: 108, arma: "f", img: "lame-florete-pbt", opc: ["corte", "mano", "talle"], txt: "Acero inoxidable, lavable." },
  { id: "lame-florete", cat: "Chaquetillas eléctricas", marca: "Allstar", donde: "Allstar", nombre: "Chaquetilla eléctrica de florete Inox", eur: 139, arma: "f", img: "lame-florete", opc: ["corte", "mano", "talle"], txt: "Acero inoxidable, no se oxida con el sudor." },
  { id: "lame-sable-pbt", cat: "Chaquetillas eléctricas", marca: "PBT", donde: "PBT", nombre: "Chaquetilla eléctrica de sable Inox", eur: 213.36, arma: "s", img: "lame-sable-pbt", opc: ["corte", "mano", "talle"], txt: "Con mangas, acero inoxidable, lavable." },
  { id: "lame-sable", cat: "Chaquetillas eléctricas", marca: "Allstar", donde: "Allstar", nombre: "Chaquetilla eléctrica de sable Inox", eur: 245, arma: "s", img: "lame-sable", opc: ["corte", "mano", "talle"], txt: "Con mangas, acero inoxidable." },
  { id: "manguito-sable-pbt", cat: "Chaquetillas eléctricas", marca: "PBT", donde: "PBT", nombre: "Manguito eléctrico de sable Inox", eur: 17.9, arma: "s", img: "manguito-sable-pbt", opc: [], txt: "Manguito conductor para el guante de sable." },

  // Cazoletas y empuñaduras
  { id: "cazoleta-espada", cat: "Cazoletas y empuñaduras", marca: "Allstar", donde: "Allstar", nombre: "Cazoleta de espada", eur: 11, arma: "e", img: "cazoleta-espada", opc: [], txt: "Aluminio, medida reglamentaria." },
  { id: "cazoleta-espada-titanio", cat: "Cazoletas y empuñaduras", marca: "PBT", donde: "PBT", nombre: "Cazoleta de espada aluminio-titanio", eur: 17.78, arma: "e", img: "cazoleta-espada-titanio", opc: [], txt: "Aleación con titanio de 1,5 mm, más resistente a los golpes." },
  { id: "cazoleta-florete", cat: "Cazoletas y empuñaduras", marca: "Allstar", donde: "Allstar", nombre: "Cazoleta de florete Inox", eur: 7.5, arma: "f", img: "cazoleta-florete", opc: [], txt: "Acero inoxidable." },
  { id: "cazoleta-sable", cat: "Cazoletas y empuñaduras", marca: "Allstar", donde: "Allstar", nombre: "Cazoleta de sable eléctrica", eur: 34, arma: "s", img: "cazoleta-sable", opc: [], txt: "Alu-Extra aislada, con enchufe." },
  { id: "empunadura-francesa", cat: "Cazoletas y empuñaduras", marca: "Allstar", donde: "Allstar", nombre: "Empuñadura francesa", eur: 4, arma: "ef", img: "empunadura-francesa", opc: ["mano"], txt: "Francesa estándar con goma." },
  { id: "empunadura-cuero", cat: "Cazoletas y empuñaduras", marca: "Allstar", donde: "Allstar", nombre: "Empuñadura francesa de cuero", eur: 19, arma: "ef", img: "empunadura-francesa-cuero", opc: ["mano"], txt: "Francesa forrada en cuero." },
  { id: "empunadura-acore", cat: "Cazoletas y empuñaduras", marca: "Allstar", donde: "Allstar", nombre: "Empuñadura francesa A-Core", eur: 22, arma: "e", img: "empunadura-acore", opc: ["mano"], txt: "Con alma de aluminio, para espada." },
  { id: "empunadura-visconti", cat: "Cazoletas y empuñaduras", marca: "Allstar", donde: "Allstar", nombre: "Empuñadura anatómica Visconti", eur: 8.5, arma: "ef", img: "empunadura-visconti", opc: ["mano"], txt: "Anatómica, sin aislar." },
  { id: "empunadura-pbt", cat: "Cazoletas y empuñaduras", marca: "PBT", donde: "PBT", nombre: "Empuñadura anatómica extra liviana", eur: 18.16, arma: "ef", img: "empunadura-pbt", opc: ["mano"], txt: "Anatómica de aluminio liviano." },
  { id: "mango-sable", cat: "Cazoletas y empuñaduras", marca: "Allstar", donde: "Allstar", nombre: "Mango de sable", eur: 4, arma: "s", img: "mango-sable", opc: [], txt: "Mango de goma para sable." },
  { id: "pomo-espada", cat: "Cazoletas y empuñaduras", marca: "Allstar", donde: "Allstar", nombre: "Pomo de espada", eur: 5, arma: "e", img: "pomo-espada", opc: [], txt: "Pomo para empuñadura francesa." },

  // Pasantes y cables
  { id: "pasante-espada", cat: "Pasantes y cables", marca: "Allstar", donde: "Allstar", nombre: "Pasante de espada T2019", fie: true, eur: 32, arma: "e", img: "pasante-espada", opc: [], txt: "Fichas transparentes, reglamento FIE." },
  { id: "pasante-espada-pbt", cat: "Pasantes y cables", marca: "PBT", donde: "PBT", nombre: "Pasante de espada transparente", fie: true, eur: 26.67, arma: "e", img: "pasante-espada-pbt", opc: [], txt: "Fichas transparentes, reglamento FIE." },
  { id: "pasante-florete-sable", cat: "Pasantes y cables", marca: "Allstar", donde: "Allstar", nombre: "Pasante de florete y sable T2019", fie: true, eur: 32, arma: "fs", img: "pasante-florete-sable", opc: [], txt: "Con pinza cocodrilo para el lamé." },
  { id: "pasante-florete-pbt", cat: "Pasantes y cables", marca: "PBT", donde: "PBT", nombre: "Pasante de florete y sable transparente", fie: true, eur: 26.67, arma: "fs", img: "pasante-florete-pbt", opc: [], txt: "Con pinza cocodrilo para el lamé." },
  { id: "cable-careta", cat: "Pasantes y cables", marca: "Allstar", donde: "Allstar", nombre: "Cable de careta", eur: 6, arma: "fs", img: "cable-careta", opc: [], txt: "Une la careta con el lamé." },

  // Puntas y repuestos
  { id: "punta-espada", cat: "Puntas y repuestos", marca: "Allstar", donde: "Allstar", nombre: "Punta de espada", eur: 8.5, arma: "e", img: "punta-espada", opc: [], txt: "Punta alemana completa." },
  { id: "punta-espada-titanio", cat: "Puntas y repuestos", marca: "Allstar", donde: "Allstar", nombre: "Punta de espada de titanio", eur: 19.5, arma: "e", img: "punta-espada-titanio", opc: [], txt: "Cuerpo de titanio, más duradero." },
  { id: "punta-florete", cat: "Puntas y repuestos", marca: "Allstar", donde: "Allstar", nombre: "Punta de florete", eur: 8.7, arma: "f", img: "punta-florete", opc: [], txt: "Punta completa de florete." },
  { id: "tornillos-espada", cat: "Puntas y repuestos", marca: "Allstar", donde: "Allstar", nombre: "Tornillos de punta (x10)", eur: 3, arma: "ef", img: "tornillos-espada", opc: [], txt: "Tornillos de repuesto para la punta." },
  { id: "resortes-espada", cat: "Puntas y repuestos", marca: "Allstar", donde: "Allstar", nombre: "Resortes de contacto (x10)", eur: 3, arma: "e", img: "resortes-espada", opc: [], txt: "Para la punta de espada." },
  { id: "llave-espada", cat: "Puntas y repuestos", marca: "Allstar", donde: "Allstar", nombre: "Llave para punta de espada", eur: 7.5, arma: "e", img: "llave-espada", opc: [], txt: "Llave fija 6/7 mm para el cuerpo de la punta." },
  { id: "cinta-tesa", cat: "Puntas y repuestos", marca: "Tesa", donde: "Allstar", nombre: "Cinta aislante Tesa", eur: 4.5, arma: "efs", img: "cinta-tesa", opc: [], txt: "Rollo de 2,75 m, para aislar la hoja." },

  // Guantes
  { id: "guante-ecoline", cat: "Guantes", marca: "Allstar", donde: "Allstar", nombre: "Guante Ecoline", fie: false, eur: 20, arma: "ef", img: "guante-ecoline", opc: ["mano", "talle"], txt: "Guante de entrenamiento." },
  { id: "guante-pbt-antislip", cat: "Guantes", marca: "PBT", donde: "PBT", nombre: "Guante antideslizante", fie: false, eur: 26.3, arma: "ef", img: "guante-pbt-antislip", opc: ["mano", "talle"], txt: "Palma antideslizante, lavable." },
  { id: "guante-combi", cat: "Guantes", marca: "Allstar", donde: "Allstar", nombre: "Guante Combi", fie: false, eur: 29, arma: "ef", img: "guante-combi", opc: ["mano", "talle"], txt: "Lavable, para espada y florete." },
  { id: "guante-gripstar", cat: "Guantes", marca: "Allstar", donde: "Allstar", nombre: "Guante Gripstar", fie: false, eur: 35.5, arma: "ef", img: "guante-gripstar", opc: ["mano", "talle"], txt: "Palma con grip." },
  { id: "guante-pbt-800", cat: "Guantes", marca: "PBT", donde: "PBT", nombre: "Guante 800N", fie: true, eur: 44, arma: "ef", img: "guante-pbt-800", opc: ["mano", "talle"], txt: "Homologado FIE, lavable." },
  { id: "guante-pbt-sable", cat: "Guantes", marca: "PBT", donde: "PBT", nombre: "Guante eléctrico de sable 800N", fie: true, eur: 51.5, arma: "s", img: "guante-pbt-sable", opc: ["mano", "talle"], txt: "Manga conductora, homologado FIE." },
  { id: "guante-sable", cat: "Guantes", marca: "Allstar", donde: "Allstar", nombre: "Guante eléctrico de sable 800N", fie: true, eur: 55, arma: "s", img: "guante-sable", opc: ["mano", "talle"], txt: "Manga conductora, homologado FIE." },

  // Protección
  { id: "peto-350", cat: "Protección", marca: "Allstar", donde: "Allstar", nombre: "Peto 350N Ecoline", fie: false, eur: 34, arma: "efs", img: "peto-ecoline", opc: ["corte", "mano", "talle"], txt: "Para entrenar y torneos sin exigencia FIE." },
  { id: "peto-ecoline", cat: "Protección", marca: "Allstar", donde: "Allstar", nombre: "Peto 800N Ecoline", fie: true, eur: 59, arma: "efs", img: "peto-ecoline", opc: ["corte", "mano", "talle"], txt: "Homologado FIE." },
  { id: "peto-extralight", cat: "Protección", marca: "Allstar", donde: "Allstar", nombre: "Peto 800N ExtraLight", fie: true, eur: 85, arma: "efs", img: "peto-extralight", opc: ["corte", "mano", "talle"], txt: "Homologado FIE, la versión más liviana." },
  { id: "protector-mujer", cat: "Protección", marca: "Allstar", donde: "Allstar", nombre: "Protector de pecho mujer", eur: 27.5, arma: "efs", img: "protector-mujer", opc: ["talle"], txt: "Protector rígido." },
  { id: "protector-hombre", cat: "Protección", marca: "Allstar", donde: "Allstar", nombre: "Protector de pecho hombre", eur: 27.5, arma: "efs", img: "protector-hombre", opc: ["talle"], txt: "Protector rígido." },

  // Medias
  { id: "medias-basic", cat: "Medias", marca: "Allstar", donde: "Allstar", nombre: "Medias Basic", eur: 13.5, arma: "efs", img: "medias-basic", opc: ["talle"], txt: "Medias largas blancas." },
  { id: "medias-pbt", cat: "Medias", marca: "PBT", donde: "PBT", nombre: "Medias Premium con protección", eur: 17.78, arma: "efs", img: "medias-pbt", opc: ["talle"], txt: "Con acolchado en la canilla." },
  { id: "medias-protec", cat: "Medias", marca: "Allstar", donde: "Allstar", nombre: "Medias ProTec", eur: 20, arma: "efs", img: "medias-protec", opc: ["talle"], txt: "Con refuerzo en la pierna adelantada." },
];
