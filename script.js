
let questions = [

    // HTML QUESTIONS (1–15)

    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which tag is used to create a heading?",
        options: ["<p>", "<h1>", "<br>", "<div>"],
        answer: 1
    },

    {
        question: "Which tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },

    {
        question: "Which attribute specifies the image location?",
        options: ["href", "alt", "src", "target"],
        answer: 2
    },

    {
        question: "Which tag is used to create an ordered list?",
        options: ["<ul>", "<li>", "<ol>", "<dl>"],
        answer: 2
    },

    {
        question: "Which tag is used to create a table row?",
        options: ["<td>", "<tr>", "<th>", "<table>"],
        answer: 1
    },

    {
        question: "Which attribute is used to give a unique ID to an element?",
        options: ["class", "name", "id", "style"],
        answer: 2
    },

    {
        question: "Which HTML tag is used to create a form?",
        options: ["<input>", "<form>", "<fieldset>", "<label>"],
        answer: 1
    },

    {
        question: "Which input type is used to select only one option from a group?",
        options: ["checkbox", "text", "radio", "button"],
        answer: 2
    },

    {
        question: "Which tag is used to create a dropdown list?",
        options: ["<select>", "<option>", "<list>", "<dropdown>"],
        answer: 0
    },

    {
        question: "Which attribute makes an input field compulsory?",
        options: ["checked", "required", "selected", "disabled"],
        answer: 1
    },

    {
        question: "Which tag is used to define the title of a webpage?",
        options: ["<head>", "<body>", "<title>", "<h1>"],
        answer: 2
    },

    {
        question: "Which HTML element is used to play video?",
        options: ["<media>", "<movie>", "<video>", "<play>"],
        answer: 2
    },

    {
        question: "Which tag is used to create a paragraph?",
        options: ["<para>", "<p>", "<text>", "<br>"],
        answer: 1
    },

    {
        question: "Which attribute opens a link in a new tab?",
        options: [
            "target='_blank'",
            "href='_new'",
            "open='new'",
            "tab='new'"
        ],
        answer: 0
    },

    // CSS QUESTIONS (16–30)

    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheet",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        answer: 1
    },

    {
        question: "Which property changes the text color?",
        options: ["background-color", "font-size", "color", "text-align"],
        answer: 2
    },

    {
        question: "Which property changes the background color?",
        options: ["color", "background-color", "font-style", "border"],
        answer: 1
    },

    {
        question: "Which symbol is used to select an ID in CSS?",
        options: [".", "#", "*", "$"],
        answer: 1
    },

    {
        question: "Which symbol is used to select a class in CSS?",
        options: ["#", ".", "@", "*"],
        answer: 1
    },

    {
        question: "Which property is used to change the text size?",
        options: ["font-size", "text-size", "font-style", "size"],
        answer: 0
    },

    {
        question: "Which property makes text bold?",
        options: ["font-style", "font-weight", "text-decoration", "text-align"],
        answer: 1
    },

    {
        question: "Which property is used to align text to the center?",
        options: ["font-align", "align", "text-align", "position"],
        answer: 2
    },

    {
        question: "Which CSS property adds space inside an element?",
        options: ["margin", "padding", "border", "outline"],
        answer: 1
    },

    {
        question: "Which CSS property adds space outside an element?",
        options: ["padding", "margin", "border", "width"],
        answer: 1
    },

    {
        question: "Which property is used to make rounded corners?",
        options: ["border-style", "border-radius", "border-color", "corner"],
        answer: 1
    },

    {
        question: "Which CSS property is used to create a flexible layout?",
        options: ["display: block", "display: flex", "display: none", "display: inline"],
        answer: 1
    },

    {
        question: "Which CSS property is used to create a grid layout?",
        options: ["display: grid", "position: grid", "grid: display", "layout: grid"],
        answer: 0
    },

    {
        question: "Which CSS property controls the position of an element?",
        options: ["display", "position", "float-color", "text-align"],
        answer: 1
    },

    {
        question: "Which symbol is used for a CSS comment?",
        options: ["// comment", "<!-- comment -->", "/* comment */", "# comment"],
        answer: 2
    },

    // JAVASCRIPT QUESTIONS (31–50)

    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["int", "var", "string", "define"],
        answer: 1
    },

    {
        question: "Which keyword declares a variable whose value cannot be reassigned?",
        options: ["let", "var", "const", "value"],
        answer: 2
    },

    {
        question: "Which function displays an alert box?",
        options: ["prompt()", "alert()", "confirm()", "display()"],
        answer: 1
    },

    {
        question: "Which function is used to take input from the user through a popup?",
        options: ["alert()", "prompt()", "document.write()", "console.log()"],
        answer: 1
    },

    {
        question: "Which operator checks both value and data type?",
        options: ["=", "==", "===", "!="],
        answer: 2
    },

    {
        question: "Which loop is used when we know how many times to repeat?",
        options: ["for loop", "while loop", "do-while loop", "switch"],
        answer: 0
    },

    {
        question: "Which statement is used to make decisions in JavaScript?",
        options: ["for", "if", "break", "continue"],
        answer: 1
    },

    {
        question: "Which keyword is used to define a function?",
        options: ["function", "method", "define", "fun"],
        answer: 0
    },

    {
        question: "Which method selects an element using its ID?",
        options: [
            "getElementById()",
            "getElementByClass()",
            "getById()",
            "selectElement()"
        ],
        answer: 0
    },

    {
        question: "Which property is used to change the HTML content of an element?",
        options: ["value", "innerHTML", "src", "href"],
        answer: 1
    },

    {
        question: "Which property is used to get the value entered in an input field?",
        options: ["innerHTML", "textContent", "value", "style"],
        answer: 2
    },

    {
        question: "Which method adds an element to the end of an array?",
        options: ["pop()", "shift()", "push()", "slice()"],
        answer: 2
    },

    {
        question: "Which method removes the last element of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: 1
    },

    {
        question: "How do we access the first element of an array?",
        options: ["array[0]", "array[1]", "array.first", "array(0)"],
        answer: 0
    },

    {
        question: "How are JavaScript objects written?",
        options: [
            "Using square brackets",
            "Using curly braces",
            "Using round brackets",
            "Using angle brackets"
        ],
        answer: 1
    },

    {
        question: "Which method converts a JSON string into a JavaScript object?",
        options: [
            "JSON.stringify()",
            "JSON.parse()",
            "JSON.convert()",
            "JSON.object()"
        ],
        answer: 1
    },

    {
        question: "Which method stores data in local storage?",
        options: [
            "localStorage.save()",
            "localStorage.setItem()",
            "localStorage.store()",
            "localStorage.add()"
        ],
        answer: 1
    },

    {
        question: "Which method checks a value against a regular expression?",
        options: ["check()", "test()", "matchValue()", "verify()"],
        answer: 1
    },

    {
        question: "Which function runs code after a specified delay?",
        options: [
            "setInterval()",
            "setTimeout()",
            "delay()",
            "wait()"
        ],
        answer: 1
    },

    {
        question: "Which JavaScript object is used to work with dates and time?",
        options: ["Time", "Clock", "Date", "Calendar"],
        answer: 2
    }

];

let selectedQuestions = [];
let currentQuestion = 0;
let userAnswers = [];
let student = "";


// START QUIZ
function startQuiz() {

    student = document.getElementById("studentName").value.trim();

    if (student == "") {
        alert("Please enter your name");
        return;
    }

    // Copy all questions
    let shuffled = [...questions];

    // Randomly shuffle questions
    for (let i = shuffled.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Select 50 questions
    selectedQuestions = shuffled.slice(0, 50);

    // Store answers
    userAnswers = new Array(selectedQuestions.length).fill(-1);

    currentQuestion = 0;

    document.getElementById("startSection").style.display = "none";

    document.getElementById("quizSection").style.display = "block";

    document.getElementById("welcome").innerHTML =
        "Welcome " + student;

    showQuestion();
}

function escapeHTML(text) {

    return text.replace(/&/g, "&amp;")
               .replace(/</g, "&lt;")
               .replace(/>/g, "&gt;");

}
// DISPLAY QUESTION
function showQuestion() {

    let q = selectedQuestions[currentQuestion];

    document.getElementById("questionNumber").innerHTML =
        "Question " + (currentQuestion + 1) +
        " of " + selectedQuestions.length;

    let output = "<div class='question'>";

    output += "<h3>" + q.question + "</h3>";

    for (let i = 0; i < q.options.length; i++) {

        output +=
            "<label class='option'>" +

            "<input type='radio' name='answer' value='" + i + "' " +

            (userAnswers[currentQuestion] == i ? "checked" : "") +

            ">" +

           "<span>" + escapeHTML(q.options[i]) + "</span>" +

            "</label>";
    }

    output += "</div>";

    document.getElementById("questionContainer").innerHTML = output;

    // Disable Previous on the first question
    document.getElementById("previousBtn").disabled =
        currentQuestion == 0;

    // Disable Next on the last question
    document.getElementById("nextBtn").disabled =
        currentQuestion == selectedQuestions.length - 1;
}


// SAVE CURRENT ANSWER
function saveAnswer() {

    let selected = document.querySelector(
        'input[name="answer"]:checked'
    );

    if (selected != null) {

        userAnswers[currentQuestion] = Number(selected.value);

    }
}


// NEXT QUESTION
function nextQuestion() {

    saveAnswer();

    if (currentQuestion < selectedQuestions.length - 1) {

        currentQuestion++;

        showQuestion();

    }
}


// PREVIOUS QUESTION
function previousQuestion() {

    saveAnswer();

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();

    }
}


// SUBMIT QUIZ
function submitQuiz() {

    saveAnswer();

    let confirmSubmit = confirm(
        "Are you sure you want to submit your quiz?"
    );

    if (!confirmSubmit) {
        return;
    }

    let score = 0;

    for (let i = 0; i < selectedQuestions.length; i++) {

        if (userAnswers[i] == selectedQuestions[i].answer) {

            score++;

        }
    }

    let percentage =
        (score / selectedQuestions.length) * 100;

    document.getElementById("quizSection").style.display = "none";

    document.getElementById("resultSection").style.display = "block";

    document.getElementById("resultName").innerHTML =
        "Student Name: " + student;

    document.getElementById("marks").innerHTML =
        "Your Marks: " + score + " / " + selectedQuestions.length;

    document.getElementById("percentage").innerHTML =
        "Percentage: " + percentage.toFixed(2) + "%";
}
