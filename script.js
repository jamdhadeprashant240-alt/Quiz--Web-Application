// QUIZ MASTER PRO
// 8 Categories - 20 Questions Each

const quizData = {
"Computer Engineering": [
["What does CPU stand for?",["Central Processing Unit","Computer Personal Unit","Central Program Utility","Control Processing User"],0],
["Which language structures web pages?",["CSS","HTML","SQL","Python"],1],
["Which data structure follows FIFO?",["Stack","Tree","Queue","Graph"],2],
["Which is an operating system?",["Linux","MySQL","HTML","Oracle"],0],
["What does RAM stand for?",["Read Access Memory","Random Access Memory","Run Active Memory","Remote Access Module"],1],
["Which protocol is secure for browsing?",["FTP","HTTP","HTTPS","SMTP"],2],
["Which number system uses 0 and 1?",["Decimal","Octal","Hexadecimal","Binary"],3],
["Which SQL command retrieves records?",["SELECT","UPDATE","DELETE","INSERT"],0],
["Which OOP concept hides implementation?",["Inheritance","Encapsulation","Polymorphism","Compilation"],1],
["Python file extension?",[".java",".html",".py",".css"],2],
["Which device connects networks?",["Switch","Hub","Repeater","Router"],3],
["Which memory is volatile?",["RAM","ROM","SSD","DVD"],0],
["What does URL stand for?",["Universal Record Link","Uniform Resource Locator","Unified Routing Language","User Resource List"],1],
["Which technique combines subproblems?",["Greedy","Brute Force","Divide and Conquer","Random Search"],2],
["Which key uniquely identifies a database row?",["Foreign Key","Candidate Value","Index File","Primary Key"],3],
["Which command checks network reachability?",["ping","mkdir","copy","format"],0],
["Binary search complexity?",["O(n)","O(log n)","O(n²)","O(1) always"],1],
["Which translates source code to machine code?",["Browser","Editor","Compiler","Database"],2],
["Which topology uses a central node?",["Ring","Bus","Mesh","Star"],3],
["What does API stand for?",["Application Programming Interface","Applied Program Internet","Advanced Process Integration","Application Protocol Input"],0]
],

"Civil Engineering": [
["Main binder in concrete?",["Cement","Timber","Glass","Bitumen"],0],
["SI unit of stress?",["Newton","Pascal","Joule","Watt"],1],
["Which test measures concrete workability?",["Impact","Tensile","Slump","Hardness"],2],
["What does a contour line join?",["Equal rainfall","Equal pressure","Equal temperature","Equal elevation"],3],
["Instrument used for levelling?",["Dumpy Level","Theodolite","Planimeter","Barometer"],0],
["Main purpose of foundation?",["Decoration","Transfer loads safely to soil","Waterproof paint","Reduce room height"],1],
["Which aggregate property affects concrete strength?",["Colour","Shape","Strength","Packaging"],2],
["Beam fixed at one end and free at other?",["Simply Supported","Continuous","Overhanging","Cantilever"],3],
["Approximate pH of neutral water?",["7","3","10","14"],0],
["Test used to determine soil liquid limit?",["CBR","Casagrande Cup","Slump","Los Angeles"],1],
["Structure carrying traffic over an obstacle?",["Dam","Retaining Wall","Bridge","Tunnel Lining"],2],
["Usual unit of discharge?",["kg","m²","km","m³/s"],3],
["Cement suitable for early strength?",["Rapid Hardening Cement","Low Heat Cement","Sulphate Resisting Cement","White Cement"],0],
["What does RCC stand for?",["Road Cement Concrete","Reinforced Cement Concrete","Rapid Curing Compound","Recycled Concrete Course"],1],
["Plane table method for locating details?",["Chain","Compass","Radiation","Sounding"],2],
["Main function of retaining wall?",["Support Roof","Carry Signals","Store Cement","Resist Lateral Earth Pressure"],3],
["Test for abrasion resistance of aggregates?",["Los Angeles Abrasion","Slump","Vicat","Proctor"],0],
["Purpose of curing concrete?",["Change Colour","Maintain Moisture for Hydration","Remove Cement","Increase Aggregate Size"],1],
["Building drawing showing top view?",["Elevation","Section","Plan","Perspective"],2],
["Which soil is generally most permeable?",["Clay","Silt","Peat","Gravel"],3]
],

"Artificial Intelligence": [
["What does AI stand for?",["Artificial Intelligence","Automated Internet","Advanced Information","Applied Interface"],0],
["What does ML stand for?",["Machine Logic","Machine Learning","Model Language","Memory Learning"],1],
["Learning using labelled examples?",["Unsupervised","Reinforcement","Supervised","Transfer Only"],2],
["Which algorithm is used for classification?",["K-means","Apriori","PCA","Decision Tree"],3],
["Purpose of training dataset?",["Teach Model Patterns","Display Results","Store Passwords","Compress Images"],0],
["Technique that groups similar data?",["Regression","Clustering","Sorting","Encryption"],1],
["Neural networks are inspired by?",["File Systems","Databases","Human Brain","Compiler Design"],2],
["Fraction of correct predictions?",["Recall","Precision","F1 Score","Accuracy"],3],
["What does NLP stand for?",["Natural Language Processing","Neural Logic Program","Network Learning Protocol","Numeric Language Parsing"],0],
["Example of computer vision?",["Sorting a List","Detecting Objects in Images","Sending Email","Compiling Code"],1],
["What is overfitting?",["Model Too Simple","No Parameters","Memorizes Training Data Poorly Generalizes","Instant Training"],2],
["Method to reduce overfitting?",["Adding Noise Labels","Removing All Data","Increasing Complexity","Regularization"],3],
["What is an AI agent?",["System That Perceives and Acts","Monitor","Database Table","Programming Font"],0],
["Algorithm for dimensionality reduction?",["Linear Search","PCA","Bubble Sort","DFS"],1],
["CNN commonly processes?",["Relational Tables","Audio Cables","Images","Network Packets"],2],
["Learning using rewards and penalties?",["Supervised","Unsupervised","Batch","Reinforcement"],3],
["What is a feature in ML?",["Input Variable","Certificate","Programming Language","Computer Port"],0],
["Important issue in AI ethics?",["Screen Brightness","Algorithmic Bias","Keyboard Layout","File Extension"],1],
["What does a chatbot do?",["Repair Hardware","Compile Programs","Interact Through Conversation","Manage Power"],2],
["Which dataset evaluates a trained model?",["Training Set","Source Code","Cache","Test Set"],3]
],

"Mechanical Engineering": [
["Law relating stress and strain?",["Hooke's Law","Newton's Cooling Law","Boyle's Law","Faraday's Law"],0],
["SI unit of force?",["Pascal","Newton","Watt","Joule"],1],
["Device converting heat into mechanical work?",["Pump","Compressor","Heat Engine","Condenser"],2],
["Process joining metals by melting edges?",["Casting","Forging","Rolling","Welding"],3],
["SI unit of power?",["Watt","Newton","Pascal","Kelvin"],0],
["Gear having teeth parallel to its axis?",["Bevel Gear","Spur Gear","Worm Gear","Rack"],1],
["Instrument measuring temperature?",["Tachometer","Barometer","Thermometer","Manometer"],2],
["Law introducing conservation of energy?",["Zeroth Law","Second Law","Third Law","First Law"],3],
["Main function of lathe machine?",["Remove Material from Rotating Workpiece","Measure Pressure","Generate Electricity","Join Concrete"],0],
["Resistance to indentation?",["Ductility","Hardness","Malleability","Elasticity"],1],
["Bearing supporting radial loads?",["Thrust","Footstep","Journal","Magnetic Compass"],2],
["Main purpose of a pump?",["Increase Temperature","Reduce Density","Measure Speed","Move Fluids"],3],
["Ideal cycle for spark ignition engine?",["Otto","Diesel","Rankine","Brayton"],0],
["Metal shaping by compressive force?",["Drilling","Forging","Turning","Grinding"],1],
["What does CNC stand for?",["Central Numeric Control","Computer Network Cutting","Computer Numerical Control","Controlled New Casting"],2],
["Instrument measuring rotational speed?",["Calorimeter","Hydrometer","Dynamometer","Tachometer"],3],
["Which material is ferrous?",["Cast Iron","Aluminium","Copper","Brass"],0],
["SI unit of pressure?",["Joule","Pascal","Watt","Ampere"],1],
["Operation making a cylindrical hole?",["Milling","Turning","Drilling","Shaping"],2],
["Component storing rotational energy?",["Clutch","Brake","Gearbox","Flywheel"],3]
],

"Electrical Engineering": [
["SI unit of electric current?",["Ampere","Volt","Ohm","Watt"],0],
["Which law states V = IR?",["Faraday","Ohm","Lenz","Coulomb"],1],
["Device converting AC to DC?",["Inverter","Transformer","Rectifier","Alternator"],2],
["Unit of electrical resistance?",["Volt","Ampere","Watt","Ohm"],3],
["Instrument measuring current?",["Ammeter","Voltmeter","Wattmeter","Energy Meter"],0],
["Transformer works on which principle?",["Electrolysis","Mutual Induction","Photoelectric Effect","Heating Effect"],1],
["Household electricity supply is?",["DC Only","High Frequency AC","AC","Three Phase DC"],2],
["Power factor of purely resistive circuit?",["0","0.5","-1","1"],3],
["Good electrical conductor?",["Copper","Rubber","Glass","Wood"],0],
["Device protecting circuit from excess current?",["Capacitor","Fuse","Diode","Resistor"],1],
["Unit of capacitance?",["Henry","Ohm","Farad","Tesla"],2],
["Machine converting mechanical to electrical energy?",["Motor","Transformer","Rectifier","Generator"],3],
["What does LED stand for?",["Light Emitting Diode","Low Energy Device","Linear Electric Display","Light Electronic Detector"],0],
["Law giving direction of induced EMF?",["Ohm","Lenz","Kirchhoff Current","Joule"],1],
["Component storing energy in magnetic field?",["Resistor","Capacitor","Inductor","Fuse"],2],
["Frequency of standard Indian AC supply?",["25 Hz","60 Hz","100 Hz","50 Hz"],3],
["Connection having same voltage across branches?",["Parallel","Series","Open","Short"],0],
["Unit of electrical energy in billing?",["Watt","Kilowatt-hour","Ampere","Volt"],1],
["Semiconductor allowing current mainly one way?",["Transformer","Inductor","Diode","Relay"],2],
["Instrument measuring potential difference?",["Ammeter","Ohmmeter","Wattmeter","Voltmeter"],3]
],

"Electronics & Telecommunication": [
["Basic function of diode?",["Allow Current Mainly One Direction","Store Magnetic Energy","Amplify Sound Mechanically","Measure Temperature"],0],
["Component used for amplification?",["Resistor","Transistor","Fuse","Switch"],1],
["What does IC stand for?",["Input Circuit","Internal Connection","Integrated Circuit","Inductor Coil"],2],
["Gate output is 1 only when all inputs are 1?",["OR","NOT","XOR","AND"],3],
["Device converting sound into electrical signal?",["Microphone","Speaker","LED","Photodiode"],0],
["Unit of frequency?",["Volt","Hertz","Ohm","Farad"],1],
["Modulation varying carrier amplitude?",["FM","PM","AM","PCM"],2],
["Instrument displaying electrical waveforms?",["Multimeter","Ammeter","Frequency Counter","Oscilloscope"],3],
["Which is a universal logic gate?",["NAND","AND","OR","XOR"],0],
["Full form of PCB?",["Power Control Board","Printed Circuit Board","Primary Circuit Battery","Programmed Chip Base"],1],
["Common semiconductor used in LEDs?",["Wood","Ceramic","Gallium Arsenide Compounds","Copper Wire"],2],
["Directional communication antenna?",["Isotropic Radiator","Loop","Dipole","Yagi-Uda"],3],
["What does ADC do?",["Converts Analog to Digital","Converts DC to AC","Amplifies Current","Stores Charge"],0],
["Filter passing low frequencies?",["High-pass","Low-pass","Band-stop","Notch"],1],
["Output of NOT gate?",["Same Input","Always 1","Complement of Input","Always 0"],2],
["Communication medium using light in glass?",["Coaxial Cable","Twisted Pair","Radio Wave","Optical Fibre"],3],
["Component storing electric charge?",["Capacitor","Diode","Transistor","Relay"],0],
["Satellite navigation system?",["Bluetooth","GPS","NFC","Ethernet"],1],
["Bandwidth describes?",["Battery Capacity","Antenna Height","Frequency Range or Data Capacity","Resistance"],2],
["Device converting electrical signals into sound?",["Microphone","Photodiode","Modem","Speaker"],3]
],

"Information Technology": [
["What does IT stand for?",["Information Technology","Internet Transfer","Integrated Terminal","Input Technique"],0],
["Language used for database queries?",["HTML","SQL","CSS","XML"],1],
["Protocol assigning IP addresses automatically?",["HTTP","FTP","DHCP","SMTP"],2],
["Example of cloud storage?",["Local RAM","CPU Cache","DVD Drive","Online File Storage"],3],
["What does DNS translate?",["Domain Names to IP Addresses","Images to Text","Code to Binary","Emails to Files"],0],
["Version control system?",["Photoshop","Git","Excel","PowerPoint"],1],
["What does HTTPS add to HTTP?",["Faster Keyboard","Image Compression","Encrypted Communication using TLS","More Pixels"],2],
["Database model storing data in tables?",["Hierarchical","Network","Document","Relational"],3],
["Common cybersecurity practice?",["Strong Unique Passwords","Share Passwords","Ignore Updates","Open Unknown Attachments"],0],
["Purpose of firewall?",["Increase Screen Size","Filter Network Traffic","Print Documents","Cool CPU"],1],
["Structured data exchange format?",["MP3","JPG","JSON","EXE"],2],
["What does SaaS stand for?",["Storage as a System","Software and Security","Server as a Service","Software as a Service"],3],
["HTTP method to retrieve data?",["GET","POST","PATCH","DELETE"],0],
["What is two-factor authentication?",["Two Usernames","Two Different Verification Factors","Two Browsers","Two Emails"],1],
["Common server operating system?",["MS Paint","PowerPoint","Linux","HTML"],2],
["What does URL stand for?",["Universal Route Link","User Reference Location","Unified Resource Line","Uniform Resource Locator"],3],
["Tool used to test API endpoints?",["Postman","Calculator","Notepad","Paint"],0],
["What is a backup?",["Faster CPU","Copy of Data for Recovery","Network Cable","Monitor"],1],
["Technology allowing virtual machines on one host?",["Rasterization","Compilation","Virtualization","Pagination"],2],
["What is phishing?",["Safe Backup","Programming Language","Database Index","Deceptive Attempt to Obtain Sensitive Information"],3]
],

"Chemical Engineering": [
["SI unit of amount of substance?",["Mole","Kilogram","Kelvin","Pascal"],0],
["Law relating pressure and volume at constant temperature?",["Charles","Boyle","Avogadro","Newton"],1],
["Equipment separating liquid mixtures by boiling point?",["Crusher","Filter Press","Distillation Column","Conveyor"],2],
["pH of neutral aqueous solution?",["1","5","10","7"],3],
["Unit operation removing suspended solids through porous medium?",["Filtration","Distillation","Evaporation","Crystallization"],0],
["Instrument measuring fluid pressure?",["Thermometer","Manometer","Calorimeter","Hygrometer"],1],
["Purpose of heat exchanger?",["Store Solids","Increase Pressure","Transfer Heat Between Fluids","Measure Flow"],2],
["Process converting liquid into vapour?",["Condensation","Freezing","Sublimation","Vaporization"],3],
["Substance changing reaction rate without overall consumption?",["Catalyst","Solvent","Reactant","Product"],0],
["SI unit of temperature?",["Celsius","Kelvin","Fahrenheit","Joule"],1],
["Equipment reducing particle size?",["Absorber","Distillation Column","Crusher","Heat Exchanger"],2],
["Separation based on relative volatility?",["Sedimentation","Filtration","Drying","Distillation"],3],
["What does BOD indicate?",["Biochemical Oxygen Demand","Basic Organic Density","Boiling Oxygen Data","Biological Oil Difference"],0],
["Continuous, ideally well-mixed reactor?",["Batch Reactor","CSTR","Plug Flow Reactor","Packed Filter"],1],
["Law used for ideal gas behaviour?",["Hooke","Ohm","Ideal Gas Law","Lenz"],2],
["Equipment used to dry wet solids?",["Pump","Compressor","Condenser","Dryer"],3],
["What is corrosion?",["Material Deterioration by Chemical or Electrochemical Action","Separation Process","Heat Transfer Mode","Pressure Measurement"],0],
["Separation process using a membrane?",["Crushing","Membrane Filtration","Combustion","Mixing"],1],
["Function of absorber?",["Increase Particle Size","Generate Electricity","Transfer Component from Gas into Liquid","Measure Viscosity"],2],
["Property measuring resistance to flow?",["Density","Specific Heat","Surface Tension","Viscosity"],3]
]
};

// QUIZ STATE
const state = {
    userName: "",
    category: "",
    questionIndex: 0,
    score: 0,
    selectedOption: null,
    answers: [],
    timerId: null,
    timeLeft: 15,
    startTime: 0,
    questionLocked: false
};

const $ = id => document.getElementById(id);

const icons = {
    "Computer Engineering": "💻",
    "Civil Engineering": "🏗️",
    "Artificial Intelligence": "🤖",
    "Mechanical Engineering": "⚙️",
    "Electrical Engineering": "⚡",
    "Electronics & Telecommunication": "📡",
    "Information Technology": "🌐",
    "Chemical Engineering": "🧪"
};

// SHOW PAGE
function showSection(id) {
    document.querySelectorAll(".panel").forEach(panel => {
        panel.classList.remove("active");
    });
    $(id).classList.add("active");
}

// CREATE CATEGORY CARDS
function renderCategories() {
    const grid = $("category-grid");
    grid.innerHTML = "";

    Object.keys(quizData).forEach(category => {
        const card = document.createElement("button");
        card.className = "category-card";
        card.type = "button";

        card.innerHTML = `
            <span class="category-icon">${icons[category]}</span>
            <strong>${category}</strong>
            <small>20 MCQ Questions</small>
        `;

        card.addEventListener("click", () => startQuiz(category));
        grid.appendChild(card);
    });
}

// START QUIZ
function startQuiz(category) {
    clearInterval(state.timerId);

    state.category = category;
    state.questionIndex = 0;
    state.score = 0;
    state.answers = [];
    state.startTime = Date.now();

    $("category-title-display").textContent = category;

    showSection("quiz-page");
    loadQuestion();
}

// LOAD QUESTION
function loadQuestion() {
    clearInterval(state.timerId);

    state.selectedOption = null;
    state.questionLocked = false;
    state.timeLeft = 15;

    const questions = quizData[state.category];
    const question = questions[state.questionIndex];

    $("question-count").textContent =
        `Question ${state.questionIndex + 1} of ${questions.length}`;

    $("score-live").textContent = `Score: ${state.score}`;

    $("progress-bar").style.width =
        `${(state.questionIndex / questions.length) * 100}%`;

    $("time-left").textContent = state.timeLeft;
    $("question-text").textContent = question[0];

    $("feedback").textContent = "Select one answer to continue.";

    $("next-btn").disabled = true;

    $("next-btn").textContent =
        state.questionIndex === questions.length - 1
        ? "See Result →"
        : "Next Question →";

    const options = $("options-container");
    options.innerHTML = "";

    question[1].forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "option-btn";
        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", () => selectAnswer(index));

        options.appendChild(button);
    });

    // TIMER
    state.timerId = setInterval(() => {
        state.timeLeft--;

        $("time-left").textContent = state.timeLeft;

        if (state.timeLeft <= 0) {
            clearInterval(state.timerId);
            lockQuestion(true);
        }
    }, 1000);
}

// SELECT ANSWER
function selectAnswer(index) {
    if (state.questionLocked) return;

    state.selectedOption = index;

    document.querySelectorAll(".option-btn").forEach((button, i) => {
        button.classList.toggle("selected", i === index);
    });

    $("next-btn").disabled = false;
    $("feedback").textContent =
        "Answer selected. Press Next to submit.";
}

// CHECK ANSWER
function lockQuestion(timedOut = false) {
    if (state.questionLocked) return;

    state.questionLocked = true;
    clearInterval(state.timerId);

    const question =
        quizData[state.category][state.questionIndex];

    const isCorrect =
        state.selectedOption === question[2];

    if (isCorrect) {
        state.score++;
    }

    state.answers.push({
        question: question[0],
        options: question[1],
        correct: question[2],
        selected: state.selectedOption,
        timedOut: timedOut
    });

    document.querySelectorAll(".option-btn").forEach((button, i) => {
        button.disabled = true;

        if (i === question[2]) {
            button.classList.add("correct");
        }

        if (i === state.selectedOption && !isCorrect) {
            button.classList.add("incorrect");
        }
    });

    $("score-live").textContent = `Score: ${state.score}`;

    $("feedback").textContent = timedOut
        ? "Time is up. Correct answer is highlighted."
        : isCorrect
        ? "Correct Answer! Well Done."
        : "Incorrect Answer. Correct answer is highlighted.";

    $("next-btn").disabled = false;
}

// NEXT QUESTION
function handleNext() {
    if (!state.questionLocked) {
        if (state.selectedOption === null) return;

        lockQuestion(false);
        return;
    }

    state.questionIndex++;

    if (state.questionIndex < quizData[state.category].length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// SHOW RESULT
function showResult() {
    clearInterval(state.timerId);

    const total = quizData[state.category].length;

    const seconds = Math.floor(
        (Date.now() - state.startTime) / 1000
    );

    const percent = Math.round(
        (state.score / total) * 100
    );

    $("welcome-msg").textContent =
        `Well Played, ${state.userName}!`;

    $("final-score").textContent =
        `${state.score}/${total}`;

    $("percentage").textContent =
        `${percent}%`;

    $("total-time-taken").textContent =
        `${seconds}s`;

    $("rank-badge").textContent =
        percent >= 90 ? "🏆 GRAND MASTER" :
        percent >= 70 ? "⭐ EXPERT" :
        percent >= 40 ? "📘 GOOD EFFORT" :
        "🌱 KEEP LEARNING";

    $("review-section").hidden = true;
    $("review-list").innerHTML = "";

    $("progress-bar").style.width = "100%";

    showSection("result-page");
}

// ANSWER REVIEW
function showReview() {
    const list = $("review-list");
    list.innerHTML = "";

    state.answers.forEach((answer, index) => {

        const chosen = answer.selected === null
            ? "Not answered (Time Up)"
            : answer.options[answer.selected];

        const correct = answer.options[answer.correct];

        const card = document.createElement("article");
        card.className = "review-card";

        const heading = document.createElement("strong");
        heading.textContent =
            `Q${index + 1}. ${answer.question}`;

        const yourAnswer = document.createElement("p");
        yourAnswer.textContent =
            `Your Answer: ${chosen}`;

        yourAnswer.className =
            answer.selected === answer.correct
            ? "review-correct"
            : "review-wrong";

        const correctAnswer = document.createElement("p");
        correctAnswer.textContent =
            `Correct Answer: ${correct}`;

        correctAnswer.className = "review-correct";

        card.append(heading, yourAnswer, correctAnswer);
        list.appendChild(card);
    });

    $("review-section").hidden = false;
}

// START BUTTON
$("start-btn").addEventListener("click", () => {

    const name = $("user-name-input").value.trim();

    if (!name) {
        alert("Please enter your name first.");
        $("user-name-input").focus();
        return;
    }

    state.userName = name;
    showSection("category-page");
});

// NEXT BUTTON
$("next-btn").addEventListener("click", handleNext);

// REVIEW BUTTON
$("review-btn").addEventListener("click", showReview);

// RESTART BUTTON
$("restart-btn").addEventListener("click", () => {
    clearInterval(state.timerId);
    showSection("category-page");
});

// EXIT BUTTON
$("quit-btn").addEventListener("click", () => {
    clearInterval(state.timerId);
    showSection("category-page");
});

// HOME BUTTON
document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
        showSection(button.dataset.page);
    });
});

// DARK MODE
$("theme-toggle").addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    $("theme-toggle").textContent =
        document.body.classList.contains("dark-mode")
        ? "☀️"
        : "🌙";
});

// INITIALIZE
renderCategories();