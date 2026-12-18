/* =========================================================
 * PIXEL PET 主程式
 * 1. 資料   2. 小工具   3. 畫面產生   4. 互動   5. 初始化
 * ========================================================= */

/* ===== 1. 資料：所有寵物資訊只寫在這裡 ===== */
// 屬性（順序就是分類頁籤的順序；顏色由 CSS 的 [data-type] 決定）
const TYPES = {
	normal: { label: "一般" },
	fire: { label: "火" },
	water: { label: "水" },
	grass: { label: "草" },
	electric: { label: "電" },
};
const STAT_LABELS = ["HP", "攻擊", "防禦", "可愛度"];

// id 同時是圖檔名（images/pets/{id}.svg）；featured 為 true 的會出現在輪播
// short：卡片與輪播用的一句話；desc：詳情視窗用的完整介紹；stats 依序對應 STAT_LABELS
const PETS = [
	{ id: "cat", name: "豆豆貓", en: "MEOWBIT", type: "normal", stats: [60, 55, 50, 95], featured: false,
		short: "愛打瞌睡的黃色小貓，最愛曬太陽和追光點。",
		desc: "一天要睡十八個小時，醒來第一件事是找太陽。最愛追逐光點，被叫名字時只會甩一下尾巴。" },
	{ id: "shiba", name: "柴柴", en: "SHIBYTE", type: "fire", stats: [70, 85, 55, 90], featured: true,
		short: "尾巴會冒出小火花，開心時整隻暖呼呼。",
		desc: "尾巴會冒出小火花，開心時整隻暖呼呼。散步時一定要走自己選的路線，誰拉都不聽。" },
	{ id: "frog", name: "呱呱蛙", en: "FROGGLE", type: "grass", stats: [65, 60, 70, 75], featured: true,
		short: "雨天最有精神，背上偶爾會長出小葉子。",
		desc: "雨天最有精神，背上偶爾會長出小葉子。跳得又高又遠，是圖鑑裡的跳遠冠軍。" },
	{ id: "penguin", name: "企企", en: "PENGUBIT", type: "water", stats: [80, 55, 85, 85], featured: true,
		short: "走路搖搖晃晃，卻是游泳高手。",
		desc: "走路搖搖晃晃，卻是游泳高手。很怕熱，夏天會整天泡在水裡不肯出來。" },
	{ id: "bunny", name: "棉花兔", en: "BUNNYBIT", type: "normal", stats: [55, 45, 50, 100], featured: false,
		short: "耳朵軟綿綿，害羞時會把臉埋進耳朵裡。",
		desc: "耳朵軟綿綿，害羞時會把臉埋進耳朵裡。可愛度是全圖鑑滿分，被摸摸會原地彈跳。" },
	{ id: "chick", name: "電電雞", en: "VOLTCHICK", type: "electric", stats: [50, 70, 45, 95], featured: true,
		short: "羽毛摩擦會產生靜電，摸牠要小心被電到。",
		desc: "羽毛摩擦會產生靜電，摸牠要小心被電到。冬天是最受歡迎的天然暖暖包。" },
];

/* ===== 2. 小工具 ===== */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const typeLabel = (type) => TYPES[type].label;

// 能力值進度條。startEmpty 為 true 時寬度先設 0，之後再長到目標值（Modal 用）
const statBars = (stats, startEmpty = false) =>
	stats
		.map(
			(v, i) =>
				`<li><span>${STAT_LABELS[i]}</span><div class="progress pp-progress"><div class="progress-bar" role="progressbar" data-w="${v}" style="width: ${startEmpty ? 0 : v}%" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100"></div></div></li>`
		)
		.join("");

/* ===== 3. 畫面產生：由 PETS 資料產生各區塊的 HTML ===== */
function renderHeroPets() {
	$("#heroPets").innerHTML = PETS.map((p) => `<img src="images/pets/${p.id}.svg" alt="" />`).join("");
}

function renderTabs() {
	const tabs = [{ key: "all", label: "全部" }, ...Object.entries(TYPES).map(([key, t]) => ({ key, label: t.label }))];
	$("#typeTabs").innerHTML = tabs
		.map((t, i) => `<li class="nav-item"><button class="nav-link${i === 0 ? " active" : ""}" type="button" data-filter="${t.key}">${t.label}</button></li>`)
		.join("");
}

function renderCards() {
	$("#petGrid").innerHTML = PETS.map(
		(p) => `
		<div class="col-6 col-md-4" data-type="${p.type}">
			<div class="card pp-card h-100">
				<img src="images/pets/${p.id}.svg" class="card-img-top pp-pet-img" alt="${p.name}的像素圖" />
				<div class="card-body p-3">
					<p class="pixel-font pp-en mb-1">${p.en}</p>
					<h5 class="card-title mb-1">${p.name}</h5>
					<p class="card-text mb-3"><span class="badge pp-tag">屬性：${typeLabel(p.type)}</span><br />${p.short}</p>
					<button type="button" class="btn btn-pixel btn-pixel-blue" data-bs-toggle="modal" data-bs-target="#petModal" data-pet="${p.id}">查看詳情</button>
				</div>
			</div>
		</div>`
	).join("");
}

function renderCarousel() {
	// 編號 NO.xx 取自該寵物在 PETS 裡的順序
	const featured = PETS.map((pet, index) => ({ pet, no: index + 1 })).filter((x) => x.pet.featured);

	$("#featuredCarousel .carousel-indicators").innerHTML = featured
		.map((_, i) => `<button type="button" data-bs-target="#featuredCarousel" data-bs-slide-to="${i}"${i === 0 ? ' class="active" aria-current="true"' : ""} aria-label="第 ${i + 1} 張"></button>`)
		.join("");

	$("#featuredCarousel .carousel-inner").innerHTML = featured
		.map(
			({ pet: p, no }, i) => `
		<div class="carousel-item${i === 0 ? " active" : ""}">
			<div class="pp-slide" data-type="${p.type}">
				<div class="pp-slide-pic">
					<img src="images/pets/${p.id}.svg" alt="${p.name}的像素圖" class="pp-slide-img" />
				</div>
				<div class="pp-slide-text">
					<p class="pixel-font pp-en mb-1">NO.${String(no).padStart(2, "0")} ｜ ${p.en}</p>
					<h3 class="mb-2">${p.name}<span class="badge pp-tag ms-2">${typeLabel(p.type)}屬性</span></h3>
					<p class="mb-3">${p.short}</p>
					<a href="#dex" class="btn btn-pixel btn-pixel-pink">看圖鑑</a>
				</div>
				<ul class="pp-stats list-unstyled mb-0">${statBars(p.stats)}</ul>
			</div>
		</div>`
		)
		.join("");
}

function renderAdoptOptions() {
	$("#adoptPet").innerHTML =
		'<option value="" selected disabled>請選擇…</option>' +
		PETS.map((p) => `<option value="${p.id}">${p.name}（${typeLabel(p.type)}）</option>`).join("");
}

// 動物莊園：把 PETS 排在草地上（會原地跳，並跟著滑鼠左右移動）
const FARM_X = [50, 63, 76, 89, 102, 115]; // 水平位置（單位 u = 場景寬 / 160）
function renderFarm() {
	$("#farmPets").innerHTML = PETS.map(
		(p, i) =>
			`<button type="button" class="pp-farm-pet" data-speed="0.75" aria-label="${p.name}"
				style="--x: ${FARM_X[i % FARM_X.length]}; --d: ${(i * 0.3).toFixed(1)}s">
				<img src="images/pets/${p.id}.svg" alt="" />
				<span class="pp-farm-name">${p.name}</span>
			</button>`
	).join("");
}

/* ===== 4. 互動 ===== */
// --- 分類篩選：點頁籤時，不符合的卡片加上 d-none（Bootstrap 的隱藏 class）---
$("#typeTabs").addEventListener("click", (event) => {
	const btn = event.target.closest("[data-filter]");
	if (!btn) return;
	const filter = btn.dataset.filter; // all / fire / water ...

	$$("#typeTabs .nav-link").forEach((b) => b.classList.toggle("active", b === btn));
	$$("#petGrid [data-type]").forEach((col) => {
		col.classList.toggle("d-none", filter !== "all" && col.dataset.type !== filter);
	});
});

// --- 寵物詳情 Modal：整頁共用一個，打開前依被點的按鈕填入資料 ---
const petModal = $("#petModal");
let currentPetId = "";

// show.bs.modal：Modal 即將顯示時觸發，event.relatedTarget 就是被點的那顆按鈕
petModal.addEventListener("show.bs.modal", (event) => {
	currentPetId = event.relatedTarget.dataset.pet;
	const pet = PETS.find((p) => p.id === currentPetId);

	$("#petModalContent").dataset.type = pet.type; // 顏色交給 CSS 的 [data-type]
	$("#petModalTitle").textContent = pet.name;
	$("#petModalEn").textContent = pet.en;
	$("#petModalType").textContent = typeLabel(pet.type) + "屬性";
	$("#petModalDesc").textContent = pet.desc;
	$("#petModalImg").src = `images/pets/${pet.id}.svg`;
	$("#petModalImg").alt = pet.name + "的像素圖";
	$("#petModalStats").innerHTML = statBars(pet.stats, true);

	// 等畫面畫出 0% 之後，再改成目標寬度，進度條才會「長」出來
	requestAnimationFrame(() =>
		requestAnimationFrame(() => {
			$$("#petModalStats .progress-bar").forEach((bar) => (bar.style.width = bar.dataset.w + "%"));
		})
	);
});

// --- 領養表單 ---
const adoptForm = $("#adoptForm");
const adoptPet = $("#adoptPet");
const adoptDate = $("#adoptDate");

// 日期最早只能選今天（用本地時間組出 YYYY-MM-DD）
const today = new Date();
adoptDate.min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");

adoptForm.addEventListener("submit", (event) => {
	event.preventDefault(); // 先擋掉瀏覽器預設的送出
	if (!adoptForm.checkValidity()) {
		adoptForm.classList.add("was-validated"); // 顯示紅／綠驗證樣式
		return;
	}
	const petName = adoptPet.options[adoptPet.selectedIndex].text;
	$("#adoptToastBody").innerHTML = `預約成功！${$("#adoptName").value}，我們會在 ${adoptDate.value} 迎接 <strong>${petName}</strong> 回家。`;
	bootstrap.Toast.getOrCreateInstance($("#adoptToast"), { delay: 5000 }).show();
	adoptForm.reset();
	adoptForm.classList.remove("was-validated");
});

// --- 在 Modal 裡按「預約領養」：選好寵物 → 關閉視窗 → 視窗關完再捲到表單 ---
// （data-bs-dismiss 的連結會被 Bootstrap 取消跳轉，所以改成按鈕＋自己處理）
$("#modalAdoptBtn").addEventListener("click", () => {
	adoptPet.value = currentPetId;
	petModal.addEventListener("hidden.bs.modal", () => $("#adopt").scrollIntoView(), { once: true });
	bootstrap.Modal.getInstance(petModal).hide();
});

// --- 視差：依捲動位置更新 --py 變數，CSS 的 translate 再用它位移 ---
function initParallax() {
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	const heroBlocks = $$(".pp-block[data-speed]");
	const floatEls = $$(".pp-float img[data-range]");
	const farm = $("#farm");
	const farmLayers = $$("#farm [data-speed]");
	let ticking = false;

	function updateParallax() {
		const y = window.scrollY;
		// Hero 色塊：捲多少就乘上自己的速度
		heroBlocks.forEach((el) => el.style.setProperty("--py", y * el.dataset.speed + "px"));
		// 漂浮裝飾：用「整頁捲動進度 0~1」換算成位移，才不會飄出畫面
		const max = document.documentElement.scrollHeight - window.innerHeight;
		const progress = max > 0 ? y / max : 0;
		floatEls.forEach((el) => el.style.setProperty("--py", (progress - 0.5) * el.dataset.range + "px"));
		// 動物莊園：算出場景離視窗中心多遠（c），遠的圖層動得慢、近的動得快
		const box = farm.getBoundingClientRect();
		const c = Math.max(-520, Math.min(520, box.top + box.height / 2 - window.innerHeight / 2));
		farmLayers.forEach((el) => el.style.setProperty("--py", -(1 - el.dataset.speed) * c * 0.22 + "px"));
		ticking = false;
	}

	window.addEventListener(
		"scroll",
		() => {
			if (!ticking) {
				requestAnimationFrame(updateParallax); // 每個畫面只更新一次，避免卡頓
				ticking = true;
			}
		},
		{ passive: true }
	);
	updateParallax();
}

// --- 莊園動物跟著滑鼠：整群一起左右移動，越後面的越慢追上，看起來像排隊跟著走 ---
function initFarmFollow() {
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	const farm = $("#farm");
	const pets = [...$$(".pp-farm-pet")];
	const cur = pets.map(() => 0); // 每隻目前的位移（單位 u）
	let target = 0; // 整群的目標位移
	let running = false;

	function step() {
		let moving = false;
		pets.forEach((el, i) => {
			cur[i] += (target - cur[i]) * Math.max(0.05, 0.16 - i * 0.02); // 每隻追的速度不同
			if (Math.abs(target - cur[i]) > 0.02) moving = true;
			el.style.setProperty("--fx", cur[i].toFixed(2));
		});
		running = moving;
		if (moving) requestAnimationFrame(step);
	}
	function go() {
		if (!running) {
			running = true;
			requestAnimationFrame(step);
		}
	}

	farm.addEventListener("pointermove", (e) => {
		const box = farm.getBoundingClientRect();
		const f = (e.clientX - box.left) / box.width; // 滑鼠在場景裡的位置 0~1
		target = -50 + f * 83; // 限制範圍，整群不會跑出畫面（寵物最左 50u、最右 127u）
		go();
	});
	farm.addEventListener("pointerleave", () => {
		target = 0; // 滑鼠離開，回到原位
		go();
	});
}

// --- 點莊園裡的動物：頭上跳出名字，2 秒後自動消失，再點一次也會收起來 ---
function initFarmNames() {
	let timer;
	$("#farmPets").addEventListener("click", (e) => {
		const pet = e.target.closest(".pp-farm-pet");
		if (!pet) return;
		const willShow = !pet.classList.contains("is-named");
		$$(".pp-farm-pet.is-named").forEach((el) => el.classList.remove("is-named")); // 同時只顯示一個
		clearTimeout(timer);
		if (willShow) {
			pet.classList.add("is-named");
			timer = setTimeout(() => pet.classList.remove("is-named"), 2000);
		}
	});
}

/* ===== 5. 初始化 ===== */
renderHeroPets();
renderTabs();
renderCards();
renderCarousel();
renderAdoptOptions();
renderFarm();
initParallax();
initFarmFollow();
initFarmNames();
