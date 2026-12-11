const TASKS_DB = {
    python: [
        { id: 1, title: 'Типы данных в Python', btn: 1, questions: ['int', 'int, float, str', 'str, float', 'int, float, str, bool'], correct: 4 },
        { id: 2, title: 'Вывод текста', btn: 2, questions: ['prant(12)', '2a = int(input())', 'b = int(input())', 'print("Привет!")'], correct: 4 }
    ],
    js: [
        { id: 1, title: 'Объявление переменной', btn: 3, questions: ['var x = 5;', 'let x = 5;', 'const x = 5;', 'Все варианты верны'], correct: 4 },
        { id: 2, title: 'Строгое равенство', btn: 4, questions: ['=', '==', '===', '=>'], correct: 3 }
    ],
    cpp: [
        { id: 1, title: 'Точка входа в программу', btn: 5, questions: ['void start()', 'int main()', 'function main()', 'begin()'], correct: 2 },
        { id: 2, title: 'Вывод в консоль', btn: 6, questions: ['print()', 'cout <<', 'console.log()', 'printf()'], correct: 2 },
        { id: 3, title: 'Тип данных для целых чисел', btn: 7, questions: ['float', 'string', 'char', 'int'], correct: 4 },
        { id: 4, title: 'Индексация массивов', btn: 8, questions: ['С 1', 'С 0', 'С -1', 'Зависит от компилятора'], correct: 2 },
        { id: 5, title: 'Библиотека для ввода/вывода', btn: 9, questions: ['<string>', '<stdio.h>', '<iostream>', '<vector>'], correct: 3 },
        { id: 6, title: 'Оператор взятия адреса', btn: 10, questions: ['*', '&', '->', '.'], correct: 2 },
        { id: 7, title: 'Ключевое слово для создания класса', btn: 11, questions: ['struct', 'object', 'class', 'interface'], correct: 3 },
        { id: 8, title: 'Какой цикл гарантированно выполнится хотя бы раз?', btn: 12, questions: ['for', 'while', 'do-while', 'foreach'], correct: 3 },
        { id: 9, title: 'Какой оператор используется для выделения памяти?', btn: 13, questions: ['malloc', 'alloc', 'new', 'create'], correct: 3 },
        { id: 10, title: 'Что означает "++" в C++?', btn: 14, questions: ['Двойное сложение', 'Инкремент (увеличение на 1)', 'Декремент', 'Возведение в квадрат'], correct: 2 }
    ],
    pascal: [
        { id: 1, title: 'Как заканчивается программа в Pascal?', btn: 15, questions: ['end', 'end.', 'finish;', 'stop'], correct: 2 },
        { id: 2, title: 'Оператор вывода на экран', btn: 16, questions: ['print', 'cout', 'write / writeln', 'echo'], correct: 3 },
        { id: 3, title: 'Тип данных для строк', btn: 17, questions: ['str', 'char', 'text', 'string'], correct: 4 },
        { id: 4, title: 'Как обозначается присваивание?', btn: 18, questions: ['=', '==', ':=', '=>'], correct: 3 },
        { id: 5, title: 'Какой тип данных используется для дробей?', btn: 19, questions: ['integer', 'float', 'real', 'double'], correct: 3 },
        { id: 6, title: 'Раздел описания переменных', btn: 20, questions: ['dim', 'var', 'let', 'int'], correct: 2 },
        { id: 7, title: 'Оператор ветвления', btn: 21, questions: ['if...then...else', 'switch', 'case...of', 'match'], correct: 1 },
        { id: 8, title: 'Как пишется цикл со счетчиком?', btn: 22, questions: ['for i:=1 to 10 do', 'for (i=1; i<=10; i++)', 'while i<10 do', 'repeat until i=10'], correct: 1 },
        { id: 9, title: 'Какой индекс обычно у первого элемента массива?', btn: 23, questions: ['0', '1', '-1', 'Зависит от настроек'], correct: 2 },
        { id: 10, title: 'Как объявить массив?', btn: 24, questions: ['int arr[10];', 'var arr: array[1..10] of integer;', 'let arr = [];', 'array arr[10];'], correct: 2 }
    ]
};

const CODE_TASKS_DB = {
    python: [
        { id: 101, btn: 101, title: "Сумма двух чисел", desc: "Напишите программу, которая считывает два числа (каждое с новой строки) и выводит их сумму.", example: "Ввод:\n5\n3\nВывод:\n8", tests: [{ input: "5\n3", expected: "8" }, { input: "10\n20", expected: "30" }, { input: "-5\n5", expected: "0" }] },
        { id: 102, btn: 102, title: "Четное или нечетное", desc: "Считайте одно число. Выведите 'Четное', если оно делится на 2 без остатка, иначе 'Нечетное'.", example: "Ввод:\n4\nВывод:\nЧетное", tests: [{ input: "4", expected: "Четное" }, { input: "7", expected: "Нечетное" }, { input: "0", expected: "Четное" }] },
        { id: 103, btn: 103, title: "Максимум из трех", desc: "Считайте три числа (каждое с новой строки) и выведите наибольшее из них.", example: "Ввод:\n1\n5\n3\nВывод:\n5", tests: [{ input: "1\n5\n3", expected: "5" }, { input: "10\n10\n1", expected: "10" }, { input: "-1\n-5\n-3", expected: "-1" }] },
        { id: 104, btn: 104, title: "Факториал", desc: "Считайте число N и выведите его факториал (N!).", example: "Ввод:\n5\nВывод:\n120", tests: [{ input: "5", expected: "120" }, { input: "3", expected: "6" }, { input: "1", expected: "1" }] },
        { id: 105, btn: 105, title: "Длина строки", desc: "Считайте строку и выведите её длину (количество символов).", example: "Ввод:\nHello\nВывод:\n5", tests: [{ input: "Hello", expected: "5" }, { input: "Python", expected: "6" }, { input: " ", expected: "1" }] },
        { id: 106, btn: 106, title: "Сумма цифр", desc: "Считайте целое число и выведите сумму его цифр.", example: "Ввод:\n123\nВывод:\n6", tests: [{ input: "123", expected: "6" }, { input: "999", expected: "27" }, { input: "10", expected: "1" }] },
        { id: 107, btn: 107, title: "Переворот строки", desc: "Считайте строку и выведите её в обратном порядке.", example: "Ввод:\nabc\nВывод:\ncba", tests: [{ input: "abc", expected: "cba" }, { input: "123", expected: "321" }, { input: "hello", expected: "olleh" }] },
        { id: 108, btn: 108, title: "Количество гласных", desc: "Считайте строку и выведите количество гласных букв (a, e, i, o, u, а, е, и, о, у, ы, э, ю, я).", example: "Ввод:\nhello\nВывод:\n2", tests: [{ input: "hello", expected: "2" }, { input: "world", expected: "1" }, { input: "python", expected: "1" }] },
        { id: 109, btn: 109, title: "Палиндром", desc: "Считайте слово. Выведите 'Да', если оно читается одинаково в обоих направлениях, иначе 'Нет'.", example: "Ввод:\nшалаш\nВывод:\nДа", tests: [{ input: "шалаш", expected: "Да" }, { input: "привет", expected: "Нет" }, { input: "level", expected: "Да" }] },
        { id: 110, btn: 110, title: "Числа Фибоначчи", desc: "Считайте N (N > 0) и выведите N-е число Фибоначчи. (1, 1, 2, 3, 5, 8...)", example: "Ввод:\n6\nВывод:\n8", tests: [{ input: "6", expected: "8" }, { input: "7", expected: "13" }, { input: "1", expected: "1" }] }
    ],
    js: [
        { id: 201, btn: 201, title: "Сумма двух чисел (JS)", desc: "Считайте два числа (через prompt()) и выведите их сумму (через console.log()).", example: "Ввод:\n5\n3\nВывод:\n8", tests: [{ input: "5\n3", expected: "8" }, { input: "10\n20", expected: "30" }] },
        { id: 202, btn: 202, title: "Четное или нечетное (JS)", desc: "Считайте число. Выведите 'Четное' или 'Нечетное'.", example: "Ввод:\n4\nВывод:\nЧетное", tests: [{ input: "4", expected: "Четное" }, { input: "7", expected: "Нечетное" }] },
        { id: 203, btn: 203, title: "Максимум из трех (JS)", desc: "Считайте три числа и выведите наибольшее.", example: "Ввод:\n1\n5\n3\nВывод:\n5", tests: [{ input: "1\n5\n3", expected: "5" }, { input: "10\n10\n1", expected: "10" }] },
        { id: 204, btn: 204, title: "Факториал (JS)", desc: "Считайте N и выведите его факториал.", example: "Ввод:\n5\nВывод:\n120", tests: [{ input: "5", expected: "120" }, { input: "3", expected: "6" }] },
        { id: 205, btn: 205, title: "Длина строки (JS)", desc: "Считайте строку и выведите её длину.", example: "Ввод:\nHello\nВывод:\n5", tests: [{ input: "Hello", expected: "5" }, { input: "World", expected: "5" }] },
        { id: 206, btn: 206, title: "Сумма цифр (JS)", desc: "Считайте число и выведите сумму его цифр.", example: "Ввод:\n123\nВывод:\n6", tests: [{ input: "123", expected: "6" }, { input: "999", expected: "27" }] },
        { id: 207, btn: 207, title: "Переворот строки (JS)", desc: "Считайте строку и выведите её в обратном порядке.", example: "Ввод:\nabc\nВывод:\ncba", tests: [{ input: "abc", expected: "cba" }, { input: "123", expected: "321" }] },
        { id: 208, btn: 208, title: "Количество гласных (JS)", desc: "Считайте строку и выведите количество гласных (a, e, i, o, u).", example: "Ввод:\nhello\nВывод:\n2", tests: [{ input: "hello", expected: "2" }, { input: "world", expected: "1" }] },
        { id: 209, btn: 209, title: "Палиндром (JS)", desc: "Считайте слово. Выведите 'Да' или 'Нет'.", example: "Ввод:\nшалаш\nВывод:\nДа", tests: [{ input: "шалаш", expected: "Да" }, { input: "привет", expected: "Нет" }] },
        { id: 210, btn: 210, title: "Числа Фибоначчи (JS)", desc: "Считайте N и выведите N-е число Фибоначчи.", example: "Ввод:\n6\nВывод:\n8", tests: [{ input: "6", expected: "8" }, { input: "7", expected: "13" }] }
    ],
    cpp: [
        { id: 301, btn: 301, title: "Квадрат числа", desc: "Введите число и выведите его квадрат.", example: "Ввод:\n5\nВывод:\n25", tests: [{ input: "5", expected: "25" }] }
    ],
    pascal: [
        { id: 401, btn: 401, title: "Квадрат числа", desc: "Введите число и выведите его квадрат.", example: "Ввод:\n5\nВывод:\n25", tests: [{ input: "5", expected: "25" }] }
    ]
};

function safeParseLocalStorage(key, defaultValue) {
    try {
        const item = localStorage.getItem(key);
        if (!item || item === "undefined") return defaultValue;
        return JSON.parse(item);
    } catch (e) {
        return defaultValue;
    }
}

let pyodideInstance = null;
async function getPyodide() {
    if (!pyodideInstance) {
        if (typeof loadPyodide === 'undefined') {
            throw new Error("Библиотека Pyodide не загружена.");
        }
        pyodideInstance = await loadPyodide();
    }
    return pyodideInstance;
}

class Task {
    constructor(question1, question2, question3, question4, correctAnswer, btn) {
        this.question1 = question1;
        this.question2 = question2;
        this.question3 = question3;
        this.question4 = question4;
        this.correctAnswer = correctAnswer;
        this.btn = btn;
    }

    getTaskTitle() {
        for (let lang in TASKS_DB) {
            const task = TASKS_DB[lang].find(t => t.btn === this.btn);
            if (task) return task.title;
        }
        return 'Тест';
    }

    isTaskCompleted() {
        const completed = safeParseLocalStorage('completedTasks', []);
        return completed.includes(this.btn);
    }

    getUserAnswer() {
        const answers = safeParseLocalStorage('userAnswers', {});
        return answers[this.btn] || null;
    }

    saveUserAnswer(answer) {
        const answers = safeParseLocalStorage('userAnswers', {});
        answers[this.btn] = answer;
        localStorage.setItem('userAnswers', JSON.stringify(answers));
    }

    test() {
        const container = document.getElementById('testArea');
        const title = this.getTaskTitle();

        if (this.isTaskCompleted()) {
            const userAnswer = this.getUserAnswer();
            const isCorrect = userAnswer !== null && userAnswer === this.correctAnswer;

            const optionsData = [
                { value: 1, text: this.question1, letter: 'A' },
                { value: 2, text: this.question2, letter: 'B' },
                { value: 3, text: this.question3, letter: 'C' },
                { value: 4, text: this.question4, letter: 'D' }
            ];

            let optionsHTML = optionsData.map(opt => {
                const isUserAnswer = userAnswer === opt.value;
                const isCorrectAnswer = this.correctAnswer === opt.value;
                let classes = 'option disabled';
                if (isUserAnswer && isCorrectAnswer) classes += ' selected correct';
                else if (isUserAnswer && !isCorrectAnswer) classes += ' selected wrong';
                else if (isCorrectAnswer) classes += ' correct';

                let indicators = '';
                if (isUserAnswer && isCorrectAnswer) indicators = '<span class="answer-indicator correct-mark">✅ Ваш ответ (правильный!)</span>';
                else if (isUserAnswer && !isCorrectAnswer) indicators = '<span class="answer-indicator wrong-mark">❌ Ваш ответ</span>';
                else if (isCorrectAnswer) indicators = '<span class="answer-indicator correct-mark">✅ Правильный ответ</span>';

                return `<label class="${classes}"><span class="option-marker">${opt.letter}</span><span class="option-text">${opt.text}</span>${indicators}</label>`;
            }).join('');

            container.innerHTML = `
                <div class="test-card completed">
                    <div class="test-header">
                        <div class="test-title"><span class="icon">${isCorrect ? '✅' : '📝'}</span> ${title}</div>
                        <span class="test-badge completed">✔ Пройдено</span>
                    </div>
                    <div class="test-question">
                        <span class="question-label">📋 Ваш результат</span>
                        <p class="question-text">${isCorrect ? '✅ Правильно! Отличная работа! 🎉' : '📝 Вы уже прошли этот тест. Вот ваши ответы:'}</p>
                    </div>
                    <div class="options-group">${optionsHTML}</div>
                </div>
            `;
            return;
        }

        container.innerHTML = `
            <div class="test-card">
                <div class="test-header">
                    <div class="test-title"><span class="icon">📝</span> ${title}</div>
                    <span class="test-badge">Вопрос 1 из 1</span>
                </div>
                <div class="test-question">
                    <span class="question-label">❓ Вопрос</span>
                    <p class="question-text">Выберите правильный ответ:</p>
                </div>
                <div class="options-group">
                    <label class="option" data-value="1"><input type="radio" name="quiz_${this.btn}" value="1"><span class="option-marker">A</span><span class="option-text">${this.question1}</span></label>
                    <label class="option" data-value="2"><input type="radio" name="quiz_${this.btn}" value="2"><span class="option-marker">B</span><span class="option-text">${this.question2}</span></label>
                    <label class="option" data-value="3"><input type="radio" name="quiz_${this.btn}" value="3"><span class="option-marker">C</span><span class="option-text">${this.question3}</span></label>
                    <label class="option" data-value="4"><input type="radio" name="quiz_${this.btn}" value="4"><span class="option-marker">D</span><span class="option-text">${this.question4}</span></label>
                </div>
                <button class="btn-check" id="checkBtn${this.btn}">✅ Проверить ответ</button>
                <div class="result-box" id="result${this.btn}"></div>
                <div class="correct-answer-box" id="correctAnswer${this.btn}">
                    <span class="label">✅ Правильный ответ:</span><span id="correctText${this.btn}"></span>
                </div>
            </div>
        `;

        document.querySelectorAll('.option').forEach(opt => {
            opt.addEventListener('click', function() {
                const radio = this.querySelector('input[type="radio"]');
                if (radio && !radio.disabled) {
                    radio.checked = true;
                    document.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
                    this.classList.add('selected');
                }
            });
        });

        const self = this;
        document.getElementById(`checkBtn${self.btn}`).addEventListener('click', function() {
            const selected = document.querySelector(`input[name="quiz_${self.btn}"]:checked`);
            const result = document.getElementById(`result${self.btn}`);
            const correctBox = document.getElementById(`correctAnswer${self.btn}`);
            const correctText = document.getElementById(`correctText${self.btn}`);
            const options = document.querySelectorAll('.option');

            options.forEach(o => o.classList.remove('correct', 'wrong', 'disabled', 'selected'));

            if (!selected) {
                result.textContent = '⚠️ Выберите вариант!';
                result.className = 'result-box show warning';
                return;
            }

            const userAnswer = parseInt(selected.value);
            self.saveUserAnswer(userAnswer);

            options.forEach(o => { if (parseInt(o.dataset.value) === self.correctAnswer) o.classList.add('correct'); });

            if (userAnswer === self.correctAnswer) {
                result.textContent = '✅ Правильно! Отличная работа! 🎉';
                result.className = 'result-box show correct';
                updateStatsAfterTest(true);
                markTaskCompleted(self.btn);
                setTimeout(() => self.test(), 800);
            } else {
                result.textContent = '❌ Неправильно! Попробуйте ещё раз.';
                result.className = 'result-box show wrong';
                options.forEach(o => { if (parseInt(o.dataset.value) === userAnswer) o.classList.add('wrong'); });

                const correctAnswerText = options[self.correctAnswer - 1]?.querySelector('.option-text')?.textContent || self.correctAnswer;
                correctText.textContent = correctAnswerText;
                correctBox.className = 'correct-answer-box show';
                updateStatsAfterTest(false);

                options.forEach(o => {
                    o.classList.add('disabled');
                    const radio = o.querySelector('input[type="radio"]');
                    if (radio) radio.disabled = true;
                });
                const checkBtn = document.getElementById(`checkBtn${self.btn}`);
                if (checkBtn) {
                    checkBtn.disabled = true;
                    checkBtn.textContent = '❌ Попробуйте снова';
                }
            }
        });
    }
}

class CodeTask {
    constructor(taskData, language) {
        this.id = taskData.id;
        this.title = taskData.title;
        this.desc = taskData.desc;
        this.example = taskData.example;
        this.tests = taskData.tests;
        this.language = language;
        this.btn = taskData.btn;
    }

    get isCompleted() {
        const completed = safeParseLocalStorage('completedCodeTasks', []);
        return completed.includes(this.btn);
    }

    markCompleted() {
        const completed = safeParseLocalStorage('completedCodeTasks', []);
        if (!completed.includes(this.btn)) {
            completed.push(this.btn);
            localStorage.setItem('completedCodeTasks', JSON.stringify(completed));
        }
        const taskBtn = document.querySelector(`.task-btn[data-btn="${this.btn}"]`);
        if (taskBtn) {
            taskBtn.classList.add('completed');
            taskBtn.innerHTML = `<span class="task-icon">✅</span><span class="task-title">${this.title}</span><span class="task-status">✔ Пройдено</span>`;
        }
    }

    render() {
        const container = document.getElementById('testArea');
        container.innerHTML = `
            <div class="test-card" style="padding: 20px; background: rgba(30,30,30,0.8); border-radius: 10px;">
                <div class="test-header" style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <div class="test-title" style="font-size: 1.2em; font-weight: bold;">
                        <span class="icon">💻</span> ${this.title} (${this.language.toUpperCase()})
                    </div>
                    <span class="test-badge ${this.isCompleted ? 'completed' : ''}">${this.isCompleted ? '✔ Пройдено' : 'В процессе'}</span>
                </div>
                
                <div class="test-question" style="margin-bottom: 15px;">
                    <p class="question-text">${this.desc}</p>
                    <pre style="background: rgba(0,0,0,0.3); padding: 10px; border-radius: 5px; font-size: 0.9em;">${this.example}</pre>
                </div>

                <textarea id="codeEditor" rows="12" style="width: 100%; font-family: monospace; padding: 10px; border-radius: 5px; background: #1e1e1e; color: #d4d4d4; margin-bottom: 15px; border: 1px solid #444;" placeholder="Введите ваш код здесь...">${this.getSavedCode()}</textarea>

                <div style="margin-bottom: 15px;">
                    <label style="font-size: 0.8em; color: #aaa;">Тестовый ввод (для ручной проверки):</label>
                    <textarea id="customInput" rows="2" style="width: 100%; font-family: monospace; padding: 5px; border-radius: 5px; background: #1e1e1e; color: #d4d4d4; border: 1px solid #444;" placeholder="Введите данные для теста..."></textarea>
                </div>

                <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                    <button class="btn-check" id="runBtn" style="flex: 1; background: #4a6cf7; padding: 10px; border: none; border-radius: 5px; color: white; cursor: pointer;">▶ Запустить (Ручной тест)</button>
                    <button class="btn-check" id="submitBtn" style="flex: 1; background: #34a853; padding: 10px; border: none; border-radius: 5px; color: white; cursor: pointer;">🚀 Отправить на проверку</button>
                </div>

                <div id="codeResult" style="margin-top: 20px; overflow-x: auto;"></div>
            </div>
        `;

        document.getElementById('runBtn').addEventListener('click', () => this.runCode(true));
        document.getElementById('submitBtn').addEventListener('click', () => this.runCode(false));

        document.getElementById('codeEditor').addEventListener('input', (e) => {
            const saved = safeParseLocalStorage('savedCode', {});
            saved[this.btn] = e.target.value;
            localStorage.setItem('savedCode', JSON.stringify(saved));
        });
    }

    getSavedCode() {
        const saved = safeParseLocalStorage('savedCode', {});
        if (saved[this.btn] !== undefined) return saved[this.btn];
        return "";
    }

    async runCode(isManualTest) {
        const code = document.getElementById('codeEditor').value;
        const customInput = document.getElementById('customInput').value;
        const resultDiv = document.getElementById('codeResult');
        resultDiv.innerHTML = "<p>⏳ Выполнение кода...</p>";

        let testsToRun = isManualTest ? [{ input: customInput, expected: "Вывод вашей программы" }] : this.tests;
        let resultsHTML = `<h4>Результаты проверки:</h4>
        <table style="width:100%; border-collapse: collapse; text-align: left; font-size: 0.9em; margin-top: 10px; border: 1px solid #444;">
            <tr style="border-bottom: 1px solid #444; background: rgba(255,255,255,0.05);">
                <th>#</th><th>Ввод</th><th>Ожидалось</th><th>Получено</th><th>Статус</th>
            </tr>`;

        let allPassed = true;

        for (let i = 0; i < testsToRun.length; i++) {
            const test = testsToRun[i];
            let output = "";
            let error = null;

            try {
                const execution = await executeCode(this.language, code, test.input || "");
                if (execution.error) error = execution.error;
                output = execution.output.trim();
            } catch (e) {
                error = e.message;
            }

            const isPassed = !error && (isManualTest || output === test.expected.trim());
            if (!isPassed && !isManualTest) allPassed = false;

            resultsHTML += `
                <tr style="border-bottom: 1px solid #333; background: ${isPassed ? 'rgba(52, 168, 83, 0.1)' : 'rgba(234, 67, 53, 0.1)'}">
                    <td>${i + 1}</td>
                    <td><pre style="white-space: pre-wrap; margin:0;">${test.input || '(пусто)'}</pre></td>
                    <td><pre style="white-space: pre-wrap; margin:0;">${isManualTest ? '-' : test.expected}</pre></td>
                    <td><pre style="white-space: pre-wrap; margin:0; color: ${error ? '#ff8888' : '#88ff88'}">${error ? 'Ошибка: ' + error : output}</pre></td>
                    <td>${isPassed ? '✅' : '❌'}</td>
                </tr>
            `;
        }
        resultsHTML += "</table>";

        if (!isManualTest) {
            if (allPassed) {
                resultDiv.innerHTML = resultsHTML;
                this.markCompleted();
            } else {
                resultDiv.innerHTML = resultsHTML;
            }
        } else {
            resultDiv.innerHTML = resultsHTML;
        }
    }
}

async function executeCode(language, code, input) {
    const inputQueue = input.split(/\r?\n/).map(s => s.trim());

    if (language === 'js') {
        let logs = [];
        const originalLog = console.log;
        console.log = (...args) => logs.push(args.join(' '));

        const mockPrompt = () => inputQueue.length > 0 ? inputQueue.shift() : null;

        try {
            const func = new Function('prompt', code);
            func(mockPrompt);
            console.log = originalLog;
            return { output: logs.join('\n'), error: null };
        } catch (e) {
            console.log = originalLog;
            return { output: "", error: e.message };
        }
    }
    else if (language === 'python') {
        try {
            const pyodide = await getPyodide();
            let out = [];
            pyodide.setStdout({ batched: (msg) => out.push(msg) });
            pyodide.setStdin({ stdin: () => inputQueue.length > 0 ? inputQueue.shift() : "" });

            await pyodide.runPythonAsync(code);
            return { output: out.join('\n').trim(), error: null };
        } catch (e) {
            return { output: "", error: e.message };
        }
    }
    else {
        return { output: "", error: "Компиляция C++/Pascal в браузере невозможна без API сервера." };
    }
}

function updateStatsAfterTest(isCorrect) {
    let stats = safeParseLocalStorage('taskStats', { total: 0, correct: 0, wrong: 0 });
    stats.total++;
    if (isCorrect) stats.correct++; else stats.wrong++;
    localStorage.setItem('taskStats', JSON.stringify(stats));
    updateStatsDisplay();
}

function updateStatsDisplay() {
    const stats = safeParseLocalStorage('taskStats', { total: 0, correct: 0, wrong: 0 });
    const total = stats.total;
    const correct = stats.correct;
    const progress = total > 0 ? Math.round((correct / total) * 100) : 0;

    if(document.getElementById('totalTasks')) document.getElementById('totalTasks').textContent = total;
    if(document.getElementById('completedTasks')) document.getElementById('completedTasks').textContent = correct;
    if(document.getElementById('progressPercent')) document.getElementById('progressPercent').textContent = progress + '%';
    if(document.getElementById('wrongCount')) document.getElementById('wrongCount').textContent = stats.wrong;
    if(document.getElementById('as')) document.getElementById('as').textContent = correct;
}

function markTaskCompleted(btn) {
    const completed = safeParseLocalStorage('completedTasks', []);
    if (!completed.includes(btn)) {
        completed.push(btn);
        localStorage.setItem('completedTasks', JSON.stringify(completed));
    }
    const taskBtn = document.querySelector(`.task-btn[data-btn="${btn}"]`);
    if (taskBtn) {
        taskBtn.classList.add('completed');
        taskBtn.innerHTML = `<span class="task-icon">✅</span><span class="task-title">${taskBtn.dataset.title}</span><span class="task-status">✔ Пройдено</span>`;
    }
}

function renderTasks(language) {
    const container = document.getElementById('tasksContainer');
    if (!container) return;

    const quizTasks = TASKS_DB[language] || [];
    const codeTasks = CODE_TASKS_DB[language] || [];

    if (!quizTasks.length && !codeTasks.length) {
        container.innerHTML = `<div style="color: #aaa; padding: 10px;">Нет задач для этого языка</div>`;
        return;
    }

    const completedQuiz = safeParseLocalStorage('completedTasks', []);
    const completedCode = safeParseLocalStorage('completedCodeTasks', []);

    let html = "";

    if (quizTasks.length > 0) {
        html += `<div style="grid-column: 1/-1; margin: 10px 0 5px 0; color: #aaa; font-size: 0.85em;">📝 Тесты</div>`;
        html += quizTasks.map(task => {
            const isCompleted = completedQuiz.includes(task.btn);
            const shortTitle = task.title.length > 25 ? task.title.slice(0, 25) + '...' : task.title;
            return `
                <button class="task-btn ${isCompleted ? 'completed' : ''}" 
                        data-btn="${task.btn}" data-title="${task.title}" 
                        data-language="${language}" data-type="quiz"
                        style="display: flex; align-items: center; justify-content: space-between; width: 100%; margin-bottom: 8px; padding: 10px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; cursor: pointer; color: white;">
                    <span style="font-size: 1.2em;">${isCompleted ? '✅' : '📝'}</span>
                    <span style="flex: 1; text-align: left; margin-left: 10px; font-weight: bold;">${shortTitle}</span>
                    <span style="font-size: 0.8em; color: #4a6cf7;">${isCompleted ? 'Пройдено' : 'Начать'}</span>
                </button>
            `;
        }).join('');
    }

    if (codeTasks.length > 0) {
        html += `<div style="grid-column: 1/-1; margin: 15px 0 5px 0; color: #aaa; font-size: 0.85em;">💻 Задачи с кодом</div>`;
        html += codeTasks.map(task => {
            const isCompleted = completedCode.includes(task.btn);
            return `
                <button class="task-btn ${isCompleted ? 'completed' : ''}" 
                        data-btn="${task.btn}" data-title="${task.title}" 
                        data-language="${language}" data-type="code"
                        style="display: flex; align-items: center; justify-content: space-between; width: 100%; margin-bottom: 8px; padding: 10px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; cursor: pointer; color: white;">
                    <span style="font-size: 1.2em;">${isCompleted ? '✅' : '💻'}</span>
                    <span style="flex: 1; text-align: left; margin-left: 10px; font-weight: bold;">${task.title}</span>
                    <span style="font-size: 0.8em; color: #34a853;">${isCompleted ? 'Пройдено' : 'Решить'}</span>
                </button>
            `;
        }).join('');
    }

    container.innerHTML = html;

    document.querySelectorAll('.task-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const btnNumber = parseInt(this.dataset.btn);
            const lang = this.dataset.language;
            const type = this.dataset.type;

            if (type === 'quiz') {
                const taskData = TASKS_DB[lang].find(t => t.btn === btnNumber);
                if (taskData) {
                    const task = new Task(taskData.questions[0], taskData.questions[1], taskData.questions[2], taskData.questions[3], taskData.correct, taskData.btn);
                    task.test();
                }
            } else if (type === 'code') {
                const taskData = CODE_TASKS_DB[lang].find(t => t.btn === btnNumber);
                if (taskData) {
                    const codeTask = new CodeTask(taskData, lang);
                    codeTask.render();
                }
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const languageSelect = document.getElementById('languageSelect');

    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            const language = this.value;
            const testArea = document.getElementById('testArea');

            if (testArea) {
                testArea.innerHTML = `
                    <div class="empty-state-center" style="text-align: center; margin-top: 50px; color: #aaa;">
                        <span style="font-size: 3em;">👈</span>
                        <h3 style="color: white;">Выберите задачу</h3>
                        <p>Нажмите на задачу в правой панели, чтобы начать</p>
                    </div>
                `;
            }

            if (language) {
                renderTasks(language);
            } else {
                document.getElementById('tasksContainer').innerHTML = '';
            }
        });
    }
});