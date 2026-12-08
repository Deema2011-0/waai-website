/* =========================================================
   وَعْي — 3D الاحتيال الرقمي وانتحال الهوية
   ملف العالم ثلاثي الأبعاد + تجربة الاحتيال كاملة
========================================================= */


/* =========================================================
   SCENE
========================================================= */

const scene = new THREE.Scene();

scene.background =
  new THREE.Color(0x0d1b2a);

scene.fog =
  new THREE.FogExp2(
    0x0d1b2a,
    0.018
  );


/* =========================================================
   CAMERA
========================================================= */

const camera =
  new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

camera.position.set(
  0,
  2.8,
  9
);


/* =========================================================
   RENDERER
========================================================= */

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

renderer.shadowMap.enabled = true;

renderer.shadowMap.type =
  THREE.PCFSoftShadowMap;

renderer.outputEncoding =
  THREE.sRGBEncoding;

/* =========================================================
   ربط العالم
========================================================= */

const world =
  document.getElementById("world");

if (world) {

  world.appendChild(
    renderer.domElement
  );

}


/* =========================================================
   LIGHTING
========================================================= */

const ambientLight =
  new THREE.AmbientLight(
    0xf3ebdd,
    0.9
  );

scene.add(
  ambientLight
);


const mainLight =
  new THREE.DirectionalLight(
    0xf3ebdd,
    1.8
  );

mainLight.position.set(
  4,
  10,
  5
);

mainLight.castShadow = true;

scene.add(
  mainLight
);


const goldLight =
  new THREE.PointLight(
    0xd8be82,
    5,
    18
  );

goldLight.position.set(
  0,
  4,
  1
);

scene.add(
  goldLight
);


const burgundyLight =
  new THREE.PointLight(
    0x5a1f35,
    5,
    16
  );

burgundyLight.position.set(
  -4,
  2,
  -3
);

scene.add(
  burgundyLight
);


/* =========================================================
   COLORS
========================================================= */

const NAVY =
  0x0d1b2a;

const GOLD =
  0xd8be82;

const BURGUNDY =
  0x5a1f35;

const IVORY =
  0xf3ebdd;


/* =========================================================
   FLOOR
========================================================= */

const floorGeometry =
  new THREE.CircleGeometry(
    16,
    96
  );

const floorMaterial =
  new THREE.MeshStandardMaterial({
    color: NAVY,
    roughness: 0.55,
    metalness: 0.25
  });

const floor =
  new THREE.Mesh(
    floorGeometry,
    floorMaterial
  );

floor.rotation.x =
  -Math.PI / 2;

floor.position.y =
  -0.08;

floor.receiveShadow =
  true;

scene.add(
  floor
);


/* =========================================================
   LARGE FLOOR RINGS
========================================================= */

function createRing(
  radius,
  opacity
) {

  const geometry =
    new THREE.RingGeometry(
      radius,
      radius + 0.025,
      96
    );

  const material =
    new THREE.MeshBasicMaterial({
      color: GOLD,
      transparent: true,
      opacity: opacity,
      side: THREE.DoubleSide
    });

  const ring =
    new THREE.Mesh(
      geometry,
      material
    );

  ring.rotation.x =
    -Math.PI / 2;

  ring.position.y =
    0.01;

  scene.add(
    ring
  );

  return ring;
}

createRing(3.8, 0.35);
createRing(6.5, 0.18);
createRing(10, 0.1);


/* =========================================================
   CENTRAL BURGUNDY PLATFORM
========================================================= */

const platformGeometry =
  new THREE.CylinderGeometry(
    3.15,
    3.35,
    0.55,
    96
  );

const platformMaterial =
  new THREE.MeshStandardMaterial({
    color: BURGUNDY,
    roughness: 0.28,
    metalness: 0.45
  });

const platform =
  new THREE.Mesh(
    platformGeometry,
    platformMaterial
  );

platform.position.set(
  0,
  0.28,
  0
);

platform.castShadow = true;

platform.receiveShadow = true;

scene.add(
  platform
);


/* =========================================================
   GOLD PLATFORM RINGS
========================================================= */

function createPlatformRing(
  radius,
  y,
  opacity = 1
) {

  const geometry =
    new THREE.TorusGeometry(
      radius,
      0.035,
      16,
      96
    );

  const material =
    new THREE.MeshStandardMaterial({
      color: GOLD,
      emissive: GOLD,
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: opacity,
      metalness: 0.8,
      roughness: 0.2
    });

  const ring =
    new THREE.Mesh(
      geometry,
      material
    );

  ring.position.set(
    0,
    y,
    0
  );

  scene.add(
    ring
  );

  return ring;
}

createPlatformRing(
  3.18,
  0.57
);

createPlatformRing(
  2.7,
  0.59
);


/* =========================================================
   CENTRAL GOLD CORE
========================================================= */

const coreGeometry =
  new THREE.CylinderGeometry(
    1.05,
    1.05,
    0.08,
    64
  );

const coreMaterial =
  new THREE.MeshStandardMaterial({
    color: GOLD,
    emissive: GOLD,
    emissiveIntensity: 0.18,
    metalness: 0.8,
    roughness: 0.2
  });

const core =
  new THREE.Mesh(
    coreGeometry,
    coreMaterial
  );

core.position.set(
  0,
  0.63,
  0
);

scene.add(
  core
);


/* =========================================================
   CENTRAL FLOATING RING
========================================================= */

const floatingRingGeometry =
  new THREE.TorusGeometry(
    1.35,
    0.025,
    16,
    96
  );

const floatingRingMaterial =
  new THREE.MeshBasicMaterial({
    color: GOLD,
    transparent: true,
    opacity: 0.65
  });

const floatingRing =
  new THREE.Mesh(
    floatingRingGeometry,
    floatingRingMaterial
  );

floatingRing.rotation.x =
  Math.PI / 2;

floatingRing.position.y =
  1.2;

scene.add(
  floatingRing
);


/* =========================================================
   3D PHONE
========================================================= */

const phoneGroup =
  new THREE.Group();

phoneGroup.position.set(
  0,
  1.15,
  0
);

scene.add(
  phoneGroup
);


/* PHONE BODY */

const phoneBodyGeometry =
  new THREE.BoxGeometry(
    1.55,
    2.9,
    0.16
  );

const phoneBodyMaterial =
  new THREE.MeshStandardMaterial({
    color: 0x111923,
    metalness: 0.75,
    roughness: 0.2
  });

const phoneBody =
  new THREE.Mesh(
    phoneBodyGeometry,
    phoneBodyMaterial
  );

phoneBody.castShadow = true;

phoneGroup.add(
  phoneBody
);


/* PHONE SCREEN */

const screenGeometry =
  new THREE.BoxGeometry(
    1.32,
    2.55,
    0.025
  );

const screenMaterial =
  new THREE.MeshStandardMaterial({
    color: IVORY,
    emissive: 0x19150f,
    emissiveIntensity: 0.1,
    roughness: 0.35
  });

const phoneScreen =
  new THREE.Mesh(
    screenGeometry,
    screenMaterial
  );

phoneScreen.position.z =
  0.095;

phoneGroup.add(
  phoneScreen
);


/* SCREEN TOP BAR */

const screenTopGeometry =
  new THREE.BoxGeometry(
    1.32,
    0.25,
    0.035
  );

const screenTopMaterial =
  new THREE.MeshStandardMaterial({
    color: BURGUNDY,
    metalness: 0.2,
    roughness: 0.4
  });

const screenTop =
  new THREE.Mesh(
    screenTopGeometry,
    screenTopMaterial
  );

screenTop.position.set(
  0,
  1.08,
  0.12
);

phoneGroup.add(
  screenTop
);


/* SCREEN MESSAGE */

const messageGeometry =
  new THREE.BoxGeometry(
    1.05,
    0.72,
    0.035
  );

const messageMaterial =
  new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.5
  });

const message =
  new THREE.Mesh(
    messageGeometry,
    messageMaterial
  );

message.position.set(
  0,
  0.25,
  0.12
);

phoneGroup.add(
  message
);


/* MESSAGE ACCENT */

const accentGeometry =
  new THREE.BoxGeometry(
    0.8,
    0.05,
    0.04
  );

const accentMaterial =
  new THREE.MeshStandardMaterial({
    color: GOLD,
    emissive: GOLD,
    emissiveIntensity: 0.15
  });

const accent =
  new THREE.Mesh(
    accentGeometry,
    accentMaterial
  );

accent.position.set(
  0,
  0.54,
  0.14
);

phoneGroup.add(
  accent
);


/* PHONE CAMERA */

const cameraGeometry =
  new THREE.CylinderGeometry(
    0.07,
    0.07,
    0.025,
    32
  );

const cameraMaterial =
  new THREE.MeshStandardMaterial({
    color: 0x05080b,
    metalness: 0.8
  });

const cameraDot =
  new THREE.Mesh(
    cameraGeometry,
    cameraMaterial
  );

cameraDot.rotation.x =
  Math.PI / 2;

cameraDot.position.set(
  0,
  1.18,
  0.13
);

phoneGroup.add(
  cameraDot
);


/* =========================================================
   GLASS COLUMNS
========================================================= */

function createGlassColumn(
  x,
  z,
  height = 4
) {

  const geometry =
    new THREE.BoxGeometry(
      0.22,
      height,
      0.22
    );

  const material =
    new THREE.MeshPhysicalMaterial({
      color: IVORY,
      transparent: true,
      opacity: 0.12,
      roughness: 0.1,
      metalness: 0.2,
      transmission: 0.3
    });

  const column =
    new THREE.Mesh(
      geometry,
      material
    );

  column.position.set(
    x,
    height / 2,
    z
  );

  scene.add(
    column
  );


  const goldGeometry =
    new THREE.BoxGeometry(
      0.035,
      height,
      0.035
    );

  const goldMaterial =
    new THREE.MeshStandardMaterial({
      color: GOLD,
      emissive: GOLD,
      emissiveIntensity: 0.15,
      metalness: 0.8
    });

  const goldColumn =
    new THREE.Mesh(
      goldGeometry,
      goldMaterial
    );

  goldColumn.position.set(
    x,
    height / 2,
    z
  );

  scene.add(
    goldColumn
  );
}


createGlassColumn(
  -5,
  -4,
  5
);

createGlassColumn(
  5,
  -4,
  5
);

createGlassColumn(
  -6,
  0,
  4
);

createGlassColumn(
  6,
  0,
  4
);

createGlassColumn(
  -5,
  4,
  5
);

createGlassColumn(
  5,
  4,
  5
);


/* =========================================================
   CEILING GOLD RINGS
========================================================= */

function createCeilingRing(
  radius,
  y,
  opacity
) {

  const geometry =
    new THREE.TorusGeometry(
      radius,
      0.025,
      16,
      96
    );

  const material =
    new THREE.MeshBasicMaterial({
      color: GOLD,
      transparent: true,
      opacity: opacity
    });

  const ring =
    new THREE.Mesh(
      geometry,
      material
    );

  ring.rotation.x =
    Math.PI / 2;

  ring.position.y =
    y;

  scene.add(
    ring
  );

  return ring;
}

const ceilingRing1 =
  createCeilingRing(
    4,
    5.5,
    0.25
  );

const ceilingRing2 =
  createCeilingRing(
    6,
    5.8,
    0.16
  );

const ceilingRing3 =
  createCeilingRing(
    8,
    6.1,
    0.1
  );


/* =========================================================
   GOLD FLOOR GUIDE LINES
========================================================= */

function createGuideLine(
  x,
  z,
  width,
  rotation = 0
) {

  const geometry =
    new THREE.BoxGeometry(
      width,
      0.012,
      0.018
    );

  const material =
    new THREE.MeshBasicMaterial({
      color: GOLD,
      transparent: true,
      opacity: 0.18
    });

  const line =
    new THREE.Mesh(
      geometry,
      material
    );

  line.position.set(
    x,
    0.015,
    z
  );

  line.rotation.y =
    rotation;

  scene.add(
    line
  );
}

createGuideLine(
  -8,
  0,
  4,
  0
);

createGuideLine(
  8,
  0,
  4,
  0
);

createGuideLine(
  0,
  -7,
  4,
  Math.PI / 2
);

createGuideLine(
  0,
  7,
  4,
  Math.PI / 2
);


/* =========================================================
   3D TITLE LIGHT
========================================================= */

const titleGlowGeometry =
  new THREE.SphereGeometry(
    0.12,
    32,
    32
  );

const titleGlowMaterial =
  new THREE.MeshBasicMaterial({
    color: GOLD,
    transparent: true,
    opacity: 0.8
  });

const titleGlow =
  new THREE.Mesh(
    titleGlowGeometry,
    titleGlowMaterial
  );

titleGlow.position.set(
  0,
  2.4,
  0
);

scene.add(
  titleGlow
);


/* =========================================================
   PHONE INTERACTION
========================================================= */

const clickableObjects = [
  phoneBody,
  phoneScreen,
  screenTop,
  message,
  accent
];


const raycaster =
  new THREE.Raycaster();

const mouse =
  new THREE.Vector2();


function openExperience() {

  const experience =
    document.getElementById(
      "experience"
    );

  if (experience) {

    experience.classList.add(
      "show"
    );

    startExperience();

  }

}


function checkPhoneClick(event) {

  const rect =
    renderer.domElement
      .getBoundingClientRect();

  mouse.x =
    ((event.clientX - rect.left) /
      rect.width) * 2 - 1;

  mouse.y =
    -((event.clientY - rect.top) /
      rect.height) * 2 + 1;

  raycaster.setFromCamera(
    mouse,
    camera
  );

  const intersects =
    raycaster.intersectObjects(
      clickableObjects,
      true
    );

  if (
    intersects.length > 0
  ) {

    openExperience();

  }

}


renderer.domElement.addEventListener(
  "click",
  checkPhoneClick
);


/* =========================================================
   تجربة الاحتيال
========================================================= */

const stages = [

  {
    title:
      "رسالة وصلت إليك",

    content: `

      <div class="message-card">

        <div class="message-from">
          من: المنصة التعليمية الوطنية
        </div>

        <div class="message-body">

          عزيزي الطالب، نود إشعارك بوجود
          تحديث مطلوب على بيانات حسابك الدراسي.

          <br><br>

          يرجى إكمال التحقق من حسابك
          خلال مدة محدودة حتى لا يتأثر
          وصولك إلى الخدمات التعليمية.

        </div>

        <div class="message-link">
          https://education-check.example
        </div>

        <div class="message-note">
          تم إرسال هذه الرسالة إلى بريدك المسجل.
        </div>

      </div>


      <div class="scenario-question">

        <h3>
          أمامك الآن هذه الرسالة.
        </h3>

        <p>
          ماذا ستفعل فعلًا؟
        </p>

      </div>


      <div class="decision-options">

        <button
          class="next-stage decision-option"
          data-choice="check-link">

          أتحقق من الرابط

        </button>


        <button
          class="next-stage decision-option"
          data-choice="open-link">

          أفتح الرابط

        </button>

      </div>

    `,

    correctChoice:
      "check-link",

    success:
      `
      <strong>اختيار صحيح.</strong>

      <br><br>

      قبل فتح رابط وصل إليك بشكل مفاجئ،
      الأفضل أن تتوقف وتتحقق منه أولًا.
      `,

    wrong:
      `
      <strong>هنا كان من الأفضل أن تتوقف.</strong>

      <br><br>

      فتح الرابط مباشرة قد ينقلك إلى
      صفحة مزيفة أو يعرّض بياناتك للخطر.

      <br><br>

      في هذه الحالة، كان الأفضل أن تتحقق
      من الرابط أولًا.
      `
  },


  {
    title:
      "من يقف خلف الرسالة؟",

    content: `

      <div class="message-card">

        <div class="message-from">
          المنصة التعليمية الوطنية
        </div>

        <div class="message-sender">
          noreply@education-check.example
        </div>

        <div class="message-body">

          لاحظت أن اسم الجهة يبدو رسميًا،
          لكن عنوان المرسل أمامك الآن.

          <br><br>

          هل يكفي أن يكون اسم الجهة مألوفًا
          حتى تثق بالرسالة؟

        </div>

      </div>


      <div class="scenario-question">

        <p>
          ماذا ستفعل؟
        </p>

      </div>


      <div class="decision-options">

        <button
          class="next-stage decision-option"
          data-choice="verify-sender">

          أتحقق من الجهة المرسلة

        </button>


        <button
          class="next-stage decision-option"
          data-choice="trust-sender">

          أثق بها لأنها تحمل اسم جهة تعليمية

        </button>

      </div>

    `,

    correctChoice:
      "verify-sender",

    success:
      `
      <strong>صحيح.</strong>

      <br><br>

      اسم الجهة الظاهر في الرسالة
      لا يكفي لإثبات أن الرسالة حقيقية.

      <br><br>

      يجب التأكد من هوية الجهة التي
      أرسلت الرسالة فعلًا.
      `,

    wrong:
      `
      <strong>انتبه.</strong>

      <br><br>

      يمكن للرسائل المزيفة أن تستخدم
      أسماء جهات معروفة أو تبدو رسمية.

      <br><br>

      كان الأفضل أن تتحقق من هوية المرسل.
      `
  },


  {
    title:
      "لاحظ أسلوب الرسالة",

    content: `

      <div class="message-card">

        <div class="message-body">

          بعد قراءة الرسالة مرة أخرى،
          لاحظت أنها تقول:

          <br><br>

          <strong>
            "أكمل التحقق خلال مدة محدودة
            حتى لا يتأثر وصولك إلى الخدمات."
          </strong>

          <br><br>

          الرسالة تدفعك إلى التصرف بسرعة.

        </div>

      </div>


      <div class="scenario-question">

        <p>
          كيف تتعامل مع هذا الأسلوب؟
        </p>

      </div>


      <div class="decision-options">

        <button
          class="next-stage decision-option"
          data-choice="notice-pressure">

          أنتبه للاستعجال والضغط وأتوقف للتحقق

        </button>


        <button
          class="next-stage decision-option"
          data-choice="act-fast">

          أتصرف بسرعة حتى لا يتأثر حسابي

        </button>

      </div>

    `,

    correctChoice:
      "notice-pressure",

    success:
      `
      <strong>ممتاز.</strong>

      <br><br>

      الاستعجال والضغط قد يدفعان الشخص
      إلى اتخاذ قرار قبل أن يتحقق.

      <br><br>

      التوقف لحظة والتأكد أفضل من
      التصرف تحت الضغط.
      `,

    wrong:
      `
      <strong>انتبه لهذه النقطة.</strong>

      <br><br>

      عندما تدفعك الرسالة إلى التصرف بسرعة
      خوفًا من خسارة شيء، قد تتخذ قرارًا
      قبل أن تفكر.

      <br><br>

      كان الأفضل أن تتوقف وتتحقق.
      `
  },


  {
    title:
      "ماذا تريد منك الرسالة؟",

    content: `

      <div class="message-card">

        <div class="message-body">

          بعد أن توقفت عن الاستعجال،
          بدأت تنظر إلى الطلب نفسه.

          <br><br>

          الرسالة تريد منك تنفيذ إجراء
          مرتبط بحسابك الدراسي.

          <br><br>

          قبل تنفيذ أي شيء،
          من المهم أن تفهم:

          <br><br>

          <strong>
          لماذا يُطلب منك هذا الإجراء؟
          وما الذي سيحدث بعد تنفيذه؟
          </strong>

        </div>

      </div>


      <div class="scenario-question">

        <p>
          ماذا ستفعل؟
        </p>

      </div>


      <div class="decision-options">

        <button
          class="next-stage decision-option"
          data-choice="understand-request">

          أفهم سبب الطلب وما الذي سيحدث بعده

        </button>


        <button
          class="next-stage decision-option"
          data-choice="just-do">

          أنفذ المطلوب ما دام متعلقًا بحسابي

        </button>

      </div>

    `,

    correctChoice:
      "understand-request",

    success:
      `
      <strong>صحيح.</strong>

      <br><br>

      لا يكفي أن تعرف من أرسل الرسالة.
      من المهم أيضًا أن تفهم لماذا
      يُطلب منك هذا الإجراء.

      <br><br>

      فهم الطلب يساعدك على اكتشاف
      الطلبات غير المنطقية أو غير المتوقعة.
      `,

    wrong:
      `
      <strong>توقف هنا.</strong>

      <br><br>

      تنفيذ أي طلب لمجرد أنه مرتبط
      بحسابك قد يعرّض معلوماتك للخطر.

      <br><br>

      قبل التنفيذ، افهم لماذا يُطلب منك
      هذا الإجراء وما الذي سيحدث بعده.
      `
  },


  {
    title:
      "تحقق من المصدر الرسمي",

    content: `

      <div class="message-card">

        <div class="message-body">

          أصبحت لديك شكوك حول الرسالة.

          <br><br>

          بدلًا من استخدام الرابط الموجود
          داخل الرسالة، قررت الوصول إلى
          الجهة بنفسك من مصدر رسمي تعرفه.

          <br><br>

          هناك تتحقق مما إذا كان هناك فعلًا
          طلب أو تنبيه متعلق بحسابك.

        </div>

      </div>


      <div class="scenario-question">

        <p>
          أي تصرف تختار؟
        </p>

      </div>


      <div class="decision-options">

        <button
          class="next-stage decision-option"
          data-choice="official-source">

          أتحقق من الجهة عبر مصدر رسمي مستقل

        </button>


        <button
          class="next-stage decision-option"
          data-choice="message-source">

          أستخدم الرابط والمعلومات الموجودة في الرسالة

        </button>

      </div>

    `,

    correctChoice:
      "official-source",

    success:
      `
      <strong>ممتاز.</strong>

      <br><br>

      التحقق من خلال مصدر رسمي مستقل
      يساعدك على معرفة ما إذا كان الطلب
      حقيقيًا أم لا.

      <br><br>

      والأهم أنك لم تعتمد على الرسالة
      نفسها لإثبات صحة الرسالة.
      `,

    wrong:
      `
      <strong>انتبه.</strong>

      <br><br>

      إذا كانت الرسالة نفسها مزيفة،
      فالاعتماد على الرابط أو المعلومات
      الموجودة داخلها لن يثبت أنها حقيقية.

      <br><br>

      الأفضل أن تصل إلى الجهة بنفسك
      عبر مصدر رسمي مستقل.
      `
  },


  {
    title:
      "القرار النهائي",

    content: `

      <div class="message-card">

        <div class="message-body">

          الآن أصبحت لديك صورة أوضح
          عن الرسالة.

          <br><br>

          أمامك نفس الرسالة التي وصلتك
          في بداية التجربة.

          <br><br>

          تطلب منك الضغط على رابط
          بحجة حماية حسابك.

        </div>

      </div>


      <div class="scenario-question">

        <h3>
          ماذا ستفعل الآن؟
        </h3>

        <p>
          اختر القرار الذي ستتخذه فعلًا.
        </p>

      </div>


      <div class="decision-options">

        <button
          class="next-stage decision-option"
          data-choice="safe">

          أتوقف ولا أكمل الإجراء من الرسالة،
          وأتحقق من الجهة رسميًا

        </button>


        <button
          class="next-stage decision-option"
          data-choice="unsafe">

          أضغط على الرابط وأكمل الخطوات

        </button>

      </div>

    `,

    correctChoice:
      "safe",

    success:
      `
      <strong>قرار واعٍ.</strong>

      <br><br>

      بعد ظهور عدة علامات تدعو للشك،
      الأفضل ألا تكمل الإجراء من الرسالة.

      <br><br>

      تحقق من الجهة باستخدام قنواتها
      الرسمية التي تصل إليها بنفسك.
      `,

    wrong:
      `
      <strong>هنا كان القرار غير آمن.</strong>

      <br><br>

      المظهر الرسمي للرسالة لا يكفي
      لإثبات أنها حقيقية.

      <br><br>

      عندما تجتمع عدة علامات للشك،
      الأفضل أن تتوقف وتتحقق من الجهة
      عبر قنواتها الرسمية.
      `
  }

];


/* =========================================================
   حالة التجربة
========================================================= */

let currentStage = 0;

let experienceStarted = false;

let finalDecision = null;

let score = 0;

let mistakes = 0;


/* =========================================================
   عناصر التجربة
========================================================= */

const stageTitle =
  document.getElementById(
    "stageTitle"
  );

const stageContent =
  document.getElementById(
    "stageContent"
  );

const nextStageBtn =
  document.getElementById(
    "nextStageBtn"
  );

const stageFeedback =
  document.getElementById(
    "stageFeedback"
  );

const progressText =
  document.getElementById(
    "progressText"
  );

const progressBar =
  document.getElementById(
    "progressBar"
  );


/* =========================================================
   تشغيل التجربة
========================================================= */

function startExperience() {

  if (
    experienceStarted
  ) {

    return;

  }

  experienceStarted = true;

  currentStage = 0;

  finalDecision = null;

  score = 0;

  mistakes = 0;

  renderStage();

}


/* =========================================================
   عرض المرحلة
========================================================= */

function renderStage() {

  const stage =
    stages[currentStage];

  if (!stage) {

    return;

  }


  if (stageTitle) {

    stageTitle.textContent =
      stage.title;

  }


  if (stageContent) {

    stageContent.innerHTML =
      stage.content;

  }


  if (progressText) {

    progressText.textContent =
      `الموقف ${currentStage + 1} من ${stages.length}`;

  }


  if (progressBar) {

    const progress =
      ((currentStage + 1) /
        stages.length) * 100;

    progressBar.style.width =
      progress + "%";

  }


  if (nextStageBtn) {

    nextStageBtn.style.display =
      "none";

    nextStageBtn.textContent =
      currentStage ===
      stages.length - 1
        ? "عرض النتيجة"
        : "متابعة";

  }


  if (stageFeedback) {

    stageFeedback.innerHTML =
      "";

    stageFeedback.classList.remove(
      "show"
    );

  }


  bindDecisionButtons();

}


/* =========================================================
   ربط خيارات المستخدم
========================================================= */

function bindDecisionButtons() {

  const options =
    stageContent.querySelectorAll(
      "[data-choice]"
    );


  options.forEach(
    function(option) {

      option.addEventListener(
        "click",
        function() {

          const choice =
            option.dataset.choice;

          const stage =
            stages[currentStage];


          /* ===============================================
             إصلاح مهم:
             حفظ القرار النهائي في المرحلة السادسة
          =============================================== */

          if (
            currentStage ===
            stages.length - 1
          ) {

            finalDecision =
              choice;

          }


          /*
             منع الضغط على أكثر من اختيار
          */

          options.forEach(
            function(item) {

              item.disabled =
                true;

            }
          );


          /* =================================================
             اختيار صحيح
          ================================================= */

          if (
            choice ===
            stage.correctChoice
          ) {

            score++;


            showFeedback(
              stage.success,
              true
            );


            if (nextStageBtn) {

              nextStageBtn.style.display =
                "inline-block";

              nextStageBtn.textContent =
                currentStage ===
                stages.length - 1
                  ? "عرض النتيجة"
                  : "متابعة";

            }

          }


          /* =================================================
             اختيار خاطئ
          ================================================= */

          else {

            mistakes++;


            /*
               في القرار النهائي، حتى لو كان خاطئًا،
               نحفظه ثم نسمح بإعادة المحاولة.
            */

            showFeedback(
              stage.wrong,
              false
            );


            const retryButton =
              document.createElement(
                "button"
              );

            retryButton.className =
              "next-stage";

            retryButton.textContent =
              "إعادة المحاولة";

            retryButton.style.marginTop =
              "18px";


            retryButton.addEventListener(
              "click",
              function() {

                /*
                   إذا أخطأ في القرار النهائي،
                   نمسح القرار السابق حتى يختار
                   من جديد.
                */

                if (
                  currentStage ===
                  stages.length - 1
                ) {

                  finalDecision =
                    null;

                }

                renderStage();

              }
            );


            if (stageFeedback) {

              stageFeedback.appendChild(
                retryButton
              );

            }

          }

        }
      );

    }
  );

}


/* =========================================================
   التغذية الراجعة
========================================================= */

function showFeedback(
  message,
  correct
) {

  if (!stageFeedback) {

    return;

  }


  stageFeedback.innerHTML = `

    <div class="feedback-box">

      ${message}

    </div>

  `;


  stageFeedback.classList.add(
    "show"
  );

}


/* =========================================================
   زر متابعة المرحلة
========================================================= */

if (nextStageBtn) {

  nextStageBtn.addEventListener(
    "click",
    function() {

      if (
        currentStage ===
        stages.length - 1
      ) {

        /*
           الآن القرار النهائي محفوظ فعلًا،
           لذلك لن يتوقف زر النتيجة.
        */

        if (
          finalDecision === null
        ) {

          return;

        }

        showFinalResult();

        return;

      }


      currentStage++;

      renderStage();

    }
  );

}


/* =========================================================
   النتيجة النهائية
========================================================= */

function showFinalResult() {

  const finalResult =
    document.getElementById(
      "finalResult"
    );

  const finalPoints =
    document.getElementById(
      "finalPoints"
    );


  const total =
    stages.length;

  const percentage =
    Math.round(
      (score / total) * 100
    );


  if (finalPoints) {

    finalPoints.innerHTML = `

      <div class="result-point">

        <strong>
          نتيجتك
        </strong>

        <br><br>

        ${score}
        من
        ${total}

        <br>

        نسبة القرارات الآمنة:
        ${percentage}%

      </div>


      <div class="result-point">

        عدد المحاولات التي احتجت فيها
        لإعادة التفكير:
        ${mistakes}

      </div>


      <div class="result-point">

        <strong>
          ماذا اكتشفت خلال التجربة؟
        </strong>

        <br><br>

        بدأت التجربة برسالة تبدو وكأنها
        من جهة تعليمية، وكان عليك أن تتخذ
        قراراتك بنفسك دون أن تعرف مسبقًا
        ما الذي يجب البحث عنه.

      </div>


      <div class="result-point">

        <strong>
          ماذا تعلمت؟
        </strong>

        <br><br>

        تعلمت أن الرسالة الرسمية في شكلها
        لا تعني بالضرورة أنها حقيقية،
        وأن التوقف قبل التصرف قد يحميك
        من الوقوع في الاحتيال.

      </div>


      <div class="result-point">

        <strong>
          أهم ما يجب أن تنتبه له
        </strong>

        <br><br>

        • الرابط الذي تصلك منه الرسالة.<br>

        • هوية الجهة أو المرسل.<br>

        • الاستعجال والضغط عليك.<br>

        • سبب الطلب وما الذي يطلبه منك.<br>

        • التحقق من الجهة عبر مصدر رسمي مستقل.<br>

        • القرار الذي ستتخذه في النهاية.

      </div>


      <div class="result-point">

        <strong>
          الفائدة التي تخرج بها
        </strong>

        <br><br>

        في المواقف الحقيقية، قد لا يكون أمامك
        أحد يخبرك أن الرسالة احتيالية.

        <br><br>

        لذلك الهدف ليس أن تحفظ علامات الاحتيال فقط،
        بل أن تتعلم كيف تتوقف، وتفكر، وتتحقق،
        ثم تتخذ قرارك بنفسك.

      </div>


      <div class="result-point">

        <strong>
          ماذا تتذكر؟
        </strong>

        <br><br>

        لا تتصرف تحت الضغط،
        ولا تثق بالرسالة لمجرد أنها تبدو رسمية.

        <br><br>

        <strong>
          توقّف ← تحقّق ← ثم قرّر.
        </strong>

      </div>


      <div class="useful-info">

        <h3>
          خلاصة التجربة
        </h3>

        <p>
          الرسالة قد تبدو رسمية،
          والرابط قد يبدو مقنعًا،
          لكن ذلك لا يعني أنها آمنة.
        </p>

        <p>
          الوعي الحقيقي يظهر عندما تتوقف
          قبل التصرف، وتتحقق بنفسك،
          ولا تسمح للاستعجال أو الضغط
          أن يقود قرارك.
        </p>

        <p>
          في أي موقف مشابه:
          توقف، تحقق، ثم قرر.
        </p>

      </div>

    `;

  }


  const experience =
    document.getElementById(
      "experience"
    );

  if (experience) {

    experience.classList.remove(
      "show"
    );

  }


  if (finalResult) {

    finalResult.classList.add(
      "show"
    );

  }

}


/* =========================================================
   إغلاق النتيجة
========================================================= */

const closeFinal =
  document.getElementById(
    "closeFinal"
  );

if (closeFinal) {

  closeFinal.addEventListener(
    "click",
    function() {

      const finalResult =
        document.getElementById(
          "finalResult"
        );

      if (finalResult) {

        finalResult.classList.remove(
          "show"
        );

      }


      const experience =
        document.getElementById(
          "experience"
        );

      if (experience) {

        experience.classList.remove(
          "show"
        );

      }


      experienceStarted =
        false;

      currentStage =
        0;

      finalDecision =
        null;

      score =
        0;

      mistakes =
        0;

    }
  );

}


/* =========================================================
   إغلاق تجربة المشكلة
========================================================= */

const closeExperience =
  document.getElementById(
    "closeExperience"
  );

if (closeExperience) {

  closeExperience.addEventListener(
    "click",
    function() {

      const experience =
        document.getElementById(
          "experience"
        );

      if (experience) {

        experience.classList.remove(
          "show"
        );

      }

    }
  );

}


/* =========================================================
   إغلاق بطاقة التعريف
========================================================= */

const introClose =
  document.getElementById(
    "introClose"
  );

if (introClose) {

  introClose.addEventListener(
    "click",
    function() {

      const problemIntro =
        document.getElementById(
          "problemIntro"
        );

      if (problemIntro) {

        problemIntro.style.display =
          "none";

      }

    }
  );

}


/* =========================================================
   CAMERA LOOK / DRAG
========================================================= */

let isDragging = false;

let previousX = 0;
let previousY = 0;

let rotationY = 0;
let rotationX = 0;


renderer.domElement.addEventListener(
  "pointerdown",
  function(event) {

    isDragging = true;

    previousX =
      event.clientX;

    previousY =
      event.clientY;

  }
);


renderer.domElement.addEventListener(
  "pointermove",
  function(event) {

    if (!isDragging) {

      return;

    }

    const dx =
      event.clientX -
      previousX;

    const dy =
      event.clientY -
      previousY;

    previousX =
      event.clientX;

    previousY =
      event.clientY;

    rotationY -=
      dx * 0.003;

    rotationX -=
      dy * 0.002;

    rotationX =
      Math.max(
        -0.7,
        Math.min(
          0.7,
          rotationX
        )
      );

  }
);


renderer.domElement.addEventListener(
  "pointerup",
  function() {

    isDragging = false;

  }
);


renderer.domElement.addEventListener(
  "pointerleave",
  function() {

    isDragging = false;

  }
);


/* =========================================================
   أزرار التحكم
========================================================= */

const leftButton =
  document.getElementById(
    "leftBtn"
  );

const rightButton =
  document.getElementById(
    "rightBtn"
  );

const upButton =
  document.getElementById(
    "upBtn"
  );

const downButton =
  document.getElementById(
    "downBtn"
  );

const resetButton =
  document.getElementById(
    "resetBtn"
  );


if (leftButton) {

  leftButton.addEventListener(
    "click",
    function() {

      rotationY +=
        0.18;

    }
  );

}


if (rightButton) {

  rightButton.addEventListener(
    "click",
    function() {

      rotationY -=
        0.18;

    }
  );

}


if (upButton) {

  upButton.addEventListener(
    "click",
    function() {

      camera.position.y +=
        0.25;

    }
  );

}


if (downButton) {

  downButton.addEventListener(
    "click",
    function() {

      camera.position.y -=
        0.25;

    }
  );

}


if (resetButton) {

  resetButton.addEventListener(
    "click",
    function() {

      camera.position.set(
        0,
        2.8,
        9
      );

      rotationY = 0;

      rotationX = 0;

    }
  );

}


/* =========================================================
   ANIMATION
========================================================= */

const clock =
  new THREE.Clock();


function animate() {

  requestAnimationFrame(
    animate
  );

  const elapsed =
    clock.getElapsedTime();


  /* PHONE FLOAT */

  phoneGroup.position.y =
    1.15 +
    Math.sin(
      elapsed * 1.2
    ) * 0.08;


  /* PHONE ROTATION */

  phoneGroup.rotation.y =
    Math.sin(
      elapsed * 0.35
    ) * 0.08;


  /* CENTRAL RING */

  floatingRing.rotation.z =
    elapsed * 0.18;

  floatingRing.rotation.y =
    elapsed * 0.08;


  /* CEILING RINGS */

  ceilingRing1.rotation.z =
    elapsed * 0.04;

  ceilingRing2.rotation.z =
    -elapsed * 0.03;

  ceilingRing3.rotation.z =
    elapsed * 0.02;


  /* CAMERA */

  camera.rotation.y =
    rotationY;

  camera.rotation.x =
    rotationX;


  renderer.render(
    scene,
    camera
  );

}

animate();


/* =========================================================
   RESIZE
========================================================= */

window.addEventListener(
  "resize",
  function() {

    camera.aspect =
      window.innerWidth /
      window.innerHeight;

    camera.updateProjectionMatrix();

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

  }
);