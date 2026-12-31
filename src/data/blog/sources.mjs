/**
 * sources.mjs — The pages the blog posts cite, with the name printed in each post's list of sources.
 * Read 2026-12-22, except those of the articles about what to do, read 2026-12-27, and those of
 * Superior Dive, 2026-12-30. The virtual museum of the settlers only answers on http.
 */

const checked = '2026-12-22';
const later = '2026-12-27';
const latest = '2026-12-30';
const museum = (path, name) => ({ url: `http://www.sosuamuseum.org/${path}`, name, checked });

export const SRC = {
  museumOrigins: museum('our-origins/d-o-r-s-a/', { en: 'Sosúa Virtual Museum: Sosúa before 1939', es: 'Museo Virtual de Sosúa: Sosúa antes de 1939 (en inglés)' }),
  museumBeach: museum('private-page/sosua-beach/', { en: 'Sosúa Virtual Museum: Playa Sosúa', es: 'Museo Virtual de Sosúa: Playa Sosúa (en inglés)' }),
  museumCilca: museum('private-page/cooperativa-cilca/', { en: 'Sosúa Virtual Museum: CILCA, the dairy cooperative', es: 'Museo Virtual de Sosúa: la cooperativa lechera CILCA (en inglés)' }),
  museumSynagogue: museum('private-page/sinagogue/', { en: 'Sosúa Virtual Museum: the synagogue', es: 'Museo Virtual de Sosúa: la sinagoga (en inglés)' }),
  museumSchool: museum('private-page/escuela-cristobal-colon/', { en: 'Sosúa Virtual Museum: the school', es: 'Museo Virtual de Sosúa: la escuela (en inglés)' }),
  museumCemetery: museum('private-page/cemetery/', { en: 'Sosúa Virtual Museum: the cemetery', es: 'Museo Virtual de Sosúa: el cementerio (en inglés)' }),
  museumBombing: museum('other-interesting-information/sosua-bombing/', { en: 'Sosúa Virtual Museum: the bombing of 1959', es: 'Museo Virtual de Sosúa: el bombardeo de 1959 (en inglés)' }),
  ushmm: { url: 'https://perspectives.ushmm.org/item/dominican-republic-settlement-association-sosua-haven-in-the-caribbean', name: { en: 'United States Holocaust Memorial Museum: “Sosua: Haven in the Caribbean”', es: 'Museo del Holocausto de Estados Unidos: “Sosua: Haven in the Caribbean” (en inglés)' }, checked },
  jdc: { url: 'https://archives.jdc.org/?p=211854', name: { en: 'JDC Archives: Life in Sosúa Revealed', es: 'Archivos del JDC: la vida en Sosúa (en inglés)' }, checked },
  jvl: { url: 'https://www.jewishvirtuallibrary.org/dominican-republic-as-haven-for-jewish-refugees', name: { en: 'Jewish Virtual Library: Dominican Republic as haven for Jewish refugees', es: 'Jewish Virtual Library: la República Dominicana como refugio (en inglés)' }, checked },
  moment: { url: 'https://momentmag.com/sosua-settlement-jewish-refugees/', name: { en: 'Moment Magazine: the Sosúa settlement, 2022', es: 'Moment Magazine: el asentamiento de Sosúa, 2022 (en inglés)' }, checked },
  ensegundos: { url: 'https://ensegundos.do/2023/05/12/museo-cerrado-busca-contar-la-historia-de-rd-como-refugio-para-judios-en-la-segunda-guerra-mundial', name: { en: 'Ensegundos.do: what is left of Jewish Sosúa, 2023 (in Spanish)', es: 'Ensegundos.do: lo que queda de la Sosúa judía, 2023' }, checked },
  hadassah: { url: 'https://www.hadassahmagazine.org/2016/03/28/jews-sosua-saved-reverse-discrimination/', name: { en: 'Hadassah Magazine: the Jews of Sosúa, 2016', es: 'Hadassah Magazine: los judíos de Sosúa, 2016 (en inglés)' }, checked },
  laOpinion: { url: 'https://laopinion.com/2017/06/03/la-oscura-historia-detras-del-salami-dominicano/', name: { en: 'La Opinión: the story behind Dominican salami, 2017 (in Spanish)', es: 'La Opinión: la historia detrás del salami dominicano, 2017' }, checked },
  wikipediaEn: { url: 'https://en.wikipedia.org/wiki/Sos%C3%BAa', name: { en: 'Wikipedia: Sosúa', es: 'Wikipedia: Sosúa (en inglés)' }, checked },
  wikipediaEs: { url: 'https://es.wikipedia.org/wiki/Sos%C3%BAa', name: { en: 'Wikipedia: Sosúa (in Spanish)', es: 'Wikipedia: Sosúa' }, checked },
  exploras: { url: 'https://www.exploras.do/blog/sosua-beach-guide', name: { en: 'Exploras: Sosúa Beach guide, 2026', es: 'Exploras: guía de las playas de Sosúa, 2026 (en inglés)' }, checked },
  frommers: { url: 'https://www.frommers.com/destinations/sosua/', name: { en: 'Frommer’s: Sosúa', es: 'Frommer’s: Sosúa (en inglés)' }, checked },
  godrWall: { url: 'https://www.godominicanrepublic.com/things-to-do/airport-wall', name: { en: 'Go Dominican Republic: Airport Wall', es: 'Go Dominican Republic: Airport Wall (en inglés)' }, checked },
  godrBeach: { url: 'https://www.godominicanrepublic.com/things-to-do/playa-sosua', name: { en: 'Go Dominican Republic: Playa Sosúa', es: 'Go Dominican Republic: Playa Sosúa (en inglés)' }, checked },
  godrSamana: { url: 'https://www.godominicanrepublic.com/destinations/samana', name: { en: 'Go Dominican Republic: Samaná', es: 'Go Dominican Republic: Samaná (en inglés)' }, checked },
  ssi: { url: 'https://www.divessi.com/en/mydiveguide/destination/sosua-9751905', name: { en: 'SSI dive guide: Sosúa', es: 'Guía de buceo de SSI: Sosúa (en inglés)' }, checked },
  wikivoyageSosua: { url: 'https://en.wikivoyage.org/wiki/Sosua', name: { en: 'Wikivoyage: Sosúa', es: 'Wikivoyage: Sosúa (en inglés)' }, checked },
  wikivoyageCabarete: { url: 'https://en.wikivoyage.org/wiki/Cabarete', name: { en: 'Wikivoyage: Cabarete', es: 'Wikivoyage: Cabarete (en inglés)' }, checked },
  wikivoyageTerrenas: { url: 'https://en.wikivoyage.org/wiki/Las_Terrenas', name: { en: 'Wikivoyage: Las Terrenas', es: 'Wikivoyage: Las Terrenas (en inglés)' }, checked },
  cabareteCom: { url: 'https://cabarete.com/do-you-want-to-know-the-best-route-when-traveling-to-the-amazing-terrenas-from-cabarete/', name: { en: 'Cabarete.com: by guagua to Las Terrenas, 2024', es: 'Cabarete.com: en guagua a Las Terrenas, 2024 (en inglés)' }, checked },
  cabareteMove: { url: 'https://cabarete.com/move-around-cabarete/', name: { en: 'Cabarete.com: how to move around', es: 'Cabarete.com: cómo moverse (en inglés)' }, checked },
  keloke: { url: 'https://keloke-samana.com/informaciones-utiles/transportes/', name: { en: 'Keloke Samaná: transport in Las Terrenas (in Spanish)', es: 'Keloke Samaná: transporte de Las Terrenas' }, checked },
  condos: { url: 'https://cabaretecondos.com/blog/cabarete-public-transportation-guide', name: { en: 'Cabarete Condos: public transportation guide', es: 'Cabarete Condos: guía del transporte público (en inglés)' }, checked },
  osm: { url: 'https://www.openstreetmap.org/directions', name: { en: 'OpenStreetMap: road distances and driving times', es: 'OpenStreetMap: distancias por carretera y tiempos de manejo' }, checked },
  drr: { url: 'https://drrevealed.com/blog/travel-guides/sos-a-travel-guide-2026-everything-you-need-to-know-before-you-go', name: { en: 'DR Revealed: Sosúa travel guide, 2026', es: 'DR Revealed: guía de Sosúa, 2026 (en inglés)' }, checked },
  exploras27: { url: 'https://www.exploras.do/blog/27-charcos-de-damajagua-waterfalls-guide', name: { en: 'Exploras: guide to the 27 waterfalls of Damajagua, 2026', es: 'Exploras: guía de los 27 Charcos de Damajagua, 2026 (en inglés)' }, checked: later },
  godr27: { url: 'https://www.godominicanrepublic.com/things-to-do/27-charcos-de-damajagua', name: { en: 'Go Dominican Republic: 27 Charcos de Damajagua', es: 'Go Dominican Republic: 27 Charcos de Damajagua (en inglés)' }, checked: later },
  saltos: { url: 'https://saltosdeladamajagua.com/', name: { en: 'Saltos de la Damajagua: routes, ages and hours', es: 'Saltos de la Damajagua: rutas, edades y horarios' }, checked: later },
  explorasPuertoPlata: { url: 'https://www.exploras.do/things-to-do/puerto-plata', name: { en: 'Exploras: things to do in Puerto Plata, 2026', es: 'Exploras: qué hacer en Puerto Plata, 2026 (en inglés)' }, checked: later },
  explorasCableCar: { url: 'https://www.exploras.do/blog/teleferico-puerto-plata-cable-car-closed-isabel-de-torres', name: { en: 'Exploras: the Puerto Plata cable car, closed since 2024', es: 'Exploras: el teleférico de Puerto Plata, cerrado desde 2024 (en inglés)' }, checked: later },
  diarioLibre: { url: 'https://www.diariolibre.com/politica/gobierno/2026/10/03/inician-trabajos-para-modernizar-teleferico-de-puerto-plata/3677880', name: { en: 'Diario Libre: works begin on the Puerto Plata cable car, October 2026 (in Spanish)', es: 'Diario Libre: inician los trabajos del teleférico de Puerto Plata, octubre de 2026' }, checked: later },
  amberMuseum: { url: 'https://www.ambermuseum.com/', name: { en: 'Amber Museum: opening hours', es: 'Museo del Ámbar: horario (en inglés)' }, checked: later },
  wikivoyagePuertoPlata: { url: 'https://en.wikivoyage.org/wiki/Puerto_Plata', name: { en: 'Wikivoyage: Puerto Plata', es: 'Wikivoyage: Puerto Plata (en inglés)' }, checked: later },
  lagunaSov: { url: 'https://lagunasov.do/', name: { en: 'Laguna SOV: water park and hours', es: 'Laguna SOV: parque acuático y horario (en inglés)' }, checked: later },
  oceanWorld: { url: 'https://www.godominicanrepublic.com/things-to-do/ocean-world-adventure-park', name: { en: 'Go Dominican Republic: Ocean World', es: 'Go Dominican Republic: Ocean World (en inglés)' }, checked: later },
  caleton: { url: 'https://lagunagrigri.com/attractions/playa-caleton/', name: { en: 'Laguna Gri-Gri: Playa Caletón', es: 'Laguna Gri-Gri: Playa Caletón (en inglés)' }, checked: later },
  godrGriGri: { url: 'https://www.godominicanrepublic.com/things-to-do/laguna-gri-gri', name: { en: 'Go Dominican Republic: Laguna Gri-Gri', es: 'Go Dominican Republic: Laguna Gri-Gri (en inglés)' }, checked: later },
  godrGrande: { url: 'https://www.godominicanrepublic.com/things-to-do/playa-grande', name: { en: 'Go Dominican Republic: Playa Grande', es: 'Go Dominican Republic: Playa Grande (en inglés)' }, checked: later },
  godrCabareteBeach: { url: 'https://www.godominicanrepublic.com/things-to-do/playa-cabarete', name: { en: 'Go Dominican Republic: Playa Cabarete', es: 'Go Dominican Republic: Playa Cabarete (en inglés)' }, checked: later },
  monkeyJungle: { url: 'https://monkeysindominicanrepublic.com/guides/sosua-dominican-republic-guide/', name: { en: 'Monkeys in Dominican Republic: Monkey Jungle, near Sosúa', es: 'Monkeys in Dominican Republic: Monkey Jungle, cerca de Sosúa (en inglés)' }, checked: later },
  drrBeaches: { url: 'https://drrevealed.com/blog/beaches/best-beaches-near-sos-a-2026-ultimate-beach-guide-top-picks', name: { en: 'DR Revealed: beaches near Sosúa, 2026', es: 'DR Revealed: playas cerca de Sosúa, 2026 (en inglés)' }, checked: later },
  adsSosua: { url: 'https://adssosua.com/gobierno-entrega-rd25-millones/', name: { en: 'ADS Sosúa: funds to renovate the Jewish Museum, 2026 (in Spanish)', es: 'ADS Sosúa: fondos para renovar el Museo Judío, 2026' }, checked: later },
  superiorDive: { url: 'https://superiordivesosua.com/', name: { en: 'Superior Dive: the dive center', es: 'Superior Dive: el centro de buceo (en inglés)' }, checked: latest },
  superiorSites: { url: 'https://superiordivesosua.com/diving-dominican-republic-dive-sites-sosua/', name: { en: 'Superior Dive: dive sites of Sosúa Bay', es: 'Superior Dive: puntos de buceo de la bahía de Sosúa (en inglés)' }, checked: latest },
  superiorFirstDive: { url: 'https://superiordivesosua.com/scuba-discovery-try-diving-one-day-intro/', name: { en: 'Superior Dive: the first dive, in one day', es: 'Superior Dive: la primera inmersión, en un día (en inglés)' }, checked: latest },
  superiorCourses: { url: 'https://superiordivesosua.com/learn-to-dive-dominican-republic-scuba-diving-sdi-padi/', name: { en: 'Superior Dive: diving courses', es: 'Superior Dive: cursos de buceo (en inglés)' }, checked: latest },
  music: { url: 'https://pasodominican.com/live-music-sosua/', name: { en: 'Paso Dominican: live music in Sosúa', es: 'Paso Dominican: música en vivo en Sosúa (en inglés)' }, checked },
};
