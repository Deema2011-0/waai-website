/* =========================
   إعداد العالم
========================= */
const scene = new THREE.Scene();
scene.background = new THREE.Color("#263447");
/* =========================
   الكاميرا
========================= */
const camera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(0, 1.6, 8);
/* =========================
   Renderer
========================= */
const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById("world"),
    antialias: true,
    alpha: false
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 1.8)
);
/* =========================
   إضاءة العالم
========================= */
const ambientLight = new THREE.AmbientLight(
    0xffffff,
    0.45
);
scene.add(ambientLight);
const mainLight = new THREE.PointLight(
    0xD2B477,
    2.5,
    30
);
mainLight.position.set(0, 6, 3);
scene.add(mainLight);
const sideLight = new THREE.PointLight(
    0x873B52,
    1.5,
    25
);
sideLight.position.set(-6, 3, -4);
scene.add(sideLight);
/* =========================
   الأرضية الداكنة
========================= */
const floorGeometry = new THREE.CircleGeometry(
    16,
    96
);
const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x100F12,
    roughness: 0.3,
    metalness: 0.35
});
const floor = new THREE.Mesh(
    floorGeometry,
    floorMaterial
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = 0;
scene.add(floor);
/* =========================
   الحلقات الأرضية
========================= */
function createFloorRing(radius, color, opacity, thickness) {
    const ringGeometry = new THREE.RingGeometry(
        radius,
        radius + thickness,
        128
    );
    const ringMaterial = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: opacity,
        side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(
        ringGeometry,
        ringMaterial
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.025;
    scene.add(ring);
    return ring;
}
createFloorRing(5.8, 0x873B52, 0.45, 0.07);
createFloorRing(3.1, 0xD2B477, 0.35, 0.035);
/* =========================
   المنصة الدائرية
========================= */
const platformGeometry = new THREE.CylinderGeometry(
    2.2,
    2.45,
    0.42,
    96
);
const platformMaterial = new THREE.MeshStandardMaterial({
    color: 0x24151B,
    metalness: 0.7,
    roughness: 0.25
});
const platform = new THREE.Mesh(
    platformGeometry,
    platformMaterial
);
platform.position.set(0, 0.25, -0.8);
scene.add(platform);
/* =========================
   الحلقة الذهبية فوق المنصة
========================= */
const platformRingGeometry = new THREE.TorusGeometry(
    1.72,
    0.07,
    20,
    100
);
const platformRingMaterial = new THREE.MeshStandardMaterial({
    color: 0xD2B477,
    metalness: 0.8,
    roughness: 0.2,
    emissive: 0x6B4820,
    emissiveIntensity: 0.25
});
const platformRing = new THREE.Mesh(
    platformRingGeometry,
    platformRingMaterial
);
platformRing.rotation.x = Math.PI / 2;
platformRing.position.set(0, 0.49, -0.8);
scene.add(platformRing);
/* =========================
   قلب البوابة الداكن
========================= */
const portalGeometry = new THREE.CircleGeometry(
    1.3,
    96
);
const portalMaterial = new THREE.MeshStandardMaterial({
    color: 0x160D10,
    metalness: 0.5,
    roughness: 0.3,
    side: THREE.DoubleSide
});
const portal = new THREE.Mesh(
    portalGeometry,
    portalMaterial
);
portal.position.set(0, 2.05, -0.95);
scene.add(portal);
/* =========================
   الإطار الذهبي للبوابة
========================= */
const portalFrameGeometry = new THREE.TorusGeometry(
    1.35,
    0.055,
    24,
    120
);
const portalFrameMaterial = new THREE.MeshStandardMaterial({
    color: 0xD2B477,
    metalness: 0.9,
    roughness: 0.18,
    emissive: 0x8B642B,
    emissiveIntensity: 0.35
});
const portalFrame = new THREE.Mesh(
    portalFrameGeometry,
    portalFrameMaterial
);
portalFrame.position.set(0, 2.05, -0.9);
scene.add(portalFrame);
/* =========================
   الهالة البنفسجية
========================= */
const haloGeometry = new THREE.TorusGeometry(
    1.75,
    0.19,
    24,
    120
);
const haloMaterial = new THREE.MeshBasicMaterial({
    color: 0x55445F,
    transparent: true,
    opacity: 0.48
});
const halo = new THREE.Mesh(
    haloGeometry,
    haloMaterial
);
halo.position.set(0, 2.05, -1.12);
scene.add(halo);
/* =========================
   الضوء المركزي
========================= */
const centerLight = new THREE.PointLight(
    0xD2B477,
    1.8,
    8
);
centerLight.position.set(0, 2.1, 0.5);
scene.add(centerLight);
/* =========================
   أعمدة الضوء الجانبية
========================= */
function createLightPillar(x) {
    const pillarGeometry = new THREE.CylinderGeometry(
        0.28,
        0.28,
        2.3,
        32
    );
    const pillarMaterial = new THREE.MeshBasicMaterial({
        color: 0xFFF0FA,
        transparent: true,
        opacity: 0.9
    });
    const pillar = new THREE.Mesh(
        pillarGeometry,
        pillarMaterial
    );
    pillar.position.set(x, 1.2, 1.4);
    scene.add(pillar);
    const glowGeometry = new THREE.CylinderGeometry(
        0.48,
        0.48,
        2.5,
        32
    );
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xE99BEA,
        transparent: true,
        opacity: 0.16,
        depthWrite: false
    });
    const glow = new THREE.Mesh(
        glowGeometry,
        glowMaterial
    );
    glow.position.set(x, 1.2, 1.4);
    scene.add(glow);
    const light = new THREE.PointLight(
        0xF5B9F5,
        3,
        7
    );
    light.position.set(x, 1.3, 1.4);
    scene.add(light);
}
createLightPillar(-3.8);
createLightPillar(3.8);
/* =========================
   المواقف
========================= */
const situations = [
    {
        title: "عندما تواجه فكرة مختلفة عن أفكارك",
        description:
            "سمعت فكرة أو رأيًا يختلف عما تعتقده، وأصبح أمامك خيار بين رفضه مباشرة أو محاولة فهمه.",
        options: [
            {
                text: "أرفضها مباشرة لأنها تختلف عما أؤمن به.",
                scores: {
                    openness: 0,
                    thinking: 1,
                    awareness: 1
                }
            },
            {
                text: "أحاول فهم الفكرة ومعرفة سبب اختلافها.",
                scores: {
                    openness: 2,
                    thinking: 2,
                    awareness: 3
                }
            },
            {
                text: "أبحث عن معلومات وآراء مختلفة قبل أن أقرر رأيي.",
                scores: {
                    openness: 3,
                    thinking: 3,
                    awareness: 3
                }
            }
        ]
    },
    {
        title: "عندما تكتشف معلومة جديدة",
        description:
            "وجدت معلومة جديدة لم تسمع بها من قبل، لكنها تبدو مختلفة عما كنت تعرفه.",
        options: [
            {
                text: "أتجاهلها لأنني لم أسمع بها من قبل.",
                scores: {
                    openness: 0,
                    thinking: 1,
                    awareness: 1
                }
            },
            {
                text: "أحاول معرفة مصدرها وهل هي صحيحة.",
                scores: {
                    thinking: 3,
                    awareness: 3
                }
            },
            {
                text: "أقرأ عنها أكثر وأقارنها بما أعرفه سابقًا.",
                scores: {
                    openness: 2,
                    thinking: 3,
                    awareness: 3
                }
            }
        ]
    },
    {
        title: "عندما تسمع رأيين مختلفين",
        description:
            "سمعت رأيين متناقضين حول موضوع واحد، وكل طرف يرى أنه على حق.",
        options: [
            {
                text: "أختار الرأي الذي سمعته أولًا.",
                scores: {
                    thinking: 1,
                    awareness: 1
                }
            },
            {
                text: "أستمع للرأيين وأحاول فهم أسباب كل منهما.",
                scores: {
                    openness: 2,
                    thinking: 3,
                    awareness: 3
                }
            },
            {
                text: "أبحث عن معلومات تساعدني على تكوين رأي مبني على فهم.",
                scores: {
                    openness: 2,
                    thinking: 3,
                    awareness: 3
                }
            }
        ]
    },
    {
        title: "عندما تتعلم شيئًا خارج اهتمامك",
        description:
            "صادفت موضوعًا لا تهتم به عادة، لكنك قد تكتشف من خلاله فكرة أو معرفة جديدة.",
        options: [
            {
                text: "أتجاهله لأنه لا يهمني.",
                scores: {
                    openness: 0,
                    awareness: 1
                }
            },
            {
                text: "أعطيه فرصة وأحاول معرفة ما يمكن أن أستفيد منه.",
                scores: {
                    openness: 3,
                    thinking: 2,
                    awareness: 3
                }
            },
            {
                text: "أتعرف على فكرته الأساسية، ثم أقرر إن كنت أريد التعمق فيه.",
                scores: {
                    openness: 2,
                    thinking: 2,
                    awareness: 2
                }
            }
        ]
    },
    {
        title: "عندما تكتشف أنك كنت مخطئًا",
        description:
            "اكتشفت أن معلومة كنت متأكدًا منها ليست دقيقة، وأصبح لديك فهم جديد للموضوع.",
        options: [
            {
                text: "أحاول الدفاع عن رأيي حتى لا أبدو مخطئًا.",
                scores: {
                    openness: 0,
                    thinking: 1,
                    awareness: 1
                }
            },
            {
                text: "أعترف بالخطأ وأحاول معرفة أين كان فهمي غير دقيق.",
                scores: {
                    openness: 3,
                    thinking: 3,
                    awareness: 3
                }
            },
            {
                text: "أغيّر رأيي عندما أجد معلومات أقوى وأوضح.",
                scores: {
                    openness: 3,
                    thinking: 3,
                    awareness: 3
                }
            }
        ]
    },
    {
        title: "عندما تريد فهم موضوع بشكل أعمق",
        description:
            "هناك موضوع يثير فضولك، لكن المعلومات التي تعرفها عنه ما زالت محدودة.",
        options: [
            {
                text: "أكتفي بما أعرفه حاليًا.",
                scores: {
                    openness: 0,
                    awareness: 1
                }
            },
            {
                text: "أبحث عن مصادر موثوقة وأتعلم منه أكثر.",
                scores: {
                    openness: 3,
                    thinking: 3,
                    awareness: 3
                }
            },
            {
                text: "أتعرف على الموضوع من أكثر من مصدر وزاوية.",
                scores: {
                    openness: 3,
                    thinking: 3,
                    awareness: 3
                }
            }
        ]
    }
];
/* =========================
   بيانات التحليل
========================= */
const selfDiscoveryData = {
    openness: 0,
    thinking: 0,
    awareness: 0,
    choices: []
};
/* =========================
   العناصر
========================= */
const intro = document.getElementById("intro");
const startBtn = document.getElementById("startBtn");
const infoCard = document.getElementById("infoCard");
const infoTitle = document.getElementById("infoTitle");
const infoDescription = document.getElementById("infoDescription");
const exploreBtn = document.getElementById("exploreBtn");
const situationCard = document.getElementById("situationCard");
const situationOptions = document.querySelectorAll(
    ".situation-option"
);
const situationContent = document.querySelector(
    ".situation-content"
);
const situationTitle = situationContent.querySelector("h2");
const situationDescription = situationContent.querySelector("p");
/* =========================
   حالة التجربة
========================= */
let currentSituation = 0;
let experienceStarted = false;
let experienceFinished = false;
/* =========================
   بدء الرحلة
========================= */
function startExperience() {
    intro.style.opacity = "0";
    setTimeout(() => {
        intro.style.display = "none";
    }, 700);
}
/* =========================
   إظهار الموقف
========================= */
function showSituation() {
    if (currentSituation >= situations.length) {
        showFinalResult();
        return;
    }
    const situation = situations[currentSituation];
    situationTitle.textContent = situation.title;
    situationDescription.textContent = situation.description;
    situationOptions.forEach((button, index) => {
        button.textContent = situation.options[index].text;
    });
    situationCard.classList.add("show");
    experienceStarted = true;
}
/* =========================
   الضغط على اكتشف
========================= */
exploreBtn.addEventListener("click", () => {
    infoCard.classList.remove("show");
    showSituation();
});
/* =========================
   اختيار الإجابة
========================= */
situationOptions.forEach((button, index) => {
    button.addEventListener("click", () => {
        const situation = situations[currentSituation];
        const selected = situation.options[index];
        selfDiscoveryData.choices.push({
            situation: currentSituation,
            choice: index
        });
        Object.keys(selected.scores).forEach(key => {
            selfDiscoveryData[key] += selected.scores[key];
        });
        currentSituation++;
        situationCard.classList.remove("show");
        setTimeout(() => {
            showSituation();
        }, 500);
    });
});
/* =========================
   النتيجة النهائية
========================= */
function showFinalResult() {
    experienceFinished = true;
    situationCard.classList.remove("show");
    const maxAwareness = situations.length * 3;
    let awarenessPercentage = Math.round(
        (
            selfDiscoveryData.awareness /
            maxAwareness
        ) * 100
    );
    awarenessPercentage = Math.max(
        0,
        Math.min(100, awarenessPercentage)
    );
    let strengths = [];
    if (selfDiscoveryData.openness >= 12) {
        strengths.push("الانفتاح على الأفكار الجديدة");
    }
    if (selfDiscoveryData.thinking >= 12) {
        strengths.push("التفكير من أكثر من زاوية");
    }
    if (selfDiscoveryData.awareness >= 15) {
        strengths.push("التحقق قبل تكوين الحكم");
    }
    if (strengths.length === 0) {
        strengths.push("الرغبة في اكتشاف أفكار جديدة");
    }
    let thinkingText = "";
    if (selfDiscoveryData.thinking >= 14) {
        thinkingText =
            "تميل إلى النظر في المعلومات من أكثر من زاوية، والبحث عن فهم أعمق قبل تكوين رأيك.";
    }
    else if (selfDiscoveryData.thinking >= 8) {
        thinkingText =
            "لديك ميل جيد للتفكير والتساؤل، ومع الاستمرار في البحث من مصادر وزوايا مختلفة يمكن أن يتوسع فهمك أكثر.";
    }
    else {
        thinkingText =
            "قد يفيدك أن تمنح نفسك وقتًا أكبر للتساؤل والبحث؛ فالتعلم يبدأ أحيانًا بسؤال بسيط.";
    }
    let awarenessText = "";
    if (awarenessPercentage >= 80) {
        awarenessText =
            "تظهر لديك قدرة جيدة على تقبّل الأفكار الجديدة والتحقق منها، بدل الحكم عليها بسرعة.";
    }
    else if (awarenessPercentage >= 60) {
        awarenessText =
            "لديك أساس جيد في توسيع نظرتك، ومع مزيد من البحث والاستماع لوجهات نظر مختلفة يمكن أن يصبح فهمك أعمق.";
    }
    else {
        awarenessText =
            "تجربتك تكشف أن بعض الأفكار قد تُحكم عليها بسرعة؛ جرّب أن تمنح المعلومة وقتًا كافيًا لفهمها والتحقق منها.";
    }
    const resultHTML = `
        <div class="final-result">
            <div class="small">
                وسّع مداركك
            </div>
            <h2>
                ماذا اكتشفت عن طريقة تفكيرك؟
            </h2>
            <div class="awareness-score">
                <span>
                    وعيك بطريقة تعاملك مع الأفكار والمعلومات
                </span>
                <strong>
                    ${awarenessPercentage}%
                </strong>
            </div>
            <p>
                ${thinkingText}
            </p>
            <p>
                ${awarenessText}
            </p>
            <div class="strengths">
                <div class="small">
                    نقاط ظهرت في تجربتك
                </div>
                <div class="strength-list">
                    ${strengths.map(
                        strength => `<span>${strength}</span>`
                    ).join("")}
                </div>
            </div>
            <div class="waai-advice">
                <div class="waai-advice-title">
                    نصيحة وَعْي
                </div>
                <p>
                    لا تتوقف عند أول معلومة تسمعها؛
                    وسّع بحثك، واسأل، واستمع، وقارن،
                    ثم كوّن فهمك الخاص.
                </p>
                <div class="waai-advice-list">
                    <div>
                        لا تحكم على فكرة قبل أن تفهمها.
                    </div>
                    <div>
                        ابحث عن المعلومة من مصادر موثوقة.
                    </div>
                    <div>
                        استمع إلى أكثر من وجهة نظر.
                    </div>
                    <div>
                        غيّر رأيك عندما تجد ما يستحق أن يغيّره.
                    </div>
                </div>
            </div>
            <p class="result-note">
                هذه النتيجة ليست حكمًا على شخصيتك أو طريقة تفكيرك،
                بل قراءة لما ظهر من اختياراتك خلال هذه التجربة.
            </p>
            <button class="return-world-btn" id="returnWorldBtn">
                العودة إلى العالم
            </button>
        </div>
    `;
    situationContent.innerHTML = resultHTML;
    situationCard.classList.add("show");
    const returnWorldBtn =
        document.getElementById("returnWorldBtn");
    returnWorldBtn.addEventListener("click", () => {
        situationCard.classList.remove("show");
        infoCard.classList.remove("show");
        moveState.forward = false;
        moveState.back = false;
        moveState.left = false;
        moveState.right = false;
    });
}
/* =========================
   زر البداية
========================= */
startBtn.addEventListener(
    "click",
    startExperience
);
startBtn.addEventListener(
    "touchend",
    startExperience
);
/* =========================
   الحركة
========================= */
const moveState = {
    forward: false,
    back: false,
    left: false,
    right: false
};
const moveSpeed = 0.15;
const movementBoundary = 13.5;
/* =========================
   أزرار الحركة
========================= */
const controlButtons = document.querySelectorAll(
    ".control-btn"
);
controlButtons.forEach(button => {
    const direction = button.dataset.move;
    button.addEventListener("touchstart", event => {
        event.preventDefault();
        moveState[direction] = true;
    }, {
        passive: false
    });
    button.addEventListener("touchend", event => {
        event.preventDefault();
        moveState[direction] = false;
    }, {
        passive: false
    });
    button.addEventListener("mousedown", () => {
        moveState[direction] = true;
    });
    button.addEventListener("mouseup", () => {
        moveState[direction] = false;
    });
    button.addEventListener("mouseleave", () => {
        moveState[direction] = false;
    });
});
/* =========================
   السحب على الشاشة
========================= */
let touchStartX = 0;
let touchStartY = 0;
let touchMoving = false;
renderer.domElement.addEventListener("touchstart", event => {
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
    touchMoving = true;
}, {
    passive: true
});
renderer.domElement.addEventListener("touchmove", event => {
    if (
        !touchMoving ||
        event.touches.length !== 1
    ) return;
    const currentX = event.touches[0].clientX;
    const currentY = event.touches[0].clientY;
    const deltaX = currentX - touchStartX;
    const deltaY = currentY - touchStartY;
    camera.rotation.y -= deltaX * 0.002;
    camera.rotation.x -= deltaY * 0.002;
    camera.rotation.x = Math.max(
        -0.9,
        Math.min(0.9, camera.rotation.x)
    );
    touchStartX = currentX;
    touchStartY = currentY;
}, {
    passive: true
});
renderer.domElement.addEventListener("touchend", () => {
    touchMoving = false;
});
/* =========================
   الكيبورد
========================= */
window.addEventListener("keydown", event => {
    if (
        event.key === "ArrowUp" ||
        event.key.toLowerCase() === "w"
    ) {
        moveState.forward = true;
    }
    if (
        event.key === "ArrowDown" ||
        event.key.toLowerCase() === "s"
    ) {
        moveState.back = true;
    }
    if (
        event.key === "ArrowLeft" ||
        event.key.toLowerCase() === "a"
    ) {
        moveState.left = true;
    }
    if (
        event.key === "ArrowRight" ||
        event.key.toLowerCase() === "d"
    ) {
        moveState.right = true;
    }
});
window.addEventListener("keyup", event => {
    if (
        event.key === "ArrowUp" ||
        event.key.toLowerCase() === "w"
    ) {
        moveState.forward = false;
    }
    if (
        event.key === "ArrowDown" ||
        event.key.toLowerCase() === "s"
    ) {
        moveState.back = false;
    }
    if (
        event.key === "ArrowLeft" ||
        event.key.toLowerCase() === "a"
    ) {
        moveState.left = false;
    }
    if (
        event.key === "ArrowRight" ||
        event.key.toLowerCase() === "d"
    ) {
        moveState.right = false;
    }
});
/* =========================
   الحركة المستمرة
========================= */
function updateMovement() {
    if (situationCard.classList.contains("show")) {
        return;
    }
    const direction = new THREE.Vector3();
    camera.getWorldDirection(direction);
    direction.y = 0;
    direction.normalize();
    const rightDirection = new THREE.Vector3(
        direction.z,
        0,
        -direction.x
    );
    if (moveState.forward) {
        camera.position.addScaledVector(
            direction,
            moveSpeed
        );
    }
    if (moveState.back) {
        camera.position.addScaledVector(
            direction,
            -moveSpeed
        );
    }
    if (moveState.left) {
        camera.position.addScaledVector(
            rightDirection,
            -moveSpeed
        );
    }
    if (moveState.right) {
        camera.position.addScaledVector(
            rightDirection,
            moveSpeed
        );
    }
    camera.position.x = Math.max(
        -movementBoundary,
        Math.min(movementBoundary, camera.position.x)
    );
    camera.position.z = Math.max(
        -movementBoundary,
        Math.min(movementBoundary, camera.position.z)
    );
}
/* =========================
   اكتشاف الدائرة
========================= */
function checkNearby() {
    if (
        experienceStarted ||
        experienceFinished
    ) {
        return;
    }
    const distance = camera.position.distanceTo(
        new THREE.Vector3(0, 1.6, 0)
    );
    if (distance < 4.5) {
        infoTitle.textContent = "وسّع مداركك";
        infoDescription.textContent =
            "اقترب أكثر وابدأ تجربة تفاعلية تساعدك على النظر إلى الأفكار والمعلومات من زوايا مختلفة، وتوسيع فهمك لما حولك.";
        infoCard.classList.add("show");
    }
    else {
        infoCard.classList.remove("show");
    }
}
/* =========================
   تغيير الحجم
========================= */
window.addEventListener("resize", () => {
    camera.aspect =
        window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});
/* =========================
   الحركة المستمرة
========================= */
function animate() {
    requestAnimationFrame(animate);
    updateMovement();
    checkNearby();
    centerLight.intensity =
        1.8 + Math.sin(Date.now() * 0.0015) * 0.25;
    renderer.render(scene, camera);
}
animate();