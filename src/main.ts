import Alpine from "alpinejs";

(window as any).Alpine = Alpine;



type Quizz = {
  id: string;
  question: string;
  answer: string;
  categoryId: string;
  category: string;
  difficulty: string;
  badAnswers: string[];
};

const questions: Quizz[] = [
  {
    id: "cmck8wdv4005ahzro41luqgfd",
    question:
      "Quel est le métier d’Obélix dans les aventures d’Astérix et Obélix ?",
    answer: "Tailleur et livreur de menhirs",
    categoryId: "cmck8wdgi0003hzroikw9krfe",
    category: "tv_cinema",
    difficulty: "facile",
    badAnswers: ["Chef de village", "Chasseur de sanglier", "Forgeron"],
  },
  {
    id: "cmck8wdus0012hzroiuib02zb",
    question: "Dans quelle série a joué l'acteur Jim Parsons ?",
    answer: "The Big Bang Theory",
    categoryId: "cmck8wdgi0003hzroikw9krfe",
    category: "tv_cinema",
    difficulty: "facile",
    badAnswers: [
      "How I met your mother",
      "Game of Thrones",
      "La petite maison dans la prairie",
    ],
  },
  {
    id: "cmck8wdus0013hzroulcqgayv",
    question: "Qui animait le jeu télévisé le Bigdil ?",
    answer: "Vincent Lagaf'",
    categoryId: "cmck8wdgi0003hzroikw9krfe",
    category: "tv_cinema",
    difficulty: "facile",
    badAnswers: ["Philippe Risoli", "Laurence Boccolini", "Nagui"],
  },
  {
    id: "cmck8wdv1002whzro4afauftv",
    question: "Comment s'appelle le frère de Sasuke Uchiwa ?",
    answer: "Itachi",
    categoryId: "cmck8wdgi0003hzroikw9krfe",
    category: "tv_cinema",
    difficulty: "facile",
    badAnswers: ["Obito", "Madara", "Kakashi"],
  },
  {
    id: "cmck8wdv7007vhzrogq3nbz9p",
    question:
      'Dans quel série peut-on entendre la phrase suivante : "Faut arrêter ces conneries de nord et de sud ! Une fois pour toutes, le nord, suivant comment on est tourné, ça change tout !"',
    answer: "Kaamelott",
    categoryId: "cmck8wdgi0003hzroikw9krfe",
    category: "tv_cinema",
    difficulty: "facile",
    badAnswers: ["Loïs & Clarck", "Caméra Café", "Game of Thrones"],
  },
];

type TransformedQuestion = Quizz & { answers: string[]}

/* const fetchTransformedQuestions = Question= questions.map(question =>  ({
    ...question,
    answers: [question.answer, ...question.badAnswers].sort(() => Math.random() - 0.5)
}))

 */


async function getData() {
      const url = "https://quizzapi.jomoreschi.fr/api/v2/quiz?limit=5&category=tv_cinema&difficulty=facile";
        const response = await fetch(url);
        const result = await response.json();
        const questions = result.quizzes.map((question : Quizz)=>({ 
          ...question,
        answers: [question.answer, ...question.badAnswers].sort(() => Math.random() - 0.5)
        }))

      return questions    
}



        Alpine.store('question', {
          questions: [],
          currentQuestionIndex: 0,
          isValidated:false,
          


            get currentQuestion()
            {
              
              return this.questions[this.currentQuestionIndex]
            },
            validate: function(event) {

            
             if(new FormData(event.target).get('radio-1'))
             {
                this.isValidated = true
             }
              
            },
            nextQuestion() {
                    if (this.currentQuestionIndex < this.questions.length - 1) {
                      this.isValidated = false;
                      this.currentQuestionIndex++;
                        
                    } else {
                        alert("Quiz terminé !");
                    }
                },

                prevQuestion() {
                  this.currentQuestionIndex--;
                },
  
      
            async init(){
               this.questions = await getData()
                
            }
      })

      //mettre la bonne réponse en vert et la mauvaise en rouge check 
     // passer a la question suivante dés qu'on a la bonne réponse 


    Alpine.start();