// Data threads published on X (Spanish) and LinkedIn (English). Each gets a
// page at /data/<slug>/ and /es/data/<slug>/ with its figures, a short text and
// the link to its code. The text is the post's LinkedIn text.

export interface ThreadFigure {
  src: { en: string; es: string };
  alt: { en: string; es: string };
}

export interface Thread {
  slug: string;
  date: string;
  title: { en: string; es: string };
  summary: { en: string; es: string };
  body: { en: string[]; es: string[] };
  figures: ThreadFigure[];
  code: string;
  sources: string;
}

const REPO = "https://github.com/gsaabogado/post-de-x-y-linkedin/tree/main";

export const threads: Thread[] = [
  {
    slug: "mexico-fertility-map",
    date: "2026-12",
    title: {
      en: "Children per woman in Mexico, by municipality",
      es: "Hijos por mujer en México, por municipio",
    },
    summary: {
      en: "97.7% of Mexicans live in a municipality where women have fewer than 2.1 children. The few places above that level have less schooling and are more rural.",
      es: "97.7% de la población de México vive en municipios con menos de 2.1 hijos por mujer. Los pocos lugares por encima de ese nivel tienen menos escolaridad y son más rurales.",
    },
    body: {
      en: [
        "97.7% of Mexicans live in a municipality where women have fewer than 2.1 children, the level that keeps a population stable in the long run.",
        "I mapped children per woman in each of Mexico's 2,478 municipalities, using INEGI's Intercensal Survey 2025 (births of 2024). Only 235 municipalities (home to 2.3% of the population) report values at or above 2.1 children per woman. These municipalities are concentrated in lower-income regions like the southern states of Chiapas, Guerrero, and Oaxaca.",
        "Recent research suggests that in Latin America, these low numbers may relate to women's schooling (Calles and Vogl, NBER 2026) and, in Mexico, poverty alleviation (Parker and Ryu, Population and Development Review 2023). In the United States, however, researchers suspect a shift in the priorities of younger generations, in their preferences for having children, their aspirations in life and their parenting norms (Kearney, Levine and Pardue, Journal of Economic Perspectives 2022).",
        "Using these insights I plot the relationship between the municipal number of children per woman and four variables: women's schooling, poverty, rurality, and indigeneity. Where women have more schooling, fewer children are born (correlation of -0.80). Where life is more rural, more are born (0.68). Poverty (0.59) and the share of people who consider themselves indigenous (0.49) point the same way.",
        "Notice that these relationships are by no means causal. They are just associations between municipalities that share certain characteristics. As in the rest of the world, it is worth asking what is leading Mexicans to have fewer and fewer children.",
        "The level depends on the source. The survey puts the country as a whole at 1.23. The birth certificates of 2024 give 1.34, mostly because of the large cities. In the Chiapas highlands it is the other way round, possibly because of home births without a certificate.",
      ],
      es: [
        "En México, 97.7% de la población vive en municipios con menos de 2.1 hijos por mujer (el nivel de reemplazo). Solo 235 de los 2,478 municipios tienen tasas de 2.1 o más, sobre todo en lugares de bajos recursos en Chiapas, Guerrero, Oaxaca y la sierra de Nayarit.",
        "Con datos del INEGI y del CONEVAL se calculó la correlación de los hijos por mujer con cuatro variables: escolaridad femenina, pobreza, ruralidad y población indígena. Donde las mujeres estudian más, nacen menos hijos (correlación de −0.80). Donde la vida es más rural, nacen más (0.68). La pobreza (0.59) y la proporción de personas que se consideran indígenas (0.49) apuntan en la misma dirección.",
        "Estas relaciones no son para nada causales, son simples correlaciones detrás de una compleja tendencia demográfica. Como en el resto del mundo, vale la pena preguntarnos qué está haciendo que los mexicanos decidamos tener cada vez menos hijos.",
        "La investigación reciente da pistas. En América Latina pesa sobre todo la escolaridad de las mujeres (Calles y Vogl, NBER 2026). En México, Progresa, un programa contra la pobreza, redujo la fecundidad adolescente (Parker y Ryu, Population and Development Review 2023). En EE.UU., se sospecha un cambio de prioridades (Kearney, Levine y Pardue, Journal of Economic Perspectives 2022).",
        "El nivel depende de la fuente. La encuesta da 1.23 para el país en conjunto. Los certificados de nacimiento de 2024 dan 1.34, sobre todo por las ciudades grandes. En los Altos de Chiapas es al revés, posiblemente por partos en casa sin certificado.",
      ],
    },
    figures: [
      { src: { en: "/images/data/fertility-f1-en.webp", es: "/images/data/fertility-f1-es.webp" },
        alt: { en: "Map of children per woman in each Mexican municipality, 2024, in nine classes centred on 2.1", es: "Mapa de hijos por mujer en cada municipio de México, 2024, en nueve clases centradas en 2.1" } },
      { src: { en: "/images/data/fertility-f2-en.webp", es: "/images/data/fertility-f2-es.webp" },
        alt: { en: "Children per woman by municipality against women's schooling, poverty, rural share and indigenous share", es: "Hijos por mujer por municipio frente a escolaridad de las mujeres, pobreza, ruralidad y población indígena" } },
    ],
    code: `${REPO}/09-mexico-fertility-map`,
    sources: "Instituto Nacional de Estadística y Geografía (INEGI), Encuesta Intercensal 2025 (principales resultados por localidad de 50 000 y más habitantes, 22 de septiembre de 2026), Marco Geoestadístico de la Encuesta Intercensal 2025 y Censo de Población y Vivienda 2020. Consejo Nacional de Evaluación de la Política de Desarrollo Social (CONEVAL), pobreza a nivel municipio 2020. Secretaría de Salud, Subsistema de Información sobre Nacimientos (SINAC), certificados de nacimiento 2024.",
  },
  {
    slug: "mexico-solar-tariffs",
    date: "2026-11",
    title: {
      en: "Are electricity subsidies holding back solar in Mexico?",
      es: "¿Los subsidios a la luz frenan los paneles solares en México?",
    },
    summary: {
      en: "Almost every Mexican home pays a subsidised electricity tariff. At those prices a small solar system takes decades to pay for itself, and the subsidy is not aimed at the poorest.",
      es: "Casi todos los hogares de México pagan la luz con una tarifa subsidiada. A esos precios, un sistema solar pequeño tarda décadas en pagarse, y el subsidio no se dirige a los más pobres.",
    },
    body: {
      en: [
        "Many governments keep household electricity cheap with subsidies. Could those subsidies be holding back the energy transition? Mexico suggests they can.",
        "Mexico has vast solar resources, yet only 1.5% of its homes have solar panels. Even among the richest tenth of urban homes, only 2.3% had them in 2020.",
        "The government, not the national power company (CFE), sets household tariffs, and its political goals can differ from CFE's. In December 2025, 99.9% of CFE's residential customers were on one of seven subsidised tariffs, assigned by local climate. On the most common one, the first 140 kWh a month cost about half the estimated unsubsidised price. Only heavy users pay the unsubsidised DAC tariff.",
        "Why does this matter? Cheap power weakens the incentive to buy panels, to finance them, and to compete and innovate in selling them.",
        "I calculated how long it takes the smallest system that installers usually sell (four panels, 2.4 kW, about 3,000 dollars) to pay for itself. The average home on tariff 1 would need 48 years, or 16 without the subsidy. Across all homes, in 7 out of 10 the panels would not pay for themselves within their usual 25-year warranty. Without the subsidy, 2 out of 10.",
        "Does the subsidy at least help the poor? It depends on climate and consumption, not on income. The poorest 20% of homes receive 16% of it and the richest 20% receive 22%. It adds up to an estimated 99 billion pesos a year (5.8 billion dollars), enough for 1.9 million four-panel systems, more than three times the homes with panels today.",
        "The answer is not to remove the subsidy but to target it. It is worth 2.7% of income for the poorest tenth of homes and 0.3% for the richest. If only the poorest 40% received it, the homes where panels do not pay back within 25 years would fall from 7 to 4 in 10, and CFE would have 64 billion pesos a year (3.7 billion dollars) more.",
        "These are illustrative calculations with net metering, no batteries or maintenance, fixed consumption and an estimated 2026 installed price. Without a battery, panels do not protect against blackouts.",
      ],
      es: [
        "Muchos gobiernos mantienen barata la luz de los hogares con subsidios. ¿Pueden esos subsidios frenar la transición energética? México sugiere que sí.",
        "México tiene un enorme potencial solar, pero solo 1.5% de sus hogares tiene paneles solares. Incluso en el 10% de hogares urbanos de mayor ingreso, solo 2.3% tenía paneles en 2020.",
        "El gobierno, no la CFE, fija las tarifas domésticas, y sus objetivos políticos pueden diferir de los de la empresa. En diciembre de 2025, 99.9% de los clientes residenciales de la CFE estaba en alguna de las siete tarifas subsidiadas, que se asignan según el clima de cada lugar. En la más común, los primeros 140 kWh del mes cuestan cerca de la mitad del precio estimado sin subsidio. Solo quienes consumen mucho pagan la tarifa DAC, que no tiene subsidio.",
        "¿Por qué importa? La luz barata reduce el incentivo a comprar paneles, a financiarlos y a competir e innovar para venderlos.",
        "Se calculó cuánto tarda en pagarse el sistema más pequeño que suelen vender las instaladoras (cuatro paneles, 2.4 kW, unos 51,700 pesos). El hogar promedio de tarifa 1 tardaría 48 años, o 16 sin subsidio. En 7 de cada 10 hogares del país, los paneles no se pagarían antes de los 25 años de su garantía. Sin subsidio, en 2 de cada 10.",
        "¿Al menos ayuda a los más pobres? El subsidio depende del clima y del consumo, no del ingreso. El 20% de hogares más pobre recibe 16% y el 20% más rico, 22%. El subsidio estimado suma unos 99 mil millones de pesos al año, el costo de 1.9 millones de sistemas de cuatro paneles, más de tres veces los hogares que hoy tienen paneles.",
        "No se trata de quitar el subsidio, sino de darlo a quien más lo necesita. Para el 10% más pobre vale 2.7% de su ingreso. Para el 10% más rico, 0.3%. Si solo lo recibiera el 40% más pobre, los paneles se pagarían antes de 25 años en 6 de cada 10 casas (no en 3), y sobrarían 64 mil millones de pesos al año que podrían ir a inversiones de la CFE.",
        "Son cálculos ilustrativos con medición neta, sin baterías ni mantenimiento, con el consumo de cada hogar fijo y un precio de instalación estimado para 2026. Sin batería, los paneles no protegen de los apagones.",
      ],
    },
    figures: [
      { src: { en: "/images/data/tariffs-f1-en.webp", es: "/images/data/tariffs-f1-es.webp" },
        alt: { en: "Urban homes with solar panels in Mexico by income decile, 2020, with reference lines for four countries", es: "Hogares urbanos con paneles en México por decil de ingreso, 2020, con líneas de cuatro países de referencia" } },
      { src: { en: "/images/data/tariffs-f2-en.webp", es: "/images/data/tariffs-f2-es.webp" },
        alt: { en: "Average electricity price by CFE tariff, summer and rest of the year, against the estimated unsubsidised tariff", es: "Precio promedio de la luz por tarifa de la CFE, verano y resto del año, contra la tarifa estimada sin subsidio" } },
      { src: { en: "/images/data/tariffs-f3-en.webp", es: "/images/data/tariffs-f3-es.webp" },
        alt: { en: "Years to recover a four-panel system by CFE tariff, at today's tariff and with no subsidy", es: "Años para recuperar un sistema de cuatro paneles por tarifa de la CFE, con la tarifa actual y sin subsidio" } },
      { src: { en: "/images/data/tariffs-f4-en.webp", es: "/images/data/tariffs-f4-es.webp" },
        alt: { en: "Homes by years to recover the investment in panels, current tariffs and estimated unsubsidised tariff", es: "Hogares según los años para recuperar la inversión en paneles, tarifas actuales y tarifa estimada sin subsidio" } },
      { src: { en: "/images/data/tariffs-f5-en.webp", es: "/images/data/tariffs-f5-es.webp" },
        alt: { en: "Share of the estimated subsidy received by each income decile", es: "Reparto del subsidio estimado por decil de ingreso" } },
      { src: { en: "/images/data/tariffs-f6-en.webp", es: "/images/data/tariffs-f6-es.webp" },
        alt: { en: "Estimated subsidy as a share of household income by income decile", es: "Subsidio estimado como porcentaje del ingreso del hogar por decil de ingreso" } },
    ],
    code: `${REPO}/08-mexico-solar-tariffs`,
    sources: "Comisión Federal de Electricidad (CFE), tarifas 2026 y estadística Usuarios y Consumos por Municipio. Comisión Nacional de Energía (CNE), Tarifas Finales de Suministro Básico, septiembre de 2026. INEGI, ENIGH 2024, Censo de Población y Vivienda 2020 y Encuesta Intercensal 2025. Global Solar Atlas (Banco Mundial). Precios publicados por instaladoras mexicanas.",
  },
  {
    slug: "mexico-temperature-rainfall",
    date: "2026-11",
    title: {
      en: "Is Mexico really a hot country?",
      es: "¿De verdad México es un país caluroso?",
    },
    summary: {
      en: "Referees often ask why temperature in Mexico is worth studying if the country is so hot. Three maps of its 1991 to 2020 climate show how uneven it is, with cities of the world for comparison.",
      es: "Los revisores suelen preguntar por qué estudiar la temperatura en México si es un país tan caluroso. Tres mapas de su clima de 1991 a 2020 muestran qué tan disparejo es, con ciudades del mundo como comparación.",
    },
    body: {
      en: [
        "Referees often ask me what the international relevance is of studying the effects of temperature and climate change in Mexico when it is such a hot country (aka external validity).",
        "These maps are my answer. Mexico is not the hot desert Hollywood shows us. Some 28% of the territory averages below 18 °C and only 21% above 24 °C. Height above sea level explains 81% of the differences in temperature across the country, and half of the territory lies above 1,000 metres.",
        "The distribution of rainfall is also quite uneven. In an average year, 14% of the territory gets less than 250 millimetres (about 10 inches) and another 14% gets more than 1,500. The wettest quarter of the country receives 51% of all the rain. The driest half receives 23%.",
        "The third map shows both at once. In a single country there are 50,000 km² (about 1.2 times the size of Switzerland) with temperature and precipitation similar to those of Phoenix, 26,000 to those of Paris, and 65,000 to those of Hong Kong (within 1.5 °C and 20% of the rainfall).",
        "The data are ERA5-Land, a reanalysis that combines measurements with a climate model, at about 11 km of detail. They are not direct station readings. The two-variable map follows an idea by Milos Popovic for the Iberian peninsula.",
      ],
      es: [
        "Los revisores de mis artículos suelen preguntarme cuál es la relevancia internacional de estudiar los efectos de la temperatura y el cambio climático en México cuando es un país tan caluroso. Este mapa es mi respuesta. México no es el desierto caliente que Hollywood nos muestra.",
        "La distribución de precipitación también es bastante dispareja. Este mapa muestra la de un año promedio: 14% del territorio recibe menos de 250 milímetros y otro 14% recibe más de 1,500. La cuarta parte más lluviosa del país recibe 51% de toda la lluvia. La mitad más seca, 23%.",
        "Aquí cada color combina temperatura y lluvia, y el recuadro ubica ciudades del mundo con los mismos datos. En un solo país hay 50,000 km² con el promedio anual de Phoenix, 26,000 con el de París y 65,000 con el de Hong Kong (a menos de 1.5 °C y 20% de lluvia).",
        "Los datos son un reanálisis (ERA5-Land), no lecturas de estaciones, y en un lugar concreto pueden diferir de ellas. El mapa combinado sigue una idea de Milos Popovic para la península ibérica.",
      ],
    },
    figures: [
      { src: { en: "/images/data/climate-f1-en.webp", es: "/images/data/climate-f1-es.webp" },
        alt: { en: "Map of the average daily temperature of the year in Mexico, 1991 to 2020", es: "Mapa de la temperatura promedio diaria del año en México, 1991 a 2020" } },
      { src: { en: "/images/data/climate-f2-en.webp", es: "/images/data/climate-f2-es.webp" },
        alt: { en: "Map of the rain of an average year in Mexico, 1991 to 2020", es: "Mapa de la lluvia de un año promedio en México, 1991 a 2020" } },
      { src: { en: "/images/data/climate-f3-en.webp", es: "/images/data/climate-f3-es.webp" },
        alt: { en: "Map of temperature and rainfall in Mexico at once, with cities of the world for comparison", es: "Mapa de temperatura y lluvia de México a la vez, con ciudades del mundo como comparación" } },
    ],
    code: `${REPO}/07-mexico-temperature-precipitation`,
    sources: "ERA5-Land, Servicio de Cambio Climático de Copernicus (promedios 1991-2020). Relieve: Terrain Tiles (Mapzen, datos abiertos en AWS). Límite nacional: GADM 4.1.",
  },
  {
    slug: "mexico-fiscal-profiles",
    date: "2026-10",
    title: {
      en: "Who pays and who receives in Mexico, by age?",
      es: "¿Quién paga y quién recibe en México, según la edad?",
    },
    summary: {
      en: "Mexicans pay more in contributions than they receive from the government only between ages 23 and 59. A simple illustrative exercise shows why births matter so much for public finances.",
      es: "Solo entre los 23 y los 59 años los mexicanos pagan más contribuciones de lo que reciben del gobierno. Un ejercicio ilustrativo muestra por qué los nacimientos pesan tanto en las finanzas públicas.",
    },
    body: {
      en: [
        "How much does an average person in Mexico pay in contributions, and how much does that person receive from the government, at each age? I calculated it with the 2024 household income and spending survey (ENIGH) and the public accounts. Only between ages 23 and 59 do people pay more than they receive. In pesos of August 2026, the balance peaks at 46,722 pesos a year at age 35 (about US$2,740) and falls to minus 109,796 pesos at age 70 (about US$6,440).",
        "The number of people at each age matters more for the budget. Those aged 23 to 59 put in a net 2.3 trillion pesos a year (US$137 billion). The young and the old receive 2.8 trillion (US$165 billion).",
        "What would happen to these figures if fertility stayed at 1.2 or 1.46 children per woman until 2075? In a simple illustrative exercise, the gap between what people pay and what they receive would go from 1.4% of GDP today to between 7.6% and 9.2%. While this is not a precise forecast, it shows why births matter so much for public finances.",
        "The last chart follows the deficit per person in both scenarios. With fewer children it would be lower until 2056, with less school to pay for. From 2048 workers would be missing, and by 2075 it would reach 22,502 pesos against 18,998 (about US$1,320 against US$1,110).",
        "Note that this exercise does not identify the government deficit per se, because taxes paid by companies and spending that reaches no particular person are left out.",
      ],
      es: [
        "Calculé cuánto paga en contribuciones y cuánto recibe del gobierno una persona promedio en México a cada edad, con la ENIGH 2024 y las cuentas públicas. Solo entre los 23 y los 59 años se paga más de lo que se recibe. A los 70 el saldo es de −109,796 pesos al año.",
        "Podemos también ver qué sucede cuando consideramos el número de personas en cada rango de edad, lo cual es más relevante para cuestiones de presupuesto. Quienes tienen de 23 a 59 años aportan 2.3 billones de pesos netos al año. Los más jóvenes y los mayores reciben 2.8 billones.",
        "Podemos preguntarnos qué sucedería con estas figuras si la fecundidad se queda en 1.2 o 1.46 hijos por mujer hasta 2075. Con este simple ejercicio ilustrativo podemos observar cómo el déficit total pasaría de 1.4% del PIB a entre 7.6% y 9.2%.",
        "La gráfica sigue el déficit por persona en ambos escenarios. Con menos hijos sería menor hasta 2056, con menos escuela que pagar. Desde 2048 faltarían trabajadores y en 2075 llegaría a 22,502 pesos contra 18,998.",
        "El déficit de estas figuras no es el del gobierno, porque faltan los impuestos de las empresas y el gasto que no llega a una persona en particular.",
      ],
    },
    figures: [
      { src: { en: "/images/data/fiscal-f1-en.webp", es: "/images/data/fiscal-f1-es.webp" },
        alt: { en: "Contributions paid and transfers received per person by age, Mexico 2024", es: "Contribuciones pagadas y transferencias recibidas por persona a cada edad, México 2024" } },
      { src: { en: "/images/data/fiscal-f2-en.webp", es: "/images/data/fiscal-f2-es.webp" },
        alt: { en: "Contributions paid and transfers received in total by age, Mexico 2024", es: "Contribuciones pagadas y transferencias recibidas en total por edad, México 2024" } },
      { src: { en: "/images/data/fiscal-f3-en.webp", es: "/images/data/fiscal-f3-es.webp" },
        alt: { en: "Contributions and transfers by age in 2075 with 1.2 and 1.46 children per woman", es: "Contribuciones y transferencias por edad en 2075 con 1.2 y 1.46 hijos por mujer" } },
      { src: { en: "/images/data/fiscal-f4-en.webp", es: "/images/data/fiscal-f4-es.webp" },
        alt: { en: "Average deficit per person, 2025 to 2075, with 1.2 and 1.46 children per woman", es: "Déficit promedio por persona, 2025 a 2075, con 1.2 y 1.46 hijos por mujer" } },
    ],
    code: `${REPO}/01-mexico-fiscal-profiles`,
    sources: "INEGI, ENIGH 2024, Encuesta Intercensal 2025 y Estadística de Nacimientos Registrados 2025. CONAPO, Proyecciones de la población 2020-2070. SHCP, SAT, Cuenta Pública y SEP. FRED.",
  },
  {
    slug: "solar-panels",
    date: "2026-09",
    title: {
      en: "Who has solar panels in Mexico?",
      es: "¿Quién tiene paneles solares en México?",
    },
    summary: {
      en: "Mexican homes with solar panels nearly doubled between 2020 and 2025. Panels cluster at the top of the income distribution and in homes with air conditioning.",
      es: "Los hogares mexicanos con paneles solares casi se duplicaron entre 2020 y 2025. Los paneles se concentran en los hogares de más ingreso y en los que tienen aire acondicionado.",
    },
    body: {
      en: [
        "Mexico's 2025 Intercensal Survey (INEGI) carries a figure that went almost unnoticed. The share of Mexican homes with solar panels nearly doubled in five years, from 0.81% to 1.53%.",
        "The map shows two solar Mexicos. In the mountains, panels stand in for a grid that never arrived. In the cities they cluster in Monterrey, Durango, Zapopan and Mérida, far more than in Mexico City.",
        "The 2020 census microdata show who has them. The richest 10% of urban households were 6 times as likely to have a panel as the poorest 10%. At the same income, homes with air conditioning were 3 to 7 times as likely.",
        "That creates a paradox for CFE, the state utility. 99 in 100 households pay a subsidised electricity rate, and only the heaviest users pay the full tariff (DAC). That is exactly where panels are going up. In municipalities where the most households paid DAC, there are 2.6 times as many panels today as where almost nobody paid it. Each of those households is revenue that no longer goes into maintaining the grid, and with panels and a battery, a blackout becomes someone else's problem.",
      ],
      es: [
        "La Encuesta Intercensal 2025 de INEGI trae un dato que pasó casi inadvertido. Los hogares mexicanos con paneles solares casi se duplicaron en cinco años, de 0.81% a 1.53%.",
        "El mapa muestra dos Méxicos solares. En la sierra, los paneles sustituyen a una red que no llega. En las ciudades, se concentran en Monterrey, Durango, Zapopan y Mérida, mucho más que en la Ciudad de México.",
        "Con los microdatos del censo 2020 se puede ver quién los tiene. El 10% de hogares urbanos con más ingreso tenía panel 6 veces más que el 10% con menos, y con el mismo ingreso, los hogares con aire acondicionado lo tienen entre 3 y 7 veces más.",
        "Eso abre una paradoja para CFE. 99 de cada 100 hogares pagan la luz con subsidio, y solo los que más consumen pagan la tarifa completa (DAC). Justo ahí se están poniendo paneles. En los municipios donde más hogares pagaban DAC, hoy hay 2.6 veces más paneles que donde casi nadie la pagaba. Cada uno de esos hogares es dinero que deja de entrar para mantener la red, y con panel y batería el apagón se vuelve problema de otros.",
      ],
    },
    figures: [
      { src: { en: "/images/data/solar-f1_map_2025-en.webp", es: "/images/data/solar-f1_map_2025-es.webp" },
        alt: { en: "Map of the share of homes with a solar panel by municipality, 2025", es: "Mapa del porcentaje de viviendas con panel solar por municipio, 2025" } },
      { src: { en: "/images/data/solar-f2_deciles_2020-en.webp", es: "/images/data/solar-f2_deciles_2020-es.webp" },
        alt: { en: "Share of homes with a solar panel by income decile, cities and rural areas, 2020", es: "Viviendas con panel solar por decil de ingreso, ciudades y campo, 2020" } },
      { src: { en: "/images/data/solar-f3_ac_2020-en.webp", es: "/images/data/solar-f3_ac_2020-es.webp" },
        alt: { en: "Urban homes with a solar panel by income decile, with and without air conditioning, 2020", es: "Viviendas urbanas con panel solar por decil, con y sin aire acondicionado, 2020" } },
      { src: { en: "/images/data/solar-f4_concentration_2020-en.webp", es: "/images/data/solar-f4_concentration_2020-es.webp" },
        alt: { en: "Concentration curves of solar panels by income, 2020", es: "Curvas de concentración de paneles solares por ingreso, 2020" } },
    ],
    code: `${REPO}/06-mexico-solar-income`,
    sources: "INEGI, Encuesta Intercensal 2025 y Censo de Población y Vivienda 2020 (cuestionario ampliado). CFE. WorldPop 2025.",
  },
  {
    slug: "mexico-gdp",
    date: "2026-09",
    title: {
      en: "Where is Mexico's GDP produced?",
      es: "¿Dónde se produce el PIB de México?",
    },
    summary: {
      en: "Half of Mexico's GDP is produced in a strip 250 km wide, but per person the centre stops standing out and output falls from north to south.",
      es: "La mitad del PIB de México se produce en una franja de 250 km, pero por persona el centro deja de destacar y el PIB disminuye de norte a sur.",
    },
    body: {
      en: [
        "Half of Mexico's GDP is produced in a strip 250 km wide from north to south, between 18.5° and 20.75° north. It runs from Guadalajara to Veracruz through Mexico City. From east to west, half fits in 340 km, between Mexico City and León, Guanajuato.",
        "To see it, I added up the whole country's GDP by latitude and by longitude, using estimates of GDP in cells of about 28 km for 2021. The total is 34.2 trillion pesos of August 2026 (2.0 trillion dollars).",
        "Half of the population also lives in that strip. If we divide each strip's GDP by the people who live in it, the centre stops standing out and GDP per person falls from north to south. North of the Tropic of Cancer lie 48% of the territory, 21% of the population and 29% of GDP, so each person there produces on average 1.5 times as much as one in the south. From east to west, the oil region of Campeche stands out.",
        "Place by place, output per person varies a lot. Half of Mexicans live in places that generate 30% of GDP, and the 10% who live where the most is produced generate 22%. There, GDP per person exceeds 433,000 pesos a year (25,400 dollars), against less than 123,000 pesos (7,200 dollars) in the bottom 10%. This is inequality between places, not between people, and it probably falls short, because within each state the source spreads GDP mostly by population.",
      ],
      es: [
        "La mitad del PIB de México se produce en una franja de 250 km de norte a sur, entre los 18.5° y los 20.75° de latitud norte. Va de Guadalajara a Veracruz y pasa por la Ciudad de México. De este a oeste, la mitad cabe en 340 km, entre la Ciudad de México y León, Guanajuato.",
        "Para verlo sumé el PIB de todo el país por latitud y por longitud, con estimaciones del PIB en celdas de unos 28 km para 2021. En total son 34.2 billones de pesos de agosto de 2026 (2.0 billones de dólares).",
        "En esa misma franja vive también la mitad de la población. Si dividimos el PIB de cada franja entre la gente que vive en ella, el centro deja de destacar y el PIB por persona disminuye de norte a sur. Al norte del Trópico de Cáncer está el 48% del territorio, el 21% de la población y el 29% del PIB, así que cada persona produce en promedio 1.5 veces lo que una del sur. De este a oeste, destaca la zona petrolera de Campeche.",
        "Lugar por lugar, lo que se produce por persona cambia mucho. La mitad de los mexicanos vive en lugares que generan el 30% del PIB, y el 10% que vive donde más se produce genera el 22%. En esos lugares el PIB por persona pasa de 433,000 pesos al año (25,400 dólares), contra menos de 123,000 pesos (7,200 dólares) en el 10% de más abajo. Es desigualdad entre lugares, no entre personas, y probablemente se queda corta, porque dentro de cada estado la fuente reparte el PIB sobre todo según la población.",
      ],
    },
    figures: [
      { src: { en: "/images/data/gdp-f1-en.webp", es: "/images/data/gdp-f1-es.webp" },
        alt: { en: "Mexico's GDP folded onto latitude and longitude, 2021", es: "PIB de México sumado por latitud y longitud, 2021" } },
      { src: { en: "/images/data/gdp-per-person-en.webp", es: "/images/data/gdp-per-person-es.webp" },
        alt: { en: "GDP per person by band of latitude and longitude, 2021", es: "PIB por persona por franja de latitud y longitud, 2021" } },
      { src: { en: "/images/data/gdp-f2-en.webp", es: "/images/data/gdp-f2-es.webp" },
        alt: { en: "Lorenz curve of GDP between places, 2021", es: "Curva de Lorenz del PIB entre lugares, 2021" } },
    ],
    code: `${REPO}/04-mexico-gdp-marginals`,
    sources: "Rossi-Hansberg y Zhang (2025), NBER WP 33458, versión 2, 2021. INEGI, PIB e INPC. WorldPop 2025. FRED.",
  },
];
