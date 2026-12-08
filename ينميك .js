/* =========================================================
   وَعْي ينمّيك | أبعادك
   JavaScript
========================================================= */
/* =========================================================
   عناصر الصفحة
========================================================= */
const intro =
    document.getElementById("intro");
const world =
    document.getElementById("world");
const enterWorld =
    document.getElementById("enterWorld");
const aboutButton =
    document.getElementById("aboutButton");
const aboutPanel =
    document.getElementById("aboutPanel");
const closeAbout =
    document.getElementById("closeAbout");
const experienceCard =
    document.getElementById("experienceCard");
const closeCard =
    document.getElementById("closeCard");
const startExperience =
    document.getElementById("startExperience");
const cardNumber =
    document.getElementById("cardNumber");
const cardCategory =
    document.getElementById("cardCategory");
const cardTitle =
    document.getElementById("cardTitle");
const cardDescription =
    document.getElementById("cardDescription");
const worldTitle =
    document.querySelector(".world-title");
const hint =
    document.getElementById("hint");
const backButton =
    document.getElementById("backButton");
const frontInfo =
    document.getElementById("frontInfo");
const frontNumber =
    document.getElementById("frontNumber");
const frontCategory =
    document.getElementById("frontCategory");
const frontTitle =
    document.getElementById("frontTitle");
const frontDescription =
    document.getElementById("frontDescription");
    
    const startFrontExperience =
    document.getElementById("startFrontExperience");
    
    function showFrontExperience(
    experience
) {
    
    frontNumber.textContent =
        String(
            experience.id
        ).padStart(
            2,
            "0"
        );
    
    frontCategory.textContent =
        experience.category;
    
    frontTitle.textContent =
        experience.title;
    
    frontDescription.textContent =
        experience.description;
    
    startFrontExperience.dataset.link =
        experience.link;
    
    frontInfo.classList.remove(
        "hide"
    );
    
    hint.classList.add(
        "hide"
    );
}
    
  startFrontExperience.addEventListener(
    "click",
    (event) => {
        
        event.stopPropagation();
        
        const link =
            startFrontExperience.dataset.link;
        
        if (link) {
            
            window.location.href =
                link;
            
        }
        
    }
);  
    
    
const experienceLabels =
    document.getElementById("experienceLabels");
/* =========================================================
   معلومات التجارب
========================================================= */
const experiences = [
    {
        id: 1,
        title: "اكتشف نفسك",
        category: "البعد الأول",
        description:
            "رحلة تساعدك على فهم ذاتك، واكتشاف ما يميزك، والتعرف إلى جوانب قد لا تكون انتبهت لها من قبل.",
        /* رابط صحيح */
        link:
            "/اكتشف نفسك .html",
        color:
            0x873B52
    },
    {
        id: 2,
        title: "آمن بقدراتك",
        category: "البعد الثاني",
        description:
            "تجربة تساعدك على النظر إلى قدراتك بثقة أكبر، وفهم ما يمكنك تطويره، والتعامل مع ما يعيق تقدمك.",
        /* رابط صحيح بدون / أو مسافات */
        link:
            "/امن بقدراتك .html",
        color:
            0xD2B477
    },
    {
        id: 3,
        title: "وسع مداركك",
        category: "البعد الثالث",
        description:
            "تجربة توسّع نظرتك للأفكار والمعلومات، وتدفعك إلى التفكير من زوايا مختلفة واكتشاف ما وراء المعلومة الأولى.",
        /* رابط صحيح */
        link:
            "/وسع مداركك .html",
        color:
            0x6A465B
    }
];
/* =========================================================
   تحميل Three.js
========================================================= */
const THREE_CDN =
    "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js";
function loadThreeJS() {
    return new Promise(
        (resolve, reject) => {
            const script =
                document.createElement("script");
            script.src =
                THREE_CDN;
            script.onload =
                resolve;
            script.onerror =
                reject;
            document.head.appendChild(
                script
            );
        }
    );
}
loadThreeJS()
    .then(() => {
        initWorld();
    })
    .catch(() => {
        console.error(
            "تعذر تحميل Three.js"
        );
    });
/* =========================================================
   تشغيل العالم
========================================================= */
function initWorld() {
    const container =
        document.getElementById(
            "canvas-container"
        );
    /* =====================================================
       المشهد
    ====================================================== */
    const scene =
        new THREE.Scene();
    scene.background =
        new THREE.Color(
            0x172433
        );
    scene.fog =
        new THREE.FogExp2(
            0x172433,
            0.045
        );
    /* =====================================================
       الكاميرا
    ====================================================== */
    const camera =
        new THREE.PerspectiveCamera(
            60,
            window.innerWidth /
            window.innerHeight,
            0.1,
            1000
        );
    camera.position.set(
        0,
        4.5,
        18
    );
    /* =====================================================
       الرندر
    ====================================================== */
    const renderer =
        new THREE.WebGLRenderer({
            antialias: true,
            alpha: false
        });
    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
    renderer.setPixelRatio(
        Math.min(
            window.devicePixelRatio,
            2
        )
    );
    renderer.outputColorSpace =
        THREE.SRGBColorSpace;
    renderer.shadowMap.enabled =
        true;
    renderer.shadowMap.type =
        THREE.PCFSoftShadowMap;
    container.appendChild(
        renderer.domElement
    );
    /* =====================================================
       الإضاءة
    ====================================================== */
    const ambient =
        new THREE.AmbientLight(
            0xF3EBDD,
            0.75
        );
    scene.add(
        ambient
    );
    const burgundyLight =
        new THREE.PointLight(
            0x873B52,
            20,
            30
        );
    burgundyLight.position.set(
        -8,
        6,
        2
    );
    scene.add(
        burgundyLight
    );
    const goldLight =
        new THREE.PointLight(
            0xD2B477,
            15,
            26
        );
    goldLight.position.set(
        7,
        8,
        -2
    );
    scene.add(
        goldLight
    );
    const centralLight =
        new THREE.PointLight(
            0xF3EBDD,
            8,
            15
        );
    centralLight.position.set(
        0,
        8,
        0
    );
    scene.add(
        centralLight
    );
    /* =====================================================
       الأرضية
    ====================================================== */
    const floorGeometry =
        new THREE.CircleGeometry(
            14,
            96
        );
    const floorMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x1B2735,
            roughness: 0.45,
            metalness: 0.3
        });
    const floor =
        new THREE.Mesh(
            floorGeometry,
            floorMaterial
        );
    floor.rotation.x =
        -Math.PI / 2;
    floor.position.y =
        -1.4;
    floor.receiveShadow =
        true;
    scene.add(
        floor
    );
    /* =====================================================
       الحلقة الذهبية
    ====================================================== */
    const ringGeometry =
        new THREE.RingGeometry(
            6.2,
            6.27,
            96
        );
    const ringMaterial =
        new THREE.MeshBasicMaterial({
            color: 0xD2B477,
            transparent: true,
            opacity: 0.55,
            side: THREE.DoubleSide
        });
    const ring =
        new THREE.Mesh(
            ringGeometry,
            ringMaterial
        );
    ring.rotation.x =
        -Math.PI / 2;
    ring.position.y =
        -1.36;
    scene.add(
        ring
    );
    /* =====================================================
       الحلقة الخارجية
    ====================================================== */
    const outerRingGeometry =
        new THREE.RingGeometry(
            10.5,
            10.56,
            96
        );
    const outerRingMaterial =
        new THREE.MeshBasicMaterial({
            color: 0x873B52,
            transparent: true,
            opacity: 0.35,
            side: THREE.DoubleSide
        });
    const outerRing =
        new THREE.Mesh(
            outerRingGeometry,
            outerRingMaterial
        );
    outerRing.rotation.x =
        -Math.PI / 2;
    outerRing.position.y =
        -1.35;
    scene.add(
        outerRing
    );
    /* =====================================================
       منصة أبعادك
    ====================================================== */
    const platformGeometry =
        new THREE.CylinderGeometry(
            3.6,
            4.0,
            0.45,
            64
        );
    const platformMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x493043,
            roughness: 0.35,
            metalness: 0.5
        });
    const platform =
        new THREE.Mesh(
            platformGeometry,
            platformMaterial
        );
    platform.position.y =
        -1.05;
    platform.receiveShadow =
        true;
    platform.castShadow =
        true;
    scene.add(
        platform
    );
    /* =====================================================
       الحلقة المركزية
    ====================================================== */
    const centralRingGeometry =
        new THREE.TorusGeometry(
            3.05,
            0.055,
            16,
            96
        );
    const centralRingMaterial =
        new THREE.MeshStandardMaterial({
            color: 0xD2B477,
            emissive: 0xD2B477,
            emissiveIntensity: 0.35,
            metalness: 0.9,
            roughness: 0.2
        });
    const centralRing =
        new THREE.Mesh(
            centralRingGeometry,
            centralRingMaterial
        );
    centralRing.rotation.x =
        Math.PI / 2;
    centralRing.position.y =
        -0.82;
    scene.add(
        centralRing
    );
    /* =====================================================
       الأعمدة
    ====================================================== */
    const pillarPositions = [
        [-8, -1, -3],
        [8, -1, -3],
        [-7, -1, 5],
        [7, -1, 5],
        [-11, -1, 1],
        [11, -1, 1]
    ];
    pillarPositions.forEach(
        (pos, index) => {
            const geometry =
                new THREE.CylinderGeometry(
                    0.08,
                    0.08,
                    5.5,
                    24
                );
            const color =
                index % 2 === 0
                    ? 0xD2B477
                    : 0x873B52;
            const material =
                new THREE.MeshStandardMaterial({
                    color: color,
                    emissive: color,
                    emissiveIntensity: 0.25,
                    metalness: 0.8,
                    roughness: 0.2
                });
            const pillar =
                new THREE.Mesh(
                    geometry,
                    material
                );
            pillar.position.set(
                pos[0],
                pos[1] + 1.8,
                pos[2]
            );
            pillar.castShadow =
                true;
            scene.add(
                pillar
            );
        }
    );
    /* =====================================================
       منصات التجارب
    ====================================================== */
    const experienceObjects =
        [];
    experiences.forEach(
        (experience, index) => {
            const angle =
                (index / 3) *
                Math.PI *
                2;
            const radius =
                8;
            const x =
                Math.cos(angle) *
                radius;
            const z =
                Math.sin(angle) *
                radius;
            /* ---------------------------------------------
               المنصة
            --------------------------------------------- */
            const baseGeometry =
                new THREE.CylinderGeometry(
                    1.8,
                    2.05,
                    0.35,
                    48
                );
            const baseMaterial =
                new THREE.MeshStandardMaterial({
                    color: 0x263447,
                    metalness: 0.65,
                    roughness: 0.3
                });
            const base =
                new THREE.Mesh(
                    baseGeometry,
                    baseMaterial
                );
            base.position.set(
                x,
                -1.05,
                z
            );
            base.castShadow =
                true;
            base.receiveShadow =
                true;
            scene.add(
                base
            );
            /* ---------------------------------------------
               الحلقة
            --------------------------------------------- */
            const ringGeo =
                new THREE.TorusGeometry(
                    1.55,
                    0.035,
                    12,
                    64
                );
            const ringMat =
                new THREE.MeshStandardMaterial({
                    color:
                        experience.color,
                    emissive:
                        experience.color,
                    emissiveIntensity:
                        0.45
                });
            const expRing =
                new THREE.Mesh(
                    ringGeo,
                    ringMat
                );
            expRing.rotation.x =
                Math.PI / 2;
            expRing.position.set(
                x,
                -0.83,
                z
            );
            scene.add(
                expRing
            );
            /* ---------------------------------------------
               المجسم
            --------------------------------------------- */
            const orbGeo =
                new THREE.IcosahedronGeometry(
                    0.8,
                    2
                );
            const orbMat =
                new THREE.MeshStandardMaterial({
                    color:
                        experience.color,
                    emissive:
                        experience.color,
                    emissiveIntensity:
                        0.22,
                    metalness:
                        0.55,
                    roughness:
                        0.22
                });
            const orb =
                new THREE.Mesh(
                    orbGeo,
                    orbMat
                );
            orb.position.set(
                x,
                0.1,
                z
            );
            orb.castShadow =
                true;
            scene.add(
                orb
            );
            /* ---------------------------------------------
               الهالة
            --------------------------------------------- */
            const haloGeo =
                new THREE.TorusGeometry(
                    1.05,
                    0.025,
                    12,
                    64
                );
            const haloMat =
                new THREE.MeshBasicMaterial({
                    color:
                        experience.color,
                    transparent:
                        true,
                    opacity:
                        0.65
                });
            const halo =
                new THREE.Mesh(
                    haloGeo,
                    haloMat
                );
            halo.rotation.x =
                Math.PI / 2;
            halo.position.set(
                x,
                0.1,
                z
            );
            scene.add(
                halo
            );
            /* ---------------------------------------------
               الضوء
            --------------------------------------------- */
            const light =
                new THREE.PointLight(
                    experience.color,
                    3,
                    6
                );
            light.position.set(
                x,
                1,
                z
            );
            scene.add(
                light
            );
            /* ---------------------------------------------
               اسم التجربة
            --------------------------------------------- */
            const label =
                document.createElement(
                    "div"
                );
            label.className =
                "experience-label";
            label.textContent =
                experience.title;
            label.dataset.id =
                experience.id;
            /*
             * الاسم الآن لا ينقل مباشرة.
             * عند الضغط عليه نفتح بطاقة التجربة.
             */
            label.addEventListener(
                "click",
                (event) => {
                    event.stopPropagation();
                    showExperience(
                        experience
                    );
                }
            );
            experienceLabels.appendChild(
                label
            );
            /* ---------------------------------------------
               حفظ البيانات
            --------------------------------------------- */
            experienceObjects.push({
                object:
                    orb,
                ring:
                    expRing,
                halo:
                    halo,
                base:
                    base,
                label:
                    label,
                experience:
                    experience
            });
        }
    );
    /* =====================================================
       النجوم
    ====================================================== */
    const particleGeometry =
        new THREE.BufferGeometry();
    const particleCount =
        180;
    const positions =
        new Float32Array(
            particleCount * 3
        );
    for (
        let i = 0;
        i < particleCount;
        i++
    ) {
        const radius =
            8 +
            Math.random() *
            12;
        const angle =
            Math.random() *
            Math.PI *
            2;
        positions[i * 3] =
            Math.cos(angle) *
            radius;
        positions[i * 3 + 1] =
            Math.random() *
            8 -
            1;
        positions[i * 3 + 2] =
            Math.sin(angle) *
            radius;
    }
    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
            positions,
            3
        )
    );
    const particleMaterial =
        new THREE.PointsMaterial({
            color:
                0xD2B477,
            size:
                0.035,
            transparent:
                true,
            opacity:
                0.55
        });
    const particles =
        new THREE.Points(
            particleGeometry,
            particleMaterial
        );
    scene.add(
        particles
    );
    /* =====================================================
       التحكم
    ====================================================== */
    let isDragging =
        false;
    let previousX =
        0;
    let previousY =
        0;
    let rotationY =
        0;
    let targetRotationY =
        0;
    let cameraHeight =
        4.5;
    /* =====================================================
       الماوس
    ====================================================== */
    window.addEventListener(
        "pointerdown",
        (event) => {
            if (
                event.pointerType ===
                "mouse"
            ) {
                isDragging =
                    true;
                previousX =
                    event.clientX;
                previousY =
                    event.clientY;
            }
        }
    );
    window.addEventListener(
        "pointermove",
        (event) => {
            if (!isDragging)
                return;
            const deltaX =
                event.clientX -
                previousX;
            const deltaY =
                event.clientY -
                previousY;
            targetRotationY +=
                deltaX *
                0.003;
            cameraHeight +=
                deltaY *
                0.008;
            cameraHeight =
                THREE.MathUtils.clamp(
                    cameraHeight,
                    2.8,
                    7
                );
            previousX =
                event.clientX;
            previousY =
                event.clientY;
        }
    );
    window.addEventListener(
        "pointerup",
        () => {
            isDragging =
                false;
        }
    );
    /* =====================================================
       اللمس
    ====================================================== */
    let touchStartX =
        0;
    let touchStartY =
        0;
    window.addEventListener(
        "touchstart",
        (event) => {
            if (
                event.touches.length !== 1
            )
                return;
            touchStartX =
                event.touches[0]
                    .clientX;
            touchStartY =
                event.touches[0]
                    .clientY;
        },
        {
            passive: true
        }
    );
    window.addEventListener(
        "touchmove",
        (event) => {
            if (
                event.touches.length !== 1
            )
                return;
            const x =
                event.touches[0]
                    .clientX;
            const y =
                event.touches[0]
                    .clientY;
            const deltaX =
                x -
                touchStartX;
            const deltaY =
                y -
                touchStartY;
            targetRotationY +=
                deltaX *
                0.004;
            cameraHeight +=
                deltaY *
                0.006;
            cameraHeight =
                THREE.MathUtils.clamp(
                    cameraHeight,
                    2.8,
                    7
                );
            touchStartX =
                x;
            touchStartY =
                y;
        },
        {
            passive: true
        }
    );
    /* =====================================================
       أزرار حركة اللابتوب
    ====================================================== */
    const moveLeft =
        document.getElementById(
            "moveLeft"
        );
    const moveRight =
        document.getElementById(
            "moveRight"
        );
    const moveUp =
        document.getElementById(
            "moveUp"
        );
    const moveDown =
        document.getElementById(
            "moveDown"
        );
    if (moveLeft) {
        moveLeft.addEventListener(
            "click",
            () => {
                targetRotationY -=
                    0.35;
            }
        );
    }
    if (moveRight) {
        moveRight.addEventListener(
            "click",
            () => {
                targetRotationY +=
                    0.35;
            }
        );
    }
    if (moveUp) {
        moveUp.addEventListener(
            "click",
            () => {
                cameraHeight =
                    THREE.MathUtils.clamp(
                        cameraHeight +
                        0.45,
                        2.8,
                        7
                    );
            }
        );
    }
    if (moveDown) {
        moveDown.addEventListener(
            "click",
            () => {
                cameraHeight =
                    THREE.MathUtils.clamp(
                        cameraHeight -
                        0.45,
                        2.8,
                        7
                    );
            }
        );
    }
    /* =====================================================
       الأسهم
    ====================================================== */
    window.addEventListener(
        "keydown",
        (event) => {
            if (
                event.key ===
                "ArrowLeft"
            ) {
                targetRotationY -=
                    0.18;
            }
            if (
                event.key ===
                "ArrowRight"
            ) {
                targetRotationY +=
                    0.18;
            }
            if (
                event.key ===
                "ArrowUp"
            ) {
                cameraHeight =
                    THREE.MathUtils.clamp(
                        cameraHeight +
                        0.25,
                        2.8,
                        7
                    );
            }
            if (
                event.key ===
                "ArrowDown"
            ) {
                cameraHeight =
                    THREE.MathUtils.clamp(
                        cameraHeight -
                        0.25,
                        2.8,
                        7
                    );
            }
        }
    );
    /* =====================================================
       التجربة الأمامية
    ====================================================== */
    let currentFront =
        null;
    function showFrontExperience(
        experience
    ) {
        frontNumber.textContent =
            String(
                experience.id
            ).padStart(
                2,
                "0"
            );
        frontCategory.textContent =
            experience.category;
        frontTitle.textContent =
            experience.title;
        frontDescription.textContent =
    experience.description;

startFrontExperience.dataset.link =
    experience.link.trim();

frontInfo.classList.remove(
    "hide"
);
        hint.classList.add(
            "hide"
        );
    }
    
    
    
    
    function updateLabelStates(
        activeItem
    ) {
        experienceObjects.forEach(
            (item) => {
                if (
                    activeItem ===
                    item
                ) {
                    item.label.classList.add(
                        "active"
                    );
                }
                else {
                    item.label.classList.remove(
                        "active"
                    );
                }
            }
        );
    }
    function updateFrontExperience() {
        let best =
            null;
        let bestScore =
            -Infinity;
        experienceObjects.forEach(
            (item) => {
                const position =
                    item.object.position.clone();
                const direction =
                    position.sub(
                        camera.position
                    ).normalize();
                const cameraForward =
                    new THREE.Vector3();
                camera.getWorldDirection(
                    cameraForward
                );
                const score =
                    direction.dot(
                        cameraForward
                    );
                if (
                    score >
                    bestScore
                ) {
                    bestScore =
                        score;
                    best =
                        item;
                }
            }
        );
        if (
            best &&
            bestScore >
            0.55
        ) {
            if (
                currentFront !==
                best
            ) {
                currentFront =
                    best;
                showFrontExperience(
                    best.experience
                );
            }
            updateLabelStates(
                best
            );
        }
        else {
            if (
                currentFront !==
                null
            ) {
                currentFront =
                    null;
                frontInfo.classList.add(
                    "hide"
                );
                worldTitle.classList.remove(
                    "hidden"
                );
            }
            updateLabelStates(
                null
            );
        }
    }
    /* =====================================================
       أسماء التجارب
    ====================================================== */
    function updateLabels() {
        experienceObjects.forEach(
            (item) => {
                const position =
                    item.object.position.clone();
                position.y +=
                    1.25;
                position.project(
                    camera
                );
                const x =
                    (
                        position.x *
                        0.5 +
                        0.5
                    ) *
                    window.innerWidth;
                const y =
                    (
                        -position.y *
                        0.5 +
                        0.5
                    ) *
                    window.innerHeight;
                const cameraSpace =
                    item.object.position.clone();
                cameraSpace.applyMatrix4(
                    camera.matrixWorldInverse
                );
                if (
                    cameraSpace.z >
                    0
                ) {
                    item.label.style.opacity =
                        "0";
                }
                else {
                    item.label.style.left =
                        `${x}px`;
                    item.label.style.top =
                        `${y}px`;
                    item.label.style.opacity =
                        "1";
                }
            }
        );
    }
    /* =====================================================
       النقر على التجارب
       يفتح البطاقة بدل الانتقال المباشر
    ====================================================== */
    const raycaster =
        new THREE.Raycaster();
    const pointer =
        new THREE.Vector2();
    function updatePointer(
        event
    ) {
        pointer.x =
            (
                event.clientX /
                window.innerWidth
            ) *
            2 -
            1;
        pointer.y =
            -(
                event.clientY /
                window.innerHeight
            ) *
            2 +
            1;
    }
    window.addEventListener(
        "click",
        (event) => {
            if (
                !world.classList.contains(
                    "active"
                )
            ) {
                return;
            }
            /*
             * إذا كان الضغط على زر HTML
             * نتركه يعمل بشكل طبيعي.
             */
            if (
                event.target.closest(
                    "button"
                )
            ) {
                return;
            }
            /*
             * اسم التجربة يفتح البطاقة
             * وليس الصفحة مباشرة.
             */
            if (
                event.target.classList.contains(
                    "experience-label"
                )
            ) {
                return;
            }
            updatePointer(
                event
            );
            raycaster.setFromCamera(
                pointer,
                camera
            );
            const clickableObjects =
                [];
            experienceObjects.forEach(
                (item) => {
                    clickableObjects.push(
                        item.object
                    );
                    clickableObjects.push(
                        item.base
                    );
                    clickableObjects.push(
                        item.ring
                    );
                    clickableObjects.push(
                        item.halo
                    );
                }
            );
            const intersections =
                raycaster.intersectObjects(
                    clickableObjects
                );
            if (
                intersections.length === 0
            ) {
                return;
            }
            const clickedObject =
                intersections[0].object;
            const selected =
                experienceObjects.find(
                    (item) => {
                        return (
                            item.object ===
                            clickedObject
                            ||
                            item.base ===
                            clickedObject
                            ||
                            item.ring ===
                            clickedObject
                            ||
                            item.halo ===
                            clickedObject
                        );
                    }
                );
            if (
                selected
            ) {
                showExperience(
                    selected.experience
                );
            }
        }
    );
    /* =====================================================
       بطاقة التجربة
    ====================================================== */
    function showExperience(
        experience
    ) {
        cardNumber.textContent =
            String(
                experience.id
            ).padStart(
                2,
                "0"
            );
        cardCategory.textContent =
            experience.category;
        cardTitle.textContent =
            experience.title;
        cardDescription.textContent =
            experience.description;
        /*
         * حفظ رابط التجربة المختارة
         * داخل زر الدخول.
         */
        startExperience.dataset.link =
            experience.link;
        experienceCard.classList.add(
            "show"
        );
        worldTitle.classList.add(
            "hidden"
        );
        frontInfo.classList.add(
            "hide"
        );
        hint.classList.add(
            "hide"
        );
    }
    /* =====================================================
       إغلاق البطاقة
    ====================================================== */
    closeCard.addEventListener(
        "click",
        () => {
            experienceCard.classList.remove(
                "show"
            );
            if (
                currentFront
            ) {
                frontInfo.classList.remove(
                    "hide"
                );
            }
            else {
                worldTitle.classList.remove(
                    "hidden"
                );
            }
        }
    );
    /* =====================================================
       الدخول من البطاقة
       هذا هو الزر الأساسي للانتقال
    ====================================================== */
    startExperience.addEventListener(
        "click",
        (event) => {
            event.stopPropagation();
            const link =
                startExperience.dataset.link;
            if (
                link
            ) {
                window.location.href =
                    link;
            }
        }
    );
    /* =====================================================
       عن أبعادك
    ====================================================== */
    aboutButton.addEventListener(
        "click",
        () => {
            aboutPanel.classList.add(
                "show"
            );
            worldTitle.classList.add(
                "hidden"
            );
            frontInfo.classList.add(
                "hide"
            );
            experienceCard.classList.remove(
                "show"
            );
        }
    );
    closeAbout.addEventListener(
        "click",
        () => {
            aboutPanel.classList.remove(
                "show"
            );
            if (
                currentFront
            ) {
                frontInfo.classList.remove(
                    "hide"
                );
            }
            else {
                worldTitle.classList.remove(
                    "hidden"
                );
            }
        }
    );
    /* =====================================================
       دخول العالم
    ====================================================== */
    enterWorld.addEventListener(
        "click",
        () => {
            intro.classList.add(
                "hide"
            );
            setTimeout(
                () => {
                    world.classList.add(
                        "active"
                    );
                },
                350
            );
        }
    );
    /* =====================================================
       العودة
       نترك ربط العودة كما هو.
    ====================================================== */
    backButton.addEventListener(
    "click",
    () => {
        window.location.href =
            "/وعي2.html";
    }
);
    /* =====================================================
       تغيير حجم الشاشة
    ====================================================== */
    window.addEventListener(
        "resize",
        () => {
            camera.aspect =
                window.innerWidth /
                window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(
                window.innerWidth,
                window.innerHeight
            );
        }
    );
    /* =====================================================
       الحركة
    ====================================================== */
    const clock =
        new THREE.Clock();
    function animate() {
        requestAnimationFrame(
            animate
        );
        const time =
            clock.getElapsedTime();
        rotationY +=
            (
                targetRotationY -
                rotationY
            ) *
            0.08;
        const radius =
            18;
        camera.position.x =
            Math.sin(
                rotationY
            ) *
            radius;
        camera.position.z =
            Math.cos(
                rotationY
            ) *
            radius;
        camera.position.y =
            cameraHeight;
        camera.lookAt(
            0,
            0,
            0
        );
        /* ---------------------------------------------
           حركة المجسمات
        --------------------------------------------- */
        experienceObjects.forEach(
            (item, index) => {
                item.object.rotation.x +=
                    0.002;
                item.object.rotation.y +=
                    0.004;
                item.object.position.y =
                    0.1 +
                    Math.sin(
                        time *
                        1.1 +
                        index
                    ) *
                    0.12;
                item.ring.rotation.z +=
                    0.002;
                item.halo.rotation.z -=
                    0.003;
            }
        );
        /* ---------------------------------------------
           الحلقات
        --------------------------------------------- */
        centralRing.rotation.z +=
            0.0008;
        ring.rotation.z +=
            0.0002;
        outerRing.rotation.z -=
            0.00015;
        /* ---------------------------------------------
           النجوم
        --------------------------------------------- */
        particles.rotation.y +=
            0.00012;
        /* ---------------------------------------------
           التجربة الأمامية
        --------------------------------------------- */
        updateFrontExperience();
        /* ---------------------------------------------
           أسماء التجارب
        --------------------------------------------- */
        updateLabels();
        renderer.render(
            scene,
            camera
        );
    }
    animate();
}