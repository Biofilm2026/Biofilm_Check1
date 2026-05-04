// ==========================================
// ส่วนที่ 1: ระบบจัดการภาษา (Multi-language)
// ==========================================

const translations = {
    "th": {
        subTitle: "แผ่นฟิล์มไคโตซานผสมสารสกัดแอนโทไซยานินจากข้าวเหนียวดำเพื่อการตรวจสอบระดับความเน่าเสียและคุณค่าทางโภชนาการของอาหารทะเล",
        btnUpload: "อัปโหลดรูป", btnAbout: "เกี่ยวกับ", titleUpload: "ตรวจสอบความสด", btnUploadAction: "อัปโหลดรูปภาพ",
        resHeader: "ผลลัพธ์", resRgb: "ค่าสี RGB:", resFresh: "ระดับความสด:", resPh: "ค่า pH:", resNutri: "คุณค่าทางโภชนาการ:",
        titleAbout: "ข้อมูลเกี่ยวกับโครงงาน", btnBack: "กลับหน้าหลัก",
        aboutItems: [
            {h: "โครงงานนี้คืออะไร", p: "Biofilm Check คือโครงงานนวัตกรรมแผ่นฟิล์มอัจฉริยะที่พัฒนาจากไคโตซานและสารสกัดแอนโทไซยานินจากข้าวเหนียวดำ เพื่อใช้ตรวจสอบความสดและคุณค่าทางโภชนาการของอาหารทะเลแบบเรียลไทม์"},
            {h: "ปัญหาที่ต้องการแก้ไข", p: "เพื่อลดความเสี่ยงด้านสุขภาพจากการบริโภคอาหารที่ไม่สด และแก้ปัญหาความไม่แม่นยำในการประเมินคุณภาพอาหารด้วยสายตาหรือกลิ่น"},
            {h: "วิธีการทำงาน", p: "1. ติดฟิล์มกับอาหาร 2. ฟิล์มเปลี่ยนสีตามค่า pH 3. ถ่ายภาพผ่านแอป 4. ระบบวิเคราะห์ผลทันที"},
            {h: "สิ่งที่ตรวจวัดได้", p: "• ระดับความสด • แนวโน้มคุณค่าโภชนาการ • การเปลี่ยนแปลงค่า pH จากสารเอมีน"},
            {h: "จุดเด่น", p: "ปลอดภัย ย่อยสลายได้ ตรวจสอบได้แบบเรียลไทม์ และไม่ต้องใช้เครื่องมือเฉพาะทาง"},
            {h: "กลุ่มเป้าหมาย", p: "ผู้บริโภคทั่วไป ร้านอาหาร และผู้ประกอบการอาหารทะเล"},
            {h: "การพัฒนาต่อยอด", p: "พัฒนาเป็นฉลากอัจฉริยะ (Smart Label) สำหรับบรรจุภัณฑ์และขยายผลไปยังอาหารประเภทอื่น"},
            {h: "Try It Now", p: "ทดลองใช้งานเว็บแอปเพื่อสัมผัสการตรวจสอบความสดรูปแบบใหม่ได้แล้ววันนี้"}
        ],
        freshLevels: ["สดมาก", "สด", "เริ่มเสื่อมสภาพ", "เสื่อมสภาพ", "เริ่มเน่าเสีย", "เน่าเสีย", "เน่าเสียมาก"]
    },
    "zh": {
        subTitle: "含有黑糯米花青素提取物的壳聚糖薄膜，用于监测海鲜的腐败程度和营养价值",
        btnUpload: "上传图片", btnAbout: "关于项目", titleUpload: "新鲜度检查", btnUploadAction: "选择照片",
        resHeader: "分析结果", resRgb: "RGB颜色值:", resFresh: "新鲜度等级:", resPh: "pH值:", resNutri: "剩余营养价值:",
        titleAbout: "项目信息", btnBack: "返回首页",
        aboutItems: [
            {h: "项目介绍", p: "Biofilm Check 是一款智能薄膜创新项目，利用壳聚糖和黑糯米提取物实时分析海鲜质量。"},
            {h: "解决的问题", p: "解决消费者仅凭肉眼或气味判断新鲜度不准确的问题，降低健康风险。"},
            {h: "工作原理", p: "1. 贴上薄膜 2. 颜色随pH值变化 3. 拍照分析 4. 显示结果"},
            {h: "监测指标", p: "• 新鲜度等级 • 营养趋势 • 胺类物质引起的pH变化"},
            {h: "项目亮点", p: "天然安全、可生物降解、实时监测、无需专业设备。"},
            {h: "目标群体", p: "普通消费者、餐厅及海鲜供应商。"},
            {h: "未来展望", p: "开发用于包装的智能标签，并扩展到其他食品类别。"},
            {h: "立即体验", p: "立即尝试我们的网络应用，开启全新的新鲜度检测体验！"}
        ],
        freshLevels: ["非常新鲜", "新鲜", "开始变质", "变质", "开始腐烂", "腐烂", "严重腐烂"]
    },
    "en-us": {
        subTitle: "Chitosan film mixed with black rice anthocyanin extract for monitoring spoilage levels and nutritional value of seafood.",
        btnUpload: "Upload Image", btnAbout: "About Project", titleUpload: "Freshness Check", btnUploadAction: "Upload Photo",
        resHeader: "Results", resRgb: "RGB Value:", resFresh: "Freshness Level:", resPh: "pH Value:", resNutri: "Nutritional Value:",
        titleAbout: "Project Information", btnBack: "Back to Home",
        aboutItems: [
            {h: "What is this project?", p: "Biofilm Check is an innovative smart film developed from chitosan and black rice extract to monitor seafood freshness in real-time."},
            {h: "Problem Statement", p: "Reducing health risks from consuming spoiled food and solving the inaccuracy of sensory evaluation."},
            {h: "How it works", p: "1. Apply film to food 2. Color changes with pH 3. Take photo 4. Instant analysis"},
            {h: "Measurable Data", p: "• Freshness Level • Nutritional Trends • pH changes from amines"},
            {h: "Highlights", p: "Safe, biodegradable, real-time monitoring, and no specialized tools needed."},
            {h: "Target Group", p: "General consumers, restaurants, and seafood businesses."},
            {h: "Future Development", p: "Smart Labels for packaging and expansion to other food types."},
            {h: "Try It Now", p: "Experience a new way of checking freshness today!"}
        ],
        freshLevels: ["Very Fresh", "Fresh", "Starting to Spoil", "Spoiled", "Starting to Rot", "Rotten", "Severely Rotten"]
    },
    "en-uk": {
        subTitle: "Chitosan film mixed with black rice anthocyanin extract for monitoring spoilage levels and nutritional value of seafood.",
        btnUpload: "Upload Image", btnAbout: "About Project", titleUpload: "Freshness Check", btnUploadAction: "Upload Photo",
        resHeader: "Results", resRgb: "RGB Value:", resFresh: "Freshness Level:", resPh: "pH Value:", resNutri: "Nutritional Value:",
        titleAbout: "Project Information", btnBack: "Back to Home",
        aboutItems: [
            {h: "What is this project?", p: "Biofilm Check is an innovative smart film developed from chitosan and black rice extract to monitor seafood freshness in real-time."},
            {h: "Problem Statement", p: "Reducing health risks from consuming off-food and solving the inaccuracy of sensory evaluation."},
            {h: "How it works", p: "1. Apply film to food 2. Colour changes with pH 3. Take photo 4. Instant analysis"},
            {h: "Measurable Data", p: "• Freshness Level • Nutritional Trends • pH changes from amines"},
            {h: "Highlights", p: "Safe, biodegradable, real-time monitoring, and no specialised tools needed."},
            {h: "Target Group", p: "General consumers, restaurants, and seafood businesses."},
            {h: "Future Development", p: "Smart Labels for packaging and expansion to other food types."},
            {h: "Try It Now", p: "Experience a new way of checking freshness today!"}
        ],
        freshLevels: ["Very Fresh", "Fresh", "Starting to Spoil", "Spoiled", "Starting to Rot", "Rotten", "Severely Rotten"]
    },
    "ja": {
        subTitle: "黒米アントシアニン抽出物を配合したキトサンフィルムによる海鮮物の鮮度と栄養価のモニタリング",
        btnUpload: "画像をアップロード", btnAbout: "プロジェクトについて", titleUpload: "鮮度チェック", btnUploadAction: "写真をアップロード",
        resHeader: "分析結果", resRgb: "RGB値:", resFresh: "鮮度レベル:", resPh: "pH値:", resNutri: "栄養残存率:",
        titleAbout: "プロジェクト情報", btnBack: "ホームに戻る",
        aboutItems: [
            {h: "このプロジェクトは何ですか？", p: "Biofilm Checkは、キトサンと黒米抽出物から開発された、海鮮の鮮度をリアルタイムで監視する革新的なスマートフィルムです。"},
            {h: "解決したい課題", p: "不鮮明な鮮度判断による健康リスクを軽減し、目視や臭いによる不正確な評価を解決します。"},
            {h: "仕組み", p: "1. フィルムを貼る 2. pHで色が変化 3. アプリで撮影 4. 即時分析"},
            {h: "測定可能なもの", p: "• 鮮度レベル • 栄養トレンド • アミンによるpH変化"},
            {h: "プロジェクトの強み", p: "安全・生分解性・リアルタイム・専用機器不要。"},
            {h: "ターゲット", p: "一般消費者、飲食店、海鮮業者。"},
            {h: "今後の展望", p: "包装用スマートラベルの開発や、他の食品への応用。"},
            {h: "今すぐ試す", p: "新しい鮮度チェック体験を今すぐ始めましょう！"}
        ],
        freshLevels: ["極めて新鮮", "新鮮", "鮮度低下", "変質", "腐敗開始", "腐敗", "著しい腐敗"]
    },
    "ko": {
        subTitle: "해산물의 부패 수준 및 영양가 모니터링을 위한 흑미 안토시아닌 추출물 함유 키토산 필름",
        btnUpload: "이미지 업로드", btnAbout: "프로젝트 정보", titleUpload: "신선도 확인", btnUploadAction: "사진 업로드",
        resHeader: "분석 결과", resRgb: "RGB 값:", resFresh: "신선도 단계:", resPh: "pH 값:", resNutri: "영양가 잔존율:",
        titleAbout: "프로젝트 상세 정보", btnBack: "홈으로",
        aboutItems: [
            {h: "프로젝트 소개", p: "Biofilm Check는 키토산과 흑미 추출물로 만든 스마트 필름으로 해산물의 신선도를 실시간으로 측정합니다."},
            {h: "해결하고자 하는 문제", p: "부적절한 신선도 판단으로 인한 건강 위험을 줄이고, 감각에 의존한 부정확한 평가를 개선합니다."},
            {h: "작동 원리", p: "1. 필름 부착 2. pH에 따른 색상 변화 3. 사진 촬영 4. 즉석 분석"},
            {h: "측정 항목", p: "• 신선도 단계 • 영양 상태 변화 • 아민에 의한 pH 변화"},
            {h: "주요 특징", p: "안전함, 생분해성, 실시간 확인, 특수 장비 불필요."},
            {h: "대상", p: "일반 소비자, 음식점 및 해산물 유통업체."},
            {h: "향후 계획", p: "패키징용 스마트 라벨 개발 및 타 식품군 확대 적용."},
            {h: "지금 체험하기", p: "새로운 신선도 확인 방식을 지금 바로 경험해 보세요!"}
        ],
        freshLevels: ["매우 신선", "신선", "신선도 저하", "부패 진행", "부패 시작", "부패", "심각한 부패"]
    },
    "fr": {
        subTitle: "Film de chitosane à l'extrait d'anthocyane de riz noir pour le contrôle de la fraîcheur et de la valeur nutritionnelle des fruits de mer.",
        btnUpload: "Charger l'image", btnAbout: "À propos", titleUpload: "Vérifier la fraîcheur", btnUploadAction: "Téléverser",
        resHeader: "Résultat", resRgb: "Valeur RGB:", resFresh: "Niveau de fraîcheur:", resPh: "Valeur pH:", resNutri: "Valeur nutritionnelle:",
        titleAbout: "Informations sur le projet", btnBack: "Retour",
        aboutItems: [
            {h: "C'est quoi ce projet ?", p: "Biofilm Check est un film intelligent innovant à base de chitosane pour surveiller la fraîcheur en temps réel."},
            {h: "Problème résolu", p: "Réduire les risques pour la santé et éviter les erreurs d'évaluation sensorielle des aliments."},
            {h: "Comment ça marche", p: "1. Appliquer le film 2. Changement de couleur 3. Photo 4. Analyse"},
            {h: "Mesures", p: "• Fraîcheur • Valeur nutritionnelle • Variations de pH"},
            {h: "Points forts", p: "Naturel, biodégradable, temps réel, sans outils spéciaux."},
            {h: "Cible", p: "Consommateurs, restaurants et professionnels de la mer."},
            {h: "Évolution", p: "Étiquettes intelligentes pour emballages et autres types d'aliments."},
            {h: "Essayer maintenant", p: "Testez notre application dès aujourd'hui !"}
        ],
        freshLevels: ["Très frais", "Frais", "Début de dégradation", "Altéré", "Début de putréfaction", "Putréfié", "Très putréfié"]
    },
    "de": {
        subTitle: "Chitosan-Film mit Schwarzreis-Anthocyan-Extrakt zur Überwachung der Frische und des Nährwerts von Meeresfrüchten.",
        btnUpload: "Bild hochladen", btnAbout: "Über das Projekt", titleUpload: "Frische-Check", btnUploadAction: "Foto hochladen",
        resHeader: "Ergebnis", resRgb: "RGB-Wert:", resFresh: "Frischegrad:", resPh: "pH-Wert:", resNutri: "Nährwert:",
        titleAbout: "Projektinformationen", btnBack: "Zurück",
        aboutItems: [
            {h: "Was ist dieses Projekt?", p: "Biofilm Check ist ein intelligenter Film aus Chitosan zur Echtzeit-Überwachung der Frische von Meeresfrüchten."},
            {h: "Problemstellung", p: "Vermeidung von Gesundheitsrisiken durch ungenaue Frischebewertung."},
            {h: "Funktionsweise", p: "1. Film anbringen 2. Farbumschlag bei pH-Änderung 3. Foto machen 4. Analyse"},
            {h: "Messwerte", p: "• Frischegrad • Nährwerttendenz • pH-Wert-Änderung"},
            {h: "Highlights", p: "Sicher, biologisch abbaubar, Echtzeit, keine Spezialgeräte nötig."},
            {h: "Zielgruppe", p: "Verbraucher, Restaurants und Fischereibetriebe."},
            {h: "Zukunft", p: "Smart Labels für Verpackungen und Anwendung auf andere Lebensmittel."},
            {h: "Jetzt ausprobieren", p: "Erleben Sie die neue Art der Frischeprüfung heute!"}
        ],
        freshLevels: ["Sehr frisch", "Frisch", "Leicht beeinträchtigt", "Verdorben", "Beginnende Fäulnis", "Faul", "Stark verfault"]
    },
    "es": {
        subTitle: "Película de quitosano con extracto de antocianina de arroz negro para monitorear la frescura y el valor nutricional del marisco.",
        btnUpload: "Subir imagen", btnAbout: "Sobre el proyecto", titleUpload: "Control de Frescura", btnUploadAction: "Subir foto",
        resHeader: "Resultado", resRgb: "Valor RGB:", resFresh: "Nivel de frescura:", resPh: "Valor pH:", resNutri: "Valor nutricional:",
        titleAbout: "Información del Proyecto", btnBack: "Inicio",
        aboutItems: [
            {h: "¿Qué es este proyecto?", p: "Biofilm Check es una película inteligente para monitorear la frescura del marisco en tiempo real."},
            {h: "Problema", p: "Reducir riesgos de salud por alimentos en mal estado y mejorar la precisión del control de calidad."},
            {h: "Cómo funciona", p: "1. Colocar película 2. Cambio de color 3. Foto 4. Análisis instantáneo"},
            {h: "Indicadores", p: "• Frescura • Nutrición • Cambios de pH por aminas"},
            {h: "Ventajas", p: "Seguro, biodegradable, tiempo real, fácil de usar."},
            {h: "Público", p: "Consumidores, restaurantes y empresas pesqueras."},
            {h: "Futuro", p: "Etiquetas inteligentes y uso en otros alimentos."},
            {h: "Pruébalo ahora", p: "¡Prueba nuestra app hoy mismo!"}
        ],
        freshLevels: ["Muy fresco", "Fresco", "Empieza a deteriorarse", "Deteriorado", "Inicio de putrefacción", "Podrido", "Muy podrido"]
    },
    "it": {
        subTitle: "Pellicola di chitosan con estratto di antocianina di riso nero per monitorare la freschezza e il valore nutrizionale del pesce.",
        btnUpload: "Carica immagine", btnAbout: "Info Progetto", titleUpload: "Check Freschezza", btnUploadAction: "Carica foto",
        resHeader: "Risultato", resRgb: "Valore RGB:", resFresh: "Grado di freschezza:", resPh: "Valore pH:", resNutri: "Valore nutrizionale:",
        titleAbout: "Informazioni sul Progetto", btnBack: "Home",
        aboutItems: [
            {h: "Cos'è questo progetto?", p: "Biofilm Check è una pellicola intelligente per monitorare la freschezza del pesce in tempo reale."},
            {h: "Problema", p: "Ridurre i rischi per la salute e la soggettività nella valutazione della freschezza."},
            {h: "Come funziona", p: "1. Applica pellicola 2. Cambio colore 3. Scatta foto 4. Analisi"},
            {h: "Cosa misura", p: "• Livello freschezza • Tendenza nutrizionale • Variazione pH"},
            {h: "Punti di forza", p: "Sicuro, biodegradabile, real-time, senza strumenti costosi."},
            {h: "Target", p: "Consumatori, ristoranti e aziende ittiche."},
            {h: "Sviluppo", p: "Smart Label per packaging e altri alimenti."},
            {h: "Prova ora", p: "Scopri oggi un nuovo modo per controllare la freschezza!"}
        ],
        freshLevels: ["Molto fresco", "Fresco", "Inizio deterioramento", "Deteriorato", "Inizio putrefazione", "Marcio", "Molto marcio"]
    },
    "no": {
        subTitle: "Kitosanfilm blandet med svart ris-antocyaninekstrakt for overvåking av ferskhet og næringsverdi i sjømat.",
        btnUpload: "Last opp bilde", btnAbout: "Om prosjektet", titleUpload: "Ferskhetskontroll", btnUploadAction: "Velg bilde",
        resHeader: "Resultat", resRgb: "RGB-verdi:", resFresh: "Ferskhetsnivå:", resPh: "pH-verdi:", resNutri: "Næringsverdi:",
        titleAbout: "Prosjektinformasjon", btnBack: "Hjem",
        aboutItems: [
            {h: "Hva er dette?", p: "Biofilm Check er en smart film som overvåker sjømatens ferskhet i sanntid."},
            {h: "Problem", p: "Unngå helserisiko ved usikker vurdering av matvarer."},
            {h: "Metode", p: "1. Fest film 2. Fargeendring 3. Ta bilde 4. Analyse"},
            {h: "Målinger", p: "• Ferskhet • Næringstrender • pH-endring"},
            {h: "Høydepunkter", p: "Miljøvennlig, sanntid, enkel i bruk."},
            {h: "Målgruppe", p: "Forbrukere og sjømatbransjen."},
            {h: "Fremtid", p: "Smarte etiketter for emballasje."},
            {h: "Prøv nå", p: "Test appen vår i dag!"}
        ],
        freshLevels: ["Veldig fersk", "Fersk", "Begynner å bli dårlig", "Dårlig", "Begynner å råtne", "Råtten", "Veldig råtten"]
    },
    "sv": {
        subTitle: "Kitosanfilm med svart risantocyaninextrakt för övervakning av färskhet och näringsvärde i sjömat.",
        btnUpload: "Ladda upp bild", btnAbout: "Om projektet", titleUpload: "Färskhetskoll", btnUploadAction: "Ladda bild",
        resHeader: "Resultat", resRgb: "RGB-värde:", resFresh: "Färskhetsnivå:", resPh: "pH-värde:", resNutri: "Näringsvärde:",
        titleAbout: "Projektinformation", btnBack: "Hem",
        aboutItems: [
            {h: "Vad är detta?", p: "Biofilm Check är en smart film som kollar sjömatens färskhet i realtid."},
            {h: "Problem", p: "Minskar hälsorisker genom säkrare bedömning av matkvalitet."},
            {h: "Hur det funkar", p: "1. Applicera film 2. Färgändring 3. Ta foto 4. Analys"},
            {h: "Mätning", p: "• Färskhet • Näringstrend • pH-förändring"},
            {h: "Fördelar", p: "Säker, biologiskt nedbrytbar, realtid."},
            {h: "Målgrupp", p: "Konsumenter och fiskhandlare."},
            {h: "Framtid", p: "Smart Labels för förpackningar."},
            {h: "Prova nu", p: "Testa vår app idag!"}
        ],
        freshLevels: ["Mycket färsk", "Färsk", "Börjar försämras", "Dålig", "Börjar ruttna", "Ruttet", "Mycket ruttet"]
    },
    "da": {
        subTitle: "Chitosanfilm med sort ris-anthocyaninekstrakt til overvågning af friskhed og næringsværdi i seafood.",
        btnUpload: "Upload billede", btnAbout: "Om projektet", titleUpload: "Friskhedstjek", btnUploadAction: "Vælg foto",
        resHeader: "Resultat", resRgb: "RGB-værdi:", resFresh: "Friskhedsniveau:", resPh: "pH-værdi:", resNutri: "Næringsværdi:",
        titleAbout: "Projektinformation", btnBack: "Hjem",
        aboutItems: [
            {h: "Hvad er dette?", p: "Biofilm Check er en smart film til realtidsovervågning af friskhed i seafood."},
            {h: "Problem", p: "Sikrer mod sundhedsrisici ved mad, der ikke længere er frisk."},
            {h: "Metode", p: "1. Sæt film på 2. Farveskift 3. Tag foto 4. Analyse"},
            {h: "Målinger", p: "• Friskhed • Næringsværdi • pH-ændringer"},
            {h: "Highlights", p: "Sikker, bionedbrydelig, realtid."},
            {h: "Målgruppe", p: "Forbrugere og restauranter."},
            {h: "Fremtid", p: "Smarte labels til emballage."},
            {h: "Prøv nu", p: "Prøv vores app i dag!"}
        ],
        freshLevels: ["Meget frisk", "Frisk", "Begyndende fordærv", "Fordærvet", "Begyndende forrådnelse", "Rådden", "Meget rådden"]
    }
};

// ฟังก์ชันเปลี่ยนภาษา
function updateLanguage(lang) {
    const t = translations[lang] || translations['en-us'];
    document.getElementById('sub-title').innerHTML = t.subTitle;
    document.getElementById('btn-go-upload').innerText = t.btnUpload;
    document.getElementById('btn-go-about').innerText = t.btnAbout;
    document.getElementById('title-upload').innerText = t.titleUpload;
    document.getElementById('btn-upload').innerText = t.btnUploadAction;
    document.getElementById('res-header').innerText = t.resHeader;
    document.getElementById('res-rgb-label').innerText = t.resRgb;
    document.getElementById('res-fresh-label').innerText = t.resFresh;
    document.getElementById('res-ph-label').innerText = t.resPh;
    document.getElementById('res-nutri-label').innerText = t.resNutri;
    document.getElementById('title-about').innerText = t.titleAbout;
    document.getElementById('btn-back-1').innerText = t.btnBack;
    document.getElementById('btn-back-2').innerText = t.btnBack;

    let aboutHtml = '';
    t.aboutItems.forEach(item => {
        aboutHtml += `<div class="about-item"><h4>${item.h}</h4><p>${item.p}</p></div>`;
    });
    document.getElementById('about-text-content').innerHTML = aboutHtml;
}

// ==========================================
// ส่วนที่ 2: การสลับหน้าและการวิเคราะห์สี (Color Logic)
// ==========================================

const colorTable = [
    { r: 130, g: 15, b: 65, ph: "4.0", nutri: "95%", freshIdx: 0 },
    { r: 108, g: 52, b: 131, ph: "5.5", nutri: "80%", freshIdx: 1 },
    { r: 46, g: 134, b: 193, ph: "6.5", nutri: "65%", freshIdx: 2 },
    { r: 23, g: 165, b: 137, ph: "7.5", nutri: "50%", freshIdx: 3 },
    { r: 34, g: 153, b: 84, ph: "8.5", nutri: "30%", freshIdx: 4 },
    { r: 212, g: 172, b: 13, ph: "9.0", nutri: "10%", freshIdx: 5 },
    { r: 241, g: 196, b: 15, ph: "10.0", nutri: "0%", freshIdx: 6 }
];

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

document.getElementById('lang-select').addEventListener('change', (e) => {
    updateLanguage(e.target.value);
});

// การวิเคราะห์สีจากรูป
document.getElementById('image-input').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        const img = document.getElementById('preview-img');
        img.src = event.target.result;
        document.getElementById('result-container').style.display = 'block';

        img.onload = function() {
            const canvas = document.getElementById('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            // ดึงค่าสีตรงกลางรูป
            const pixelData = ctx.getImageData(canvas.width/2, canvas.height/2, 1, 1).data;
            const r = pixelData[0], g = pixelData[1], b = pixelData[2];
            
            analyzeColor(r, g, b);
        }
    };
    reader.readAsDataURL(file);
});

function analyzeColor(r, g, b) {
    const total = r + g + b;
    let closestMatch;

    // 1. ตรวจสอบสภาวะแสงจ้า (Total RGB > 600)
    if (total > 600) {
        // ใช้หลักการวิเคราะห์ "ส่วนต่างของเม็ดสี" (Color Delta) เพื่อความละเอียด
        const rg_diff = r - g; // ส่วนต่างแดง-เขียว
        const rb_diff = r - b; // ส่วนต่างแดง-น้ำเงิน
        const bg_diff = b - g; // ส่วนต่างน้ำเงิน-เขียว

        if (rg_diff > 5 && rb_diff > 5) {
            // กรณีสีแดงเด่นที่สุด (ถึงแม้จะสว่างมากจนขาว แต่ R ยังคงนำ)
            closestMatch = colorTable[0]; // สดมาก
        } 
        else if (rb_diff > -5 && rb_diff < 5 && r > g) {
            // กรณี R และ B สูงพอๆ กัน แต่สูงกว่า G (เฉดม่วงแดง)
            closestMatch = colorTable[1]; // เริ่มเสื่อมสภาพ
        }
        else if (g > r && g > b) {
            // กรณีสีเขียวเริ่มแทรก (เฉดเหลืองเขียว/เน่าเสีย)
            closestMatch = colorTable[3]; // เน่าเสีย
        }
        else {
            // กรณีอื่นๆ ในที่สว่าง ให้ใช้ตัวที่ใกล้เคียงที่สุดในตารางเป็นตัวตัดสิน
            closestMatch = findClosestInTable(r, g, b);
        }
    } 
    // 2. กรณีสภาวะแสงปกติ
    else {
        closestMatch = findClosestInTable(r, g, b);
    }

    // --- ส่วนการแสดงผลลัพธ์บนหน้าเว็บ ---
    const lang = document.getElementById('lang-select').value;
    const t = translations[lang] || translations['en-us'];

    document.getElementById('res-rgb-val').innerText = `R:${r} G:${g} B:${b}`;
    document.getElementById('res-fresh-val').innerText = t.freshLevels[closestMatch.freshIdx];
    document.getElementById('res-ph-val').innerText = closestMatch.ph;
    document.getElementById('res-nutri-val').innerText = closestMatch.nutri;
}

// ฟังก์ชันเสริมสำหรับหาค่าสีที่ใกล้เคียงที่สุดจากตาราง (เพื่อไม่ให้โค้ดหลักรกเกินไป)
function findClosestInTable(r, g, b) {
    let minDistance = Infinity;
    let match = colorTable[0];

    colorTable.forEach(item => {
        const distance = Math.sqrt(
            Math.pow(r - item.r, 2) + 
            Math.pow(g - item.g, 2) + 
            Math.pow(b - item.b, 2)
        );
        if (distance < minDistance) {
            minDistance = distance;
            match = item;
        }
    });
    return match;
}
// เริ่มต้นหน้าแรก
updateLanguage('th');