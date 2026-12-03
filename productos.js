// Catálogo de equipamiento de esgrima.
// Para cambiar precios: tocá EUR_USD (cotización) o MARGEN. El precio en € es el de lista en Italia (Allstar / ZD Sport, con IVA).
window.TIENDA = {
  EUR_USD: 1.13,      // dólares por euro
  MARGEN: 0.10,       // 10% sobre el precio de lista
  ARS_USD: 1630,      // pesos por dólar, solo para mostrar el equivalente
  WHATSAPP: "5491128950748",
};

// arma: e = espada, f = florete, s = sable
// opciones: talle, corte (hombre/mujer), mano (diestro/zurdo)
window.PRODUCTOS = [
  // Protección
  { id: "peto-extralight", cat: "Protección", nombre: "Peto FIE 800N ExtraLight", eur: 85, arma: "efs", img: "peto-extralight", opc: ["corte", "mano", "talle"], txt: "El más liviano. Va debajo de la chaqueta." },
  { id: "peto-ecoline", cat: "Protección", nombre: "Peto FIE 800N Ecoline", eur: 59, arma: "efs", img: "peto-ecoline", opc: ["corte", "mano", "talle"], txt: "Peto FIE de todos los días." },
  { id: "protector-mujer", cat: "Protección", nombre: "Protector de pecho mujer", eur: 27.5, arma: "efs", img: "protector-mujer", opc: ["talle"], txt: "Protector rígido, obligatorio para mujeres." },
  { id: "protector-hombre", cat: "Protección", nombre: "Protector de pecho hombre", eur: 27.5, arma: "efs", img: "protector-hombre", opc: ["talle"], txt: "Protector rígido para el pecho." },
  // Eléctricos
  { id: "pasante-espada", cat: "Pasantes y cables", nombre: "Pasante de espada T2019", eur: 32, arma: "e", img: "pasante-espada", opc: [], txt: "Ficha transparente: se ve si hay un cable cortado." },
  { id: "pasante-florete-sable", cat: "Pasantes y cables", nombre: "Pasante de florete y sable T2019", eur: 32, arma: "fs", img: "pasante-florete-sable", opc: [], txt: "Con pinza cocodrilo para el lamé." },
  { id: "cable-careta", cat: "Pasantes y cables", nombre: "Cable de careta", eur: 6, arma: "fs", img: "cable-careta", opc: [], txt: "Une la careta con el lamé." },
  // Guantes y medias
  { id: "guante-combi", cat: "Guantes y medias", nombre: "Guante Combi", eur: 29, arma: "ef", img: "guante-combi", opc: ["mano", "talle"], txt: "El guante clásico de Allstar, lavable." },
  { id: "guante-gripstar", cat: "Guantes y medias", nombre: "Guante Gripstar", eur: 35.5, arma: "ef", img: "guante-gripstar", opc: ["mano", "talle"], txt: "Palma con grip para que no se resbale la empuñadura." },
  { id: "guante-ecoline", cat: "Guantes y medias", nombre: "Guante Ecoline", eur: 20, arma: "ef", img: "guante-ecoline", opc: ["mano", "talle"], txt: "El más barato. Para entrenar." },
  { id: "guante-sable", cat: "Guantes y medias", nombre: "Guante eléctrico de sable 800N", eur: 55, arma: "s", img: "guante-sable", opc: ["mano", "talle"], txt: "Manga conductora, reglamentario 800N." },
  { id: "medias-protec", cat: "Guantes y medias", nombre: "Medias ProTec", eur: 20, arma: "efs", img: "medias-protec", opc: ["talle"], txt: "Con refuerzo en la pierna adelantada." },
  { id: "medias-basic", cat: "Guantes y medias", nombre: "Medias Basic", eur: 13.5, arma: "efs", img: "medias-basic", opc: ["talle"], txt: "Medias largas blancas de siempre." },
  // Repuestos
  { id: "punta-espada", cat: "Repuestos", nombre: "Punta de espada", eur: 8.5, arma: "e", img: "punta-espada", opc: [], txt: "Punta alemana completa." },
  { id: "punta-espada-titanio", cat: "Repuestos", nombre: "Punta de espada de titanio", eur: 19.5, arma: "e", img: "punta-espada-titanio", opc: [], txt: "Más dura, dura más." },
  { id: "punta-florete", cat: "Repuestos", nombre: "Punta de florete", eur: 8.7, arma: "f", img: "punta-florete", opc: [], txt: "Punta completa de florete." },
  { id: "tornillos-espada", cat: "Repuestos", nombre: "Tornillos de espada (10)", eur: 3, arma: "e", img: "tornillos-espada", opc: [], txt: "Los que siempre se pierden." },
  { id: "resortes-espada", cat: "Repuestos", nombre: "Resortes de contacto (10)", eur: 3, arma: "e", img: "resortes-espada", opc: [], txt: "Resortes de contacto para la punta de espada." },
  { id: "empunadura-cuero", cat: "Repuestos", nombre: "Empuñadura francesa de cuero", eur: 19, arma: "ef", img: "empunadura-francesa-cuero", opc: ["mano"], txt: "Francesa forrada en cuero." },
  { id: "empunadura-acore", cat: "Repuestos", nombre: "Empuñadura francesa A-Core", eur: 22, arma: "e", img: "empunadura-acore", opc: ["mano"], txt: "Francesa con alma de aluminio, para espada." },
  { id: "empunadura-visconti", cat: "Repuestos", nombre: "Empuñadura anatómica Visconti", eur: 8.5, arma: "e", img: "empunadura-visconti", opc: ["mano"], txt: "Anatómica, sin aislar (para espada)." },
  { id: "mango-sable", cat: "Repuestos", nombre: "Mango de sable", eur: 4, arma: "s", img: "mango-sable", opc: [], txt: "Mango de goma para sable." },
];
