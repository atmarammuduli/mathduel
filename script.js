/**
 * ⚔️ MATH DUEL ⚔️
 * Main Game Script
 */

// Game State
const state = {
    screen: 'menu', // menu, battle, result
    playerHP: 100,
    enemyHP: 100,
    currentQuestion: null,
    selectedAnswerIndex: -1,
    timeLeft: 100,
    timerActive: false,
    difficulty: 1,
    isAnimating: false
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
    console.log("Game initialized");
}

function setupThreeJS() {
    const container = document.getElementById('threejs-container');

    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb); // Sky blue

    // Camera
    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 4, 12);
    camera.lookAt(0, 2, 0);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.6);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = true;
    dirLight.shadow.camera.left = -10;
    dirLight.shadow.camera.right = 10;
    dirLight.shadow.camera.top = 10;
    dirLight.shadow.camera.bottom = -10;
    scene.add(dirLight);

    // Ground
    const groundGeometry = new THREE.PlaneGeometry(100, 100);
    const groundMaterial = new THREE.MeshPhongMaterial({ color: 0x2ecc71 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Background Trees/Clouds placeholder (simplified for now)
    createScenery();

    window.addEventListener('resize', onWindowResize);
}

function createScenery() {
    // Add some simple blocky clouds
    for(let i = 0; i < 8; i++) {
        const cloud = new THREE.Group();
        const geo = new THREE.BoxGeometry(1.5, 0.7, 1);
        const mat = new THREE.MeshPhongMaterial({ color: 0xffffff, flatShading: true });

        for(let j = 0; j < 3; j++) {
            const part = new THREE.Mesh(geo, mat);
            part.position.x = j * 0.8;
            part.position.y = Math.random() * 0.3;
            part.position.z = Math.random() * 0.5;
            cloud.add(part);
        }

        cloud.position.set(Math.random() * 40 - 20, 8 + Math.random() * 4, -15 - Math.random() * 10);
        scene.add(cloud);
    }

    // Add some blocky trees
    for(let i = 0; i < 10; i++) {
        const tree = new THREE.Group();

        const trunkGeo = new THREE.BoxGeometry(0.4, 1.5, 0.4);
        const trunkMat = new THREE.MeshPhongMaterial({ color: 0x8b4513 });
        const trunk = new THREE.Mesh(trunkGeo, trunkMat);
        trunk.position.y = 0.75;
        trunk.castShadow = true;
        tree.add(trunk);

        const leavesGeo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
        const leavesMat = new THREE.MeshPhongMaterial({ color: 0x2ecc71, flatShading: true });
        const leaves = new THREE.Mesh(leavesGeo, leavesMat);
        leaves.position.y = 2.0;
        leaves.castShadow = true;
        tree.add(leaves);

        const x = (Math.random() > 0.5 ? 1 : -1) * (8 + Math.random() * 10);
        const z = Math.random() * 20 - 15;
        tree.position.set(x, 0, z);
        scene.add(tree);
    }

    // Add a sun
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

    // Materials
    const bodyMat = new THREE.MeshPhongMaterial({ color: color });
    const limbMat = new THREE.MeshPhongMaterial({ color: 0x333333 });
    const headMat = new THREE.MeshPhongMaterial({ color: color });
    const whiteMat = new THREE.MeshPhongMaterial({ color: 0xffffff });
    const blackMat = new THREE.MeshPhongMaterial({ color: 0x000000 });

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

    // Arms
    const armGeo = new THREE.BoxGeometry(0.2, 0.8, 0.2);

    const leftArm = new THREE.Mesh(armGeo, limbMat);
    leftArm.position.set(-0.5, 1.6, 0);
    group.add(leftArm);
    group.leftArm = leftArm;

    const rightArm = new THREE.Mesh(armGeo, limbMat);
    rightArm.position.set(0.5, 1.6, 0);
    group.add(rightArm);
    group.rightArm = rightArm;

    // Legs
    const legGeo = new THREE.BoxGeometry(0.25, 1.0, 0.25);

    const leftLeg = new THREE.Mesh(legGeo, limbMat);
    leftLeg.position.set(-0.2, 0.5, 0);
    group.add(leftLeg);
    group.leftLeg = leftLeg;

    const rightLeg = new THREE.Mesh(legGeo, limbMat);
    rightLeg.position.set(0.2, 0.5, 0);
    group.add(rightLeg);
    group.rightLeg = rightLeg;

    // Sword
    const swordGroup = new THREE.Group();

    // Blade
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.5, 0.05), new THREE.MeshPhongMaterial({ color: 0xcccccc, shininess: 100 }));
    blade.position.y = 1.0;
    swordGroup.add(blade);

    // Handle
    const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.1), new THREE.MeshPhongMaterial({ color: 0x664422 }));
    hilt.position.y = 0.25;
    swordGroup.add(hilt);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.3, 0.1), new THREE.MeshPhongMaterial({ color: 0x332211 }));
    handle.position.y = 0.1;
    swordGroup.add(handle);

    swordGroup.position.set(0.5, 1.4, 0.4);
    swordGroup.rotation.x = Math.PI / 4;
    group.add(swordGroup);
    group.sword = swordGroup;

    return group;
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();

    // Idle animations (breathing)
    if (player && !state.isAnimating) {
        player.position.y = Math.sin(time * 2) * 0.05;
        player.sword.rotation.z = Math.sin(time * 2) * 0.1;
    }
    if (enemy && !state.isAnimating) {
        enemy.position.y = Math.sin(time * 2 + 1) * 0.05;
        enemy.sword.rotation.z = Math.sin(time * 2 + 1) * 0.1;
    }

    renderer.render(scene, camera);
}

// --- ANIMATIONS ---

function animateAttack(attacker, target, onHit) {
    state.isAnimating = true;
    const originalPos = attacker.position.clone();

    // Determine movement direction based on which character it is
    const moveDist = 4;
    const forwardPos = originalPos.x + (attacker === player ? moveDist : -moveDist);

    const tl = gsap.timeline({
        onComplete: () => {
            state.isAnimating = false;
        }
    });

    // Dash forward
    tl.to(attacker.position, {
        x: forwardPos,
        duration: 0.3,
        ease: "power2.in"
    });

    // Slash animation
    tl.to(attacker.sword.rotation, {
        x: Math.PI / 1.2,
        duration: 0.1,
        onStart: () => {
            if (onHit) onHit();
            animateHit(target);
        }
    });

    // Return slash
    tl.to(attacker.sword.rotation, {
        x: Math.PI / 4,
        duration: 0.2
    });

    // Return to start
    tl.to(attacker.position, {
        x: originalPos.x,
        duration: 0.4,
        ease: "power2.out"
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

    // Flash color or scale
    gsap.to(target.scale, {
        x: 1.2, y: 1.2, z: 1.2,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
}

function setupEventListeners() {
    document.getElementById('play-button').addEventListener('click', startGame);
    document.getElementById('restart-button').addEventListener('click', restartGame);
    document.getElementById('attack-button').addEventListener('click', handleAttack);

    const answerButtons = document.querySelectorAll('.answer-btn');
    answerButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            selectAnswer(parseInt(btn.dataset.index));
        });
    });
}

// --- SCREEN MANAGEMENT ---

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
    startBackgroundMusic();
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
            osc.type = 'sine';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(110, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
            osc.start(now);
            osc.stop(now + 0.1);
            break;
        case 'slash':
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(100, now);
            osc.frequency.exponentialRampToValueAtTime(800, now + 0.1);
            osc.frequency.exponentialRampToValueAtTime(100, now + 0.3);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
            osc.start(now);
            osc.stop(now + 0.3);
            break;
        case 'win':
            [440, 554, 659, 880].forEach((freq, i) => {
                const o = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                o.connect(g);
                g.connect(audioCtx.destination);
                o.frequency.setValueAtTime(freq, now + i * 0.1);
                g.gain.setValueAtTime(0.1, now + i * 0.1);
                g.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.5);
                o.start(now + i * 0.1);
                o.stop(now + i * 0.1 + 0.5);
            });
            break;
        case 'lose':
            osc.type = 'square';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.linearRampToValueAtTime(110, now + 0.5);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.linearRampToValueAtTime(0.01, now + 0.5);
            osc.start(now);
            osc.stop(now + 0.5);
            break;
    }
}

function startBackgroundMusic() {
    // Simple heroic loop
    const sequence = [
        { note: 220, duration: 0.5 }, // A3
        { note: 261.63, duration: 0.5 }, // C4
        { note: 293.66, duration: 0.5 }, // D4
        { note: 329.63, duration: 1.0 } // E4
    ];

    let time = audioCtx.currentTime;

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

    // This is a very basic loop. In a real game we'd use a more robust scheduling.
    setInterval(() => {
        if (state.screen === 'battle') {
            const now = audioCtx.currentTime;
            playNote(220, 0.4, now);
            playNote(261.63, 0.4, now + 0.5);
        }
    }, 1000);
}

// --- GAME ACTIONS ---

function startGame() {
    initAudio();
    playSynthSound('click');
    state.playerHP = 100;
    state.enemyHP = 100;
    state.difficulty = 1;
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

    // Difficulty increases as enemy HP decreases
    const difficultyLevel = Math.floor((100 - state.enemyHP) / 25) + 1;
    state.difficulty = difficultyLevel;

    const question = generateMathQuestion(difficultyLevel);
    state.currentQuestion = question;

    document.getElementById('math-question').textContent = question.text;

    const buttons = document.querySelectorAll('.answer-btn');
    question.options.forEach((opt, i) => {
        buttons[i].textContent = opt;
    });

    startTimer(question.timeLimit);
}

function generateMathQuestion(level) {
    let a, b, op, text, answer;
    const ops = ['+', '-', '*', '/'];

    // Select operator based on level
    if (level === 1) op = '+';
    else if (level === 2) op = Math.random() > 0.5 ? '+' : '-';
    else if (level === 3) op = ops[Math.floor(Math.random() * 3)]; // +, -, *
    else op = ops[Math.floor(Math.random() * 4)]; // all

    switch(op) {
        case '+':
            a = Math.floor(Math.random() * (10 * level)) + 1;
            b = Math.floor(Math.random() * (10 * level)) + 1;
            answer = a + b;
            break;
        case '-':
            a = Math.floor(Math.random() * (10 * level)) + 5;
            b = Math.floor(Math.random() * a) + 1;
            answer = a - b;
            break;
        case '*':
            a = Math.floor(Math.random() * (2 + level)) + 1;
            b = Math.floor(Math.random() * (5 + level)) + 1;
            answer = a * b;
            break;
        case '/':
            answer = Math.floor(Math.random() * (5 + level)) + 1;
            b = Math.floor(Math.random() * (5 + level)) + 1;
            a = answer * b;
            break;
    }

    text = `${a} ${op === '*' ? '×' : op === '/' ? '÷' : op} ${b} = ?`;

    // Generate options
    let options = [answer];
    while(options.length < 4) {
        let offset = Math.floor(Math.random() * 10) - 5;
        if (offset === 0) offset = 5;
        let fake = answer + offset;
        if (fake >= 0 && !options.includes(fake)) {
            options.push(fake);
        }
    }
    options.sort(() => Math.random() - 0.5);

    return {
        text,
        answer,
        options,
        timeLimit: Math.max(5, 12 - level) // Dynamic timer
    };
}

function startTimer(seconds) {
    state.timeLeft = 100;
    state.timerActive = true;
    const startTime = Date.now();
    const duration = seconds * 1000;

    if (state.timerInterval) clearInterval(state.timerInterval);

    state.timerInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        state.timeLeft = 100 - (elapsed / duration * 100);

        if (state.timeLeft <= 0) {
            state.timeLeft = 0;
            state.timerActive = false;
            clearInterval(state.timerInterval);
            handleTimeout();
        }

        updateTimerUI();
    }, 50);
}

function updateTimerUI() {
    const timerBar = document.getElementById('timer-bar');
    timerBar.style.width = `${state.timeLeft}%`;

    timerBar.classList.remove('yellow', 'red');
    if (state.timeLeft < 30) {
        timerBar.classList.add('red');
    } else if (state.timeLeft < 60) {
        timerBar.classList.add('yellow');
    }
}

function handleTimeout() {
    if (state.isAnimating) return;
    // Enemy attacks because player was too slow
    executeCombat(false);
}

function selectAnswer(index) {
    playSynthSound('click');
    state.selectedAnswerIndex = index;
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach((btn, i) => {
        if (i === index) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
}

function handleAttack() {
    if (state.selectedAnswerIndex === -1 || state.isAnimating) return;

    clearInterval(state.timerInterval);
    state.timerActive = false;

    const selectedAnswer = state.currentQuestion.options[state.selectedAnswerIndex];
    const isCorrect = selectedAnswer === state.currentQuestion.answer;

    executeCombat(isCorrect);
}

function executeCombat(playerCorrect) {
    if (state.isAnimating) return;

    if (playerCorrect) {
        // Player attacks enemy
        animateAttack(player, enemy, () => {
            state.enemyHP = Math.max(0, state.enemyHP - 25);
            updateHPBars();
            playSynthSound('slash');

            if (state.enemyHP <= 0) {
                endGame(true);
            } else {
                setTimeout(nextQuestion, 1000);
            }
        });
    } else {
        // Enemy attacks player
        animateAttack(enemy, player, () => {
            state.playerHP = Math.max(0, state.playerHP - 20);
            updateHPBars();
            playSynthSound('slash');

            if (state.playerHP <= 0) {
                endGame(false);
            } else {
                setTimeout(nextQuestion, 1000);
            }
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
    }, 1000);
}

function updateHPBars() {
    document.getElementById('player-hp-fill').style.width = `${state.playerHP}%`;
    document.getElementById('enemy-hp-fill').style.width = `${state.enemyHP}%`;
}

// Start the game on load
window.addEventListener('load', init);
