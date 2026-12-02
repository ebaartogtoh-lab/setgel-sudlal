const storyQuestions = [
    {
        scene: "Үзэгдэл 1: Эзэнгүй арал",
        bg: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)", // Далайн гүн өнгө
        question: "Та үл мэдэгдэх арал дээр сэрлээ. Ойролцоо хэдэн хүн мөн адил сэрж байгаа харагдана. Та хамгийн түрүүнд юу хийх вэ?",
        options: [
            { text: "Шууд тэдэн дээр очиж танилцан, хамтдаа юу хийх талаар ярилцана.", type: "E" },
            { text: "Эхлээд ганцаараа орчноо ажиглаж, нөхцөл байдлыг дотроо дүгнэнэ.", type: "I" }
        ]
    },
    {
        scene: "Үзэгдэл 2: Нууцлаг тэмдэглэл",
        bg: "linear-gradient(135deg, #134e5e, #71b280)", // Ширэнгэн ойн ногоон өнгө
        question: "Элсэн дээрээс хуучин газрын зураг болон хачирхалтай тэмдэглэгээ оллоо. Та үүнийг хэрхэн хүлээж авах вэ?",
        options: [
            { text: "Зураг дээрх бодит баримжаа, зайн хэмжээс, тэмдэглэгээг нарийн шалгана.", type: "S" },
            { text: "Энэ арлын цаана ямар нууц, домог нуугдаж байгаа бол гэж төсөөлөн бодно.", type: "N" }
        ]
    },
    {
        scene: "Үзэгдэл 3: Хүнсний хомсдол",
        bg: "linear-gradient(135deg, #3a1c71, #d76d77, #ffaf7b)", // Жаргах нарны өнгө
        question: "Багийн гишүүдийн дунд үлдсэн цорын ганц цэвэр усыг хэрхэн хуваах талаар маргаан гарлаа. Таны байр суурь?",
        options: [
            { text: "Хүн бүрийн биеийн жин, зарцуулсан хүчинд тааруулж хамгийн шударга, логик тооцооллоор хуваана.", type: "T" },
            { text: "Хэн нь хамгийн их ядарч, сэтгэлээр унасан байгааг харгалзаж, бие биедээ урам өгч зохицуулна.", type: "F" }
        ]
    },
    {
        scene: "Үзэгдэл 4: Аврах завь",
        bg: "linear-gradient(135deg, #232526, #414345)", // Шөнийн тэнгэрийн өнгө
        question: "Маргааш өглөө арлаас хөдлөх завь бэлэн боллоо. Шөнийг хэрхэн өнгөрөөх вэ?",
        options: [
            { text: "Маргааш өглөө яг хэдэн цагт хэн юу хийх нарийн төлөвлөгөө гаргаад эрт унтана.", type: "J" },
            { text: "Тэр үед нь л болно биз гээд оддыг ширтэж, түүдэг галын дэргэд чөлөөтэй сууна.", type: "P" }
        ]
    }
];

const personalityDescriptions = {
    "INTJ": { title: "Стратегич", desc: "Та бол бүх зүйлийг урьдчилан харж, нарийн төлөвлөгөө боловсруулдаг логик сэтгэлгээтэй хүн." },
    "INTP": { title: "Логикч", desc: "Та аливаа зүйлийн цаад учир шалтгааныг эрэлхийлдэг, шинийг санаачлагч сэтгэгч." },
    "ENTJ": { title: "Удирдагч", desc: "Та зоригтой, шийдэмгий бөгөөд ямар ч хүнд нөхцөлд багийг зохион байгуулж чаддаг." },
    "ENTP": { title: "Мэтгэлцэгч", desc: "Та сониуч, сэргэлэн бөгөөд шинэ сорилт, оюуны тоглоомд дуртай." },
    "INFJ": { title: "Өмгөөлөгч", desc: "Та бусдын сэтгэлийг гүнзгий ойлгодог, дотоод ертөнц баялаг, алсын хараатай хүн." },
    "INFP": { title: "Зуучлагч", desc: "Та уран сэтгэмжтэй, энэрэнгүй бөгөөд үргэлж сайн сайхан, утга учрыг эрэлхийлдэг." },
    "ENFJ": { title: "Зохион байгуулагч", desc: "Та бусдад урам зориг өгч, хүмүүсийг нэгтгэж чаддаг дулаахан удирдагч." },
    "ENFP": { title: "Идэвхжүүлэгч", desc: "Та эрч хүчтэй, бүтээлч бөгөөд амьдралын хором бүрээс шинэ боломжийг олж хардаг." },
    "ISTJ": { title: "Хариуцлагатан", desc: "Та бодит баримтад тулгуурладаг, найдвартай, эмх цэгцтэй хүн." },
    "ISFJ": { title: "Хамгаалагч", desc: "Та маш халамжтай, үнэнч бөгөөд ойр дотны хүмүүсээ хамгаалахад үргэлж бэлэн байдаг." },
    "ESTJ": { title: "Менежер", desc: "Та дэг журам, бодит үр дүнг эрхэмлэдэг, аливаа ажлыг гүйцэтгэх чадвар сайтай." },
    "ESFJ": { title: "Зөвлөх", desc: "Та нийтэч, тусархаг бөгөөд эргэн тойрныхоо хүмүүсийг аз жаргалтай байлгахыг хичээдэг." },
    "ISTP": { title: "Урлан бүтээгч", desc: "Та ямар ч гэнэтийн нөхцөлд сандардаггүй, практик сэтгэлгээтэй туршигч." },
    "ISFP": { title: "Уран бүтээлч", desc: "Та эрх чөлөөг эрхэмлэдэг, мэдрэмжтэй бөгөөд одоо цагтаа амьдарч чаддаг." },
    "ESTP": { title: "Адал явдал эрэлхийлэгч", desc: "Та эрсдэлээс айдаггүй, хурдан сэтгэдэг, үйлдэл хийх дуртай эрч хүчтэй хүн." },
    "ESFP": { title: "Зугаацуулагч", desc: "Та амьдралыг баяр баясгалантай болгодог, хөгжилтэй, нийтэч нэгэн." }
};

let currentQuestionIndex = 0;
let scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
const sceneBadge = document.getElementById("scene-badge");
const optionsContainer = document.getElementById("options-container");
const progressBar = document.getElementById("progress");

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    currentQuestionIndex = 0;
    scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    showQuestion();
}

function showQuestion() {
    const currentQ = storyQuestions[currentQuestionIndex];
    
    // Дэвсгэр өнгө болон текстүүдийг шинэчлэх
    document.body.style.background = currentQ.bg;
    sceneBadge.textContent = currentQ.scene;
    questionText.textContent = currentQ.question;
    
    // Прогресс бар шинэчлэх
    const progressPercent = ((currentQuestionIndex) / storyQuestions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Сонголтуудыг үүсгэх
    optionsContainer.innerHTML = "";
    currentQ.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option.text;
        button.classList.add("option-btn");
        button.addEventListener("click", () => selectOption(option.type));
        optionsContainer.appendChild(button);
    });
}

function selectOption(type) {
    scores[type]++;
    currentQuestionIndex++;

    if (currentQuestionIndex < storyQuestions.length) {
        showQuestion();
    } else {
        progressBar.style.width = "100%";
        setTimeout(showResult, 300);
    }
}

function showResult() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    document.body.style.background = "linear-gradient(135deg, #1a1a2e, #16213e)";

    // MBTI төрлийг тооцоолох
    const mbti = 
        (scores.E >= scores.I ? "E" : "I") +
        (scores.S >= scores.N ? "S" : "N") +
        (scores.T >= scores.F ? "T" : "F") +
        (scores.J >= scores.P ? "J" : "P");

    document.getElementById("mbti-type").textContent = mbti;
    document.getElementById("mbti-title").textContent = personalityDescriptions[mbti].title;
    document.getElementById("mbti-desc").textContent = personalityDescriptions[mbti].desc;
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
}