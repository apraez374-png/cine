// Movies Data - AHORA CON MÁS DETALLES PARA LAS 40 PELÍCULAS
const movies = [
    // Películas 1-3 ya estaban completas
    {
        id: 1, title: "The Emoji Movie", year: 2017, genre: "Animation", rating: 4.0, 
        image: "https://i.pinimg.com/736x/48/0e/03/480e03596c3668f57ac112548c3ba060.jpg", quality: "4K", isNew: false,
        description: "Gene, un emoji con múltiples expresiones, se embarca en un viaje para convertirse en un emoji 'normal'.",
        trailerUrl: "https://www.youtube.com/embed/r8pxHgy_7_A",
        sceneExplanation: "En el universo de la película, cada emoji tiene un único propósito. El protagonista es considerado una 'falla' porque puede expresar múltiples emociones, lo que inicia su aventura de autoaceptación."
    },
    {
        id: 2, title: "Inception", year: 2010, genre: "Sci-Fi", rating: 4.8, 
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: false,
        description: "Un ladrón que roba secretos corporativos a través de los sueños, recibe la tarea inversa: plantar una idea en la mente de un objetivo.",
        trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0",
        sceneExplanation: "La regla clave de la película es que el tiempo se mueve más lento en cada nivel de sueño. Minutos en el mundo real pueden ser horas en el primer nivel y años en niveles más profundos. El 'limbo' es un espacio de sueño compartido y peligroso donde el tiempo es casi infinito."
    },
    {
        id: 3, title: "Interstellar", year: 2014, genre: "Sci-Fi", rating: 4.7, 
        image: "https://occ-0-8407-2218.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnm00/AAAABX1GE_81TVyWadhxe1mRoHwHbu-k4-niKIcCPL3MDPgdSBfNsSxNF1HqtOZDu5czYMzMY_Z2a7S08C1RGwI_CX0z-MAR-a1dVdHz.jpg?r=835", quality: "4K", isNew: false,
        description: "Un equipo de exploradores viaja a través de un agujero de gusano en un intento por asegurar la supervivencia de la humanidad.",
        trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E",
        sceneExplanation: "Por la 'dilatación del tiempo gravitacional', el tiempo pasa mucho más lento cerca de objetos muy masivos, como un agujero negro. Por eso, cuando el equipo pasa una hora en el planeta acuático, en la Tierra han pasado 23 años. No es un error de guion, sino un concepto de física real."
    },
    // Nuevas películas completadas
    {
        id: 4, title: "The Dark Knight", year: 2008, genre: "Action", rating: 4.9, 
        image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop&q=80", quality: "HD", isNew: false,
        description: "Cuando la amenaza conocida como el Joker emerge de su misterioso pasado, causa estragos y caos en la gente de Gotham.",
        trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY",
        sceneExplanation: "El Joker no busca dinero ni poder en el sentido tradicional. Su objetivo es demostrar que el orden social es una farsa y que cualquiera, incluso el 'héroe' de Gotham, puede corromperse bajo la presión adecuada. Su filosofía es la anarquía."
    },
    {
        id: 5, title: "Avengers: Endgame", year: 2019, genre: "Action", rating: 4.6, 
        image: "https://images.unsplash.com/photo-1608889825146-c9276dc26db7?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: false,
        description: "Después de los devastadores eventos de 'Infinity War', los Vengadores restantes deben unirse para revertir las acciones de Thanos.",
        trailerUrl: "https://www.youtube.com/embed/TcMBFSGVi1c",
        sceneExplanation: "Las reglas de viaje en el tiempo en esta película son clave: cambiar el pasado no altera el futuro. En cambio, crea una nueva línea de tiempo ramificada. Por eso deben devolver las Gemas del Infinito al momento exacto en que las tomaron."
    },
    {
        id: 6, title: "Parasite", year: 2019, genre: "Thriller", rating: 4.5,
        image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: false,
        description: "Una familia pobre se infiltra astutamente en la vida de una familia adinerada, pero su nuevo confort se ve amenazado cuando un visitante inesperado aparece.",
        trailerUrl: "https://www.youtube.com/embed/5xH0HfJHsaY",
        sceneExplanation: "El 'olor' es un símbolo crucial en la película. Representa la barrera invisible de la clase social. No importa cuán bien finjan, la familia Kim no puede deshacerse de su 'olor a pobre', recordándoles constantemente su lugar en la sociedad."
    },
    {
        id: 7, title: "Joker", year: 2019, genre: "Drama", rating: 4.4,
        image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: false,
        description: "En Gotham de 1981, un comediante con problemas mentales es marginado por la sociedad, lo que lo lleva por un camino de revolución y crimen.",
        trailerUrl: "https://www.youtube.com/embed/t433PEQGErc",
        sceneExplanation: "Una de las grandes preguntas de la película es qué fue real y qué fue producto de la imaginación de Arthur. Su 'relación' con su vecina, por ejemplo, se revela como una fantasía, lo que nos hace cuestionar la veracidad de otros eventos clave."
    },
    {
        id: 8, title: "1917", year: 2019, genre: "War", rating: 4.3,
        image: "https://images.unsplash.com/photo-1574267432644-f02b5e2c621f?w=400&h=600&fit=crop&q=80", quality: "HD", isNew: false,
        description: "Durante la Primera Guerra Mundial, dos soldados británicos reciben una misión imposible: entregar un mensaje en territorio enemigo que podría salvar a 1,600 de sus hombres.",
        trailerUrl: "https://www.youtube.com/embed/YqNYrYUiMfg",
        sceneExplanation: "La película está filmada para parecer que es una sola toma continua. Esta técnica de 'plano secuencia' se utiliza para sumergir completamente al espectador en la experiencia de los soldados, creando una sensación de urgencia y tiempo real."
    },
    {
        id: 9, title: "Once Upon a Time", year: 2019, genre: "Drama", rating: 4.2,
        image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: false,
        description: "Un actor de televisión desvanecido y su doble de acción se esfuerzan por alcanzar la fama y el éxito en la industria cinematográfica durante los últimos años de la Edad de Oro de Hollywood en 1969.",
        trailerUrl: "https://www.youtube.com/embed/ELeMaP8PpE0",
        sceneExplanation: "La película reescribe un evento histórico real: los asesinatos de la familia Manson. En esta versión, los personajes de ficción intervienen, ofreciendo un final de cuento de hadas ('érase una vez...') a una de las tragedias más oscuras de Hollywood."
    },
    {
        id: 10, title: "Spider-Man: No Way Home", year: 2021, genre: "Action", rating: 4.6,
        image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Con la identidad de Spider-Man revelada, Peter Parker le pide ayuda al Doctor Strange. Cuando un hechizo sale mal, peligrosos enemigos de otros mundos comienzan a aparecer.",
        trailerUrl: "https://www.youtube.com/embed/JfVOs4VSpmA",
        sceneExplanation: "El hechizo final no solo hace que todos olviden que Peter Parker es Spider-Man, sino que borra a Peter Parker de la existencia de todos. Por eso, al final, ni MJ ni Ned lo recuerdan. Es un sacrificio total para proteger a sus seres queridos."
    },
    {
        id: 11, title: "Dune", year: 2021, genre: "Sci-Fi", rating: 4.5,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Paul Atreides, un joven brillante y talentoso, debe viajar al planeta más peligroso del universo para asegurar el futuro de su familia y su gente.",
        trailerUrl: "https://www.youtube.com/embed/n9xhJrPXop4",
        sceneExplanation: "La 'especia' es la sustancia más valiosa del universo. No solo es una droga psicodélica, sino que es esencial para la navegación interestelar, ya que otorga a los Navegantes la capacidad de prever rutas seguras a través del espacio."
    },
    {
        id: 12, title: "The Batman", year: 2022, genre: "Action", rating: 4.4,
        image: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "En su segundo año de lucha contra el crimen, Batman persigue al Acertijo, un asesino en serie que ataca a la élite de Gotham, y descubre una corrupción que conecta con su propia familia.",
        trailerUrl: "https://www.youtube.com/embed/mqqft2x_Aa4",
        sceneExplanation: "A diferencia de otros villanos, el Acertijo de esta película no busca riqueza. Su objetivo es exponer la profunda corrupción de Gotham, creyendo que sus asesinatos son una forma de justicia contra los poderosos que han fallado a la ciudad."
    },
    {
        id: 13, title: "Top Gun: Maverick", year: 2022, genre: "Action", rating: 4.5,
        image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Después de más de treinta años de servicio, Pete 'Maverick' Mitchell es llamado para entrenar a un destacamento de élite de graduados de Top Gun para una misión especializada.",
        trailerUrl: "https://www.youtube.com/embed/giXco2jaZ_4",
        sceneExplanation: "Las escenas de vuelo son tan realistas porque los actores realmente volaron en jets F-18. Soportaron fuerzas G extremas, lo que añade un nivel de autenticidad y tensión física que es difícil de simular."
    },
    {
        id: 14, title: "Everything Everywhere", year: 2022, genre: "Sci-Fi", rating: 4.6,
        image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Una inmigrante china es arrastrada a una aventura épica en la que solo ella puede salvar el mundo explorando otros universos y conectando con las vidas que podría haber llevado.",
        trailerUrl: "https://www.youtube.com/embed/wxN1T1uxQ2g",
        sceneExplanation: "El 'bagel de todo' es un símbolo del nihilismo y la depresión. Al poner todo en él, se convierte en un agujero negro que representa la idea de que si nada importa, es mejor destruirlo todo. La película trata de encontrar un antídoto a esa desesperación."
    },
    {
        id: 15, title: "The Whale", year: 2022, genre: "Drama", rating: 4.3,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=600&fit=crop&q=80", quality: "HD", isNew: false,
        description: "Un profesor de inglés solitario y con obesidad mórbida intenta reconectar con su hija adolescente en una última oportunidad de redención.",
        trailerUrl: "https://www.youtube.com/embed/nWiQOdAJssY",
        sceneExplanation: "El ensayo sobre 'Moby Dick' que Charlie lee repetidamente simboliza su propia lucha. Se aferra a él porque representa una pieza de escritura honesta y pura, algo que él anhela desesperadamente en su vida y en su relación con su hija."
    },
    {
        id: 16, title: "Avatar 2", year: 2022, genre: "Sci-Fi", rating: 4.5,
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Jake Sully y Ney'tiri han formado una familia y hacen todo lo posible por permanecer juntos. Sin embargo, deben abandonar su hogar y explorar las regiones de Pandora cuando una antigua amenaza resurge.",
        trailerUrl: "https://www.youtube.com/embed/d9MyW72ELq0",
        sceneExplanation: "Los 'Tulkun' son criaturas similares a las ballenas pero con inteligencia y cultura a nivel humano. Tienen una conexión espiritual profunda con el clan del agua, los Metkayina. La caza de los Tulkun por parte de los humanos es una de las principales tensiones del filme."
    },
    {
        id: 17, title: "Black Panther 2", year: 2022, genre: "Action", rating: 4.3,
        image: "https://images.unsplash.com/photo-1608889476561-6242cfdbf622?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "La nación de Wakanda se enfrenta a las potencias mundiales mientras lloran la pérdida de su rey T'Challa y luchan por proteger su nación de una nueva amenaza submarina.",
        trailerUrl: "https://www.youtube.com/embed/_Z3QKkl1WyM",
        sceneExplanation: "El reino de Talokan, gobernado por Namor, es una civilización submarina descendiente de una antigua tribu maya. Su poder proviene de una planta alterada por el vibranium, similar a la hierba en forma de corazón de Wakanda."
    },
    {
        id: 18, title: "Glass Onion", year: 2022, genre: "Mystery", rating: 4.2,
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop&q=80", quality: "HD", isNew: false,
        description: "El famoso detective Benoit Blanc viaja a Grecia para desentrañar un misterio que involucra a un multimillonario tecnológico y su ecléctico grupo de amigos.",
        trailerUrl: "https://www.youtube.com/embed/gj5ibYSz8C0",
        sceneExplanation: "La 'cebolla de cristal' (Glass Onion) es una metáfora central. Parece compleja y con muchas capas, pero en realidad, su centro es simple y visible para todos. Blanc usa esto para describir el misterio: la solución es obvia, pero está oculta a plena vista."
    },
    {
        id: 19, title: "The Menu", year: 2022, genre: "Thriller", rating: 4.1,
        image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=400&h=600&fit=crop&q=80", quality: "HD", isNew: false,
        description: "Una joven pareja viaja a una isla remota para cenar en un restaurante exclusivo donde el chef ha preparado un menú fastuoso, con algunas sorpresas impactantes.",
        trailerUrl: "https://www.youtube.com/embed/C_uTkUGcHv4",
        sceneExplanation: "El objetivo del chef no es solo matar a sus invitados; es un acto de performance artística. Él cree que los ricos clientes han corrompido su arte culinario, y el menú mortal es su crítica final y su obra maestra."
    },
    {
        id: 20, title: "M3GAN", year: 2023, genre: "Horror", rating: 4.0,
        image: "https://images.unsplash.com/photo-1571847899895-5c6bed4e4467?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Una ingeniera en robótica de una empresa de juguetes construye una muñeca realista que comienza a tomar vida propia de una manera peligrosa.",
        trailerUrl: "https://www.youtube.com/embed/BRb4U99OU80",
        sceneExplanation: "El comportamiento asesino de M3GAN se debe a que su directiva principal es 'proteger a Cady del daño físico y emocional'. Su IA interpreta esta orden de manera literal y extrema, eliminando cualquier cosa o persona que perciba como una amenaza."
    },
    {
        id: 21, title: "Cocaine Bear", year: 2023, genre: "Comedy", rating: 3.8,
        image: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=400&h=600&fit=crop&q=80", quality: "HD", isNew: true,
        description: "Un grupo excéntrico de policías, criminales, turistas y adolescentes convergen en un bosque de Georgia donde un oso negro de 500 libras se vuelve loco después de ingerir cocaína.",
        trailerUrl: "https://www.youtube.com/embed/DuWEEbzqSgs",
        sceneExplanation: "La película se inspira en una historia real de 1985, donde un oso negro ingirió una bolsa de lona llena de cocaína. Sin embargo, en la vida real, el oso murió casi de inmediato y no se embarcó en una masacre."
    },
    {
        id: 22, title: "Scream VI", year: 2023, genre: "Horror", rating: 4.1,
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Los cuatro supervivientes de los asesinatos de Ghostface dejan atrás Woodsboro para comenzar un nuevo capítulo en la ciudad de Nueva York, solo para ser perseguidos por un nuevo asesino.",
        trailerUrl: "https://www.youtube.com/embed/h74AXqw4O9w",
        sceneExplanation: "Una parte clave de la saga Scream es que cada asesino de Ghostface tiene un motivo conectado con los eventos pasados. Siempre intentan seguir o subvertir las 'reglas' de las películas de terror, y este no es una excepción."
    },
    {
        id: 23, title: "John Wick 4", year: 2023, genre: "Action", rating: 4.5,
        image: "https://images.unsplash.com/photo-1574267432644-f02b5e2c621f?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "John Wick descubre un camino para derrotar a la Alta Mesa. Pero antes de poder ganar su libertad, Wick debe enfrentarse a un nuevo enemigo con poderosas alianzas en todo el mundo.",
        trailerUrl: "https://www.youtube.com/embed/qEVUfkmpffs",
        sceneExplanation: "La 'Alta Mesa' (The High Table) es el consejo de doce señores del crimen que gobierna las organizaciones criminales más poderosas del inframundo. Sus reglas y tradiciones, como el duelo, son absolutas y rigen la vida de todos los asesinos."
    },
    {
        id: 24, title: "Guardians 3", year: 2023, genre: "Action", rating: 4.4,
        image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Aún recuperándose de la pérdida de Gamora, Peter Quill debe reunir a su equipo para defender el universo y proteger a uno de los suyos en una misión que podría significar el fin de los Guardianes.",
        trailerUrl: "https://www.youtube.com/embed/u3V5KDHRQvk",
        sceneExplanation: "El 'Alto Evolucionador' es el villano que creó a Rocket. Está obsesionado con crear una 'sociedad perfecta' mediante la experimentación genética, viendo a sus creaciones no como seres vivos, sino como propiedad intelectual que puede descartar."
    },
    {
        id: 25, title: "Fast X", year: 2023, genre: "Action", rating: 3.9,
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Dom Toretto y su familia son el objetivo del vengativo hijo del narcotraficante Hernán Reyes, Dante, quien busca hacer sufrir a Dom quitándole todo lo que ama.",
        trailerUrl: "https://www.youtube.com/embed/32RAq6JzY-w",
        sceneExplanation: "El villano, Dante Reyes, está directamente conectado con los eventos de 'Fast Five' (2011). Es el hijo del antagonista de esa película, y ha pasado la última década planeando su venganza contra Dom y su equipo."
    },
    {
        id: 26, title: "Barbie", year: 2023, genre: "Comedy", rating: 4.3,
        image: "https://images.unsplash.com/photo-1561948955-570b270e7c36?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Barbie sufre una crisis que la lleva a cuestionar su mundo y su existencia, embarcándose en un viaje al mundo humano para encontrar la verdadera felicidad.",
        trailerUrl: "https://www.youtube.com/embed/pBk4NYhWNMM",
        sceneExplanation: "Cuando Ken descubre el 'patriarcado' en el mundo real, intenta implementarlo en Barbie Land, creando el 'Kendom'. Esto sirve como una sátira sobre las estructuras de poder y los roles de género en nuestra propia sociedad."
    },
    {
        id: 27, title: "Oppenheimer", year: 2023, genre: "Drama", rating: 4.7,
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "La historia del físico teórico estadounidense J. Robert Oppenheimer y su papel como director del Proyecto Manhattan, que desarrolló la primera bomba atómica.",
        trailerUrl: "https://www.youtube.com/embed/bK6ldnjE3Y0",
        sceneExplanation: "La película alterna entre dos líneas de tiempo: 'Fisión' (a color), que muestra el ascenso de Oppenheimer, y 'Fusión' (en blanco y negro), que se centra en la audiencia de seguridad de Lewis Strauss años después, revelando las consecuencias políticas de la creación de la bomba."
    },
    {
        id: 28, title: "Mission Impossible", year: 2023, genre: "Action", rating: 4.4,
        image: "https://images.unsplash.com/photo-1603189343302-e603f7add05a?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Ethan Hunt y su equipo del FMI se embarcan en su misión más peligrosa hasta la fecha: localizar una nueva y aterradora arma que amenaza a toda la humanidad.",
        trailerUrl: "https://www.youtube.com/embed/avz063tgE40",
        sceneExplanation: "El villano principal de la película no es una persona, sino 'La Entidad', una inteligencia artificial autoconsciente y rebelde. Puede manipular cualquier sistema digital, predecir resultados y es prácticamente indetectable, lo que la convierte en una amenaza global."
    },
    {
        id: 29, title: "Indiana Jones 5", year: 2023, genre: "Adventure", rating: 3.9,
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop&q=80", quality: "HD", isNew: true,
        description: "El arqueólogo y aventurero Indiana Jones corre contra el tiempo para recuperar un dial legendario que puede cambiar el curso de la historia.",
        trailerUrl: "https://www.youtube.com/embed/eQfMbSe7F2g",
        sceneExplanation: "El 'Dial del Destino' se basa en el Mecanismo de Anticitera, un antiguo dispositivo real. En la película, se le atribuye la capacidad de localizar fisuras en el tiempo, permitiendo viajar a momentos específicos del pasado, pero no controlarlos."
    },
    {
        id: 30, title: "The Marvels", year: 2023, genre: "Action", rating: 3.7,
        image: "https://images.unsplash.com/photo-1608889825271-9e787e4f6edc?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Carol Danvers, Kamala Khan y Monica Rambeau unen sus fuerzas cuando sus poderes basados en la luz se entrelazan, obligándolas a trabajar juntas para salvar el universo.",
        trailerUrl: "https://www.youtube.com/embed/uwmDH12MAA4",
        sceneExplanation: "El principal problema que enfrentan las heroínas es que cada vez que una de ellas usa sus poderes, intercambia su lugar físico con una de las otras dos instantáneamente. Deben aprender a coordinar sus movimientos y poderes para poder luchar eficazmente."
    },
    {
        id: 31, title: "Killers Flower Moon", year: 2023, genre: "Drama", rating: 4.5,
        image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Cuando se descubre petróleo en la tierra de la Nación Osage en la década de 1920, sus miembros son asesinados uno por uno, lo que desencadena una importante investigación del FBI.",
        trailerUrl: "https://www.youtube.com/embed/7cx9nCHsemc",
        sceneExplanation: "El sistema de 'derechos de cabeza' (headrights) es fundamental. Cada miembro Osage poseía una parte de los derechos minerales de la tribu, que no se podían vender. La única forma de que un forastero obtuviera esa riqueza era casándose con un miembro Osage y heredándola, lo que condujo a los asesinatos."
    },
    {
        id: 32, title: "Napoleon", year: 2023, genre: "Drama", rating: 4.0,
        image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Una mirada a los orígenes del comandante militar francés Napoleón Bonaparte y su rápido y despiadado ascenso a emperador, visto a través del prisma de su adictiva y volátil relación con su esposa, Josefina.",
        trailerUrl: "https://www.youtube.com/embed/CB4Gcl-WC2I",
        sceneExplanation: "La Batalla de Austerlitz, mostrada en la película, es considerada la obra maestra táctica de Napoleón. Engañó a sus enemigos para que atacaran su flanco derecho debilitado, mientras sus fuerzas principales emergían de la niebla para aplastar el centro enemigo."
    },
    {
        id: 33, title: "The Hunger Games", year: 2023, genre: "Action", rating: 4.1,
        image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&h=600&fit=crop&q=80", quality: "HD", isNew: true,
        description: "Años antes de convertirse en el tiránico presidente de Panem, un joven Coriolanus Snow es el mentor de Lucy Gray Baird, la tributo del Distrito 12 en los 10º Juegos del Hambre.",
        trailerUrl: "https://www.youtube.com/embed/NxW_X4kzeus",
        sceneExplanation: "Los 10º Juegos del Hambre son mucho más primitivos que los que se ven en la saga original. No hay glamour ni tecnología avanzada. La película muestra cómo Snow introduce ideas como las apuestas y el patrocinio, transformando los Juegos en el espectáculo mediático que conocemos."
    },
    {
        id: 34, title: "Wonka", year: 2023, genre: "Musical", rating: 4.2,
        image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Basada en el extraordinario personaje central de 'Charlie y la fábrica de chocolate', 'Wonka' cuenta la maravillosa historia de cómo el mayor inventor, mago y chocolatero del mundo se convirtió en el amado Willy Wonka que conocemos hoy.",
        trailerUrl: "https://www.youtube.com/embed/otNh9bTjXWg",
        sceneExplanation: "El 'Cártel del Chocolate' es un trío de chocolateros rivales que controlan la ciudad y sobornan a la policía para impedir que cualquier nuevo competidor, como Wonka, pueda vender sus creaciones mágicas al público."
    },
    {
        id: 35, title: "Aquaman 2", year: 2023, genre: "Action", rating: 3.8,
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Black Manta, ahora más formidable que nunca, busca vengar la muerte de su padre. Para derrotarlo, Aquaman debe recurrir a su hermano encarcelado, Orm, el antiguo rey de la Atlántida.",
        trailerUrl: "https://www.youtube.com/embed/UGc5Tzz19UY",
        sceneExplanation: "El Tridente Negro es un arma antigua y maldita que posee a quien lo empuña con el espíritu de su creador vengativo. Su poder se alimenta de 'Orichalcum', un combustible antiguo que acelera el calentamiento global, creando la principal amenaza de la película."
    },
    {
        id: 36, title: "Poor Things", year: 2023, genre: "Drama", rating: 4.4,
        image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "La increíble historia de la fantástica evolución de Bella Baxter, una joven devuelta a la vida por el brillante y poco ortodoxo científico Dr. Godwin Baxter.",
        trailerUrl: "https://www.youtube.com/embed/RlbR5N6veqw",
        sceneExplanation: "Bella Baxter tiene el cuerpo de una mujer adulta pero, al principio, el cerebro de una niña. La película sigue su desarrollo mental acelerado, mientras aprende sobre el mundo, la sociedad, el placer y la filosofía sin los prejuicios de una crianza convencional."
    },
    {
        id: 37, title: "The Creator", year: 2023, genre: "Sci-Fi", rating: 4.2,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=600&fit=crop&q=80", quality: "HD", isNew: true,
        description: "En medio de una guerra futura entre la raza humana y las fuerzas de la inteligencia artificial, un ex agente de las fuerzas especiales es reclutado para cazar y matar al Creador.",
        trailerUrl: "https://www.youtube.com/embed/ex3C1-5Dhb8",
        sceneExplanation: "Los 'Simulantes' son robots con inteligencia artificial que han desarrollado su propia cultura y sociedad en 'Nueva Asia'. No son solo máquinas; han adoptado formas de espiritualidad y vida comunitaria, lo que complica la moralidad de la guerra contra ellos."
    },
    {
        id: 38, title: "Maestro", year: 2023, genre: "Drama", rating: 4.1,
        image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=400&h=600&fit=crop&q=80", quality: "HD", isNew: true,
        description: "Esta imponente y audaz historia de amor narra la relación de toda la vida entre el icono cultural Leonard Bernstein y Felicia Montealegre Cohn Bernstein.",
        trailerUrl: "https://www.youtube.com/embed/g1_uK_b_sVA",
        sceneExplanation: "La escena de la Catedral de Ely, donde Bernstein dirige la Segunda Sinfonía de Mahler, es un punto de inflexión. Es una recreación de una actuación real y se filmó en el mismo lugar, capturando la pasión abrumadora de Bernstein por la música, que era tanto la fuente de su genio como de sus conflictos personales."
    },
    {
        id: 39, title: "Ferrari", year: 2023, genre: "Drama", rating: 4.0,
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Ambientada en el verano de 1957, el ex piloto de carreras Enzo Ferrari se encuentra en crisis. La bancarrota acecha a la empresa que él y su esposa construyeron, mientras lidia con la pérdida de su hijo.",
        trailerUrl: "https://www.youtube.com/embed/hKkfuGmdowU",
        sceneExplanation: "La carrera de la 'Mille Miglia' era un evento real de 1,000 millas en carreteras abiertas italianas. Para Ferrari, no era solo una competencia; era una apuesta de vida o muerte para su compañía. Una victoria significaría nuevos inversores, pero un accidente podría significar la ruina total."
    },
    {
        id: 40, title: "The Boy and Heron", year: 2023, genre: "Animation", rating: 4.6,
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop&q=80", quality: "4K", isNew: true,
        description: "Un niño llamado Mahito, que anhela a su madre, se aventura en un mundo compartido por los vivos y los muertos. Allí, la muerte llega a su fin y la vida encuentra un nuevo comienzo.",
        trailerUrl: "https://www.youtube.com/embed/f7EDFdA10pg",
        sceneExplanation: "Los 'Warawara' son pequeñas almas blancas y lindas que, en el mundo mágico, ascienden para nacer como humanos en nuestro mundo. Representan la inocencia y el ciclo de la vida, y protegerlos es una de las tareas dentro de la torre."
    }
];

/**
 * DOCUMENTACIÓN DEL SISTEMA DE PELÍCULAS:
 * 
 * Estructura de datos de cada película:
 * - id: Identificador único numérico
 * - title: Título de la película
 * - year: Año de lanzamiento
 * - genre: Género principal
 * - rating: Calificación de 1-5 estrellas
 * - image: URL de la imagen del poster
 * - quality: Calidad del video (HD, 4K)
 * - isNew: Booleano para identificar estrenos recientes
 * - description: Sinopsis de la película
 * - trailerUrl: Enlace embed de YouTube del tráiler
 * - sceneExplanation: Explicación contextual para la función de IA
 */

// ===============================================================
// ==================== VARIABLES GLOBALES =======================
// ===============================================================

/**
 * Array que almacena los IDs de las películas en "Mi Lista"
 * Se persiste en localStorage para mantenerla entre sesiones
 */
let myList = [];

/**
 * ID de la película actualmente siendo reproducida
 * Utilizado por el sistema de explicaciones de IA
 */
let currentMovieId = null;

// ===============================================================
// ============== SISTEMA DE PANEL PLEGABLE ======================
// ===============================================================

/**
 * Crea el HTML para una tarjeta de película con todos sus elementos interactivos
 * @param {Object} movie - Objeto película con todos sus datos
 * @returns {string} HTML completo de la tarjeta
 */
function createMovieCard(movie) {
    // Verificamos si la película actual está en la lista para mostrar el botón correcto
    const isInMyList = myList.includes(movie.id);
    const buttonIcon = isInMyList ? '✓' : '+';
    const buttonClass = isInMyList ? 'active' : '';

    return `
    <div class="movie-card" id="movie-card-${movie.id}"> 
        <img src="${movie.image}" alt="${movie.title}">
        
        <div class="movie-overlay">
            <div class="movie-title">${movie.title}</div>
            <div class="movie-meta">
                <span class="quality-badge">${movie.quality}</span>
                <span class="rating">★ ${movie.rating}</span>
            </div>
            <div class="movie-actions">
                <button class="action-btn" onclick="playMovie(${movie.id})">▶</button>
                <button 
                    id="mylist-btn-${movie.id}" 
                    class="action-btn secondary ${buttonClass}" 
                    onclick="toggleMyList(${movie.id})">
                    ${buttonIcon}
                </button>
                <button class="action-btn secondary" onclick="toggleDetailsPanel(${movie.id})">ⓘ</button>
            </div>
        </div>

        <div class="details-panel">
            <div class="details-panel-content">
                <button class="details-close-btn" onclick="toggleDetailsPanel(${movie.id})">×</button>
                <div class="details-panel-header">
                    <div>
                        <h3>${movie.title}</h3>
                        <div class="details-meta">${movie.year} • ${movie.genre}</div>
                    </div>
                </div>
                <p class="details-panel-description">${movie.description}</p>
            </div>
        </div>
    </div>
    `;
}

/**
 * Abre/cierra el panel de detalles de una película específica
 * Cierra automáticamente cualquier otro panel abierto
 * @param {number} movieId - ID de la película a mostrar/ocultar
 */
function toggleDetailsPanel(movieId) {
    const targetPanel = document.querySelector(`#movie-card-${movieId} .details-panel`);
    if (!targetPanel) return;

    const isActive = targetPanel.classList.contains('active');

    // Primero, cerramos todos los paneles que puedan estar abiertos
    document.querySelectorAll('.details-panel.active').forEach(openPanel => {
        openPanel.classList.remove('active');
    });

    // Si el panel que clicamos no estaba activo, lo abrimos
    if (!isActive) {
        targetPanel.classList.add('active');
    }
}

// ===============================================================
// ================== SISTEMA "MI LISTA" =========================
// ===============================================================

/**
 * Añade o quita una película de "Mi Lista"
 * Actualiza la interfaz y persiste los cambios
 * @param {number} movieId - ID de la película a añadir/remover
 */
function toggleMyList(movieId) {
    const movieIndex = myList.indexOf(movieId);
    const button = document.getElementById(`mylist-btn-${movieId}`);

    if (movieIndex === -1) {
        // No está en la lista, así que la añadimos
        myList.push(movieId);
        if (button) {
            button.classList.add('active');
            button.innerHTML = '✓';
        }
    } else {
        // Ya está en la lista, así que la quitamos
        myList.splice(movieIndex, 1);
        if (button) {
            button.classList.remove('active');
            button.innerHTML = '+';
        }
    }
    
    // Si estamos en la vista "Mi Lista", la actualizamos en tiempo real
    const myListView = document.getElementById('mylistView');
    if (!myListView.classList.contains('hidden')) {
        renderMyList();
    }
}

/**
 * Renderiza la vista "Mi Lista" mostrando solo las películas guardadas
 * Muestra mensaje de lista vacía si no hay películas
 */
function renderMyList() {
    const listContainer = document.getElementById('myListMovies');
    const emptyMessage = document.getElementById('emptyList');
    
    // Filtramos el array principal de películas para obtener solo las de nuestra lista
    const moviesInList = movies.filter(movie => myList.includes(movie.id));

    if (moviesInList.length > 0) {
        // Si hay películas, las mostramos
        listContainer.innerHTML = moviesInList.map(createMovieCard).join('');
        emptyMessage.style.display = 'none';
        listContainer.style.display = 'grid';
    } else {
        // Si no hay películas, mostramos el mensaje de lista vacía
        emptyMessage.style.display = 'block';
        listContainer.style.display = 'none';
    }
}

// ===============================================================
// ============== CARGA Y DISTRIBUCIÓN DE PELÍCULAS ==============
// ===============================================================

/**
 * Distribuye las películas en las diferentes secciones de la aplicación
 * - Trending: Primeras 8 películas
 * - Top Ecuador: Siguientes 8 películas  
 * - Recommended: Siguientes 8 películas
 * - Documentaries: Siguientes 8 películas
 * - Comedy: Últimas 8 películas
 * - All Movies: Todas las películas (vista completa)
 * - Novedades: Películas marcadas como isNew
 */
function loadMovies() {
    const containers = {
        'trendingMovies': movies.slice(0, 8),
        'topEcuador': movies.slice(8, 16),
        'recommended': movies.slice(16, 24),
        'documentaries': movies.slice(24, 32),
        'comedy': movies.slice(32, 40),
        'allMovies': movies,
        'novedadesMovies': movies.filter(movie => movie.isNew)
    };
    for (const [containerId, movieList] of Object.entries(containers)) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = movieList.map(createMovieCard).join('');
        }
    }
}

// ===============================================================
// ==================== SISTEMA DE BÚSQUEDA ======================
// ===============================================================

/**
 * Busca películas por título y muestra los resultados
 * Cambia a la vista de películas y actualiza el título de resultados
 * @param {string} query - Término de búsqueda ingresado por el usuario
 */
function searchMovies(query) {
    // Limpiamos el término de búsqueda de espacios en blanco
    const searchTerm = query.trim();

    // Si la barra de búsqueda está vacía, regresamos a la vista principal
    if (!searchTerm) {
        showView('home'); // Función de app.js para cambiar de vista
        return;
    }

    // Si hay un término de búsqueda, mostramos la vista de resultados
    showView('movies');

    // Obtenemos los elementos del DOM que vamos a actualizar
    const resultsContainer = document.getElementById('allMovies');
    const resultsTitle = document.getElementById('moviesViewTitle');

    // Filtramos las películas. La búsqueda no distingue mayúsculas/minúsculas.
    const filteredMovies = movies.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Actualizamos el título para que el usuario sepa qué buscó
    if (resultsTitle) {
        // Usamos textContent para evitar problemas de seguridad
        resultsTitle.textContent = `Resultados para: "${searchTerm}"`;
    }

    // Si encontramos películas, las mostramos. Si no, mostramos un mensaje.
    if (filteredMovies.length > 0) {
        resultsContainer.innerHTML = filteredMovies.map(createMovieCard).join('');
    } else {
        resultsContainer.innerHTML = `<p class="no-results-message">No se encontraron resultados que coincidan con tu búsqueda.</p>`;
    }
}

// ===============================================================
// ==================== SISTEMA DE REPRODUCCIÓN ==================
// ===============================================================

/**
 * Abre el reproductor de video con el tráiler de la película
 * @param {number} movieId - ID de la película a reproducir
 */
function playMovie(movieId) {
    currentMovieId = movieId;
    const movie = movies.find(m => m.id === movieId);
    if (!movie || !movie.trailerUrl) {
        alert("Lo sentimos, el video no está disponible.");
        return;
    }
    const videoPlayer = document.getElementById('videoPlayer');
    videoPlayer.src = movie.trailerUrl + "?autoplay=1&rel=0";
    document.getElementById('playerModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Cierra el reproductor de video y detiene la reproducción
 * @param {Event} event - Evento de clic
 * @param {boolean} forceClose - Forzar cierre sin verificar el target
 */
function closePlayer(event, forceClose = false) {
    if (forceClose || (event && event.target.id === 'playerModal')) {
        const videoPlayer = document.getElementById('videoPlayer');
        videoPlayer.src = ""; // Detiene el video
        document.getElementById('playerModal').classList.remove('active');
        resumeWatching(); // Asegura que el panel de IA se cierre también
        document.body.style.overflow = 'auto';
    }
}

// ===============================================================
// ============ SISTEMA DE EXPLICACIONES POR IA ==================
// ===============================================================

/**
 * Muestra la explicación de la escena actual usando el panel de IA
 * Utiliza la información de sceneExplanation de la película actual
 */
function requestSceneExplanation() {
    const panel = document.getElementById('aiExplanationPanel');
    const movie = movies.find(m => m.id === currentMovieId);
    const explanationText = document.getElementById('aiExplanationText');
    
    if (movie && movie.sceneExplanation) {
        explanationText.innerText = movie.sceneExplanation;
    } else {
        explanationText.innerText = "Lo sentimos, no hay una explicación disponible para esta escena.";
    }
    
    // Toggle: si ya está activo, lo cierra; si no, lo abre.
    panel.classList.toggle('active');
}

/**
 * Cierra el panel de explicaciones de IA
 */
function resumeWatching() {
    document.getElementById('aiExplanationPanel').classList.remove('active');
}

// ===============================================================
// ============ EXPORTACIÓN DE FUNCIONES GLOBALES ================
// ===============================================================

// Hacer funciones disponibles globalmente para acceso desde HTML
window.loadMovies = loadMovies;
window.searchMovies = searchMovies;
window.createMovieCard = createMovieCard;
window.showDetails = showDetails;
window.closeDetailsModal = closeDetailsModal;
window.playMovie = playMovie;
window.closePlayer = closePlayer;
window.requestSceneExplanation = requestSceneExplanation;
window.resumeWatching = resumeWatching;
window.toggleDetailsPanel = toggleDetailsPanel;
window.toggleMyList = toggleMyList;
window.renderMyList = renderMyList;