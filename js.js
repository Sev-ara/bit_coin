let counter = 0;
const counterEl = document.getElementById('counterDisplay');
const coinEl = document.getElementById('coinImage');
const restartBtn = document.getElementById('restartBtn');
const stepRadios = document.querySelectorAll('input[name="step"]');

// Ranglar palitrasi (har 100 uchun)
const colors = [
    { text: '#ffd700', shadow: '0 0 30px #ffd700, 0 0 60px #ff8c00', coinHue: 0, plus: '#ffd700' },        // 0-99: sariq
    { text: '#00aaff', shadow: '0 0 30px #00aaff, 0 0 60px #0066cc', coinHue: 180, plus: '#00aaff' },      // 100-199: ko'k
    { text: '#00ff88', shadow: '0 0 30px #00ff88, 0 0 60px #00aa55', coinHue: 120, plus: '#00ff88' },      // 200-299: yashil
    { text: '#ff5555', shadow: '0 0 30px #ff5555, 0 0 60px #aa0000', coinHue: 0, plus: '#ff5555' },         // 300-399: qizil
    { text: '#ffaa00', shadow: '0 0 30px #ffaa00, 0 0 60px #ff5500', coinHue: 30, plus: '#ffaa00' },       // 400-499: to'q sariq
    { text: '#aa88ff', shadow: '0 0 30px #aa88ff, 0 0 60px #5533aa', coinHue: 240, plus: '#aa88ff' },      // 500-599: binafsha
    // davom ettirish mumkin
];

// Hozirgi step qiymati
let currentStep = 1;

// Ranglarni yangilash
function updateColors() {
    // Qaysi range ekanligini aniqlaymiz (har 100)
    let rangeIndex = Math.floor(counter / 100) % colors.length;
    let colorSet = colors[rangeIndex];

    // Counter tugmasi matn rangi va box-shadow
    counterEl.style.color = colorSet.text;
    counterEl.style.textShadow = colorSet.shadow; // text-shadow
    counterEl.style.boxShadow = colorSet.shadow;   // box-shadow

    // Tanga rasmiga filter: hue-rotate va drop-shadow
    // Mavjud filterlarni saqlab qolish uchun avvalgi pressed class ni hisobga olish kerak, lekin biz doimiy filter qo'llaymiz.
    // pressed class qo'shilganda filter o'zgaradi, shuning uchun asosiy filterga hue-rotate qo'shamiz.
    // Buning uchun biz filter ni ikkala qismdan tashkil qilamiz: drop-shadow va hue-rotate.
    // drop-shadow asosiy qora shadow, hue-rotate rang berish uchun.
    // pressed vaqtincha filterni o'zgartirishi mumkin, shuning uchun pressed class da filter ni to'liq belgilaymiz.
    // Ammo biz pressed class ni JS orqali qo'shamiz, u vaqtda filter override bo'ladi. Shu sababli pressed class ichida filter ni to'liq yozish kerak.
    // Buning o'rniga, tanga doimiy filter: drop-shadow(0 10px 15px rgba(0,0,0,0.4)) hue-rotate(Xdeg); deb belgilaymiz.
    // pressed class esa shu filter ustiga qo'shimcha drop-shadow bilan birga keladi, lekin biz hue-rotate ni saqlashimiz kerak.
    // Murakkab bo'lmasligi uchun pressed class ni JS da qo'shganda filter ni boshqacha qilib belgilaymiz.
    // Buni soddaroq qilish: pressed class da filter ni to'liq yozamiz, unda avvalgi hue-rotate ni ham saqlaymiz.
    // Shuning uchun pressed class ni dinamik ravishga o'zgartirish kerak bo'ladi.
    // Keling, pressed class ni alohida filter bilan belgilaymiz, lekin hue-rotate ni doimiy saqlaymiz.
    // Buning uchun biz ikkala filter ni birlashtirishimiz kerak: 
    // Asosiy filter: drop-shadow(0 10px 15px rgba(0,0,0,0.4)) hue-rotate(Xdeg)
    // Pressed qo'shimcha: transform scale va qo'shimcha drop-shadow.
    // Biz pressed class ni shunday belgilaymiz:
    // .coin > img.pressed {
    //    transform: scale(1.08);
    //    filter: drop-shadow(0 10px 15px rgba(0,0,0,0.4)) drop-shadow(0 0 30px rgb(204, 81, 20)) hue-rotate(Xdeg);
    // }
    // Buning uchun hue-rotate ni CSS da o'rnatish uchun JS dan style atributini o'zgartirish kerak.
    // Yoki pressed class ga alohida rang berishni olib tashlab, faqat transform qo'shib, filter ni JS orqali boshqarish.
    
    // Soddaroq: tanga rasmiga faqat hue-rotate va asosiy drop-shadow ni JS orqali o'rnatamiz.
    // Pressed vaqtida esa biz transform va qo'shimcha drop-shadow qo'shamiz, lekin hue-rotate saqlanadi.
    // Buning uchun pressed class ni qo'shganda filter ni to'liq yozish kerak, unda mavjud hue-rotate ni o'z ichiga oladi.
    // Shu sababli pressed class ni alohida belgilash o'rniga, biz JS orqali pressed vaqtida filter ni o'zgartiramiz va keyin qaytaramiz.
    // Bu murakkab. Keling, boshqa yo'l: tanga rasmiga doimiy filter ni JS orqali o'rnatamiz (asosiy + hue-rotate). 
    // Pressed animatsiyasi uchun esa alohida class qo'shamiz, unda faqat transform va qo'shimcha drop-shadow bo'ladi.
    // Ammo filter CSS da kaskad bo'lgani uchun, .pressed class dagi filter asosiy filterni to'liq override qiladi. 
    // Shuning uchun .pressed class da filter ni asosiy + qo'shimcha + hue-rotate qilib belgilashimiz kerak.
    // Buning uchun biz .pressed class ni dinamik ravishda o'zgartirishimiz kerak, masalan, .pressed style ni JS orqali yozish.
    
    // Yana bir oson yo'l: pressed effektini butunlay boshqacha qilish: masalan, rasmga scale va box-shadow o'rniga drop-shadow qo'shish, lekin biz filter ni boshqarishni JS ga topshiramiz.
    // Keling, tanga rasmiga asosiy filter ni JS orqali o'rnatamiz (drop-shadow asosiy + hue-rotate).
    // Pressed vaqtida esa filter ni vaqtincha o'zgartirib, keyin qaytaramiz.
    // Bu usulda pressed class ishlatmaymiz, balki to'g'ridan-to'g'ri style.filter ni o'zgartiramiz.
    // Bu sodda va tushunarli.
    
    // Shuning uchun:
    // 1. Asosiy filter: `drop-shadow(0 10px 15px rgba(0,0,0,0.4)) hue-rotate(${colorSet.coinHue}deg)`
    // 2. Pressed vaqtida: `drop-shadow(0 10px 15px rgba(0,0,0,0.4)) drop-shadow(0 0 30px ${colorSet.plus}) hue-rotate(${colorSet.coinHue}deg) scale(1.08)`? scale transform orqali.
    // Transform alohida, filter alohida.
    
    coinEl.style.filter = `drop-shadow(0 10px 15px rgba(0,0,0,0.4)) hue-rotate(${colorSet.coinHue}deg)`;
    
    // Plus animatsiyasi rangini saqlash uchun o'zgaruvchi
    // Biz plusOne yaratilganda shu rangni ishlatamiz.
    // currentPlusColor ni global o'zgaruvchiga yozamiz.
    window.currentPlusColor = colorSet.plus;
}

// +1 animatsiyasini yaratish
function createPlusOne(event) {
    const plusOne = document.createElement('div');
    plusOne.className = 'plus-one';
    plusOne.textContent = '+' + currentStep;  // step ga qarab
    plusOne.style.color = window.currentPlusColor || '#ffd700';
    plusOne.style.textShadow = `0 0 20px ${window.currentPlusColor}, 2px 2px 4px rgba(0,0,0,0.5)`;

    // Bosilgan nuqta koordinatalari
    let x, y;
    if (event) {
        if (event.touches) {
            x = event.touches[0].clientX;
            y = event.touches[0].clientY;
        } else {
            x = event.clientX;
            y = event.clientY;
        }
    } else {
        const rect = coinEl.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
    }

    plusOne.style.left = x + 'px';
    plusOne.style.top = y + 'px';

    document.body.appendChild(plusOne);
    setTimeout(() => plusOne.remove(), 800);
}

// Bosish funksiyasi
function bosil(event) {
    // step ni olish
    stepRadios.forEach(radio => {
        if (radio.checked) {
            currentStep = parseInt(radio.value);
        }
    });

    // Counterni oshirish
    counter += currentStep;
    counterEl.textContent = counter;

    // Counter pop animatsiyasi
    counterEl.classList.add('pop');
    setTimeout(() => counterEl.classList.remove('pop'), 120);

    // Tanga pressed animatsiyasi (agar rasm bosilgan bo'lsa)
    if (event.target === coinEl || coinEl.contains(event.target)) {
        // Pressed vaqtida filter ni o'zgartirish
        const originalFilter = coinEl.style.filter;
        // qo'shimcha drop-shadow qo'shamiz
        coinEl.style.filter = originalFilter + ` drop-shadow(0 0 30px ${window.currentPlusColor})`;
        coinEl.style.transform = 'scale(1.08)';
        setTimeout(() => {
            coinEl.style.filter = originalFilter;
            coinEl.style.transform = '';
        }, 150);
    }

    // Ranglarni yangilash
    updateColors();

    // +1 animatsiyasini yaratish
    createPlusOne(event);
}

// Restart
function restart() {
    counter = 0;
    counterEl.textContent = counter;
    updateColors();
}

// Step o'zgarishini kuzatish (ixtiyoriy)
stepRadios.forEach(radio => {
    radio.addEventListener('change', function() {
        // hech narsa qilmaymiz, keyingi bosishda currentStep yangilanadi
    });
});

// Hodisalarni ulash
coinEl.addEventListener('click', bosil);
coinEl.addEventListener('touchstart', (event) => {
    event.preventDefault();
    bosil(event);
});

counterEl.addEventListener('click', bosil);
counterEl.addEventListener('touchstart', (event) => {
    event.preventDefault();
    bosil(event);
});

restartBtn.addEventListener('click', restart);

// Rasm yuklanmasa placeholder
coinEl.addEventListener('error', function () {
    this.src = 'https://via.placeholder.com/500?text=Tanga';
});

// Boshlang'ich ranglarni o'rnatish
updateColors();










// Yangi: yuzlik oshganda xabar chiqarish
function showMilestoneMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'milestone-message';
    msg.textContent = text;
    msg.style.color = '#ffd700';
    msg.style.textShadow = '0 0 20px currentColor, 2px 2px 4px black';
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 1200);
}




function bosil(event) {
    // step ni olish
    stepRadios.forEach(radio => {
        if (radio.checked) {
            currentStep = parseInt(radio.value);
        }
    });

    let oldCounter = counter;                // eski qiymatni saqlab qo'yamiz
    counter += currentStep;
    counterEl.textContent = counter;

    // --- YUZLIK CHEGARALARINI TEKSHIRISH (yangi qism) ---
    let oldHundred = Math.floor(oldCounter / 100);
    let newHundred = Math.floor(counter / 100);
    if (newHundred > oldHundred) {
        for (let h = oldHundred + 1; h <= newHundred; h++) {
            // h = 1 (100), 2 (200), 3 (300) ...
            let message = (h % 2 === 0) ? "Very Good!" : "Good!";
            showMilestoneMessage(message);
        }
    }

    // Counter pop animatsiyasi
    counterEl.classList.add('pop');
    setTimeout(() => counterEl.classList.remove('pop'), 120);

    // Tanga pressed animatsiyasi (agar rasm bosilgan bo'lsa)
    if (event.target === coinEl || coinEl.contains(event.target)) {
        const originalFilter = coinEl.style.filter;
        coinEl.style.filter = originalFilter + ` drop-shadow(0 0 30px ${window.currentPlusColor})`;
        coinEl.style.transform = 'scale(1.08)';
        setTimeout(() => {
            coinEl.style.filter = originalFilter;
            coinEl.style.transform = '';
        }, 150);
    }

    // Ranglarni yangilash
    updateColors();

    // +1 animatsiyasini yaratish
    createPlusOne(event);
}



// ===== ORQA FON UCHUN YULDUZCHALAR (sekin uchadi) =====
(function setupStarAnimation() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let stars = [];

    const STAR_COUNT = 35;           // yulduzlar soni
    const BASE_SPEED = 0.3;           // asosiy tezlik (juda sekin)
    const MAX_SIZE = 3;               // eng katta yulduz o‘lchami
    const OPACITY = 0.3;               // shaffoflik (0.1–0.4)

    // Yulduz ranglari (juda och pastel)
    const COLORS = [
        `rgba(255, 255, 200, OPACITY)`,  // och sariq
        `rgba(255, 255, 255, OPACITY)`,  // oq
        `rgba(220, 240, 255, OPACITY)`,  // och ko‘k
        `rgba(255, 230, 210, OPACITY)`   // och shaftoli
    ];

    function initStars() {
        stars = [];
        for (let i = 0; i < STAR_COUNT; i++) {
            // Har bir yulduzga tasodifiy yo‘nalish (diagonal bo‘ylab)
            const angle = Math.random() * Math.PI * 2; // 0 dan 2π gacha
            const speed = BASE_SPEED * (0.8 + Math.random() * 0.6); // biroz farq
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: 1 + Math.random() * (MAX_SIZE - 1),
                speedX: Math.cos(angle) * speed,
                speedY: Math.sin(angle) * speed,
                color: COLORS[Math.floor(Math.random() * COLORS.length)].replace('OPACITY', OPACITY)
            });
        }
    }

    function updateStars() {
        for (let s of stars) {
            s.x += s.speedX;
            s.y += s.speedY;

            // Chetga chiqib ketganda qarama-qarshi tomondan qayta kirsin
            if (s.x < 0) s.x = width;
            if (s.x > width) s.x = 0;
            if (s.y < 0) s.y = height;
            if (s.y > height) s.y = 0;
        }
    }

    function drawStars() {
        ctx.clearRect(0, 0, width, height);
        for (let s of stars) {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fillStyle = s.color;
            ctx.fill();

            // Kichkina "porlash" effekti (ixtiyoriy)
            // ctx.shadowColor = 'white';
            // ctx.shadowBlur = 4;
        }
    }

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        initStars();
    }

    function animate() {
        updateStars();
        drawStars();
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();
})();