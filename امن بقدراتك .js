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
        title: "عندما تشك في قدرتك",

        description:
            "أمامك شيء جديد ومهم، لكنك تشعر أنك قد لا تكون قادرًا على القيام به بشكل جيد.",

        options: [

            {
                text: "أترك الفكرة لأنني أعتقد أنني لن أستطيع.",

                scores: {
                    selfRelation: 2,
                    awareness: 1
                }
            },

            {
                text: "أبدأ بخطوة صغيرة وأرى ماذا أستطيع أن أفعل.",

                scores: {
                    motivation: 2,
                    awareness: 3
                }
            },

            {
                text: "أبحث أولًا عن الطريقة التي يمكنني أن أتعلم بها وأجرب.",

                scores: {
                    thinking: 2,
                    motivation: 1,
                    awareness: 3
                }
            }

        ]
    },


    {
        title: "عندما تواجه شيئًا صعبًا لأول مرة",

        description:
            "بدأت تجربة جديدة، واكتشفت أنها أصعب مما توقعت.",

        options: [

            {
                text: "أحاول مرة أخرى بطريقة مختلفة.",

                scores: {
                    motivation: 2,
                    awareness: 3
                }
            },

            {
                text: "أشعر أنني لست جيدًا بما يكفي وأتوقف.",

                scores: {
                    selfRelation: 2,
                    awareness: 1
                }
            },

            {
                text: "أحاول فهم الجزء الذي صعُب عليّ وأتعلم منه.",

                scores: {
                    thinking: 2,
                    motivation: 1,
                    awareness: 3
                }
            }

        ]
    },


    {
        title: "عندما تخفق في محاولة",

        description:
            "حاولت القيام بشيء مهم، لكن النتيجة لم تكن كما كنت تتمنى.",

        options: [

            {
                text: "أعتبرها دليلًا أنني لا أستطيع.",

                scores: {
                    selfRelation: 2,
                    awareness: 1
                }
            },

            {
                text: "أراجع ما حدث وأحاول معرفة ما يمكنني تحسينه.",

                scores: {
                    thinking: 2,
                    awareness: 3
                }
            },

            {
                text: "أحزن قليلًا، ثم أقرر أن أحاول بطريقة أخرى.",

                scores: {
                    motivation: 2,
                    selfRelation: 1,
                    awareness: 2
                }
            }

        ]
    },


    {
        title: "عندما يقارن أحد إنجازك بإنجاز غيرك",

        description:
            "شخص آخر أنجز شيئًا بشكل أسرع أو أفضل منك، وبدأت تقارن نفسك به.",

        options: [

            {
                text: "أشعر أنني أقل قدرة منه.",

                scores: {
                    selfRelation: 2,
                    awareness: 1
                }
            },

            {
                text: "ألاحظ ما فعله وأفكر فيما يمكنني أن أتعلمه منه.",

                scores: {
                    thinking: 2,
                    motivation: 1,
                    awareness: 3
                }
            },

            {
                text: "أذكّر نفسي أن لكل شخص طريقته وسرعته، وأركز على تطوري.",

                scores: {
                    selfRelation: 2,
                    motivation: 2,
                    awareness: 3
                }
            }

        ]
    },


    {
        title: "عندما تتردد في تجربة شيء جديد",

        description:
            "لديك فرصة لتجربة شيء قد يساعدك على اكتشاف قدرة جديدة، لكنك متردد.",

        options: [

            {
                text: "أرفض التجربة لأنني أخاف ألا أنجح.",

                scores: {
                    selfRelation: 2,
                    awareness: 1
                }
            },

            {
                text: "أجرب، حتى لو كانت البداية بسيطة.",

                scores: {
                    motivation: 2,
                    awareness: 3
                }
            },

            {
                text: "أعرف أكثر عن التجربة أولًا، ثم أقرر كيف أبدأ.",

                scores: {
                    thinking: 2,
                    awareness: 2
                }
            }

        ]
    },


    {
        title: "عندما تنجح في شيء لم تتوقع أنك تستطيع فعله",

        description:
            "نجحت في شيء كنت تظن سابقًا أنك لن تستطيع القيام به.",

        options: [

            {
                text: "أعتبره مجرد حظ وأنتقل لشيء آخر.",

                scores: {
                    selfRelation: 1,
                    awareness: 1
                }
            },

            {
                text: "أفكر فيما ساعدني على النجاح وأحاول تطويره أكثر.",

                scores: {
                    thinking: 2,
                    motivation: 2,
                    awareness: 3
                }
            },

            {
                text: "أشعر بالفخر بنفسي، وأبدأ أفكر في أشياء أخرى أستطيع تعلمها.",

                scores: {
                    selfRelation: 2,
                    motivation: 2,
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
    thinking: 0,
    motivation: 0,
    selfRelation: 0,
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


    if (selfDiscoveryData.motivation >= 6) {

        strengths.push("المحاولة والاستمرار");

    }


    if (selfDiscoveryData.selfRelation >= 5) {

        strengths.push("الثقة بالنفس");

    }


    if (selfDiscoveryData.thinking >= 5) {

        strengths.push("التعلم من التجربة");

    }


    if (strengths.length === 0) {

        strengths.push("الاستعداد لتطوير قدراتك");

    }


    let thinkingText = "";


    if (selfDiscoveryData.motivation >= 8) {

        thinkingText =
            "تظهر لديك رغبة قوية في المحاولة والتطور، ولا تتوقف بسهولة عندما تواجه تحديًا.";

    }

    else if (selfDiscoveryData.motivation >= 5) {

        thinkingText =
            "تميل إلى المحاولة والتعلم، ومع الاستمرار في التجربة يمكن أن تكتشف قدرات أكبر لديك.";

    }

    else {

        thinkingText =
            "قد تحتاج إلى إعطاء نفسك مساحة أكبر للتجربة؛ فالقدرة لا تظهر دائمًا من أول محاولة.";

    }


    let awarenessText = "";


    if (awarenessPercentage >= 80) {

        awarenessText =
            "تظهر لديك قدرة جيدة على التعامل مع التحديات دون أن تجعل النتيجة الأولى تحدد نظرتك إلى قدراتك.";

    }

    else if (awarenessPercentage >= 60) {

        awarenessText =
            "لديك أساس جيد في التعامل مع قدراتك، ومع مزيد من التجربة وتقبل الخطأ يمكن أن تصبح ثقتك أكثر ثباتًا.";

    }

    else {

        awarenessText =
            "تجربتك تكشف أن نظرتك إلى قدراتك قد تتأثر أحيانًا بالنتيجة أو المقارنة؛ تذكّر أن القدرة تنمو بالتعلم والممارسة.";

    }


    const resultHTML = `

        <div class="final-result">

            <div class="small">
                آمن بقدراتك
            </div>

            <h2>
                ماذا اكتشفت عن قدراتك؟
            </h2>

            <div class="awareness-score">

                <span>
                    وعيك بطريقة تعاملك مع قدراتك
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
                    قدرتك ليست شيئًا ثابتًا؛
                    كثير من القدرات تظهر وتنمو عندما تمنح نفسك فرصة للتجربة والتعلم.
                </p>

                <div class="waai-advice-list">

                    <div>
                        لا تجعل محاولة واحدة تحدد قدرتك.
                    </div>

                    <div>
                        قارن نفسك بتطورك السابق، لا بإنجاز الآخرين.
                    </div>

                    <div>
                        عندما تواجه صعوبة، اسأل: ماذا أحتاج أن أتعلم؟
                    </div>

                    <div>
                        جرّب أشياء جديدة؛ فقد تكتشف قدرة لم تكن تعرف أنها موجودة لديك.
                    </div>

                </div>

            </div>


            <p class="result-note">
                هذه النتيجة ليست حكمًا على قدراتك،
                بل قراءة لما ظهر من اختياراتك
                خلال هذه التجربة.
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

        infoTitle.textContent = "آمن بقدراتك";

        infoDescription.textContent =
            "اقترب أكثر وابدأ تجربة تفاعلية تساعدك على فهم قدراتك، وبناء ثقتك بنفسك، والتعامل مع التحديات.";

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