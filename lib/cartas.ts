export interface Carta {
  nombre: string
  password: string
  carta: {
    paragraphs: Array<{
      text: string
      images?: string[]
    }>
  }
}

export const cartas: Carta[] = [
  {
  nombre: "Papito Ju",
  password: "luna",
  carta: {
    paragraphs: [
      {
        text: "Papito Ju,\n\nQuiero darle las gracias por formar parte de mi vida, por estar siempre presente, por apoyarnos en todo y cuidarnos como solo usted sabe hacerlo. Gracias por cada sacrificio silencioso, por cada preocupación escondida y por cada acto de amor que nos ha regalado.",
        images: ["/papito_ju_1.png", "/papito_ju_2.png"],
      },
      {
        text: "Gracias también por apoyar nuestras locuras. Si queríamos algo, por más loco que pareciera, usted siempre decía que sí: haciendo zancos, un carrito de madera y tantas otras cosas que hoy son recuerdos inolvidables.",
        images: ["/papito_ju_3.png", "/papito_ju_4.png"],
      },
      {
        text: "Siempre lo he admirado profundamente. Usted sabe hacer tantas cosas que jamás hemos sentido la necesidad de recurrir a alguien más cuando necesitamos ayuda. Saber que está ahí me da una tranquilidad inmensa.",
        images: ["/papito_ju_5.png", "/papito_ju_6.png"],
      },
      {
        text: "Es como vivir sabiendo que puedo decir con total confianza: “Papito Ju puede arreglar eso”, y seguir adelante tranquila porque tengo a alguien que me cuida.",
        images: ["/papito_ju_7.png", "/papito_ju_8.png"],
      },
      {
        text: "Valoro muchísimo todos los recuerdos, incluso aquellos que no vi, como cuando corría por la vida con la luna mientras todos pensaban que estaba jugando con ella 😂.",
      },
      {
        text: "Por todo esto y por muchas cosas más, agradezco a Dios por regalarme un año más junto a usted, y le pido que sean mil años más. Porque más que mi abuelito, usted ha sido un padre para mí.\n\nFeliz Navidad ❤️",
        images: ["/papito_ju_9.png", "/papito_ju_10.png"],
      },
    ],
  },
},

  {
  nombre: "Mamita Fa",
  password: "papitoju",
  carta: {
    paragraphs: [
      {
        text: "Mamita Fa, gracias por todo. Gracias por ser nuestro apoyo constante y por cuidarnos siempre con tanto amor. Me siento muy tranquila y en confianza cuando hablo con usted y le cuento mis cosas.",
        images: ["/mamita_fa_1.png", "/mamita_fa_2.png"],
      },
      {
        text: "Recuerdo con mucho cariño cuando estaba en el colegio y a la hora del almuerzo le contaba todo, o cuando tenía tiempo y subía temprano a almorzar con usted. Veíamos películas que aunque no siempre entendía, igual las veía conmigo y le gustaban.",
        images: ["/mamita_fa_3.png", "/mamita_fa_4.png"],
      },
      {
        text: "Eso me hace muy feliz, porque puedo compartir muchos momentos con usted. Como cuando nos contaba historias de terror o cuando tejía para todos, incluso para las mascotas.",
        images: ["/mamita_fa_5.png", "/mamita_fa_6.png"],
      },
      {
        text: "Darnos de comer siempre ha sido un gesto tan amoroso que yo espero con ansias, solo para poder hablar con usted, aunque sea para escucharla reclamarle a Papito Ju por ensuciarse la camiseta al comer, como siempre jiji.",
        images: ["/mamita_fa_7.png", "/mamita_fa_8.png"],
      },
      {
        text: "Gracias también por enseñarme a tejer y bordar, aunque al final no entendí mucho y lo dejé jajaja, pero fue una experiencia muy bonita que compartimos y que guardo con mucho cariño.",
        images: ["/mamita_fa_9.png", "/mamita_fa_10.png"],
      },
      {
        text: "Usted siempre ha estado presente en mi vida, en todos los momentos importantes. Cada logro mío, por pequeño que sea, usted lo celebra con tanta alegría que me llena el corazón profundamente.",
      },
      {
        text: "Deseo pasar esta Navidad y miles más a su lado, compartiendo amor, risas y momentos juntos. Con todo mi amor, Katty. Feliz Navidad ❤️",
      },
    ],
  },
},

{
  nombre: "Zaithe",
  password: "lol",
  carta: {
    paragraphs: [
      {
        text: "Hola Zaithe. La verdad es que hay muchísimas cosas que podría decirte, aunque contigo siempre se me hace difícil hablar en serio porque eres muy chistoso y me haces reír incluso cuando no quiero. Aun así, quiero que sepas algo muy importante: te quiero muchísimo, aunque no siempre lo diga o no lo demuestre con abrazos.",
        images: ["/juli_1.png", "/juli_2.png"],
      },
      {
        text: "Te quiero en el alma, te adoro más de lo que imaginas, incluso desde antes de que nacieras. Todo el esfuerzo que hago, cada desvelo y cada cosa que intento mejorar en mi vida, muchas veces lo hago pensando en ti, porque vienes detrás de mí y quiero que tengas un ejemplo y un motivo para superarte y llegar muy, muy lejos.",
        images: ["/juli_3.png", "/juli_4.png"],
      },
      {
        text: "Eres increíblemente inteligente y muy pilas, no solo para los estudios sino para la vida. Tienes una forma de ver las cosas que me impresiona muchísimo. Además, admiro algo que tienes y que no a muchas personas les pasa: no te importa lo que los demás piensen de ti. Tú vives tu vida a tu manera, y eso es algo que yo también quisiera tener.",
        images: ["/juli_5.png", "/juli_6.png"],
      },
      {
        text: "Quiero que sepas que no eres una comparación con nadie, y mucho menos conmigo. Julito, tú eres increíble por ti mismo. Eres fuerte, resiliente y valiente. Si algo te duele, lo sientes, lo expresas, lloras si hace falta… y luego sigues adelante. Esa capacidad de levantarte es algo muy valioso y no todos la tienen.",
        images: ["/juli_7.png", "/juli_8.png"],
      },
      {
        text: "Es verdad que las notas no lo son todo y que un número no te define, pero también es cierto que estudiar es una ventaja que te estás regalando a ti mismo. No dejes de estudiar nunca, aunque sea cansado o aburrido. Créeme, a nadie le gusta estudiar, pero es un empujón enorme para tu futuro y para todo lo que quieres lograr.",
        images: ["/juli_9.png", "/juli_10.png"],
      },
      {
        text: "Nunca te detengas. Si llegas a una meta, sigue. Empújate a ti mismo cada vez más alto, porque sé que puedes lograr cosas enormes y llegar muy, muy lejos. Yo creo en ti con todo mi corazón.",
        images: ["/juli_11.png", "/juli_12.png"],
      },
      {
        text: "Me encanta cuando vienes a saludarme, cuando vienes a molestarme o simplemente a estar conmigo en el cuarto, aunque yo no siempre lo diga. Esos momentos me hacen muy feliz y los valoro muchísimo más de lo que imaginas.",
        images: ["/juli_13.png", "/juli_14.png"],
      },
      {
        text: "Y si alguna vez te cuesta hablar con un adulto o expresar lo que sientes, habla conmigo. No somos de la misma edad, pero yo ya pasé por muchas cosas y te entiendo más de lo que crees. Siempre voy a estar para ti.",
        images: ["/juli_15.png", "/juli_16.png", "/juli_17.png"],
      },
      {
        text: "Te quiero muchísimo. Feliz Navidad 🎄❤️",
      },
    ],
  },
},

  {
  nombre: "Ama",
  password: "galapagos",
  carta: {
    paragraphs: [
      {
        text: "Ama, siento que una sola carta no alcanzaría para decirte todo lo que quiero expresarte. El amor y la admiración que siento por ti van mucho más allá de las palabras, pero hoy quiero recordarte lo increíble que eres y lo profundamente orgullosa que estoy de ser tu hija.",
        images: ["/ama_1.png", "/ama_2.png"],
      },
      {
        text: "Siempre has sido un impulso para seguir adelante y jamás un motivo para rendirme. Me enseñaste a soñar, a esforzarme y a creer que cada esfuerzo tiene su recompensa. Esa frase vive conmigo y aparece justo cuando estoy cansada o a punto de rendirme.",
        images: ["/ama_3.png", "/ama_4.png"],
      },
      {
        text: "Más allá de mis metas personales, uno de mis mayores sueños es llenarte de orgullo y algún día darte las comodidades que tú me has dado. A tu lado la vida siempre ha estado llena de aventuras, viajes, sorpresas y recuerdos hermosos como Galápagos y tantos momentos que guardo en el corazón.",
        images: ["/ama_5.png", "/ama_6.png"],
      },
      {
        text: "Me gusta esta vida, me gusta estar aquí, me gusta mi casa y me siento muy feliz con lo que tengo. Después de un día cansado, saber que puedo llegar y darte un abrazo lo cambia todo. Todo lo que soy y todo lo que seré, es gracias a ti.",
        images: ["/ama_7.png", "/ama_8.png"],
      },
      {
        text: "Nunca pienses que fuiste una mala madre o que hiciste algo mal. Para mí, tu historia es un libro completo lleno de amor, fuerza y ejemplo. Todo lo que has hecho por mí y por Juli vive en mí cada día.",
        images: ["/ama_15.png", "/ama_10.png"],
      },
      {
        text: "Sigo avanzando porque tú vas delante de mí. Quiero alcanzarte, quiero ser tan buena y tan fuerte como tú. Tengo infinitos recuerdos contigo y ninguno es malo. Incluso los graciosos, como las tareas de matemáticas o aquella vez que pensé que había un fantasma y tú creíste que era un ladrón.",
        images: ["/ama_11.png", "/ama_12.png"],
      },
      {
        text: "Amo contar esas historias, traer a mis amigos a casa y que te conozcan. Me encanta sentir que siempre formas parte de mi vida. Tal vez dicen que tengo mamitis, pero yo lo veo como una fortuna inmensa: tenerte a mi lado y haber aprendido de ti lo que significa un hogar.",
        images: ["/ama_13.png", "/ama_14.png"],
      },
      {
        text: "Gracias por todo, ama. Gracias por tu amor, tu fuerza y tu calor. Espero compartir contigo esta Navidad y miles más. Te amo con todo mi corazón. Feliz Navidad ❤️",
        images: ["/ama_9.png", "/ama_16.png"],
      },
    ],
  },
},

  {
  nombre: "Padrino",
  password: "godofwar",
  carta: {
    paragraphs: [
      {
        text: "Padrino, la verdad no sé por dónde empezar esta carta. Creo que lo primero es agradecerle, porque más allá de ser un tío, siempre ha sido para mí una figura paterna. Alguien a quien siempre he podido acudir, con quien he tenido la confianza de hablar, de buscar consejo y de sentirme cuidada.",
        images: ["/padrino_1.png", "/padrino_2.png"],
      },
      {
        text: "Mi infancia estuvo llena de risas, locuras y momentos felices gracias a usted. Cosas que jamás hubiera imaginado, como inventar caídas para los peluches, y tantas ocurrencias más que hoy recuerdo con una sonrisa enorme. Crecí rodeada de alegría, de risas sinceras y de esa energía tan suya.",
        images: ["/padrino_3.png", "/padrino_4.png"],
      },
      {
        text: "Siempre lo he visto como un apoyo incondicional. Le tengo la confianza de preguntar, de pedir, de expresarme cuando necesito contar algo. Con usted siempre he sentido esa tranquilidad de familia, de estar en un lugar seguro donde puedo ser yo sin miedo.",
        images: ["/padrino_5.png"],
      },
      {
        text: "Le agradezco profundamente porque siempre ha celebrado mis logros como si fueran suyos. Por impulsarme a seguir adelante, a no conformarme, a exigirme más y a ser mejor persona. Aunque a veces me queje o diga que no, siempre tomo muy en cuenta sus palabras y trato de dar lo mejor de mí.",
        images: ["/padrino_6.png"],
      },
      {
        text: "Ahora, con la llegada del bebé, deseo de corazón que su vida se llene aún más de bendiciones y felicidad. Todos estamos muy ansiosos y felices por esta nueva etapa. Gracias por todo, lo quiero muchísimo y espero que pase una Navidad increíble.",
        images: ["/padrino_7.png","/padrino_8.png"],
      },
      {
        text: "Feliz Navidad ❤️",
      },
    ],
  },
},

  {
  nombre: "Madrina",
  password: "luna",
  carta: {
    paragraphs: [
      {
        text: "Holis madrina, quiero darle las gracias por apoyarnos y reconfortarnos cuando estamos tristes o cuando no estamos bien. Le agradezco profundamente por formar parte de mi familia y, sobre todo, por aceptarnos y hacernos sentir siempre parte de su círculo familiar.",
        images: ["/madrina_1.png"],
      },
      {
        text: "Me siento muy bien y muy tranquila cuando estoy a su lado. Es una tranquilidad especial, como el mar: paz, calma y seguridad. Además, la admiro muchísimo por su talento tan increíble. En el arte tiene algo único, como si pudiera plasmar exactamente lo que imagina y siente.",
        images: ["/madrina_2.png"],
      },
      {
        text: "También admiro su inteligencia y la capacidad que tiene para hacer muchas cosas a la vez. Espero que este año sea muy próspero para usted, porque se lo merece tanto, al igual que mi padrino y el nuevo bebé que todos esperamos con tanta ilusión.",
      },
      {
        text: "Gracias por todo su cariño, su apoyo y su presencia. Deseo pasar miles de Navidades más junto a usted y toda la familia. La quiero mucho. Feliz Navidad ❤️",
        images: ["/madrina_3.png"],
      },
    ],
  },
},

  {
  nombre: "Gordito",
  password: "roblox",
  carta: {
    paragraphs: [
      {
        text: "Jahircito, para empezar esta carta quiero decirte lo mucho que te quiero y lo mucho que te aprecio. Aunque nos peleemos, aunque seamos resentidos 24/7 y discutamos seguido, tú eres una parte muy importante de mi vida diaria.",
        images: ["/jahir_1.png", "/jahir_2.png"],
      },
      {
        text: "A veces no quiero jugar Roblox contigo y sé que puede parecer feo, pero créeme que muchas veces es porque estoy estresada con la universidad. Eso no cambia lo mucho que me gusta pasar tiempo contigo, jugar, hablar y compartir momentos.",
        images: ["/jahir_3.png", "/jahir_4.png"],
      },
      {
        text: "Jamás voy a olvidar cuando me hablaste tan serio para contarme que tu gran problema era que las chicas te siguen demasiado… pobrecito, problemas de ser guapo supongo 😂. Esos momentos contigo siempre me sacan una sonrisa.",
        images: ["/jahir_5.png", "/jahir_6.png"],
      },
      {
        text: "Eres un regalito navideño, una parte esencial de mi vida, de nuestra familia, de mi mami y del Juli. Aunque el Juli a veces sea odioso, todos te queremos muchísimo y te amamos tal como eres.",
        images: ["/jahir_7.png", "/jahir_8.png"],
      },
      {
        text: "Espero que estés muy feliz, que te vaya súper bien en la escuela y que disfrutes mucho esta nueva etapa. Ahora vas a conocer lo que es tener un compañero de vida: un hermanito que siempre estará contigo en lo que logres y en lo que no.",
        images: ["/jahir_9.png", "/jahir_10.png"],
      },
      {
        text: "Te quiero muchísimo, gordito. Feliz Navidad ❤️",
      },
    ],
  },
},

  {
  nombre: "Puchunga",
  password: "roblox",
  carta: {
    paragraphs: [
      {
        text: "Bueno puchunga… solo quiero empezar diciendo que no voy a jugar Roblox nunca más. Ja, ja, ja… mentira. La verdad es que desde el inicio te quise muchísimo, desde siempre, porque hemos sido las dos únicas mujeres entre tanto hombre. Desde que llegaste, supe que iba a tener con quién pintar uñas, peinar, compartir y vivir mil momentos, aunque a veces me estrese o no quiera.",
        images: ["/noe_1.png", "/noe_2.png"],
      },
      {
        text: "Aunque me estreses, me molestes, me digas yaminga, me jales el cabello y me saques de quicio, te quiero muchísimo. Muchísimo de verdad. Eres parte de mi corazón y de mi día a día, aunque yo diga que no, aunque ponga mala cara. En el fondo, siempre estoy feliz de tenerte.",
        images: ["/noe_3.png", "/noe_4.png"],
      },
      {
        text: "Te deseo muchos éxitos en la vida y, por favor, que no vuelvas a poner María Angélica Imperial en las pruebas… eso ya quedó grabado para siempre y prepárate psicológicamente porque nunca lo voy a olvidar. Deseo que sigas muy bien en notas, que sigas esforzándote y dando lo mejor de ti.",
        images: ["/noe_5.png", "/noe_6.png"],
      },
      {
        text: "Quiero que sepas que cuentas conmigo para todo. Eres como una hermana aquí, porque eres parte de mi mami y por eso te consideramos familia. Te amamos muchísimo de todo corazón. Aunque hacer deberes sea estresante, si algún día necesitas ayuda, ven… aunque me enoje, aunque te haga mala cara, igual te voy a ayudar.",
        images: ["/noe_7.png", "/noe_8.png"],
      },
      {
        text: "En serio, te quiero muchísimo y deseo que te vaya muy bien en la escuela, que seas feliz, que disfrutes esta etapa y que nunca olvides que aquí tienes alguien que siempre va a estar para ti. Feliz Navidad, puchunga ❤️",
        images: ["/noe_9.png", "/noe_10.png"],
      },
    ],
  },
},
  {
  nombre: "Tio Cris",
  password: "chullavida",
  carta: {
    paragraphs: [
      {
        text: "Buenos días, Tío Cris. Primero quiero desearle una excelente Navidad, llena de bendiciones, salud y mucha alegría. Que todo lo que emprenda siga yéndole muy bien y que este nuevo año llegue cargado de cosas buenas para usted y su familia.",
        images: ["/tio_cris_1.png", "/tio_cris_2.png"],
      },
      {
        text: "Le agradezco profundamente por todo. Siempre ha sido un apoyo y un pilar importante, alguien que celebra los logros y que está presente en los momentos que realmente importan. Eso se valora más de lo que a veces se dice.",
        images: ["/tio_cris_3.png", "/tio_cris_4.png"],
      },
      {
        text: "La verdad es que a su lado siempre hay risas. Usted tiene esa forma tan especial de animar el ambiente, de hacer que cualquier momento se vuelva divertido y ligero. Estar con ustedes es reírnos 24/7 de cualquier cosa al azar, y eso se agradece muchísimo.",
        images: ["/tio_cris_5.png", "/tio_cris_6.png"],
      },
      {
        text: "Le deseo una Navidad hermosa, un inicio de año lleno de éxitos y que todo le vaya increíble en sus proyectos y en la licorería. Que nunca falten las risas, la unión y los buenos momentos.",
      },
      {
        text: "Feliz Navidad 🎄❤️",
        images: ["/tio_cris_7.png", "/tio_cris_8.png"],
      },
    ],
  },
},

  {
  nombre: "Martincito",
  password: "dulce",
  carta: {
    paragraphs: [
      {
        text: "Hola Martincito, ¿cómo estás? Espero que estés súper bien. Quiero decirte que admiro muchísimo tu forma de ser. Eres una persona muy extrovertida, abierta y fácil de tratar. Tienes una energía tan tranquila y liviana que hace que las personas se sientan cómodas contigo casi de inmediato, y eso es algo muy especial.",
        images: ["/martincito_1.png", "/martincito_2.png"],
      },
      {
        text: "Quiero que sepas que puedes contar conmigo para lo que tú desees, para lo que necesites. Me gusta mucho pasar tiempo contigo, compartir pijamadas, jugar cualquier cosa o simplemente estar tranquilos. Eres muy respetuoso, caballeroso y sincero, y de verdad considero que eres un excelente hombre.",
        images: ["/martincito_3.png", "/martincito_4.png"],
      },
      {
        text: "Deseo que tengas muchísimo éxito en todo lo que te propongas. Si quieres hacer muchos amigos, cumplir sueños grandes o intentar cosas nuevas, hazlo sin miedo, pero siempre con cabeza fría y cuidándote. La vida es una sola y mereces vivirla a tu manera. Te quiero mucho y te deseo una Feliz Navidad.",
        images: ["/martincito_5.png", "/martincito_6.png"],
      },
    ],
  },
},
  {
  nombre: "Tia Sandry",
  password: "fitness",
  carta: {
    paragraphs: [
      {
        text: "Holis tía Sandry. Hoy quiero empezar deseándole una excelente Navidad y un inicio de año lleno de bendiciones. Usted es una persona muy importante para mí, alguien con quien siento la tranquilidad y la confianza de poder hablar libremente, sin miedo, sin juicios, simplemente siendo yo.",
        images: ["/tia_Sandry_1.png", "/tia_Sandry_2.png"],
      },
      {
        text: "Me da mucha paz saber que puedo contar con usted, que puedo expresar lo que pienso o siento y sentirme escuchada. Esa confianza que transmite es algo muy valioso y algo que aprecio muchísimo. Gracias por ser parte de mi vida y por estar siempre presente con su apoyo y su cariño.",
        images: ["/tia_Sandry_3.png", "/tia_Sandry_4.png"],
      },
      {
        text: "Le deseo de todo corazón muchos éxitos en todo lo que se proponga este año, que cada proyecto se llene de buenas oportunidades y que la vida le regale momentos llenos de alegría y paz. Cuídese mucho y recuerde que la quiero muchísimo. Feliz Navidad ❤️",
        images: ["/tia_Sandry_5.png", "/tia_Sandry_6.png"],
      },
    ],
  },
},

  {
  nombre: "Nanibu",
  password: "zoe",
  carta: {
    paragraphs: [
      {
        text: "Mi nanibuuu, mujer… te amo con el alma y con todo mi corazón. Siempre te lo he dicho: no eres solo mi amiga, eres como una hermana mayor para mí. Eres esa persona a la que recurro cuando me siento mal, cuando necesito apoyo, cuando necesito sentirme acompañada.",
        images: ["/nani_1.png", "/nani_2.png"],
      },
      {
        text: "Eres todo lo que yo no soy y, al mismo tiempo, todo lo que me inspira a ser mejor. Te admiro muchísimo por tu corazón tan grande, por tu forma de amar, por tu manera de cuidar a los demás. Dani, eres una persona increíble y profundamente importante en mi vida.",
        images: ["/nani_3.png", "/nani_4.png"],
      },
      {
        text: "No me importa quién se vaya o qué amistad se pierda mientras tú sigas aquí. Tú eres literalmente mi corazón. Cuentas conmigo en las buenas, en las malas y en las peores, porque estaría a tu lado hasta el fin del mundo sin pensarlo dos veces.",
        images: ["/nani_5.png", "/nani_6.png"],
      },
      {
        text: "Haría cualquier cosa por verte sonreír, porque te lo mereces todo. Mereces amor, tranquilidad, felicidad y que nunca olvides lo valiosa, inteligente y maravillosa que eres. Agradezco con el alma haberte conocido y que formes parte de mi vida.",
        images: ["/nani_7.png", "/nani_8.png"],
      },
      {
        text: "Mi vida no sería igual sin ti. Sabes que mi casa es tu casa, que mi familia te quiere, y que estoy para ti las 24 horas del día. Para hablar, reír, cantar o simplemente estar. A ti jamás te diría que no.",
        images: ["/nani_9.png", "/nani_10.png"],
      },
      {
        text: "Te amo con mi vida. Gracias por existir, por quedarte y por ser tú. Feliz Navidad, mi Dani ❤️",
      },
    ],
  },
},

  {
  nombre: "Cheche",
  password: "moto",
  carta: {
    paragraphs: [
      {
        text: "Holis Cheche, ¿cómo estás? Espero que estés súper bien y que ya no te duela la patita. Quería aprovechar esta Navidad para desearte que te vaya increíble en el trabajo, en todo lo que te propongas y en cada meta que quieras alcanzar como persona.",
        images: ["/cheche_1.png", "/cheche_2.png"],
      },
      {
        text: "La verdad es que eres alguien muy importante para mí. De alguna manera te siento como un primo, como una constante en mi vida, casi como las matemáticas (inevitables, pero necesarias 😂). Te quiero mucho, aunque a veces no sea muy presente por mensajes. Cuando nos vemos, sabes que te cuento todo.",
        images: ["/cheche_3.png", "/cheche_4.png"],
      },
      {
        text: "Cuídate mucho, por favor, ya no te choques 😅. Prometamos tomarnos fotos juntos algún día, porque me di cuenta de que casi no tenemos. Así que esta vez tuve que robarlas de tu Facebook, para recordar cuando tenías el cabello pintado. Gracias por estar, por ser tú y por formar parte de mi vida. Feliz Navidad ❤️",
      },
    ],
  },
},

]
