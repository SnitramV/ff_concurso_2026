// ============================================================
// Portal de Estudos – Fundação Florestal 2026
// Script principal: Pomodoro, Flashcards, Quiz, XP, Streak
// ============================================================

// === CONSTANTS ===
const EXAM_DATE = new Date('2026-08-30T14:00:00').getTime();
const POMODORO_WORK = 25 * 60;
const POMODORO_BREAK = 5 * 60;
const XP_PER_FLASHCARD = 5;
const XP_PER_QUIZ_CORRECT = 15;
const XP_PER_CHECKLIST = 10;
const XP_PER_POMODORO = 25;
const LEVELS = [
    { name: 'Iniciante', xp: 0 },
    { name: 'Aprendiz', xp: 100 },
    { name: 'Estudante', xp: 300 },
    { name: 'Dedicado', xp: 600 },
    { name: 'Avançado', xp: 1000 },
    { name: 'Expert', xp: 1500 },
    { name: 'Mestre Ambiental', xp: 2500 },
    { name: 'Técnico Aprovado! 🎉', xp: 4000 }
];

// === STATE ===
let state = loadState();
let pomodoroInterval = null;
let pomodoroSeconds = POMODORO_WORK;
let pomodoroRunning = false;
let pomodoroMode = 'work'; // 'work' or 'break'

// Current module viewer state
let currentModule = null;
let currentFlashcardIndex = 0;
let currentQuizIndex = 0;
let quizAnswered = false;
let quizScore = 0;

// === STATE MANAGEMENT ===
function loadState() {
    var saved = localStorage.getItem('ff2026_state');
    if (saved) {
        try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
        xp: 0,
        streak: 0,
        lastStudyDate: null,
        checklistProgress: {},
        dailyGoals: {},
        completedFlashcards: {},
        quizBestScores: {}
    };
}

function saveState() {
    localStorage.setItem('ff2026_state', JSON.stringify(state));
}

function addXP(amount, reason) {
    state.xp += amount;
    saveState();
    updateXPDisplay();
    showToast('+' + amount + ' XP — ' + reason, 'xp');
}

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initNavigation();
    initCountdown();
    updateStreak();
    updateXPDisplay();
    updateProgressBar();
    initDailyGoals();
    initModulesGrid();
    initEditalChecklist();
    initSchedule();
    initEssays();
    initLightningBanners();
    initLightningTimeline();
    initCheatSheet();
    initLightningTips();
});

// === NAVIGATION ===
function initNavigation() {
    var links = document.querySelectorAll('.nav-link');
    var sections = document.querySelectorAll('.section');

    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            links.forEach(function(l) { l.classList.remove('active'); });
            sections.forEach(function(s) { s.classList.remove('active'); });
            link.classList.add('active');
            var targetId = link.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
            // If going back to modulos, reset viewer
            if (targetId === 'modulos') {
                closeModuleViewer();
            }
        });
    });
}

// === COUNTDOWN ===
function initCountdown() {
    var countdownEl = document.getElementById('countdown');
    function update() {
        var now = new Date().getTime();
        var distance = EXAM_DATE - now;
        if (distance < 0) {
            countdownEl.innerHTML = '<div class="countdown-box"><div class="countdown-value">🎯</div><div class="countdown-label">Dia da Prova!</div></div>';
            return;
        }
        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((distance % (1000 * 60)) / 1000);
        countdownEl.innerHTML =
            '<div class="countdown-box"><div class="countdown-value">' + days + '</div><div class="countdown-label">Dias</div></div>' +
            '<div class="countdown-box"><div class="countdown-value">' + hours + '</div><div class="countdown-label">Horas</div></div>' +
            '<div class="countdown-box"><div class="countdown-value">' + minutes + '</div><div class="countdown-label">Min</div></div>' +
            '<div class="countdown-box"><div class="countdown-value">' + seconds + '</div><div class="countdown-label">Seg</div></div>';
    }
    update();
    setInterval(update, 1000);
}

// === POMODORO TIMER ===
function togglePomodoro() {
    if (pomodoroRunning) {
        pausePomodoro();
    } else {
        startPomodoro();
    }
}

function startPomodoro() {
    pomodoroRunning = true;
    document.getElementById('pomodoro-start').innerHTML = '⏸ Pausar';
    document.getElementById('pomodoro-status').textContent = pomodoroMode === 'work' ? '🔥 Foco total! Você consegue!' : '☕ Pausa — Relaxe um pouco!';
    pomodoroInterval = setInterval(function() {
        pomodoroSeconds--;
        updatePomodoroDisplay();
        if (pomodoroSeconds <= 0) {
            clearInterval(pomodoroInterval);
            pomodoroRunning = false;
            if (pomodoroMode === 'work') {
                addXP(XP_PER_POMODORO, 'Pomodoro completo!');
                pomodoroMode = 'break';
                pomodoroSeconds = POMODORO_BREAK;
                document.getElementById('pomodoro-status').textContent = '✅ Pomodoro concluído! Hora da pausa.';
                showToast('🍅 Pomodoro completo! Hora da pausa de 5 min.', '');
            } else {
                pomodoroMode = 'work';
                pomodoroSeconds = POMODORO_WORK;
                document.getElementById('pomodoro-status').textContent = '💪 Pausa encerrada! Bora estudar!';
                showToast('⏰ Pausa encerrada! Vamos voltar aos estudos!', '');
            }
            document.getElementById('pomodoro-start').innerHTML = '▶ Iniciar';
            updatePomodoroDisplay();
        }
    }, 1000);
}

function pausePomodoro() {
    pomodoroRunning = false;
    clearInterval(pomodoroInterval);
    document.getElementById('pomodoro-start').innerHTML = '▶ Continuar';
    document.getElementById('pomodoro-status').textContent = '⏸ Pausado';
}

function resetPomodoro() {
    pomodoroRunning = false;
    clearInterval(pomodoroInterval);
    pomodoroMode = 'work';
    pomodoroSeconds = POMODORO_WORK;
    document.getElementById('pomodoro-start').innerHTML = '▶ Iniciar';
    document.getElementById('pomodoro-status').textContent = 'Pronto para focar!';
    updatePomodoroDisplay();
}

function updatePomodoroDisplay() {
    var m = Math.floor(pomodoroSeconds / 60);
    var s = pomodoroSeconds % 60;
    document.getElementById('pomodoro-time').textContent =
        (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
}

// === STREAK ===
function updateStreak() {
    var today = new Date().toISOString().split('T')[0];
    var yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (state.lastStudyDate === today) {
        // Already studied today
    } else if (state.lastStudyDate === yesterday) {
        state.streak++;
        state.lastStudyDate = today;
        saveState();
    } else if (state.lastStudyDate !== today) {
        if (state.lastStudyDate && state.lastStudyDate !== yesterday) {
            state.streak = 0; // Streak broken
        }
        // Will be marked on first interaction today
    }
    document.getElementById('streak-value').textContent = state.streak + ' 🔥';
}

function markStudyToday() {
    var today = new Date().toISOString().split('T')[0];
    if (state.lastStudyDate !== today) {
        var yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        if (state.lastStudyDate === yesterday) {
            state.streak++;
        } else {
            state.streak = 1;
        }
        state.lastStudyDate = today;
        saveState();
        document.getElementById('streak-value').textContent = state.streak + ' 🔥';
    }
}

// === XP SYSTEM ===
function updateXPDisplay() {
    var level = getCurrentLevel();
    var nextLevel = getNextLevel();
    var xpInLevel = state.xp - level.xp;
    var xpForLevel = nextLevel ? (nextLevel.xp - level.xp) : 1;
    var pct = nextLevel ? Math.min(100, Math.round((xpInLevel / xpForLevel) * 100)) : 100;
    var levelIndex = LEVELS.indexOf(level) + 1;
    document.getElementById('xp-level').textContent = '🏅 Nível ' + levelIndex + ' – ' + level.name;
    document.getElementById('xp-points').textContent = state.xp + ' XP';
    document.getElementById('xp-bar').style.width = pct + '%';
}

function getCurrentLevel() {
    var current = LEVELS[0];
    for (var i = 0; i < LEVELS.length; i++) {
        if (state.xp >= LEVELS[i].xp) current = LEVELS[i];
    }
    return current;
}

function getNextLevel() {
    for (var i = 0; i < LEVELS.length; i++) {
        if (state.xp < LEVELS[i].xp) return LEVELS[i];
    }
    return null;
}

// === DAILY GOALS ===
function initDailyGoals() {
    var today = new Date().toISOString().split('T')[0];
    if (!state.dailyGoals[today]) {
        state.dailyGoals[today] = {
            pomodoro: false,
            flashcards: false,
            quiz: false,
            checklist: false
        };
        saveState();
    }
    renderDailyGoals();
}

function renderDailyGoals() {
    var today = new Date().toISOString().split('T')[0];
    var goals = state.dailyGoals[today] || { pomodoro: false, flashcards: false, quiz: false, checklist: false };
    var container = document.getElementById('daily-goals');
    var items = [
        { key: 'pomodoro', label: '🍅 Completar 1 Pomodoro (25min)' },
        { key: 'flashcards', label: '🃏 Revisar flashcards de 1 módulo' },
        { key: 'quiz', label: '❓ Fazer 1 quiz completo' },
        { key: 'checklist', label: '✅ Marcar 1 item do edital' }
    ];
    var html = '';
    items.forEach(function(item) {
        var done = goals[item.key];
        html += '<div class="daily-goal-item">' +
            '<div class="daily-goal-check ' + (done ? 'done' : '') + '">' + (done ? '✓' : '') + '</div>' +
            '<span class="daily-goal-text ' + (done ? 'done' : '') + '">' + item.label + '</span>' +
            '</div>';
    });
    container.innerHTML = html;
}

function completeDailyGoal(key) {
    var today = new Date().toISOString().split('T')[0];
    if (!state.dailyGoals[today]) {
        state.dailyGoals[today] = { pomodoro: false, flashcards: false, quiz: false, checklist: false };
    }
    if (!state.dailyGoals[today][key]) {
        state.dailyGoals[today][key] = true;
        saveState();
        renderDailyGoals();
    }
}

// === PROGRESS BAR ===
function updateProgressBar() {
    var modules = window.studyModules || [];
    var totalItems = syllabusData.gerais.length + syllabusData.especificos.length;
    var completedItems = 0;
    for (var key in state.checklistProgress) {
        if (state.checklistProgress[key]) completedItems++;
    }
    var pct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
    document.getElementById('progress-bar').style.width = pct + '%';
    document.getElementById('progress-text').textContent = pct + '%';
}

// === MODULES GRID ===
function initModulesGrid() {
    var modules = window.studyModules || [];
    var geraisGrid = document.getElementById('modules-gerais-grid');
    var especificosGrid = document.getElementById('modules-especificos-grid');
    geraisGrid.innerHTML = '';
    especificosGrid.innerHTML = '';

    modules.forEach(function(mod) {
        var card = document.createElement('div');
        card.className = 'module-card';
        card.style.setProperty('--module-color', mod.color || '#10b981');
        card.onclick = function() { openModule(mod.id); };
        card.innerHTML =
            '<div class="module-icon">' + mod.icon + '</div>' +
            '<div class="module-title">' + mod.title + '</div>' +
            '<div class="module-category">' + (mod.category === 'gerais' ? 'Conhecimentos Gerais' : 'Conhecimentos Específicos') + '</div>' +
            '<div class="module-progress-bar"><div class="module-progress-fill" style="width: 0%; background: ' + (mod.color || '#10b981') + ';"></div></div>';

        if (mod.category === 'gerais') {
            geraisGrid.appendChild(card);
        } else {
            especificosGrid.appendChild(card);
        }
    });
}

// === MODULE VIEWER ===
function openModule(moduleId) {
    var modules = window.studyModules || [];
    var mod = null;
    for (var i = 0; i < modules.length; i++) {
        if (modules[i].id === moduleId) { mod = modules[i]; break; }
    }
    if (!mod) return;

    currentModule = mod;
    currentFlashcardIndex = 0;
    currentQuizIndex = 0;
    quizScore = 0;
    quizAnswered = false;

    markStudyToday();

    document.getElementById('modules-list-view').style.display = 'none';
    document.getElementById('module-viewer').classList.add('active');
    document.getElementById('viewer-icon').textContent = mod.icon;
    document.getElementById('viewer-title').textContent = mod.title;

    // Render all tabs
    renderSummary(mod);
    renderFlashcard(mod);
    renderQuiz(mod);
    renderMnemonics(mod);

    // Activate first tab
    switchTab('resumo', document.querySelector('.tab[data-tab="resumo"]'));
}

function closeModuleViewer() {
    document.getElementById('module-viewer').classList.remove('active');
    document.getElementById('modules-list-view').style.display = 'block';
    currentModule = null;
}

function switchTab(tabId, btn) {
    document.querySelectorAll('.tab').forEach(function(t) { t.classList.remove('active'); });
    document.querySelectorAll('.tab-content').forEach(function(c) { c.classList.remove('active'); });
    if (btn) btn.classList.add('active');
    var el = document.getElementById('tab-' + tabId);
    if (el) el.classList.add('active');
}

// === SUMMARY ===
function renderSummary(mod) {
    var container = document.getElementById('tab-resumo');
    var html = '';
    if (mod.summary) {
        mod.summary.forEach(function(item) {
            html += '<div class="summary-item ' + (item.highlight ? 'highlight' : '') + '">' +
                '<span class="summary-emoji">' + (item.emoji || '🔹') + '</span>' +
                '<span>' + item.text + '</span></div>';
        });
    }
    container.innerHTML = html;
}

// === FLASHCARDS ===
function renderFlashcard(mod) {
    if (!mod.flashcards || mod.flashcards.length === 0) {
        document.getElementById('flashcard-counter').textContent = 'Sem flashcards disponíveis';
        return;
    }
    var fc = mod.flashcards[currentFlashcardIndex];
    document.getElementById('flashcard-counter').textContent =
        'Cartão ' + (currentFlashcardIndex + 1) + ' de ' + mod.flashcards.length;
    document.getElementById('flashcard-front-text').textContent = fc.front;
    document.getElementById('flashcard-back-text').textContent = fc.back;
    // Reset flip state
    document.getElementById('flashcard').classList.remove('flipped');
}

function flipFlashcard() {
    document.getElementById('flashcard').classList.toggle('flipped');
    markStudyToday();
}

function nextFlashcard() {
    if (!currentModule || !currentModule.flashcards) return;
    currentFlashcardIndex = (currentFlashcardIndex + 1) % currentModule.flashcards.length;
    renderFlashcard(currentModule);
    if (currentFlashcardIndex === 0) {
        addXP(XP_PER_FLASHCARD, 'Todos os flashcards revisados!');
        completeDailyGoal('flashcards');
    }
}

function prevFlashcard() {
    if (!currentModule || !currentModule.flashcards) return;
    currentFlashcardIndex = (currentFlashcardIndex - 1 + currentModule.flashcards.length) % currentModule.flashcards.length;
    renderFlashcard(currentModule);
}

// === QUIZ ===
function renderQuiz(mod) {
    var area = document.getElementById('quiz-area');
    if (!mod.quiz || mod.quiz.length === 0) {
        area.innerHTML = '<p>Sem quiz disponível.</p>';
        return;
    }
    currentQuizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    renderQuizQuestion(mod);
}

function renderQuizQuestion(mod) {
    var area = document.getElementById('quiz-area');
    if (currentQuizIndex >= mod.quiz.length) {
        // Show results
        var pct = Math.round((quizScore / mod.quiz.length) * 100);
        area.innerHTML = '<div class="quiz-results">' +
            '<div class="quiz-score">' + pct + '%</div>' +
            '<div class="quiz-score-label">Acertou ' + quizScore + ' de ' + mod.quiz.length + ' questões</div>' +
            '<button class="btn btn-primary" style="margin-top: 1.5rem;" onclick="renderQuiz(currentModule)">↻ Refazer Quiz</button>' +
            '</div>';
        addXP(quizScore * XP_PER_QUIZ_CORRECT, 'Quiz concluído!');
        completeDailyGoal('quiz');
        // Save best
        var key = mod.id + '_quiz';
        if (!state.quizBestScores[key] || pct > state.quizBestScores[key]) {
            state.quizBestScores[key] = pct;
            saveState();
        }
        return;
    }

    var q = mod.quiz[currentQuizIndex];
    var letters = ['A', 'B', 'C', 'D', 'E'];
    var html = '<div class="quiz-question-header">' +
        '<span class="quiz-counter">Questão ' + (currentQuizIndex + 1) + ' de ' + mod.quiz.length + '</span></div>' +
        '<div class="quiz-question">' + q.question + '</div>' +
        '<div class="quiz-options">';

    q.options.forEach(function(opt, idx) {
        html += '<div class="quiz-option" data-idx="' + idx + '" onclick="selectQuizOption(this, ' + idx + ', ' + q.correct + ')">' +
            '<span class="option-letter">' + letters[idx] + '</span>' +
            '<span>' + opt + '</span></div>';
    });
    html += '</div>';
    html += '<div class="quiz-explanation" id="quiz-explanation">' + (q.explanation || '') + '</div>';
    html += '<button class="btn btn-primary btn-small quiz-next-btn" id="quiz-next-btn" onclick="nextQuizQuestion()">Próxima →</button>';
    area.innerHTML = html;
    quizAnswered = false;
}

function selectQuizOption(el, selectedIdx, correctIdx) {
    if (quizAnswered) return;
    quizAnswered = true;
    markStudyToday();

    var options = document.querySelectorAll('.quiz-option');
    options.forEach(function(opt) { opt.classList.add('disabled'); });

    if (selectedIdx === correctIdx) {
        el.classList.add('correct');
        quizScore++;
    } else {
        el.classList.add('wrong');
        options[correctIdx].classList.add('correct');
    }

    var explanationEl = document.getElementById('quiz-explanation');
    if (explanationEl && explanationEl.textContent) {
        explanationEl.classList.add('show');
    }
    document.getElementById('quiz-next-btn').classList.add('show');
}

function nextQuizQuestion() {
    currentQuizIndex++;
    renderQuizQuestion(currentModule);
}

// === MNEMONICS ===
function renderMnemonics(mod) {
    var container = document.getElementById('tab-mnemonicos');
    var html = '';
    if (mod.mnemonics && mod.mnemonics.length > 0) {
        mod.mnemonics.forEach(function(m) {
            html += '<div class="mnemonic-card">' +
                '<div class="mnemonic-title">🧠 ' + m.title + '</div>' +
                '<div class="mnemonic-text">' + m.text + '</div></div>';
        });
    } else {
        html = '<p style="color: var(--text-muted);">Sem mnemônicos disponíveis.</p>';
    }
    container.innerHTML = html;
}

// === EDITAL CHECKLIST ===
function initEditalChecklist() {
    renderChecklist('checklist-gerais', syllabusData.gerais);
    renderChecklist('checklist-especificos', syllabusData.especificos);
}

function renderChecklist(containerId, items) {
    var container = document.getElementById(containerId);
    container.innerHTML = '';
    items.forEach(function(item) {
        var isChecked = state.checklistProgress[item.id] === true;
        var div = document.createElement('div');
        div.className = 'check-item' + (isChecked ? ' completed' : '');
        div.innerHTML = '<input type="checkbox" id="' + item.id + '"' + (isChecked ? ' checked' : '') + '>' +
            '<span>' + item.title + '</span>';
        div.addEventListener('click', function(e) {
            if (e.target.tagName !== 'INPUT') {
                var cb = div.querySelector('input');
                cb.checked = !cb.checked;
            }
            var nowChecked = div.querySelector('input').checked;
            if (nowChecked) {
                div.classList.add('completed');
                addXP(XP_PER_CHECKLIST, 'Tópico concluído!');
                completeDailyGoal('checklist');
            } else {
                div.classList.remove('completed');
            }
            state.checklistProgress[item.id] = nowChecked;
            saveState();
            updateProgressBar();
            markStudyToday();
        });
        container.appendChild(div);
    });
}

// === SCHEDULE ===
function initSchedule() {
    var container = document.getElementById('schedule-container');
    container.innerHTML = '';
    // Calculate current week
    var startDate = new Date('2026-06-23'); // Week 1 starts next Monday
    var now = new Date();
    var diffMs = now - startDate;
    var currentWeekNum = Math.floor(diffMs / (7 * 24 * 60 * 60 * 1000)) + 1;

    scheduleData.forEach(function(week) {
        var card = document.createElement('div');
        var isCurrent = week.week === currentWeekNum;
        card.className = 'week-card' + (isCurrent ? ' current-week' : '');
        var tasksHtml = '';
        week.tasks.forEach(function(t) {
            tasksHtml += '<li>' + t + '</li>';
        });
        card.innerHTML = '<div class="week-header">' +
            '<div class="week-theme">' + week.theme + '</div>' +
            '<div class="week-number">Semana ' + week.week + '</div></div>' +
            '<ul class="task-list">' + tasksHtml + '</ul>';
        container.appendChild(card);
    });
}

// === ESSAYS ===
function initEssays() {
    var container = document.getElementById('essay-container');
    container.innerHTML = '';
    essayTopics.forEach(function(topic, i) {
        var div = document.createElement('div');
        div.className = 'essay-topic';
        div.innerHTML = '<h4>Tema ' + (i + 1) + '</h4><p>' + topic.title + '</p>';
        container.appendChild(div);
    });
}

// === TOAST NOTIFICATIONS ===
function showToast(message, type) {
    var toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show' + (type ? ' ' + type : '');
    setTimeout(function() {
        toast.classList.remove('show');
    }, 3000);
}

// === DARK MODE ===
function initTheme() {
    var saved = localStorage.getItem('ff2026_theme');
    if (saved === 'dark') {
        document.body.classList.add('dark');
    }
    updateThemeToggleUI(document.body.classList.contains('dark'));
}

function toggleTheme() {
    var isDark = document.body.classList.toggle('dark');
    localStorage.setItem('ff2026_theme', isDark ? 'dark' : 'light');
    updateThemeToggleUI(isDark);
}

function updateThemeToggleUI(isDark) {
    var icon = document.getElementById('theme-toggle-icon');
    var label = document.getElementById('theme-toggle-label');
    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    if (label) label.textContent = isDark ? 'Modo claro' : 'Modo escuro';
}

// === MODULE SEARCH ===
function filterModules(query) {
    var q = query.trim().toLowerCase();
    var cards = document.querySelectorAll('#modules-gerais-grid .module-card, #modules-especificos-grid .module-card');
    cards.forEach(function(card) {
        var text = card.textContent.toLowerCase();
        card.style.display = (!q || text.indexOf(q) !== -1) ? '' : 'none';
    });
}

// === MODULE LOOKUP HELPER ===
function findModuleById(id) {
    var modules = window.studyModules || [];
    for (var i = 0; i < modules.length; i++) {
        if (modules[i].id === id) return modules[i];
    }
    return null;
}

// === NAVIGATION HELPERS ===
function goToLightning() {
    var link = document.querySelector('.nav-link[data-target="relampago"]');
    if (link) link.click();
}

function jumpToModule(moduleId) {
    var link = document.querySelector('.nav-link[data-target="modulos"]');
    if (link) link.click();
    openModule(moduleId);
}

// === MODO RELÂMPAGO: BANNER DE URGÊNCIA ===
function initLightningBanners() {
    var now = new Date().getTime();
    var distance = EXAM_DATE - now;
    var daysLeft = Math.ceil(distance / (1000 * 60 * 60 * 24));
    var html, urgent = false;

    if (distance < 0) {
        html = lightningBannerHtml('🎯', 'A prova já começou (ou passou)', 'Se ainda não fez, respire e confie na revisão. Boa prova!');
    } else if (daysLeft <= 3) {
        urgent = true;
        html = lightningBannerHtml('🚨', 'Faltam ' + daysLeft + ' dia' + (daysLeft === 1 ? '' : 's') + ' para a prova!', 'Ative o Modo Relâmpago e revise o edital inteiro hoje. Clique aqui →');
    } else {
        html = lightningBannerHtml('⚡', 'Faltam ' + daysLeft + ' dias para a prova', 'Quando a reta final chegar, use o Modo Relâmpago para revisar tudo em 1 dia só.');
    }

    ['lightning-banner', 'lightning-banner-2'].forEach(function(id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.innerHTML = html;
        el.className = 'glass-card lightning-banner' + (urgent ? ' urgent' : '');
    });
}

function lightningBannerHtml(icon, title, sub) {
    return '<div class="lightning-banner-content">' +
        '<span class="lightning-banner-icon">' + icon + '</span>' +
        '<div><div class="lightning-banner-title">' + title + '</div>' +
        '<div class="lightning-banner-sub">' + sub + '</div></div></div>';
}

// === MODO RELÂMPAGO: CRONOGRAMA DO DIA ===
function initLightningTimeline() {
    var container = document.getElementById('lightning-timeline');
    if (!container) return;
    var icons = { gerais: '📘', especificos: '🌿', pausa: '☕', simulado: '🎯', revisao: '🔁', descanso: '🌙' };
    var html = '';
    (typeof lightningSchedule !== 'undefined' ? lightningSchedule : []).forEach(function(block) {
        var modsHtml = '';
        (block.modules || []).forEach(function(mid) {
            var mod = findModuleById(mid);
            var label = mod ? mod.title : mid;
            modsHtml += '<span class="lightning-mod-chip" onclick="jumpToModule(\'' + mid + '\')">' + label + '</span>';
        });
        html += '<div class="lightning-block lightning-block-' + block.type + '">' +
            '<div class="lightning-block-time">' + block.time + '</div>' +
            '<div class="lightning-block-dot"></div>' +
            '<div class="lightning-block-body">' +
                '<div class="lightning-block-icon">' + (icons[block.type] || '•') + '</div>' +
                '<div class="lightning-block-content">' +
                    '<div class="lightning-block-title">' + block.title + '</div>' +
                    (modsHtml ? '<div class="lightning-block-mods">' + modsHtml + '</div>' : '') +
                '</div>' +
            '</div>' +
        '</div>';
    });
    container.innerHTML = html;
}

// === MODO RELÂMPAGO: COLA DEFINITIVA (CHEAT SHEET) ===
function initCheatSheet() {
    var container = document.getElementById('cheat-sheet-container');
    if (!container) return;
    var modules = window.studyModules || [];
    var groups = { gerais: [], especificos: [] };
    modules.forEach(function(m) {
        if (!groups[m.category]) groups[m.category] = [];
        groups[m.category].push(m);
    });

    var labels = { gerais: '📘 Conhecimentos Gerais', especificos: '🌿 Conhecimentos Específicos' };
    var html = '';
    ['gerais', 'especificos'].forEach(function(cat) {
        if (!groups[cat] || !groups[cat].length) return;
        html += '<div class="cheat-group" id="cheat-group-' + cat + '">';
        html += '<div class="cheat-group-title">' + labels[cat] + '</div>';
        groups[cat].forEach(function(mod) {
            var items = (mod.summary || []).filter(function(s) { return s.highlight; });
            if (!items.length) items = mod.summary || [];
            var itemsHtml = items.map(function(it) {
                return '<li>' + (it.emoji || '🔹') + ' ' + it.text + '</li>';
            }).join('');
            html += '<details class="cheat-card">' +
                '<summary><span>' + mod.icon + '</span> ' + mod.title + '</summary>' +
                '<ul class="cheat-list">' + itemsHtml + '</ul>' +
                '</details>';
        });
        html += '</div>';
    });
    container.innerHTML = html;
}

function toggleAllCheat(open) {
    document.querySelectorAll('.cheat-card').forEach(function(d) { d.open = open; });
}

function filterCheatSheet(query) {
    var q = query.trim().toLowerCase();
    document.querySelectorAll('.cheat-group').forEach(function(group) {
        var anyVisible = false;
        group.querySelectorAll('.cheat-card').forEach(function(card) {
            var match = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
            card.style.display = match ? '' : 'none';
            if (match) {
                anyVisible = true;
                if (q) card.open = true;
            }
        });
        group.style.display = anyVisible ? '' : 'none';
    });
}

// === MODO RELÂMPAGO: SIMULADO GERAL ===
var lightningDeck = [];
var lightningIndex = 0;
var lightningScore = 0;
var lightningAnswered = false;

function buildLightningDeck() {
    var modules = window.studyModules || [];
    var deck = [];
    modules.forEach(function(mod) {
        (mod.quiz || []).forEach(function(q) {
            deck.push({
                moduleTitle: mod.title,
                moduleIcon: mod.icon,
                question: q.question,
                options: q.options,
                correct: q.correct,
                explanation: q.explanation
            });
        });
    });
    for (var i = deck.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
    }
    return deck;
}

function startLightningQuiz() {
    lightningDeck = buildLightningDeck();
    lightningIndex = 0;
    lightningScore = 0;
    lightningAnswered = false;
    var intro = document.getElementById('lightning-quiz-intro');
    if (intro) intro.style.display = 'none';
    markStudyToday();
    renderLightningQuestion();
}

function renderLightningQuestion() {
    var area = document.getElementById('lightning-quiz-area');
    if (!area) return;

    if (lightningIndex >= lightningDeck.length) {
        var pct = lightningDeck.length ? Math.round((lightningScore / lightningDeck.length) * 100) : 0;
        area.innerHTML = '<div class="quiz-results">' +
            '<div class="quiz-score">' + pct + '%</div>' +
            '<div class="quiz-score-label">Acertou ' + lightningScore + ' de ' + lightningDeck.length + ' questões de todo o edital</div>' +
            '<button class="btn btn-primary" style="margin-top: 1.5rem;" onclick="startLightningQuiz()">↻ Refazer Simulado</button>' +
            '</div>';
        addXP(lightningScore * XP_PER_QUIZ_CORRECT * 2, 'Simulado Relâmpago concluído!');
        completeDailyGoal('quiz');
        return;
    }

    var q = lightningDeck[lightningIndex];
    var letters = ['A', 'B', 'C', 'D', 'E'];
    var html = '<div class="quiz-question-header">' +
        '<span class="quiz-counter">Questão ' + (lightningIndex + 1) + ' de ' + lightningDeck.length + '</span>' +
        '<span class="lightning-mod-tag">' + q.moduleIcon + ' ' + q.moduleTitle + '</span>' +
        '</div>' +
        '<div class="quiz-question">' + q.question + '</div>' +
        '<div class="quiz-options">';

    q.options.forEach(function(opt, idx) {
        html += '<div class="quiz-option" data-idx="' + idx + '" onclick="selectLightningOption(this, ' + idx + ', ' + q.correct + ')">' +
            '<span class="option-letter">' + letters[idx] + '</span>' +
            '<span>' + opt + '</span></div>';
    });
    html += '</div>';
    html += '<div class="quiz-explanation" id="lightning-explanation">' + (q.explanation || '') + '</div>';
    html += '<button class="btn btn-primary btn-small quiz-next-btn" id="lightning-next-btn" onclick="nextLightningQuestion()">Próxima →</button>';
    area.innerHTML = html;
    lightningAnswered = false;
}

function selectLightningOption(el, selectedIdx, correctIdx) {
    if (lightningAnswered) return;
    lightningAnswered = true;

    var options = document.querySelectorAll('#lightning-quiz-area .quiz-option');
    options.forEach(function(opt) { opt.classList.add('disabled'); });

    if (selectedIdx === correctIdx) {
        el.classList.add('correct');
        lightningScore++;
    } else {
        el.classList.add('wrong');
        options[correctIdx].classList.add('correct');
    }

    var explanationEl = document.getElementById('lightning-explanation');
    if (explanationEl && explanationEl.textContent) {
        explanationEl.classList.add('show');
    }
    var nextBtn = document.getElementById('lightning-next-btn');
    if (nextBtn) nextBtn.classList.add('show');
}

function nextLightningQuestion() {
    lightningIndex++;
    renderLightningQuestion();
}

// === MODO RELÂMPAGO: DICAS E TRUQUES ===
function initLightningTips() {
    var container = document.getElementById('lightning-tips-container');
    if (!container) return;
    var html = '';
    (typeof lightningTips !== 'undefined' ? lightningTips : []).forEach(function(group) {
        html += '<div class="tips-group">' +
            '<div class="tips-group-title">' + group.icon + ' ' + group.title + '</div>';
        group.tips.forEach(function(t) {
            html += '<div class="essay-tip"><span>💡</span><span>' + t + '</span></div>';
        });
        html += '</div>';
    });
    container.innerHTML = html;
}
