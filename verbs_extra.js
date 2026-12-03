const EXTRA_VERB_CHARTS = [
  {
    title: "4. TENER — To Have (Present Tense)",
    rule: "Used for things you own, family members, and even your age ('Tengo doce años' = I am 12 years old).",
    rows: [
      ["Yo tengo", "I have — Yo tengo un perro y un gato. (I have a dog and a cat.)"],
      ["Tú tienes", "You have — Tú tienes una bicicleta. (You have a bike.)"],
      ["Usted / Él / Ella tiene", "He/She has — Él tiene un cuaderno. (He has a notebook.)"],
      ["Nosotros / Nosotras tenemos", "We have — Nosotros tenemos tarea. (We have homework.)"],
      ["Vosotros / Vosotras tenéis", "You all have (Spain) — Vosotros tenéis tiempo."],
      ["Ustedes / Ellos / Ellas tienen", "They have — Ellos tienen muchos libros. (They have many books.)"]
    ]
  },
  {
    title: "5. SER vs. ESTAR — Both Mean 'To Be'!",
    rule: "SER is for permanent traits (who you are, jobs, origin). ESTAR is for feelings and locations (where you are right now).",
    rows: [
      ["SER: Yo soy / Tú eres / Él es", "I am / You are / He is — Yo soy escritor. (I am a writer.)"],
      ["SER: Nosotros somos / Ellos son", "We are / They are — Ellos son estudiantes. (They are students.)"],
      ["ESTAR: Yo estoy / Tú estás / Él está", "I am / You are / He is — Yo estoy en casa. (I am at home.)"],
      ["ESTAR: Nosotros estamos / Ellos están", "We are / They are — Estamos felices. (We are happy.)"]
    ]
  },
  {
    title: "6. VIVIR & ESCRIBIR — Regular -IR Verbs (Present Tense)",
    rule: "Drop -IR and add: -o, -es, -e, -imos, -ís, -en.",
    rows: [
      ["Yo vivo / Yo escribo", "I live / I write — Yo escribo un libro. (I write a book.)"],
      ["Tú vives / Tú escribes", "You live / You write — Tú vives en Georgia."],
      ["Él / Ella vive / escribe", "He/She lives / writes — Ella escribe historias."],
      ["Nosotros vivimos / escribimos", "We live / We write — Nosotros vivimos aquí."],
      ["Ellos / Ustedes viven / escriben", "They live / They write — Ellos escriben mucho."]
    ]
  },
  {
    title: "7. PAST TENSE (Preterite — Completed Actions)",
    rule: "To talk about what ALREADY happened yesterday, change the verb endings! Notice how -AR verbs use -é/-aste/-ó, while -ER/-IR verbs use -í/-iste/-ió.",
    rows: [
      ["HABLAR (Past): Yo hablé", "I spoke — Ayer yo hablé con mi maestro."],
      ["HABLAR (Past): Tú hablaste / Él habló", "You spoke / He spoke — Él habló en clase."],
      ["COMER (Past): Yo comí", "I ate — Ayer yo comí pizza. (Yesterday I ate pizza.)"],
      ["COMER (Past): Tú comiste / Él comió", "You ate / He ate — Ella comió desayuno."],
      ["ESCRIBIR (Past): Yo escribí", "I wrote — Yo escribí una película. (I wrote a movie.)"],
      ["IR (Past): Yo fui / Él fue / Ellos fueron", "I went / He went / They went — Fuimos al parque. (We went to the park.)"]
    ]
  },
  {
    title: "8. FUTURE TENSE (What Will Happen)",
    rule: "Easy Trick: Use 'Ir a + verb' (I am going to...). Or for true Future Tense, keep the WHOLE verb (like Escribir) and attach: -é, -ás, -á, -emos, -éis, -án!",
    rows: [
      ["Easy Future: Yo voy a escribir", "I am going to write — Voy a escribir hoy."],
      ["True Future (Yo): Yo escribiré", "I will write — Yo escribiré un libro famoso."],
      ["True Future (Tú): Tú escribirás", "You will write — Tú escribirás una escena."],
      ["True Future (Él/Ella): Él escribirá", "He will write — Él descubrirá un fósil."],
      ["True Future (Nosotros): Escribiremos", "We will write — Nosotros crearemos una película."],
      ["True Future (Ellos): Ellos escribirán", "They will write — Ellos viajarán al espacio."]
    ]
  },
    {
    title: "9. THE PERSONAL 'A' & 'A MI / A TU / AL / A LA'",
    rule: "Use 'a' before a person or pet receiving the action (Personal 'a'), or to mean 'to / at' a place. Never use Personal 'a' before objects!",
    rows: [
      ["Personal 'a' + Person", "Yo ayudo a mi mamá. (I help my mom.) / Yo veo a mi hermano. (I see my brother.)"],
      ["Personal 'a' + El = Al", "Yo llamo al doctor. (I call the doctor.) / Yo miro al perro. (I look at the dog.)"],
      ["Personal 'a' + La = A la", "Yo escucho a la maestra. (I listen to the teacher.)"],
      ["Objects (NO Personal 'a')", "Yo veo el carro. (I see the car.) / Yo como la pizza. (I eat the pizza.)"],
      ["'A' for Direction (To / At)", "Voy al parque (a + el) / Voy a la tienda / Voy a tu casa (to your house)."]
    ]
  }, 
    {
    title: "10. Poder (To Be Able To / Can — Stem-Changing o → ue)",
    rule: "'Poder' is a 'boot verb': the 'o' changes to 'ue' in yo, tú, él/ella, and ellos, while nosotros stays 'podemos'!",
    rows: [
      ["Yo puedo", "I can / I am able to"],
      ["Tú puedes", "You can"],
      ["Él / Ella puede", "He / She can"],
      ["Nosotros podemos", "We can (no stem change!)"],
      ["Ellos pueden", "They can"]
    ]
  },
  {
    title: "11. Saber vs. Conocer (Both Mean 'To Know'!)",
    rule: "Use SABER for facts, information, and skills ('sé nadar' = I know how to swim). Use CONOCER for people, places, and familiarity ('conozco el museo' = I know the museum).",
    rows: [
      ["Yo sé / Yo conozco", "I know (fact) / I know (person/place)"],
      ["Tú sabes / Tú conoces", "You know (fact) / You know (person/place)"],
      ["Él sabe / Él conoce", "He knows (fact) / He knows (person/place)"],
      ["Nosotros sabemos / conocemos", "We know"],
      ["Ellos saben / conocen", "They know"]
    ]
  },
  {
    title: "12. Verbos Reflexivos (Daily Routine: Lavarse, Levantarse)",
    rule: "When someone does an action to themselves, put a reflexive pronoun (me, te, se, nos, se) right before the conjugated verb!",
    rows: [
      ["Yo me levanto", "I get (myself) up"],
      ["Tú te lavas las manos", "You wash your hands"],
      ["Él / Ella se prepara", "He / She gets ready"],
      ["Nosotros nos vestimos", "We get dressed"],
      ["Ellos se duermen", "They fall asleep"]
    ]
  },
  {
    title: "13. El Pasado Simple (Preterite — Completed Past Actions)",
    rule: "To talk about what happened yesterday at the dig site, swap -AR endings for (-é, -aste, -ó, -amos, -aron) and -ER/-IR endings for (-í, -iste, -ió, -imos, -ieron).",
    rows: [
      ["Yo excavé / Yo descubrí", "I excavated / I discovered"],
      ["Tú excavaste / Tú descubriste", "You excavated / You discovered"],
      ["Él excavó / Él descubrió", "He excavated / He discovered"],
      ["Nosotros excavamos / descubrimos", "We excavated / We discovered"],
      ["Ellos excavaron / descubrieron", "They excavated / They discovered"]
    ]
  }


];

VERB_CHARTS.push(...EXTRA_VERB_CHARTS);
