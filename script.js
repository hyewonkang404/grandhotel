// ==========================================
// 1. 모바일 최적화 및 보더리스 디자인 CSS 주입
// ==========================================
const modalStyles = `


/* [기존 강력 삭제] 범례 영역 제거 */
.legend, .legend-container, .room-legend, .room-types, [class*="legend"] {
    display: none !important;
    visibility: hidden !important;
    height: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
    overflow: hidden !important;
}

/* 층 선택 버튼 가로 스크롤 */
#floor-nav {
    display: flex !important;
    gap: 8px;
    overflow-x: auto;
    white-space: nowrap;
    padding: 10px 5px;
    -webkit-overflow-scrolling: touch;
}
#floor-nav::-webkit-scrollbar { display: none; }
.nav-btn { flex: 0 0 auto; padding: 8px 10px; font-size: 14px; }

/* 도면 영역 가로 스크롤 */
.floor-section {
    width: 100%;
    overflow-x: auto; 
    -webkit-overflow-scrolling: touch;
    padding-bottom: 15px;
    margin-bottom: 25px;
}
.architect-grid {
    min-width: 900px;
    margin: 0 auto;
}

/* 모달 기본 스타일 */
.custom-modal-overlay {
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center;
    z-index: 9999; opacity: 0; pointer-events: none; transition: opacity 0.3s ease;
}
.custom-modal-overlay.active { opacity: 1; pointer-events: auto; }
.custom-modal {
    background: #fff; padding: 30px; border-radius: 20px; width: 440px; max-width: 90%;
    box-shadow: 0 20px 40px rgba(0,0,0,0.4); position: relative; font-family: 'Noto Sans KR', sans-serif;
    transform: translateY(-20px); transition: transform 0.3s ease;
    overflow: hidden;
}
.custom-modal-overlay.active .custom-modal { transform: translateY(0); }
.custom-modal-close {
    position: absolute; top: 15px; right: 20px; background: rgba(255,255,255,0.8); 
    border: none; font-size: 24px; cursor: pointer; color: #333; z-index: 100;
    width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
}

.custom-modal-title { font-size: 20px; font-weight: 700; margin-bottom: 15px; color: #1e293b; border-bottom: 1px solid #f1f5f9; padding-bottom: 10px;}
.custom-modal-body p { margin: 12px 0; color: #475569; font-size: 15px; line-height: 1.5; }
.custom-modal-body strong { color: #0f172a; display: inline-block; width: 80px; vertical-align: top; }
#md-room-notes { color: #2563eb; font-weight: 500; } /* 특이사항 강조 색상 */

/* 사진 영역 - 보더리스 꽉 찬 스타일 */
.custom-modal-slider-wrapper {
    position: relative; 
    width: calc(100% + 60px); 
    left: -30px; 
    height: 250px; 
    margin-top: 20px;
    background: transparent;
}
.custom-modal-img { 
    width: 100%; 
    height: 100%; 
    object-fit: cover; 
    border: none !important; 
    background: transparent !important; 
}

/* 슬라이더 버튼 스타일 */
.custom-slider-btn {
    position: absolute; top: 50%; transform: translateY(-50%);
    background: rgba(255,255,255,0.4); color: #000; border: none; 
    width: 36px; height: 36px; border-radius: 50%; cursor: pointer; 
    display: none; font-size: 18px; z-index: 10; transition: background 0.2s;
}
.custom-slider-btn:hover { background: rgba(255,255,255,0.9); }
#md-prev-btn { left: 40px; }
#md-next-btn { right: 40px; }
#md-page-indicator {
    position: absolute; bottom: 15px; left: 50%; transform: translateX(-50%);
    background: rgba(0,0,0,0.5); color: white; padding: 3px 12px; border-radius: 20px;
    font-size: 11px; display: none; z-index: 10;
}

/* 📱 모바일 환경 특화 스타일 */
@media (max-width: 480px) {
    .custom-modal { padding: 25px 20px; }
    .custom-modal-slider-wrapper {
        width: calc(100% + 40px);
        left: -20px;
        height: 200px;
    }
    .custom-modal-title { font-size: 18px; }
    .custom-modal-body p { font-size: 14px; }
    .custom-modal-body strong { width: 70px; }
    #md-prev-btn { left: 25px; }
    #md-next-btn { right: 25px; }
}
`;
const styleSheet = document.createElement("style");
styleSheet.innerText = modalStyles;
document.head.appendChild(styleSheet);

// [범례 삭제 실행]
function removeLegacyLegend() {
    const targets = document.querySelectorAll('.legend, .legend-container, .room-legend, .room-types, [class*="legend"]');
    targets.forEach(el => el.remove());
}
removeLegacyLegend();
document.addEventListener('DOMContentLoaded', removeLegacyLegend);

// ==========================================
// 2. 호텔 층별 아키텍처 데이터베이스
// ==========================================
const hotelFloors = [
    { floor: "6F", topRooms: ["679|es", "680|ftw", "681|ftw", "682|ftw", "683|ftw", "685|ftw", "686|ftw", "687|ftw", "688|ftw", "689|ftw", "690|ftw"], bottomRooms: ["677|od", "676|od", "674|od", "673|od", "672|od", "671|ks", "692|dtw", "691|dtw"], hasWing: true, wingData: [{ left: "620|ddb", right: "610|ddb" }, { left: "619|ddb", right: "611|ddb" }, { left: "618|gdb", right: "612|gdb" }, { left: "617|ddb", right: "613|ddb" }, { left: "616|gdb", right: "615|gdb" }] },
    { floor: "7F", topRooms: ["779|es", "780|ddb", "781|ddb", "782|ddb", "783|ddb", "785|ddb", "786|ddb", "787|ddb", "788|ddb", "789|ddb", "790|ddb"], bottomRooms: ["777|ddb", "776|ddb", "775|ddb", "773|ddb", "772|ddb", "771|ddb", "792|ddb", "791|ddb"], hasWing: true, wingData: [{ left: "718|ddb", right: "710|ddb" }, { left: "717|ddb", right: "711|ddb" }, { left: "716|gdb", right: "712|gdb" }, { left: "715|ddb", right: "713|ddb" }] },
    { floor: "8F", topRooms: ["879|es", "880|ddb", "881|ftw", "882|ftw", "883|ddb", "885|ftw", "886|ftw", "887|ftw", "888|ftw", "889|ftw", "890|ftw"], bottomRooms: ["877|dtw", "876|dtw", "875|dtw", "873|dtw", "872|dtw", "871|dtw", "892|dtw", "891|dtw"], hasWing: false },
    { floor: "9F", topRooms: ["979|es", "980|ftw", "981|ftw", "982|ftw", "983|ftw", "985|ftw", "986|ftw", "987|ftw", "988|ftw", "989|ftw", "990|ftw"], bottomRooms: ["977|dtw", "976|dtw", "975|dtw", "973|dtw", "972|dtw", "971|dtw", "992|dtw", "991|dtw"], hasWing: false },
    { floor: "10F", topRooms: ["1079|es", "1080|ftw", "1081|ftw", "1082|ftw", "1083|ftw", "1085|ftw", "1086|ftw", "1087|ftw", "1088|ftw", "1089|ftw", "1090|ftw"], bottomRooms: ["1077|dtw", "1076|dtw", "1075|dtw", "1073|dtw", "1072|dtw", "1071|dtw", "1092|dtw", "1091|dtw"], hasWing: false },
    { floor: "11F", topRooms: ["1179|es", "1180|ftw", "1181|ftw", "1182|ftw", "1183|ftw", "1185|ftw", "1186|ftw", "1187|ftw", "1188|ftw", "1189|ftw", "1190|ftw"], bottomRooms: ["1177|dtw", "1176|dtw", "1175|dtw", "1173|dtw", "1172|dtw", "1171|dtw", "1192|dtw", "1191|dtw"], hasWing: false },
    { floor: "12F", topRooms: ["1279|prs", "1280|ged", "1281|ged", "1282|ged", "1283|ged", "1285|ged", "1286|ged", "1287|ged", "1288|ged", "1289|ged", "1290|ged"], bottomRooms: ["1277|get", "1276|get", "1275|get", "1273|ght", "1272|ght", "1271|ght", "1292|get", "1291|get"], hasWing: false }
];

// ==========================================
// 💡 [핵심] 자바스크립트 내에서 특이사항을 관리하는 함수
// ==========================================
function getRoomNotes(roomNum, typeCode) {
    // 1. 특정 호실 전용 개별 특이사항 설정 (필요할 때 아래 예시처럼 마음껏 추가/수정 하세요!)
    const customOverrides = {
        "620": "특이사항\n안녕", 
        "777": "",
        "671": "전기 자주 나감?",
        "877": "객실도어 뻑뻑함",
        "1279": "대통령실"
    };

    // 만약 위에 개별 지정된 호실이라면 바로 그 메시지를 반환
    if (customOverrides[roomNum]) {
        return customOverrides[roomNum];
    }

    // 2. 기본 규칙에 따른 자동 특이사항 생성 문구
    const maruList = ["688", "971", "990", "1085", "1079", "1179", "1279"];
    const bidetList = ["612", "617", "711", "713", "715", "716", "717", "718", "790", "1191", "1192"];
    
    let notes = maruList.includes(roomNum) ? [] : [];
    
    /*if (bidetList.includes(roomNum)) {
        notes.push("비데 설치");
    } else if (roomNum === "1279") {
        notes.push("비데 2개 설치");
    } else if (roomNum.startsWith("12")) {
        notes.push("12층 전실 비데 설치");
    } else if (typeCode.toLowerCase() === "es") {
        notes.push("비데 설치 (침실만)");
    }*/
    
    return notes.length > 0 ? notes.join(" / ") : "특이사항 없음";
}

// ==========================================
// 3. 모달 레이아웃 생성 및 이벤트 바인딩
// ==========================================
const navContainer = document.getElementById('floor-nav');
const mapContainer = document.getElementById('hotel-map-container');

let currentOpenedRoomNum = null;
let currentOpenedRoomType = null;
let currentRoomImages = [];
let currentImgIndex = 0;

const overlay = document.createElement('div');
overlay.className = 'custom-modal-overlay';
overlay.innerHTML = `
    <div class="custom-modal">
        <button class="custom-modal-close">&times;</button>
        <div class="custom-modal-title">객실 상세 정보</div>
        <div class="custom-modal-body">
            <p><strong>객실 번호</strong> : <span id="md-room-num"></span>호</p>
            <p><strong>객실 타입</strong> : <span id="md-room-type"></span></p>
            <p><strong>특이 사항</strong> : <span id="md-room-notes"></span></p>
            <div class="custom-modal-slider-wrapper">
                <img id="md-room-img" class="custom-modal-img" src="" alt="객실 사진">
                <button id="md-prev-btn" class="custom-slider-btn">&lt;</button>
                <button id="md-next-btn" class="custom-slider-btn">&gt;</button>
                <div id="md-page-indicator">1 / 1</div>
            </div>
        </div>
    </div>
`;
document.body.appendChild(overlay);

overlay.querySelector('.custom-modal-close').onclick = () => overlay.classList.remove('active');
overlay.onclick = (e) => { if(e.target === overlay) overlay.classList.remove('active'); };

document.getElementById('md-prev-btn').onclick = () => { currentImgIndex = (currentImgIndex - 1 + currentRoomImages.length) % currentRoomImages.length; updateSlider(); };
document.getElementById('md-next-btn').onclick = () => { currentImgIndex = (currentImgIndex + 1) % currentRoomImages.length; updateSlider(); };

function updateSlider() {
    const imgEl = document.getElementById('md-room-img');
    const prevBtn = document.getElementById('md-prev-btn');
    const nextBtn = document.getElementById('md-next-btn');
    const indicator = document.getElementById('md-page-indicator');

    if (currentRoomImages.length === 0) {
        const displayType = currentOpenedRoomType ? currentOpenedRoomType.toUpperCase() : '';
        imgEl.src = `data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='440' height='220'%3E%3Crect width='100%25' height='100%25' fill='%23f8fafc'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='14' fill='%2394a3b8' text-anchor='middle' dy='.3em'%3ERoom ${currentOpenedRoomNum} [${displayType}]%3C/text%3E%3Ctext x='50%25' y='63%25' font-family='sans-serif' font-size='11' fill='%23cbd5e1' text-anchor='middle'%3E(%EB%93%B1%EB%A1%9D%EB%90%9C %EC%82%AC%EC%A7%84 %EC%97%86%EC%9D%8C)%3C/text%3E%3C/svg%3E`;
        prevBtn.style.display = 'none'; nextBtn.style.display = 'none'; indicator.style.display = 'none';
    } else {
        imgEl.src = currentRoomImages[currentImgIndex];
        if (currentRoomImages.length > 1) {
            prevBtn.style.display = 'flex'; nextBtn.style.display = 'flex'; indicator.style.display = 'block';
            indicator.innerText = `${currentImgIndex + 1} / ${currentRoomImages.length}`;
        } else {
            prevBtn.style.display = 'none'; nextBtn.style.display = 'none'; indicator.style.display = 'none';
        }
    }
}

function openRoomModal(roomNum, typeCode) {
    // 1. 기존에 선택되어 있던 객실의 효과 제거
    document.querySelectorAll('.cell.room.selected').forEach(el => el.classList.remove('selected'));

    // 2. 현재 클릭한 객실(이벤트 타겟)에 'selected' 클래스 추가
    // 클릭된 셀을 찾기 위해 이벤트를 넘겨받거나 DOM을 찾습니다
    event.currentTarget.classList.add('selected');
    currentOpenedRoomNum = roomNum; currentOpenedRoomType = typeCode;
    const typeMapping = { dtw: "디럭스 트윈 (Deluxe Twin)", ftw: "패밀리 트윈 (Family Twin)", ddb: "디럭스 더블 (Deluxe Double)", gdb: "그랜드 더블 (Grand Double)", od: "온돌 (Ondol)", ks: "코리안 스위트 (Korean Suite)", ged: "이그제큐티브 더블 (Executive Double)", get: "이그제큐티브 트윈 (Executive Twin)", ght: "헐리우드 트윈 (Hollywood Twin)", es: "이그제큐티브 스위트 (Executive Suite)", prs: "프레지던셜 스위트 (Presidential Suite)" };
    
    document.getElementById('md-room-num').innerText = roomNum;
    document.getElementById('md-room-type').innerText = typeMapping[typeCode.toLowerCase()] || typeCode.toUpperCase();
    
    // JS 데이터베이스 기반으로 특이사항 노출
    document.getElementById('md-room-notes').innerText = getRoomNotes(roomNum, typeCode);

    currentRoomImages = []; currentImgIndex = 0;
    function testImg(src, cb) { const img = new Image(); img.onload = () => cb(true); img.onerror = () => cb(false); img.src = src; }
    function loadSeq(pref, cb) {
        let i = 1; let found = [];
        function next() {
            if (i > 10) { cb(found); return; }
            const s = `images/${pref}_${i}.jpg`;
            testImg(s, (ex) => { if(ex){ found.push(s); i++; next(); } else { cb(found); } });
        }
        next();
    }
    loadSeq(roomNum, (r1) => {
        if(r1.length > 0){ currentRoomImages = r1; finalize(); }
        else {
            testImg(`images/${roomNum}.jpg`, (ex2) => {
                if(ex2){ currentRoomImages = [`images/${roomNum}.jpg`]; finalize(); }
                else {
                    loadSeq(typeCode.toLowerCase(), (r3) => {
                        if(r3.length > 0){ currentRoomImages = r3; }
                        else {
                            const s4 = `images/${typeCode.toLowerCase()}.jpg`;
                            testImg(s4, (ex4) => { if(ex4) currentRoomImages = [s4]; finalize(); });
                            return;
                        }
                        finalize();
                    });
                }
            });
        }
    });
    function finalize() { updateSlider(); overlay.classList.add('active'); }
}

// ==========================================
// 4. 컴포넌트 생성 및 배치안내도 렌더링
// ==========================================
function createRoomCell(roomData, gridColumn, gridRow) {
    const cell = document.createElement('div');
    cell.className = 'cell room';
    if(gridColumn) cell.style.gridColumn = gridColumn;
    if(gridRow) cell.style.gridRow = gridRow;
    const [num, type] = roomData.split('|');
    cell.classList.add(type);
    cell.innerHTML = `<div class="r-num">${num}</div><div class="r-type">${type.toUpperCase()}</div>`;
    cell.onclick = () => openRoomModal(num, type);
    return cell;
}

function createFacilityCell(text, gridColumn, gridRow) {
    const cell = document.createElement('div');
    cell.className = 'cell facility';
    cell.innerText = text;
    if(gridColumn) cell.style.gridColumn = gridColumn;
    if(gridRow) cell.style.gridRow = gridRow;
    return cell;
}

function createVoidCell(gridColumn, gridRow) {
    const cell = document.createElement('div');
    cell.className = 'cell void';
    cell.style.gridColumn = gridColumn;
    cell.style.gridRow = gridRow;
    return cell;
}

hotelFloors.forEach((data, index) => {
    const floorId = `floor-sec-${data.floor}`;
    const btn = document.createElement('button');
    btn.className = 'nav-btn';
    if(index === 0) btn.classList.add('active'); 
    btn.innerText = data.floor;
    btn.onclick = () => {
        document.querySelectorAll('.floor-section').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.getElementById(floorId).classList.add('active');
        btn.classList.add('active');
    };
    navContainer.appendChild(btn);

    const section = document.createElement('div');
    section.id = floorId;
    section.className = 'floor-section';
    if(index === 0) section.classList.add('active');
    const title = document.createElement('div');
    title.className = 'floor-title';
    title.innerText = `${data.floor} 객실 배치도`;
    section.appendChild(title);
    const grid = document.createElement('div');
    grid.className = 'architect-grid';
    const totalRows = data.hasWing && data.wingData ? 4 + data.wingData.length : 4;
    data.topRooms.forEach((room, colIdx) => { grid.appendChild(createRoomCell(room, `${colIdx + 1}`, '1')); });
    grid.appendChild(createFacilityCell('← 비상계단+린넨실', '1 / 2', '2'));
    grid.appendChild(createFacilityCell('복 도', '2 / 11', '2'));
    grid.appendChild(createFacilityCell('배연창 →', '11 / 12', '2'));
    for(let i=0; i<5; i++) { grid.appendChild(createRoomCell(data.bottomRooms[i], `${i + 1}`, '3')); }
    grid.appendChild(createRoomCell(data.bottomRooms[5], '6', '3'));
    grid.appendChild(createFacilityCell('EPS', '8', '3'));
    grid.appendChild(createFacilityCell('비상문', '9', '3'));
    grid.appendChild(createRoomCell(data.bottomRooms[6], '10', '3'));
    grid.appendChild(createRoomCell(data.bottomRooms[7], '11', '3'));
    grid.appendChild(createVoidCell('1 / 6', '4')); 
    grid.appendChild(createFacilityCell('로비', '6', '4')); 
    grid.appendChild(createFacilityCell('EV1/EV2 화물/EV', '8 / 9', '4')); 
    grid.appendChild(createFacilityCell('비상계단', '10 / 12', '4')); 
    grid.appendChild(createFacilityCell('복도', '7', `3 / ${totalRows + 1}`));
    if(data.hasWing && data.wingData) {
        data.wingData.forEach((wing, wingIdx) => {
            const currentRow = 5 + wingIdx;
            grid.appendChild(createVoidCell('1 / 6', `${currentRow}`));
            grid.appendChild(createRoomCell(wing.left, '6', `${currentRow}`));
            grid.appendChild(createRoomCell(wing.right, '8', `${currentRow}`));
            grid.appendChild(createVoidCell('9 / 12', `${currentRow}`));
        });
    }
    section.appendChild(grid);
    mapContainer.appendChild(section);
});