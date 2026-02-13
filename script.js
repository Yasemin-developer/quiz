
const start_btn=document.querySelector('#start-btn')
const start_screen=document.querySelector('#start-screen')
const quiz_screen=document.querySelector('#quiz-screen')
const result_screen=document.querySelector('#result-screen')
const options_container=document.querySelector('#options-container')
const tekrar_dene_btn=document.querySelector('#result-screen button')
 let currentQuestion=0
 let currentScore=0
 let questionNumber=document.querySelector('#question-number')
 let scoreBoard=document.querySelector('#score-board')
let finalScore=document.querySelector('#final-score')
 

  start_btn.classList.add("hvr-float-shadow")
  tekrar_dene_btn.classList.add("hvr-float-shadow")

// soru objelerinden oluşan  array
    const quizQuestions = [
  {
    question: "Hangisi JavaScript'te bir veri türü değildir?",
    options: ["A - Number", "B - String", "C - Boolean", "D - Character"],
    correctAnswer:"D - Character" , 
    score: 25
  },
  {
    question: "Aşağıdaki seçeneklerden hangisi bir dizi (array) oluşturmanın doğru yoludur?",
    options: [
      "A - let arr = {1,2,3}",
      "B - let arr = [1,2,3]",
      "C - let arr = (1,2,3)",
      "D - let arr = <1,2,3>"
    ],
    correctAnswer:  "B - let arr = [1,2,3]",
    score: 25
  },
  {
    question: "JavaScript'te bir değişkenin değerini değiştiremezsiniz. Hangisi bu tür değişkeni tanımlar?",
    options: ["A - var", "B - let", "C - const", "D - function"],
    correctAnswer: "C - const", 
    score: 25
  },
  {
    question: "Aşağıdaki hangisi JavaScript'te fonksiyon tanımlamanın doğru yoludur?",
    options: [
      "A - function myFunc() {}",
      "B - func myFunc() {}",
      "C - def myFunc() {}",
      "D - function: myFunc() {}"
    ],
    correctAnswer:  "A - function myFunc() {}", 
    score: 25
  }
]

//başlatma butunona basınca start-screen ekrandan kaybolup yerine quiz-screen gelir
start_btn.addEventListener(('click'),()=>{


 
 start_screen.classList.remove("active")
 start_screen.classList.add("hidden")
  quiz_screen.classList.remove("hidden")
  quiz_screen.classList.add("active")

 console.log("işlem başarılı")
  
  // ilk soru tetiklenir
 showQuestion(currentQuestion)

})


/* ******************************************* */
   
//seçeneklere basınca doğruluğu yada  yanlışlığı kontrol edilip score hesaplanıyor
   options_container.addEventListener(('click'),(e)=>{
     
    //basılan yerin buton olup olmadığını kontrol eder
    let pressedOption=e.target.closest(".option-btn")
    if(!pressedOption){return;}
    
    

    console.log("başarıyla basıldı")
     
    if(pressedOption.textContent===quizQuestions[currentQuestion]["correctAnswer"]){
      currentScore += 25
    }
     
    ++currentQuestion
    
    //eğer soru kalmadıysa mevcut ekranı kapatıp result screen açılıyor
   if(currentQuestion===quizQuestions.length){
      quiz_screen.classList.remove("active")
    quiz_screen.classList.add("hidden")
    result_screen.classList.remove("hidden")
    result_screen.classList.add("active")
    showResultScreen(currentScore)
   }
   //yoksa sonraki soruya geçiyor
   else{
     showQuestion(currentQuestion)
   }

   })


   //soru , seçenekler ve mevcut score gösteriliyor
  function showQuestion(currentQuestion){
     
    //her yeni soruda seçenekler kutucuğu temizleniyor
    options_container.innerHTML=""
     
    // soru metni diziden alınıp ilgili yere yerleştiriliyor
     let questionText=quizQuestions[currentQuestion]["question"]
      document.querySelector('#question-text').textContent=questionText
     
      // her soru için seçenekleri tutacak boş bir dizi oluşturulu
       let option_btn=[]

    // button oluştulup  içindeki alanlar dolduruluyor
   for(let i=0;i<quizQuestions[currentQuestion]["options"].length;i++){
    option_btn[i]=document.createElement('button')
    option_btn[i].classList.add("hvr-rectangle-in","hvr-grow-shadow","option-btn")
    option_btn[i].textContent=quizQuestions[currentQuestion]["options"][i]
    options_container.appendChild(option_btn[i])
   }

    // mevcut skor ve soru numarasını gösteriyor
     scoreBoard.innerHTML=`PUAN : ${currentScore}`
    questionNumber.innerHTML=`${currentQuestion + 1}/${quizQuestions.length}`
   
  
  }

    //final skorunu gösteren ekran açılıyor
   function showResultScreen(currentScore){
     finalScore.innerHTML=`${currentScore}`
  }

