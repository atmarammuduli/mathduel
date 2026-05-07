/**
 * ⚔️ MATH DUEL ⚔️
 * Enhanced Script with CSV Parsing and NCERT Menu
 */

// Game State
const state = {
    screen: 'menu',
    playerHP: 100,
    enemyHP: 100,
    currentQuestion: null,
    selectedAnswerIndex: -1,
    timeLeft: 100,
    timerActive: false,
    difficulty: 1,
    isAnimating: false,

    // CSV Data
    questionsData: [],
    availableStandards: [],
    selectedStandard: '',
    selectedSubject: 'Mixed',
    selectedTopic: 'Mixed'
};

// Three.js Globals
let scene, camera, renderer, player, enemy;
let clock = new THREE.Clock();

// --- INITIALIZATION ---

function init() {
    setupEventListeners();
    setupThreeJS();
    createCharacters();
    animate();
    loadQuestions();
    console.log("Game initialized");
}

function setupThreeJS() {
    const container = document.getElementById('threejs-container');

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);

    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 4, 12);
    camera.lookAt(0, 2, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.6);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const groundGeometry = new THREE.PlaneGeometry(100, 100);
    const groundMaterial = new THREE.MeshPhongMaterial({ color: 0x2ecc71 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    createScenery();

    window.addEventListener('resize', onWindowResize);
}

function createScenery() {
    // Basic scenery
    for(let i = 0; i < 8; i++) {
        const cloud = new THREE.Group();
        const geo = new THREE.BoxGeometry(1.5, 0.7, 1);
        const mat = new THREE.MeshPhongMaterial({ color: 0xffffff, flatShading: true });
        for(let j = 0; j < 3; j++) {
            const part = new THREE.Mesh(geo, mat);
            part.position.x = j * 0.8;
            cloud.add(part);
        }
        cloud.position.set(Math.random() * 40 - 20, 8 + Math.random() * 4, -15 - Math.random() * 10);
        scene.add(cloud);
    }

    const sunGeo = new THREE.SphereGeometry(2, 16, 16);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xffdd00 });
    const sun = new THREE.Mesh(sunGeo, sunMat);
    sun.position.set(15, 15, -20);
    scene.add(sun);
}

function createCharacters() {
    player = createFighter(0x00aaff, "player");
    player.position.set(-3, 0, 0);
    player.rotation.y = Math.PI / 2;
    scene.add(player);

    enemy = createFighter(0xaa00ff, "enemy");
    enemy.position.set(3, 0, 0);
    enemy.rotation.y = -Math.PI / 2;
    scene.add(enemy);
}

function createFighter(color, type) {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshPhongMaterial({ color: color });
    const limbMat = new THREE.MeshPhongMaterial({ color: 0x333333 });
    const headMat = new THREE.MeshPhongMaterial({ color: color });
    const whiteMat = new THREE.MeshPhongMaterial({ color: 0xffffff });

    // Head
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), headMat);
    head.position.y = 2.4;
    head.castShadow = true;
    group.add(head);

    // Eyes
    const eyeGeo = new THREE.BoxGeometry(0.15, 0.15, 0.1);
    const leftEye = new THREE.Mesh(eyeGeo, whiteMat);
    leftEye.position.set(-0.2, 0.1, 0.4);
    head.add(leftEye);
    const rightEye = new THREE.Mesh(eyeGeo, whiteMat);
    rightEye.position.set(0.2, 0.1, 0.4);
    head.add(rightEye);

    // Body
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.0, 0.4), bodyMat);
    body.position.y = 1.5;
    body.castShadow = true;
    group.add(body);

    // Arms - Katana pose (both forward)
    const armGeo = new THREE.BoxGeometry(0.2, 0.8, 0.2);

    const leftArm = new THREE.Mesh(armGeo, limbMat);
    leftArm.position.set(-0.4, 1.6, 0.3);
    leftArm.rotation.x = -Math.PI / 3;
    group.add(leftArm);
    group.leftArm = leftArm;

    const rightArm = new THREE.Mesh(armGeo, limbMat);
    rightArm.position.set(0.4, 1.6, 0.3);
    rightArm.rotation.x = -Math.PI / 3;
    group.add(rightArm);
    group.rightArm = rightArm;

    // Legs - Bent knees
    const legGeo = new THREE.BoxGeometry(0.25, 0.6, 0.25);

    const leftUpperLeg = new THREE.Mesh(legGeo, limbMat);
    leftUpperLeg.position.set(-0.2, 0.7, 0);
    leftUpperLeg.rotation.x = -0.4;
    group.add(leftUpperLeg);

    const leftLowerLeg = new THREE.Mesh(legGeo, limbMat);
    leftLowerLeg.position.set(-0.2, 0.3, 0.1);
    leftLowerLeg.rotation.x = 0.8;
    group.add(leftLowerLeg);

    const rightUpperLeg = new THREE.Mesh(legGeo, limbMat);
    rightUpperLeg.position.set(0.2, 0.7, 0);
    rightUpperLeg.rotation.x = -0.4;
    group.add(rightUpperLeg);

    const rightLowerLeg = new THREE.Mesh(legGeo, limbMat);
    rightLowerLeg.position.set(0.2, 0.3, 0.1);
    rightLowerLeg.rotation.x = 0.8;
    group.add(rightLowerLeg);

    // Sword - held with two hands
    const swordGroup = new THREE.Group();
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.5, 0.05), new THREE.MeshPhongMaterial({ color: 0xcccccc, shininess: 100 }));
    blade.position.y = 1.0;
    swordGroup.add(blade);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.1), new THREE.MeshPhongMaterial({ color: 0x332211 }));
    handle.position.y = 0.1;
    swordGroup.add(handle);

    swordGroup.position.set(0, 1.5, 0.6);
    swordGroup.rotation.x = Math.PI / 2.5;
    group.add(swordGroup);
    group.sword = swordGroup;

    return group;
}

function onWindowResize() {
    const container = document.getElementById('threejs-container');
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}

function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();

    if (player && !state.isAnimating) {
        player.position.y = Math.sin(time * 2) * 0.03;
    }
    if (enemy && !state.isAnimating) {
        enemy.position.y = Math.sin(time * 2 + 1) * 0.03;
    }

    renderer.render(scene, camera);
}

// --- ANIMATIONS ---

function animateAttack(attacker, target, difficulty, onHit) {
    state.isAnimating = true;
    const originalPos = attacker.position.clone();

    // Jump height based on difficulty (1-5)
    const jumpHeight = 1 + (difficulty * 0.8);
    const moveDist = 4;
    const forwardX = originalPos.x + (attacker === player ? moveDist : -moveDist);

    const tl = gsap.timeline({
        onComplete: () => {
            state.isAnimating = false;
        }
    });

    // Jump and move forward
    tl.to(attacker.position, {
        x: forwardX,
        y: jumpHeight,
        duration: 0.5,
        ease: "power2.out"
    });

    // Strike pose and hit
    tl.to(attacker.sword.rotation, {
        x: Math.PI / 1.1,
        duration: 0.15,
        onStart: () => {
            if (onHit) onHit();
            animateHit(target);
        }
    });

    // Fall back
    tl.to(attacker.position, {
        x: originalPos.x,
        y: 0,
        duration: 0.4,
        ease: "power2.in"
    });

    // Reset sword
    tl.to(attacker.sword.rotation, {
        x: Math.PI / 2.5,
        duration: 0.2
    });
}

function animateHit(target) {
    const originalX = target.position.x;
    gsap.to(target.position, {
        x: originalX + (target === player ? -0.5 : 0.5),
        duration: 0.05,
        yoyo: true,
        repeat: 5,
        ease: "sine.inOut"
    });

    gsap.to(target.scale, {
        x: 1.2, y: 1.2, z: 1.2,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
}

// --- DATA HANDLING ---

async function loadQuestions() {
    try {
        console.log("Fetching questions.csv...");
        const response = await fetch('questions.csv');
        if (!response.ok) {
            throw new Error(`Failed to fetch questions.csv: ${response.status} ${response.statusText}`);
        }
        const csvText = await response.text();
        console.log("questions.csv loaded, length:", csvText.length);

        Papa.parse(csvText, {
            header: true,
            delimiter: "|",
            skipEmptyLines: true,
            complete: function(results) {
                console.log("Parsed questions:", results.data.length);
                state.questionsData = results.data;
                if (state.questionsData.length > 0) {
                    populateStandardSelect();
                } else {
                    console.warn("CSV is empty or could not be parsed.");
                    populateFallbackMenu();
                }
            },
            error: function(err) {
                console.error("PapaParse error:", err);
                populateFallbackMenu();
            }
        });
    } catch (err) {
        console.error("Load error:", err);
        populateFallbackMenu();
    }
}

function populateStandardSelect() {
    const select = document.getElementById('standard-select');
    const standards = [...new Set(state.questionsData.map(d => d.standard))].sort((a, b) => a - b);

    select.innerHTML = '<option value="">Select Standard</option>';
    standards.forEach(std => {
        const opt = document.createElement('option');
        opt.value = std;
        opt.textContent = `Standard ${std}`;
        select.appendChild(opt);
    });

    select.addEventListener('change', (e) => {
        state.selectedStandard = e.target.value;
        populateSubjectSelect();
    });
}

function populateSubjectSelect() {
    const select = document.getElementById('subject-select');
    if (!state.selectedStandard) {
        select.disabled = true;
        return;
    }

    const subjects = [...new Set(state.questionsData.filter(d => d.standard === state.selectedStandard).map(d => d.subject))];

    select.innerHTML = '<option value="Mixed">Mixed Subjects</option>';
    subjects.forEach(sub => {
        const opt = document.createElement('option');
        opt.value = sub;
        opt.textContent = sub;
        select.appendChild(opt);
    });

    select.disabled = false;
    populateTopicSelect();
}

function populateTopicSelect() {
    const select = document.getElementById('topic-select');
    if (!state.selectedStandard || state.selectedSubject === 'Mixed') {
        select.disabled = true;
        select.innerHTML = '<option value="Mixed">Mixed Topics</option>';
        return;
    }

    const topics = [...new Set(state.questionsData.filter(d =>
        d.standard === state.selectedStandard && d.subject === state.selectedSubject
    ).map(d => d.topic))];

    select.innerHTML = '<option value="Mixed">Mixed Topics</option>';
    topics.forEach(t => {
        const opt = document.createElement('option');
        opt.value = t;
        opt.textContent = t;
        select.appendChild(opt);
    });

    select.disabled = false;
}

function populateFallbackMenu() {
    const select = document.getElementById('standard-select');
    select.innerHTML = '<option value="Random">Random Math</option>';
    state.selectedStandard = "Random";
}

// --- GAME LOGIC ---

function setupEventListeners() {
    document.getElementById('play-button').addEventListener('click', startGame);
    document.getElementById('restart-button').addEventListener('click', restartGame);
    document.getElementById('back-to-menu-button').addEventListener('click', () => showScreen('menu-screen'));
    document.getElementById('mini-restart-btn').addEventListener('click', restartGame);
    document.getElementById('mini-menu-btn').addEventListener('click', () => showScreen('menu-screen'));
    document.getElementById('attack-button').addEventListener('click', handleAttack);

    document.getElementById('subject-select').addEventListener('change', (e) => {
        state.selectedSubject = e.target.value;
        populateTopicSelect();
    });
    document.getElementById('topic-select').addEventListener('change', (e) => {
        state.selectedTopic = e.target.value;
    });

    const answerButtons = document.querySelectorAll('.answer-btn');
    answerButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            selectAnswer(parseInt(btn.dataset.index));
        });
    });
}

function startGame() {
    if (!state.selectedStandard) {
        alert("Please select a standard!");
        return;
    }
    initAudio();
    playSynthSound('click');
    state.playerHP = 100;
    state.enemyHP = 100;
    updateHPBars();
    showScreen('battle-screen');
    nextQuestion();
}

function restartGame() {
    playSynthSound('click');
    startGame();
}

function nextQuestion() {
    state.selectedAnswerIndex = -1;
    document.querySelectorAll('.answer-btn').forEach(btn => btn.classList.remove('selected'));

    let question;
    if (state.questionsData.length > 0 && state.selectedStandard !== "Random") {
        question = getQuestionFromCSV();
    } else {
        question = generateMathFallback();
    }

    state.currentQuestion = question;
    document.getElementById('display-subject').textContent = question.subject;
    document.getElementById('display-topic').textContent = question.topic;
    document.getElementById('math-question').textContent = question.text;

    const buttons = document.querySelectorAll('.answer-btn');
    question.options.forEach((opt, i) => {
        buttons[i].textContent = opt;
        buttons[i].style.display = 'block';
    });
    // Hide unused buttons if choices < 4
    for(let i = question.options.length; i < 4; i++) {
        buttons[i].style.display = 'none';
    }

    startTimer(question.timeLimit);

    // Scroll to interaction area
    document.getElementById('interaction-scroll-container').scrollTop = 0;
}

function getQuestionFromCSV() {
    let filtered = state.questionsData.filter(d => String(d.standard).trim() === String(state.selectedStandard).trim());

    if (state.selectedSubject !== 'Mixed') {
        filtered = filtered.filter(d => d.subject === state.selectedSubject);
        if (state.selectedTopic !== 'Mixed') {
            filtered = filtered.filter(d => d.topic === state.selectedTopic);
        }
    }

    if (filtered.length === 0) return generateMathFallback();

    const raw = filtered[Math.floor(Math.random() * filtered.length)];
    const options = raw.choices.split('::');

    return {
        text: raw.question,
        answer: raw.answer,
        options: options,
        subject: raw.subject,
        topic: raw.topic,
        difficulty: parseInt(raw.difficulty) || 1,
        timeLimit: Math.max(10, 25 - (parseInt(raw.difficulty) * 3))
    };
}

function generateMathFallback() {
    const level = parseInt(state.selectedStandard) || 1;
    let a = Math.floor(Math.random() * (10 * level)) + 1;
    let b = Math.floor(Math.random() * (10 * level)) + 1;
    let ans = a + b;
    return {
        text: `What is ${a} + ${b}?`,
        answer: str(ans),
        options: [str(ans), str(ans+1), str(ans+2), str(ans-1)],
        subject: "Math",
        topic: "Addition",
        difficulty: 1,
        timeLimit: 15
    };
}
const str = (v) => String(v);

function selectAnswer(index) {
    playSynthSound('click');
    state.selectedAnswerIndex = index;
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach((btn, i) => {
        if (i === index) btn.classList.add('selected');
        else btn.classList.remove('selected');
    });
}

function handleAttack() {
    if (state.selectedAnswerIndex === -1 || state.isAnimating) return;

    // Scroll to arena to see the fight
    window.scrollTo({ top: 0, behavior: 'smooth' });

    clearInterval(state.timerInterval);
    state.timerActive = false;

    const selectedAnswer = state.currentQuestion.options[state.selectedAnswerIndex];
    const isCorrect = selectedAnswer === state.currentQuestion.answer;

    executeCombat(isCorrect);
}

function executeCombat(playerCorrect) {
    if (state.isAnimating) return;

    if (playerCorrect) {
        animateAttack(player, enemy, state.currentQuestion.difficulty, () => {
            state.enemyHP = Math.max(0, state.enemyHP - 25);
            updateHPBars();
            playSynthSound('slash');
            if (state.enemyHP <= 0) endGame(true);
            else setTimeout(nextQuestion, 1500);
        });
    } else {
        animateAttack(enemy, player, state.currentQuestion.difficulty, () => {
            state.playerHP = Math.max(0, state.playerHP - 20);
            updateHPBars();
            playSynthSound('slash');
            if (state.playerHP <= 0) endGame(false);
            else setTimeout(nextQuestion, 1500);
        });
    }
}

function endGame(win) {
    setTimeout(() => {
        showScreen('result-overlay');
        const resultText = document.getElementById('result-text');
        resultText.textContent = win ? "🏆 YOU WIN" : "💀 YOU LOST";
        resultText.style.color = win ? "#00ffcc" : "#ff416c";
        playSynthSound(win ? 'win' : 'lose');
    }, 1500);
}

function updateHPBars() {
    document.getElementById('player-hp-fill').style.width = `${state.playerHP}%`;
    document.getElementById('enemy-hp-fill').style.width = `${state.enemyHP}%`;
}

function startTimer(seconds) {
    state.timeLeft = 100;
    const startTime = Date.now();
    const duration = seconds * 1000;
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        state.timeLeft = 100 - (elapsed / duration * 100);
        if (state.timeLeft <= 0) {
            state.timeLeft = 0;
            clearInterval(state.timerInterval);
            executeCombat(false);
        }
        updateTimerUI();
    }, 50);
}

function updateTimerUI() {
    const timerBar = document.getElementById('timer-bar');
    timerBar.style.width = `${state.timeLeft}%`;
    timerBar.classList.remove('yellow', 'red');
    if (state.timeLeft < 30) timerBar.classList.add('red');
    else if (state.timeLeft < 60) timerBar.classList.add('yellow');
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
    state.screen = screenId.replace('-screen', '');
}

// --- AUDIO SYSTEM ---
let audioCtx;
function initAudio() {
    if (audioCtx) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    setInterval(() => {
        if (state.screen === 'battle') {
            const now = audioCtx.currentTime;
            playNote(220, 0.4, now);
            playNote(261.63, 0.4, now + 0.5);
        }
    }, 1000);
}
function playNote(freq, duration, startTime) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.05, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration - 0.05);
    osc.start(startTime);
    osc.stop(startTime + duration);
}
function playSynthSound(type) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    switch(type) {
        case 'click':
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(110, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            osc.start(now); osc.stop(now + 0.1);
            break;
        case 'slash':
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(100, now);
            osc.frequency.exponentialRampToValueAtTime(800, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            osc.start(now); osc.stop(now + 0.3);
            break;
        case 'win':
            [440, 554, 659, 880].forEach((f, i) => {
                const o = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                o.connect(g); g.connect(audioCtx.destination);
                o.frequency.setValueAtTime(f, now + i * 0.1);
                g.gain.setValueAtTime(0.1, now + i * 0.1);
                o.start(now + i * 0.1); o.stop(now + i * 0.1 + 0.5);
            });
            break;
        case 'lose':
            osc.type = 'square';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.linearRampToValueAtTime(110, now + 0.5);
            gain.gain.setValueAtTime(0.1, now);
            osc.start(now); osc.stop(now + 0.5);
            break;
    }
}

window.addEventListener('load', init);
