import type { DayContent } from '../types/calendar';

/**
 * Los 25 días del calendario de Adviento para Rocío (1 al 25 de diciembre).
 *
 * Distribución:
 * - 10 cartas y recuerdos ('letter') con espacio para fotos en /public/photos/dia-XX.jpg
 * - 8 vales canjeables ('voucher') con mensaje listo para WhatsApp
 * - 7 canciones de Morat ('song') con reproductor de Spotify y enlace a YouTube
 */
export const adventDays: DayContent[] = [
  {
    day: 1,
    title: 'Empieza diciembre',
    teaser: 'El primer sobre del mes, para abrir despacio.',
    type: 'letter',
    message:
      'Hola, Rocío. Quería que este diciembre empezara con algo hecho solo para ti, sin envoltorios caros ni prisas. Desde hoy hasta Navidad tienes un sobre nuevo cada mañana: algunas veces será una carta corta, otras una canción de Morat que me recuerda a ti y otras un vale que puedes reclamarme cuando te dé la gana.\n\nNo hace falta que los abras corriendo antes de salir de casa; guárdalos para el café, para el metro o para la noche. Solo quería que supieras desde el día uno lo mucho que me gusta compartir este mes contigo.',
    photo: {
      src: '/photos/dia-01.jpg',
      caption: 'Para estrenar diciembre con una de nuestras fotos favoritas.',
      date: '1 de diciembre',
    },
  },
  {
    day: 2,
    title: 'La que siempre tarareo',
    teaser: 'Una canción de Morat para poner de camino a cualquier sitio.',
    type: 'song',
    message:
      'Hoy no hay carta larga, solo música. Ponte los cascos o ponla bajito mientras haces cosas por casa.',
    song: {
      title: 'Aprender A Quererte',
      artist: 'Morat',
      spotifyTrackId: '3zNcn4BaVfKORyx3uDfruW',
      youtubeUrl:
        'https://www.youtube.com/results?search_query=Morat+Aprender+A+Quererte',
      note: 'Me gusta esta canción porque no habla de querer a alguien de golpe en una película, sino de ir aprendiendo a hacerlo bien en los detalles de cada día. Y contigo aprender eso es lo más fácil del mundo.',
    },
  },
  {
    day: 3,
    title: 'Mañana sin alarma',
    teaser: 'Un vale para no salir de debajo del nórdico.',
    type: 'voucher',
    message:
      'El primer vale del calendario. Guárdalo para un sábado perezoso o para cualquier mañana en la que el frío invite a quedarse media hora más.',
    voucher: {
      badge: 'Vale nº 1 · Mañanas',
      detail:
        'Desayuno completo en la cama: café o té recién hecho, tostadas a tu gusto y cero prisa por levantarse.',
      validity: 'Válido cualquier mañana que tú elijas',
      whatsappText:
        'Oye, que acabo de abrir el día 3 del calendario y me pido el desayuno en la cama. Ve preparando el café ☕',
    },
  },
  {
    day: 4,
    title: 'Lo que haces sin darte cuenta',
    teaser: 'Pequeñas manías tuyas que me hacen sonreír.',
    type: 'letter',
    message:
      'A veces me quedo mirándote cuando estás concentrada en algo (buscando una canción, doblando una bufanda o contando una anécdota que te hace gracia antes siquiera de terminarla) y pienso en la suerte que tengo.\n\nMe encanta cómo cambias el ánimo de una habitación solo con entrar y soltar cualquier comentario tuyo. No hace falta que hagamos un plan enorme para que el día merezca la pena; me basta con ese rato tonto hablando de cualquier cosa.',
    photo: {
      src: '/photos/dia-04.jpg',
      caption: 'Aquí podrías estar riéndote de cualquier tontería nuestra.',
      date: '4 de diciembre',
    },
  },
  {
    day: 5,
    title: 'Para cantar en el coche',
    teaser: 'Sube un poco el volumen antes de darle al play.',
    type: 'song',
    message:
      'Esta va directa a nuestra banda sonora. Si suena hoy y no estoy al lado, prométeme que cantas el estribillo igual.',
    song: {
      title: 'Cuando Nadie Ve',
      artist: 'Morat',
      spotifyTrackId: '71iAechwVKGu26pahzFL0k',
      youtubeUrl:
        'https://www.youtube.com/results?search_query=Morat+Cuando+Nadie+Ve',
      note: 'Es imposible escuchar los primeros segundos sin acordarme de ti. Tiene esa energía de mirarnos en mitad de un sitio lleno de gente y saber exactamente lo que está pensando el otro.',
    },
  },
  {
    day: 6,
    title: 'El mando es todo tuyo',
    teaser: 'Cero debates de veinte minutos buscando qué ver.',
    type: 'voucher',
    message:
      'Hoy toca vale de sofá. Tú mandas en la tele, yo me encargo del avituallamiento.',
    voucher: {
      badge: 'Vale nº 2 · Cine en casa',
      detail:
        'Maratón de pelis o serie elegida 100 % por ti, sin quejas ni negociaciones, con palomitas y manta garantizadas.',
      validity: 'Sin fecha de caducidad',
      whatsappText:
        'Canjeo el vale del día 6: hoy el mando es mío y toca sesión de sofá y pelis. Trae palomitas 🍿',
    },
  },
  {
    day: 7,
    title: 'De cuando no podíamos parar de reír',
    teaser: 'Un recuerdo que sigue funcionando como refugio.',
    type: 'letter',
    message:
      'Si me preguntas qué es lo que más valoro de nosotros, probablemente te diga que es la facilidad con la que convertimos un día normal y corriente en una risa que nos dura horas.\n\nMe gusta saber que, pase lo que pase en la universidad o en la semana, al final del día tengo a alguien con quien bajar la guardia y reírme hasta que duela la cara.',
    photo: {
      src: '/photos/dia-07.jpg',
      caption: 'Uno de esos ratos que repetiría exactamente igual.',
      date: '7 de diciembre',
    },
  },
  {
    day: 8,
    title: 'Planear contigo',
    teaser: 'Otra de Morat para mirar un poco hacia delante.',
    type: 'song',
    message:
      'Una canción para hoy, con ganas de seguir sumando sitios y tardes contigo.',
    song: {
      title: 'A Dónde Vamos',
      artist: 'Morat',
      spotifyTrackId: '21t07fSxEHAjazqclabTEJ',
      youtubeUrl:
        'https://www.youtube.com/results?search_query=Morat+A+Donde+Vamos',
      note: 'Cada vez que la escucho pienso en lo bien que se siente no tener miedo a lo que venga después, porque sé que mientras vayamos juntos cualquier plan acaba saliendo bien.',
    },
  },
  {
    day: 9,
    title: 'Modo avión activado',
    teaser: 'Media hora de desconexión real, sin pantallas.',
    type: 'voucher',
    message:
      'Para ese día en el que llegues con los hombros cargados y cero ganas de hablar con nadie más.',
    voucher: {
      badge: 'Vale nº 3 · Relax',
      detail:
        'Masaje de espalda y cuello de mínimo 30 minutos con el móvil en otra habitación y música tranquila de fondo.',
      validity: 'Canjeable cualquier noche de la semana',
      whatsappText:
        'Necesito cobrar el vale del día 9 urgente: masaje sin mirar el móvil. Hoy me lo he ganado 💆‍♀️',
    },
  },
  {
    day: 10,
    title: 'Tardes de invierno',
    teaser: 'Sobre el frío fuera y la calma dentro.',
    type: 'letter',
    message:
      'Diciembre siempre pasa demasiado rápido si no te paras a mirarlo. Me gusta este mes porque anochece pronto y nos da la excusa perfecta para quedarnos cerca, con las manos frías buscando abrigo y una taza caliente entre los dos.\n\nGracias por hacer que incluso los lunes grises de invierno tengan algo bueno esperándome al final.',
    photo: {
      src: '/photos/dia-10.jpg',
      caption: 'Nuestro mejor plan contra el frío.',
      date: '10 de diciembre',
    },
  },
  {
    day: 11,
    title: 'Complicidad en voz baja',
    teaser: 'Morat y Sebastián Yatra para mitad de mes.',
    type: 'song',
    message:
      'Un respiro musical a mitad de semana. Dale al play y léeme la nota.',
    song: {
      title: 'Bajo La Mesa',
      artist: 'Morat, Sebastián Yatra',
      spotifyTrackId: '7BEPdOI0neT6p7PnLViqmH',
      youtubeUrl:
        'https://www.youtube.com/results?search_query=Morat+Sebasti%C3%A1n+Yatra+Bajo+La+Mesa',
      note: 'Me hace gracia lo mucho que me recuerda a esos momentos en cenas o reuniones en los que nos buscamos la mano por debajo de la mesa solo para confirmar que estamos ahí.',
    },
  },
  {
    day: 12,
    title: 'Restaurante en casa',
    teaser: 'Tú eliges el menú, yo paso por el súper y friego.',
    type: 'voucher',
    message:
      'Ya estamos casi en el ecuador del calendario. Hoy te toca elegir qué cenamos.',
    voucher: {
      badge: 'Vale nº 4 · Cocina',
      detail:
        'Cena casera a la carta: tú decides el plato y el postre, yo compro los ingredientes, cocino y dejo la cocina recogida.',
      validity: 'Avisa con un día de margen para hacer la compra',
      whatsappText:
        'Hola chef, canjeo el vale del día 12. Vete apuntando mi menú para la cena casera 🍝',
    },
  },
  {
    day: 13,
    title: 'Lo que admiro de ti',
    teaser: 'Un recordatorio por si esta semana te has exigido de más.',
    type: 'letter',
    message:
      'A veces vas tan rápido intentando llegar a todo que se te olvida ver lo bien que lo haces. Yo lo veo todos los días: veo la paciencia que pones en lo que te importa, el cariño con el que cuidas a tu gente y la forma tan tuya que tienes de sacar fuerzas cuando algo se tuerce.\n\nOjalá pudieras verte un ratito con mis ojos. Estoy muy orgulloso de ti, Rocío.',
    photo: {
      src: '/photos/dia-13.jpg',
      caption: 'Para que no se te olvide lo increíble que eres.',
      date: '13 de diciembre',
    },
  },
  {
    day: 14,
    title: 'La que se queda en la cabeza',
    teaser: 'Un clásico de Morat que nunca sobra.',
    type: 'song',
    message:
      'Si hoy te cuesta arrancar el día, esta suele arreglar bastante el humor.',
    song: {
      title: 'No Se Va',
      artist: 'Morat',
      spotifyTrackId: '4khWEpnaijN0G1x019Uzdr',
      youtubeUrl:
        'https://www.youtube.com/results?search_query=Morat+No+Se+Va',
      note: 'Me pasa literal lo que dice el título: podemos estar separados unas horas y cualquier tontería que veo por la calle me hace pensar en contártela. No te me vas de la cabeza ni queriendo.',
    },
  },
  {
    day: 15,
    title: 'Escapada sin mapa',
    teaser: 'Un paseo sorpresa con merienda incluida.',
    type: 'voucher',
    message:
      'Para cambiar de aire sin tener que pensar ni organizar nada. Solo ponte abrigo y ven conmigo.',
    voucher: {
      badge: 'Vale nº 5 · Escapada',
      detail:
        'Paseo o escapada sorpresa de tarde elegida por mí, con parada obligatoria para merendar algo rico.',
      validity: 'Válido cualquier fin de semana o festivo',
      whatsappText:
        'Me apetece usar el vale del día 15: llévame de paseo sorpresa y merienda cuando quieras 🧣',
    },
  },
  {
    day: 16,
    title: 'Un día cualquiera que salió redondo',
    teaser: 'Esos planes improvisados que acaban siendo los mejores.',
    type: 'letter',
    message:
      'Me doy cuenta de que mis recuerdos favoritos contigo casi nunca son los días que planeamos con semanas de antelación. Suelen ser un paseo sin rumbo, una cena improvisada porque no había nada en la nevera o una conversación a medianoche que se alargó más de la cuenta.\n\nContigo lo improvisado siempre sale mejor que lo planeado.',
    photo: {
      src: '/photos/dia-16.jpg',
      caption: 'Sin grandes planes, pero justo donde quería estar.',
      date: '16 de diciembre',
    },
  },
  {
    day: 17,
    title: 'Para escuchar despacito',
    teaser: 'Beret y Morat para una noche tranquila.',
    type: 'song',
    message:
      'Hoy bajamos un poco las revoluciones con una de las colaboraciones más bonitas que tienen.',
    song: {
      title: 'Porfa no te vayas',
      artist: 'Beret, Morat',
      spotifyTrackId: '2XA5q5FBwqrlkGBzzOOVeK',
      youtubeUrl:
        'https://www.youtube.com/results?search_query=Beret+Morat+Porfa+no+te+vayas',
      note: 'Es de esas canciones que suenan mejor por la noche, con poca luz. Me recuerda a esa sensación de estar tan a gusto contigo que no quieres que se acabe el día.',
    },
  },
  {
    day: 18,
    title: 'Tarde de manta y chocolate',
    teaser: 'Prohibido hablar de clases, apuntes o pendientes.',
    type: 'voucher',
    message:
      'A una semana de Navidad, cuando todo el mundo va corriendo, nosotros paramos.',
    voucher: {
      badge: 'Vale nº 6 · Calma',
      detail:
        'Tarde entera de sofá, manta, chocolate caliente (o tu bebida favorita) y cero obligaciones.',
      validity: 'Para usar antes o después de Navidad',
      whatsappText:
        'Pido el vale del día 18: tarde de manta, chocolate caliente y cero prisas ☕🍫',
    },
  },
  {
    day: 19,
    title: 'Volver a casa',
    teaser: 'Una nota corta sobre lo que significas para mí.',
    type: 'letter',
    message:
      'Hay personas con las que tienes que hacer esfuerzo para encajar y personas con las que simplemente respiras hondo y sientes que ya estás en casa. Tú eres eso para mí, Rocío.\n\nDa igual lo largo que haya sido el día: cuando te veo aparecer o me llega un mensaje tuyo, todo baja de volumen y vuelve a su sitio.',
    photo: {
      src: '/photos/dia-19.jpg',
      caption: 'Mi sitio favorito no es un lugar, eres tú.',
      date: '19 de diciembre',
    },
  },
  {
    day: 20,
    title: 'Comodín de día agotador',
    teaser: 'Hoy no cocinas, no recoges y no decides nada.',
    type: 'voucher',
    message:
      'Guarda este comodín como oro en paño para la primera vez que llegues sin energía.',
    voucher: {
      badge: 'Vale nº 7 · Comodín',
      detail:
        'Día libre de tareas domésticas: yo me encargo de la cena, de recoger y de prepararte todo para que solo descanses.',
      validity: 'Uso inmediato en cuanto digas "hoy no puedo más"',
      whatsappText:
        'Activo el comodín del día 20: hoy no cocino ni recojo nada. ¡Te toca relevo! 🫶',
    },
  },
  {
    day: 21,
    title: 'La última canción del calendario',
    teaser: 'Un himno de Morat para entrar en la recta final.',
    type: 'song',
    message:
      'Llegamos a la última canción de este Adviento, y tenía que ser una de las grandes.',
    song: {
      title: 'Besos En Guerra',
      artist: 'Morat, Juanes',
      spotifyTrackId: '1mlGScrDQqHqmhdIqE8MmA',
      youtubeUrl:
        'https://www.youtube.com/results?search_query=Morat+Juanes+Besos+En+Guerra',
      note: 'Porque es imposible no cantarla a pleno pulmón y porque resume bien lo que me encanta de compartir música contigo: hasta las canciones más intensas se vuelven nuestras cuando las cantamos juntos.',
    },
  },
  {
    day: 22,
    title: 'Mirando atrás este año',
    teaser: 'Faltan tres días para Navidad y toca hacer balance.',
    type: 'letter',
    message:
      'Cuando pienso en todo lo que ha pasado este año, entre lo bueno, lo caótico y lo que ni nos esperábamos, hay una constante que lo mejora todo: haberlo vivido a tu lado.\n\nGracias por estar en los días fáciles y, sobre todo, por quedarte y darme la mano en los que no lo fueron tanto.',
    photo: {
      src: '/photos/dia-22.jpg',
      caption: 'Lo mejor de este año ha sido compartirlo contigo.',
      date: '22 de diciembre',
    },
  },
  {
    day: 23,
    title: 'Cita bajo las luces',
    teaser: 'El último vale del calendario, para despedir diciembre.',
    type: 'voucher',
    message:
      'Antes de que acaben las fiestas o cuando nos apetezca arreglarnos un poco, nos debemos una cita solo para los dos.',
    voucher: {
      badge: 'Vale nº 8 · Cita',
      detail:
        'Noche de cita completa: paseo viendo las luces y cena donde tú elijas, invita la casa.',
      validity: 'Para estrenar antes o después de Año Nuevo',
      whatsappText:
        'Canjeo el último vale del calendario (día 23): nos vamos de cita a cenar y pasear ✨',
    },
  },
  {
    day: 24,
    title: 'Nochebuena pensando en ti',
    teaser: 'Dos ciudades distintas, pero el mismo brindis.',
    type: 'letter',
    message:
      'Llegamos a Nochebuena. Aunque hoy nos toque pasar la noche cada uno con su familia y en ciudades distintas, entre cenas, sobremesas y mensajes que se acumulan quería reservarte este rinconcito tranquilo solo para nosotros dos.\n\nOjalá esta noche te rías muchísimo, comas demasiado rico y disfrutes a los tuyos al máximo. Yo voy a estar pensando en ti toda la noche, guardándote un abrazo enorme para en cuanto nos volvamos a ver.\n\nFeliz Nochebuena, Rocío.',
    photo: {
      src: '/photos/dia-24.jpg',
      caption: 'Feliz Nochebuena. Brindo por ti desde aquí.',
      date: '24 de diciembre',
    },
  },
  {
    day: 25,
    title: 'Feliz Navidad, Rocío',
    teaser: 'El último sobre del calendario.',
    type: 'letter',
    message:
      '¡Feliz Navidad, amor!\n\nSi has llegado hasta aquí, ya has abierto los veinticinco sobres. Este calendario era solo una excusa para recordarte cada día de diciembre algo que en realidad pienso todo el año: que eres la persona con la que quiero seguir coleccionando cafés, viajes, canciones de Morat y tardes de manta.\n\nEl calendario se termina hoy, pero los vales siguen abiertos y las ganas de hacerte feliz no caducan el 25 de diciembre. Gracias por ser tú y por dejarme quererte así.\n\nTe quiero muchísimo.',
    photo: {
      src: '/photos/dia-25.jpg',
      caption: 'Feliz Navidad, Rocío. Por muchos diciembres más juntos.',
      date: '25 de diciembre',
    },
  },
];
