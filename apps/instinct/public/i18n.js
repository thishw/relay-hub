// Translations — single source of truth, shared by the server
// (Node require) and the browser (loaded as a <script> before app.js).
(function (root) {
  const I18N = {
  ko: {
    privacy: '개인정보 안내',
    shareMine: '내 링크 공유하기', shareAfter: '가입 후 내 링크 공유하기', noOther: '지금은 다른 링크가 없습니다.',
    tagline: '인스팅트(Instinct) 초대 링크를 공유합니다', heroTitle: '인스팅트(Instinct) 초대 링크를 랜덤으로 받으세요', seoTitle: '인스팅트(Instinct) 초대 링크 공유 — 랜덤 초대 링크 풀 | Instinct Invite Relay', seoDesc: '실시간 업데이트: 현재 유효한 인스팅트(Instinct) 초대 링크 {count}개. 인스팅트(Instinct)는 초대 코드가 아니라 초대 링크로만 가입할 수 있습니다. 링크를 랜덤으로 받아 가입하고, 내 초대 링크도 공유할 수 있습니다.', seoDescEmpty: '인스팅트(Instinct) 초대 링크를 랜덤으로 받으세요. 인스팅트(Instinct)는 초대 코드가 아니라 초대 링크로만 가입할 수 있습니다. 내 초대 링크도 공유할 수 있습니다.', heroSub: '링크를 열고 휴대폰 번호를 입력한 뒤 문자로 받은 6자리 로그인 코드로 확인하세요. 인스팅트(Instinct)는 문자나 전화로 쓰는 개인 AI 비서입니다 — 설치할 앱이 없습니다. 요금과 조건은 각 서비스 정책을 따릅니다.', statOpen: '열린 링크', statShared: '공유된 링크', drawBtn: '랜덤 링크 받기', copyBtn: '링크 복사', joinBtn: '초대 링크 열기', newCodeBtn: '새 링크 받기', reportBtn: '이 링크 소진됐어요', drawNote: '링크를 받은 뒤 실제로 사용했는지는 이 풀에서 알 수 없습니다. 링크가 안 되면 다른 링크를 받으세요.', addTitle: '링크 공유하기', addSub: '새 링크는 1회 남았습니다. 여러 번 쓸 수 있는 링크면 남은 횟수를 입력하세요. 초대 링크 통째로 붙여넣으세요 (app.instinct.com/invite?t=…). Instinct 링크만 받습니다.', codeLabel: 'Instinct 초대 링크', usesLabel: '남은 횟수', addBtn: '내 링크를 공유하기', checkLabel: '내 링크 상태 확인', yourCodeTitle: '내 링크', yourCodeSub: '공유한 링크가 아직 열려 있는지, 남은 횟수는 몇 회인지 확인하세요.', checkBtn: '확인', poolTitle: '풀에 있는 링크', usesNote: '링크 옆 남은 횟수는 공유자가 밝힌 참고값입니다. 실제로 쓸 수 있는지는 보장되지 않으며, 안 되는 링크는 소진 신고해 주세요.', searchPh: '링크 검색…', sortRandom: '랜덤', sortUses: '남은 횟수 많은 순', sortNewest: '최신순', loadMore: '더보기 +10', poolEnd: '풀이 여기까지입니다.', faqTitle: '자주 묻는 질문', noscriptJs: '이 페이지에서 실시간 풀의 링크를 받으려면 JavaScript가 필요합니다.', shortTitle: '한눈에 보기', shortBody: '인스팅트(Instinct) 초대 링크를 공유하는 페이지입니다. 초대 링크를 열고 휴대폰 번호를 입력한 뒤, 문자로 받은 6자리 로그인 코드로 확인하세요. 설치할 앱은 없습니다. 요금과 조건은 각 서비스 정책을 따릅니다. 아래에서 링크를 랜덤으로 받고, 가입이 끝나면 내 링크도 공유해 다음 사람을 이어 주세요.', shortFacts: ['형식: 초대 링크만 있음 (app.instinct.com/invite?t=…)', '확인: 휴대폰 번호 + 문자 6자리 코드', '설치할 앱: 없음', '주의: 문자 6자리 코드는 공유용 초대 코드가 아님'], footer: '인스팅트(Instinct) 초대 링크를 공유합니다. 추가한 링크는 공개됩니다. 요금과 조건은 각 서비스 정책을 따릅니다.', footerAbout: '이 풀은 사용자들이 공유한 Instinct 초대 링크 목록입니다. 누구나 링크를 받아 휴대폰 번호로 가입할 수 있습니다.', footerRelays: '다른 릴레이',
    usesLeft: (n) => `남은 사용 ${n}회`, reported: '신고됨', emptyPool: '풀이 비어 있습니다. 첫 링크를 공유해 릴레이를 시작하세요.', emptyTitle: "지금 받을 수 있는 링크가 없습니다", emptyShare: "초대 링크가 있다면 아래 공유 칸에 넣어 다음 사람이 받을 수 있게 해 주세요.", emptyOfficial: "다른 가입 방법은 공식 사이트에서 확인하세요", carouselLabel: "인스팅트 초대 링크 이용 방법", copied: '링크를 복사했습니다.', alreadyShared: '이미 공유된 링크입니다.', excluded: '신고로 제외된 링크입니다. 마지막 신고 30일 뒤에 다시 등록할 수 있습니다.', added: '링크를 공유했습니다.', reported1: '소진 신고를 접수했습니다. 이 링크가 뽑힐 확률이 낮아졌습니다.', reported2: '신고가 3회 누적되어 풀에서 제외됐습니다.', confirmReport: '이 링크를 소진 처리할까요?', invalidLink: 'Instinct 초대 링크 전체를 붙여넣어 주세요 (app.instinct.com/invite?t=…).', linkOpen: (n) => `이 링크는 열려 있습니다. 남은 사용 ${n}회.`, linkExhausted: '이 링크는 소진됐습니다.', linkNotFound: '풀에 없는 링크입니다.', serverError: '서버 오류가 발생했습니다. 다시 시도해 주세요.', busy: '접속자가 많아 잠시 후 다시 시도합니다.', busyPressAgain: '접속자가 많습니다. 잠시 후 다시 눌러 주세요.', noCode: '받을 수 있는 링크가 없습니다.',
    slides: [
      { title: '초대 링크 요청하기', body: 'Instinct에 초대 링크를 달라고 물어보세요. 설치할 앱은 없습니다. 링크는 app.instinct.com/invite?t=… 형태의 비공개 링크입니다.', cta: '랜덤 링크 받기', chat: [['out', '안녕하세요! Instinct 초대 링크 하나 받을 수 있을까요?'], ['in', '물론이죠. 여기 링크 하나 드릴게요.'], ['in', 'app.instinct.com/invite?t=…', 'link']] },
      { title: '링크 받고 휴대폰으로 확인하기', body: '링크를 열고 휴대폰 번호를 입력한 뒤, 문자로 받은 6자리 코드로 확인하세요. 이 6자리 코드는 로그인용으로, 공유하는 초대 코드가 아닙니다.', cta: '초대 링크 열기', chat: [['in', '링크 잘 받았어요. 휴대폰 번호를 입력할게요.'], ['out', '6자리 로그인 코드가 문자로 발송됐습니다.'], ['out', '코드 확인 완료 — 가입됐어요!', '']] },
      { title: '링크 공유하기', body: '가입이 끝나면 내 초대 링크도 공유해 다음 사람을 이어 주세요. 공유한 링크는 풀에 공개됩니다. 링크를 보여준 것만으로 소진되지 않으며, 소진 신고가 3회 쌓이면 풀에서 빠집니다.', cta: '링크 공유하기', chat: [['out', '가입했어요! 제 초대 링크도 공유할게요.'], ['in', '고마워요. 다음 사람이 그 링크로 가입할 수 있어요.'], ['in', 'Instinct에 오신 것을 환영합니다.', '']] },
    ],
    faq: [
      ['인스팅트(Instinct)가 무엇인가요?', '인스팅트(Instinct)는 iMessage, WhatsApp, 이메일로 문자나 전화를 걸어 쓰는 개인 AI 비서입니다. 설치할 앱이 없습니다. 요금과 조건은 각 서비스 정책을 따릅니다.'],
      ['초대 코드가 있나요?', '없습니다. Instinct 초대는 코드가 아니라 비공개 링크(app.instinct.com/invite?t=…)로만 이루어집니다. 입력할 코드가 따로 없습니다.'],
      ['문자로 받은 6자리 코드는 무엇인가요?', '가입할 때 내 휴대폰 번호로 오는 일회용 로그인 코드입니다. 초대 코드가 아니므로 누구에게도 공유하지 마세요. 이 사이트에도 입력하지 않습니다.'],
      ['초대 링크로 어떻게 가입하나요?', '링크를 열고 휴대폰 번호를 입력한 뒤, 문자로 받은 6자리 로그인 코드로 확인하면 됩니다. 앱 설치가 필요 없습니다.'],
      ['링크가 안 되면 어떻게 하나요?', '소진 신고를 눌러 알려 주고 새 링크를 받으세요. 신고 1~2회는 후순위, 3회는 풀에서 제외됩니다.'],
      ['초대 링크가 없어도 가입할 수 있나요?', '네. instinct.com 또는 app.instinct.com에서 휴대폰 번호로 대기자 명단에 등록할 수 있습니다.'],
    ] },
  en: {
    privacy: 'Privacy notice',
    shareMine: 'Share my link', shareAfter: 'Share my link after joining', noOther: 'There’s no other link right now.',
    tagline: 'Sharing invite links you can use in Instinct', heroTitle: 'Instinct invite links, drawn at random', seoTitle: 'Instinct Invite Links — Random Link Pool | Instinct Relay', seoDesc: 'Live pool: {count} valid Instinct invite links right now. Instinct is invite-link only, no codes. Draw a link at random to join, and share your own invite link too.', seoDescEmpty: 'Draw an Instinct invite link at random. Instinct is invite-link only, no codes. Share your own invite link too.', heroSub: 'Open the link, enter your phone number and confirm with the 6-digit sign-in code texted to you. Instinct is a personal AI assistant you text or call — no app to install. Fees and conditions follow the policy of each service.', statOpen: 'Open links', statShared: 'Links shared', drawBtn: 'Draw a random link', copyBtn: 'Copy link', joinBtn: 'Open invite link', newCodeBtn: 'Get a new link', reportBtn: 'This link is exhausted', drawNote: 'After a link is taken, this pool cannot tell whether it was actually used. If a link does not work, take another.', addTitle: 'Share your link', addSub: 'A new link has 1 use left. If it can be used more than once, enter the remaining uses. Paste the full invite link (app.instinct.com/invite?t=…). Only Instinct links are accepted.', codeLabel: 'Instinct invite link', usesLabel: 'Uses left', addBtn: 'Share my link', checkLabel: "Check my link's status", yourCodeTitle: 'Your link', yourCodeSub: 'Check whether a link you added is still open, and how many uses it has left.', checkBtn: 'Check', poolTitle: 'In the pool', usesNote: 'Uses shown next to each link are a reference value stated by the sharer, not a guarantee. If a link does not work, please report it as exhausted.', searchPh: 'Search links…', sortRandom: 'Random', sortUses: 'Most uses left', sortNewest: 'Newest', loadMore: 'Load more +10', poolEnd: "That's the whole pool.", faqTitle: 'Frequently asked questions', noscriptJs: 'This page needs JavaScript to draw invite links from the live pool.', shortTitle: 'The short answer', shortBody: 'This is a page for sharing invite links you can use in Instinct. Open the link, enter your phone number and confirm with the 6-digit sign-in code texted to you. There is no app to install. Fees and conditions follow the policy of each service. Draw a link below, and once you are in, share your own link so the next person can join.', shortFacts: ['Format: invite links only (app.instinct.com/invite?t=…)', 'Confirm: phone number + 6-digit SMS code', 'App to install: none', 'Note: the 6-digit SMS code is not a shareable invite code'], footer: 'Sharing invite links you can use in Instinct. Links you add are public. Fees and conditions follow the policy of each service.', footerAbout: 'This pool is a community list of Instinct invite links shared by users. Anyone can draw a link and join with a phone number.', footerRelays: 'More relays',
    usesLeft: (n) => `${n} use${n === 1 ? '' : 's'} left`, reported: 'Reported', emptyPool: 'The pool is empty. Share the first link to start the relay.', emptyTitle: "No links are available right now", emptyShare: "If you have an invite link, share it in the form below so the next person can join.", emptyOfficial: "Check the official site for other ways to join", carouselLabel: "How to use the Instinct Invite Relay", copied: 'Link copied.', alreadyShared: 'This link has already been shared.', excluded: 'This link was removed after reports. You can share it again 30 days after the last report.', added: 'Link shared.', reported1: 'Report received. This link is now deprioritised in draws.', reported2: 'Three reports: this link was removed from the pool.', confirmReport: 'Mark this link as exhausted?', invalidLink: 'Please paste the full Instinct invite link (app.instinct.com/invite?t=…).', linkOpen: (n) => `This link is open. ${n} use${n === 1 ? '' : 's'} left.`, linkExhausted: 'This link is exhausted.', linkNotFound: 'This link is not in the pool.', serverError: 'Server error. Please try again.', busy: 'Too many visitors right now. Please try again in a moment.', busyPressAgain: 'Too many visitors right now. Please press again in a moment.', noCode: 'No link is available to draw.',
    slides: [
      { title: 'Ask for an invite link', body: 'Ask Instinct for an invite link. There is no app to install. Links are private, like app.instinct.com/invite?t=…', cta: 'Draw a random link', chat: [['out', 'Hi! Could I get an Instinct invite link?'], ['in', 'Of course — here is one for you.'], ['in', 'app.instinct.com/invite?t=…', 'link']] },
      { title: 'Open the link and confirm by phone', body: 'Open the link, enter your phone number, and confirm with the 6-digit code texted to you. That 6-digit code is for sign-in only — it is not a shareable invite code.', cta: 'Open invite link', chat: [['in', 'Got the link — entering my phone number now.'], ['out', 'Your 6-digit sign-in code was texted to you.'], ['out', 'Code confirmed — I am in!', '']] },
      { title: 'Share your link', body: 'Once you are in, share your own invite link so the next person can join. Links you share are public in the pool. Merely showing a link never consumes it, even a single-use one; it leaves the pool only after three exhausted reports.', cta: 'Share your link', chat: [['out', 'I joined! Sharing my invite link in the pool too.'], ['in', 'Thank you — the next person can join with it.'], ['in', 'Welcome to Instinct.', '']] },
    ],
    faq: [
      ['What is Instinct?', 'Instinct is a personal AI assistant you text or call via iMessage, WhatsApp or email. No app to install. Fees and conditions follow the policy of each service.'],
      ['Is there an invite code?', 'No. Instinct invites are private links only (app.instinct.com/invite?t=…). There is no code to type in.'],
      ['What is the 6-digit code texted to me?', 'It is a one-time sign-in code for your own phone number when you join. It is NOT a shareable invite code — never share it with anyone, and never enter it here.'],
      ['How do I join with a link?', 'Open the link, enter your phone number, and confirm with the 6-digit sign-in code texted to you. No app install needed.'],
      ['What if a link does not work?', 'Report it as exhausted and draw a new one. One or two reports deprioritise it; three remove it from the pool.'],
      ['Can I join without an invite link?', 'Yes — join the waitlist at instinct.com or app.instinct.com with your phone number.'],
    ] },
  es: {
    privacy: 'Aviso de privacidad',
    shareMine: 'Compartir mi enlace', shareAfter: 'Compartir mi enlace después de registrarme', noOther: 'Ahora mismo no hay otro enlace.',
    tagline: 'Compartimos enlaces de invitación que puedes usar en Instinct', heroTitle: 'Obtén un enlace de invitación de Instinct, al azar', seoTitle: 'Enlaces de Instinct — Fondo aleatorio | Instinct Relay', seoDesc: 'Actualizado en vivo: {count} enlaces de invitación de Instinct válidos ahora. Instinct funciona solo con enlaces de invitación, sin códigos. Obtén un enlace al azar para unirte y comparte también el tuyo.', seoDescEmpty: 'Obtén un enlace de invitación de Instinct al azar. Instinct funciona solo con enlaces de invitación, sin códigos. Comparte también el tuyo.', heroSub: 'Abre el enlace, introduce tu número de teléfono y confírmalo con el código de inicio de sesión de 6 dígitos que recibirás por SMS. Instinct es un asistente personal de IA al que escribes o llamas: no hay que instalar ninguna app. Las tarifas y condiciones siguen las normas de cada servicio.', statOpen: 'Enlaces abiertos', statShared: 'Enlaces compartidos', drawBtn: 'Obtener un enlace al azar', copyBtn: 'Copiar enlace', joinBtn: 'Abrir enlace de invitación', newCodeBtn: 'Obtener un enlace nuevo', reportBtn: 'Este enlace está agotado', drawNote: 'Después de tomar un enlace, este fondo no puede saber si realmente se usó. Si un enlace no funciona, toma otro.', addTitle: 'Comparte tu enlace', addSub: 'Un enlace nuevo tiene 1 uso restante. Si se puede usar más de una vez, introduce los usos restantes. Pega el enlace de invitación completo (app.instinct.com/invite?t=…). Solo se aceptan enlaces de Instinct.', codeLabel: 'Enlace de invitación de Instinct', usesLabel: 'Usos restantes', addBtn: 'Compartir mi enlace', checkLabel: 'Comprobar el estado de mi enlace', yourCodeTitle: 'Tu enlace', yourCodeSub: 'Comprueba si un enlace que añadiste sigue abierto y cuántos usos le quedan.', checkBtn: 'Comprobar', poolTitle: 'En el fondo', usesNote: 'Los usos junto a cada enlace son un valor de referencia indicado por quien lo compartió, no una garantía. Si un enlace no funciona, repórtalo como agotado.', searchPh: 'Buscar enlaces…', sortRandom: 'Aleatorio', sortUses: 'Más usos restantes', sortNewest: 'Más recientes', loadMore: 'Ver más +10', poolEnd: 'Eso es todo el fondo.', faqTitle: 'Preguntas frecuentes', noscriptJs: 'Esta página necesita JavaScript para obtener enlaces de invitación del fondo en vivo.', shortTitle: 'La respuesta corta', shortBody: 'Una página para compartir enlaces de invitación que puedes usar en Instinct. Abre el enlace, introduce tu número de teléfono y confírmalo con el código de 6 dígitos enviado por SMS. No hay que instalar ninguna app. Las tarifas y condiciones siguen las normas de cada servicio. Obtén un enlace abajo y, una vez dentro, comparte el tuyo con la siguiente persona.', shortFacts: ['Formato: solo enlaces de invitación (app.instinct.com/invite?t=…)', 'Confirmación: número de teléfono + código de 6 dígitos por SMS', 'App a instalar: ninguna', 'Nota: el código de 6 dígitos por SMS no es un código de invitación para compartir'], footer: 'Compartimos enlaces de invitación que puedes usar en Instinct. Los enlaces que añades son públicos. Las tarifas y condiciones siguen las normas de cada servicio.', footerAbout: 'Este fondo es una lista comunitaria de enlaces de invitación de Instinct compartidos por los usuarios. Cualquiera puede tomar un enlace y unirse con su número de teléfono.', footerRelays: 'Más relevos',
    usesLeft: (n) => `${n} uso${n === 1 ? '' : 's'} restante${n === 1 ? '' : 's'}`, reported: 'Reportado', emptyPool: 'El fondo está vacío. Comparte el primer enlace para iniciar el relevo.', emptyTitle: "Ahora mismo no hay enlaces disponibles", emptyShare: "Si tienes un enlace de invitación, compártelo en el formulario de abajo para que la siguiente persona pueda unirse.", emptyOfficial: "Consulta el sitio oficial para ver otras formas de unirte", carouselLabel: "Cómo usar el relevo de enlaces de Instinct", copied: 'Enlace copiado.', alreadyShared: 'Este enlace ya se ha compartido.', excluded: 'Este enlace se retiró tras recibir reportes. Puedes volver a compartirlo 30 días después del último reporte.', added: 'Enlace compartido.', reported1: 'Reporte recibido. Este enlace ahora tiene menor prioridad en los sorteos.', reported2: 'Tres reportes: este enlace fue eliminado del fondo.', confirmReport: '¿Marcar este enlace como agotado?', invalidLink: 'Pega el enlace de invitación completo de Instinct (app.instinct.com/invite?t=…).', linkOpen: (n) => `Este enlace está abierto. ${n} uso${n === 1 ? '' : 's'} restante${n === 1 ? '' : 's'}.`, linkExhausted: 'Este enlace está agotado.', linkNotFound: 'Este enlace no está en el fondo.', serverError: 'Error del servidor. Inténtalo de nuevo.', busy: 'Hay demasiados visitantes. Inténtalo de nuevo en un momento.', busyPressAgain: 'Hay demasiados visitantes. Vuelve a pulsar en un momento.', noCode: 'No hay ningún enlace disponible.',
    slides: [
      { title: 'Pide un enlace de invitación', body: 'Pídele a Instinct un enlace de invitación. No hay que instalar ninguna app. Los enlaces son privados, como app.instinct.com/invite?t=…', cta: 'Obtener un enlace al azar', chat: [['out', '¡Hola! ¿Podría recibir un enlace de invitación de Instinct?'], ['in', 'Claro, aquí tienes uno.'], ['in', 'app.instinct.com/invite?t=…', 'link']] },
      { title: 'Abre el enlace y confirma por teléfono', body: 'Abre el enlace, introduce tu número de teléfono y confírmalo con el código de 6 dígitos enviado por SMS. Ese código es solo para iniciar sesión, no es un código de invitación para compartir.', cta: 'Abrir enlace de invitación', chat: [['in', 'Recibí el enlace, introduzco mi número de teléfono.'], ['out', 'Tu código de inicio de sesión de 6 dígitos fue enviado por SMS.'], ['out', '¡Código confirmado, ya estoy dentro!', '']] },
      { title: 'Comparte tu enlace', body: 'Una vez dentro, comparte tu propio enlace de invitación para que la siguiente persona pueda unirse. Los enlaces que compartes son públicos en el fondo. Mostrar un enlace nunca lo consume, ni siquiera uno de un solo uso; solo sale del fondo tras tres reportes de agotamiento.', cta: 'Comparte tu enlace', chat: [['out', '¡Me uní! También comparto mi enlace de invitación en el fondo.'], ['in', 'Gracias, la siguiente persona podrá unirse con él.'], ['in', 'Bienvenido a Instinct.', '']] },
    ],
    faq: [
      ['¿Qué es Instinct?', 'Instinct es un asistente personal de IA al que escribes o llamas por iMessage, WhatsApp o correo electrónico. No hay que instalar ninguna app. Las tarifas y condiciones siguen las normas de cada servicio.'],
      ['¿Hay un código de invitación?', 'No. Las invitaciones de Instinct son solo enlaces privados (app.instinct.com/invite?t=…). No hay ningún código que escribir.'],
      ['¿Qué es el código de 6 dígitos que recibí por SMS?', 'Es un código de inicio de sesión de un solo uso para tu propio número de teléfono al registrarte. NO es un código de invitación para compartir: no lo compartas con nadie ni lo introduzcas aquí.'],
      ['¿Cómo me uno con un enlace?', 'Abre el enlace, introduce tu número de teléfono y confírmalo con el código de inicio de sesión de 6 dígitos enviado por SMS. No necesitas instalar ninguna app.'],
      ['¿Qué hago si un enlace no funciona?', 'Repórtalo como agotado y obtén uno nuevo. Uno o dos reportes le bajan la prioridad; tres lo eliminan del fondo.'],
      ['¿Puedo unirme sin enlace de invitación?', 'Sí, apúntate a la lista de espera en instinct.com o app.instinct.com con tu número de teléfono.'],
    ] },
  zh: {
    privacy: '隐私说明',
    shareMine: '分享我的链接', shareAfter: '注册后分享我的链接', noOther: '目前没有其他链接。',
    tagline: '分享可在 Instinct 中使用的邀请链接', heroTitle: '随机领取一个 Instinct 邀请链接', seoTitle: 'Instinct 邀请链接分享 — 随机邀请链接池 | Instinct Invite Relay', seoDesc: '实时更新：当前有效的 Instinct 邀请链接 {count} 个。Instinct 只能通过邀请链接加入，没有邀请码。随机领取链接加入，也可以分享你自己的邀请链接。', seoDescEmpty: '随机领取 Instinct 邀请链接。Instinct 只能通过邀请链接加入，没有邀请码。也可以分享你自己的邀请链接。', heroSub: '打开链接，输入手机号，再用短信收到的 6 位登录码确认即可。Instinct 是用短信或电话使用的个人 AI 助手，无需安装应用。费用与条件以各服务规定为准。', statOpen: '可用链接', statShared: '已分享链接', drawBtn: '随机领取链接', copyBtn: '复制链接', joinBtn: '打开邀请链接', newCodeBtn: '领取新链接', reportBtn: '此链接已用完', drawNote: '领取链接后，本链接池无法确认它是否真的被使用。如链接无效，请再领一个。', addTitle: '分享你的链接', addSub: '新链接剩余 1 次。如可多次使用，请输入剩余次数。请粘贴完整邀请链接（app.instinct.com/invite?t=…），仅接受 Instinct 链接。', codeLabel: 'Instinct 邀请链接', usesLabel: '剩余次数', addBtn: '把我的链接加入链接池', checkLabel: '查询我的链接状态', yourCodeTitle: '我的链接', yourCodeSub: '查询你添加的链接是否仍可用，以及剩余次数。', checkBtn: '查询', poolTitle: '链接池', usesNote: '每个链接旁显示的次数是分享者提供的参考值，不保证实际可用。如链接无效，请举报为已用完。', searchPh: '搜索链接…', sortRandom: '随机', sortUses: '剩余次数最多', sortNewest: '最新', loadMore: '加载更多 +10', poolEnd: '链接池就这么多了。', faqTitle: '常见问题', noscriptJs: '此页面需要启用 JavaScript 才能从实时链接池中领取邀请链接。', shortTitle: '一句话总结', shortBody: '分享可在 Instinct 中使用的邀请链接的页面。打开链接，输入手机号，再用短信收到的 6 位登录验证码确认。无需安装应用。费用与条件以各服务规定为准。在下方随机领取一个链接，加入后也分享你自己的链接，让下一个人继续。', shortFacts: ['形式：仅邀请链接（app.instinct.com/invite?t=…）', '确认：手机号 + 短信 6 位验证码', '需要安装应用：无', '注意：短信 6 位验证码不是可分享的邀请码'], footer: '分享可在 Instinct 中使用的邀请链接。你添加的链接是公开的。费用与条件以各服务规定为准。', footerAbout: '这个链接池是由用户分享的 Instinct 邀请链接列表。任何人都可以领取链接，用手机号加入。', footerRelays: '更多接力',
    usesLeft: (n) => `剩余 ${n} 次`, reported: '已被举报', emptyPool: '链接池是空的。分享第一个链接，开始接力吧。', emptyTitle: "目前没有可领取的链接", emptyShare: "如果你有邀请链接，请在下方表单中分享，让下一个人也能加入。", emptyOfficial: "其他加入方式请查看官方网站", carouselLabel: "Instinct 邀请链接接力使用方法", copied: '已复制链接。', alreadyShared: '此链接已分享。', excluded: '此链接因举报已被移除。最后一次举报满30天后可再次分享。', added: '已把链接加入链接池。', reported1: '已收到举报，此链接在抽取中降级。', reported2: '累计举报 3 次，此链接已移出链接池。', confirmReport: '要把此链接标记为已用完吗？', invalidLink: '请粘贴完整的 Instinct 邀请链接（app.instinct.com/invite?t=…）。', linkOpen: (n) => `此链接可用，剩余 ${n} 次。`, linkExhausted: '此链接已用完。', linkNotFound: '链接池中没有这个链接。', serverError: '服务器出错，请重试。', busy: '当前访问人数过多，请稍后再试。', busyPressAgain: '当前访问人数过多，请稍后再按一次。', noCode: '暂无可领取的链接。',
    slides: [
      { title: '索取邀请链接', body: '向 Instinct 索取一个邀请链接，无需安装应用。链接为非公开链接，形如 app.instinct.com/invite?t=…', cta: '随机领取链接', chat: [['out', '你好！可以给我一个 Instinct 邀请链接吗？'], ['in', '当然，这是给你的链接。'], ['in', 'app.instinct.com/invite?t=…', 'link']] },
      { title: '打开链接并用手机确认', body: '打开链接，输入手机号，再用短信收到的 6 位验证码确认。这 6 位验证码仅用于登录，不是可分享的邀请码。', cta: '打开邀请链接', chat: [['in', '收到链接了，现在输入我的手机号。'], ['out', '6 位登录码已通过短信发送。'], ['out', '验证码已确认，我加入了！', '']] },
      { title: '分享你的链接', body: '加入后，把自己的邀请链接也分享，让下一个人继续接力。分享的链接会在链接池中公开。仅仅展示链接不会消耗它，即使是单次链接也一样；只有被举报已用完 3 次后才会移出链接池。', cta: '分享你的链接', chat: [['out', '我加入了！也分享我的邀请链接。'], ['in', '谢谢，下一个人可以用它加入。'], ['in', '欢迎加入 Instinct。', '']] },
    ],
    faq: [
      ['Instinct 是什么？', 'Instinct 是通过 iMessage、WhatsApp 或电子邮件用短信或电话使用的个人 AI 助手，无需安装应用。费用与条件以各服务规定为准。'],
      ['有邀请码吗？', '没有。Instinct 邀请只有私密链接（app.instinct.com/invite?t=…），没有需要输入的代码。'],
      ['短信收到的 6 位数字是什么？', '是你加入时发到自己手机号上的一次性登录码。它不是可分享的邀请码——请勿分享给任何人，也不要在这里输入。'],
      ['如何用链接加入？', '打开链接，输入手机号，再用短信收到的 6 位登录码确认即可，无需安装应用。'],
      ['链接无效怎么办？', '点击举报为已用完，再领一个。举报 1~2 次降级，3 次移出链接池。'],
      ['没有邀请链接也能加入吗？', '可以，在 instinct.com 或 app.instinct.com 用手机号加入等候名单。'],
    ] },
  ja: {
    privacy: 'プライバシーについて',
    shareMine: '自分のリンクを共有する', shareAfter: '登録後に自分のリンクを共有する', noOther: '現在、ほかのリンクはありません。',
    tagline: 'Instinctで使える招待リンクを共有します', heroTitle: 'Instinct招待リンクをランダムで受け取る', seoTitle: 'Instinct招待リンク共有 — ランダム招待リンクプール | Instinct Invite Relay', seoDesc: 'リアルタイム更新：現在有効なInstinct招待リンク{count}件。Instinctは招待コードではなく招待リンクのみです。リンクをランダムで受け取って参加し、自分の招待リンクもシェアできます。', seoDescEmpty: 'Instinct招待リンクをランダムで受け取りましょう。Instinctは招待コードではなく招待リンクのみです。自分の招待リンクもシェアできます。', heroSub: 'リンクを開き、電話番号を入力して、SMSで届く6桁のログインコードで確認します。Instinctはテキストや通話で使うパーソナルAIアシスタントで、アプリのインストールは不要です。料金と条件は各サービスの規定に従います。', statOpen: '有効なリンク', statShared: '共有されたリンク', drawBtn: 'ランダムでリンクを受け取る', copyBtn: 'リンクをコピー', joinBtn: '招待リンクを開く', newCodeBtn: '新しいリンクを受け取る', reportBtn: 'このリンクは使い切れています', drawNote: 'リンクを受け取った後、実際に使われたかどうかはこのプールでは分かりません。使えない場合は別のリンクを受け取ってください。', addTitle: 'リンクをシェアする', addSub: '新しいリンクは残り1回です。複数回使える場合は残り回数を入力してください。招待リンクをそのまま貼り付けてください（app.instinct.com/invite?t=…）。Instinctのリンクのみ受け付けます。', codeLabel: 'Instinct招待リンク', usesLabel: '残り回数', addBtn: '自分のリンクをシェアする', checkLabel: '自分のリンクの状態を確認', yourCodeTitle: '自分のリンク', yourCodeSub: 'シェアしたリンクがまだ有効か、残り回数を確認できます。', checkBtn: '確認', poolTitle: 'プール内のリンク', usesNote: '各リンクの横の回数は、シェアした人が示した参考値で、実際に使える保証ではありません。使えないリンクは、使い切れとして報告してください。', searchPh: 'リンクを検索…', sortRandom: 'ランダム', sortUses: '残り回数が多い順', sortNewest: '新しい順', loadMore: 'もっと見る +10', poolEnd: 'プールは以上です。', faqTitle: 'よくある質問', noscriptJs: 'このページでライブプールから招待リンクを受け取るには JavaScript が必要です。', shortTitle: '要点', shortBody: 'Instinctで使える招待リンクを共有するページです。リンクを開き、電話番号を入力して、SMSで届く6桁のログインコードで確認します。アプリのインストールは不要です。料金と条件は各サービスの規定に従います。下でリンクをランダムで受け取り、参加できたら自分のリンクもシェアして次の人へつなげましょう。', shortFacts: ['形式：招待リンクのみ（app.instinct.com/invite?t=…）', '確認：電話番号 + SMSの6桁コード', 'インストールするアプリ：なし', '注意：SMSの6桁コードは共有用の招待コードではありません'], footer: 'Instinctで使える招待リンクを共有します。追加したリンクは公開されます。料金と条件は各サービスの規定に従います。', footerAbout: 'このプールはユーザーが共有した Instinct 招待リンクの一覧です。誰でもリンクを受け取り、電話番号で参加できます。', footerRelays: '他のリレー',
    usesLeft: (n) => `残り${n}回`, reported: '報告済み', emptyPool: 'プールは空です。最初のリンクをシェアしてリレーを始めましょう。', emptyTitle: "現在受け取れるリンクがありません", emptyShare: "招待リンクをお持ちの方は、下のフォームで共有して次の人が参加できるようにしてください。", emptyOfficial: "その他の参加方法は公式サイトでご確認ください", carouselLabel: "Instinct 招待リンクリレーの使い方", copied: 'リンクをコピーしました。', alreadyShared: 'このリンクはすでにシェアされています。', excluded: 'このリンクは報告により除外されました。最後の報告から30日後に再登録できます。', added: 'リンクをシェアしました。', reported1: '報告を受け付けました。このリンクは抽選で後回しになります。', reported2: '報告が3回たまったため、プールから外れました。', confirmReport: 'このリンクを使い切れたものとして報告しますか？', invalidLink: 'Instinctの招待リンク全体を貼り付けてください（app.instinct.com/invite?t=…）。', linkOpen: (n) => `このリンクは有効です。残り${n}回。`, linkExhausted: 'このリンクは使い切れています。', linkNotFound: 'このリンクはプールにありません。', serverError: 'サーバーエラーが発生しました。もう一度お試しください。', busy: 'アクセスが集中しています。しばらくしてからもう一度お試しください。', busyPressAgain: 'アクセスが集中しています。しばらくしてからもう一度押してください。', noCode: '受け取れるリンクがありません。',
    slides: [
      { title: '招待リンクを頼む', body: 'Instinctに招待リンクを頼みましょう。アプリのインストールは不要です。リンクは app.instinct.com/invite?t=… のような非公開リンクです。', cta: 'ランダムでリンクを受け取る', chat: [['out', 'こんにちは！Instinctの招待リンクをいただけますか？'], ['in', 'もちろんです。こちらがリンクです。'], ['in', 'app.instinct.com/invite?t=…', 'link']] },
      { title: 'リンクを開いて電話で確認する', body: 'リンクを開き、電話番号を入力して、SMSで届く6桁のコードで確認します。この6桁のコードはログイン専用で、共有用の招待コードではありません。', cta: '招待リンクを開く', chat: [['in', 'リンクを受け取りました。電話番号を入力します。'], ['out', '6桁のログインコードをSMSで送信しました。'], ['out', 'コードを確認しました。参加できました！', '']] },
      { title: 'リンクをシェアする', body: '参加できたら、自分の招待リンクもシェアして次の人へつなげましょう。シェアしたリンクはプールで公開されます。リンクを表示しただけでは消費されず、1回限りのリンクでも同じです。使い切れ報告が3回集まったときだけプールから外れます。', cta: 'リンクをシェアする', chat: [['out', '参加しました！自分の招待リンクもシェアします。'], ['in', 'ありがとうございます。次の方がそのリンクで参加できます。'], ['in', 'Instinctへようこそ。', '']] },
    ],
    faq: [
      ['Instinctとは何ですか？', 'InstinctはiMessage、WhatsApp、メールでテキストや通話をして使うパーソナルAIアシスタントです。アプリのインストールは不要です。料金と条件は各サービスの規定に従います。'],
      ['招待コードはありますか？', 'ありません。Instinctの招待は非公開リンク（app.instinct.com/invite?t=…）のみで、入力するコードはありません。'],
      ['SMSで届いた6桁のコードは何ですか？', '参加時に自分の電話番号へ届くワンタイムログインコードです。共有できる招待コードではありません。誰にも共有せず、ここにも入力しないでください。'],
      ['リンクでどう参加しますか？', 'リンクを開き、電話番号を入力して、SMSで届く6桁のログインコードで確認します。アプリのインストールは不要です。'],
      ['リンクが使えない場合は？', '使い切れたと報告して新しいリンクを受け取ってください。報告1〜2回で後回し、3回でプールから外れます。'],
      ['招待リンクなしでも参加できますか？', 'はい。instinct.comまたはapp.instinct.comで電話番号を登録してウェイティングリストに加わることができます。'],
    ] },
};
  // ---- strategy update: pagination, share notice, guide content ------
  // Removed UI (my-link check, pool search, load-more) drops its keys;
  // new keys + the SEO guide are added per language below.
  const REMOVED_KEYS = ['checkLabel', 'checkBtn', 'searchPh', 'loadMore', 'poolEnd',
    'yourCodeTitle', 'yourCodeSub', 'linkOpen', 'linkExhausted', 'linkNotFound'];
  for (const l of Object.keys(I18N)) for (const k of REMOVED_KEYS) delete I18N[l][k];
  Object.assign(I18N.ko, {
    guideTitle: 'Instinct 초대 링크 이용 가이드',
    rateLimited: '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
    shareNotice: '가짜이거나 유효하지 않은 링크를 등록하면 IP가 제한될 수 있습니다. 실제로 쓸 수 있는 본인 링크만 공유해 주세요.',
    alreadyReported: '이미 이 링크를 신고하셨습니다.',
    prevPage: '이전', nextPage: '다음',
    guide: {
      intro: [
        'Instinct는 iMessage, WhatsApp, 이메일로 문자나 전화를 걸어 쓰는 개인 AI 비서입니다. 설치할 앱이 없습니다. 요금과 조건은 각 서비스 정책을 따릅니다. Instinct에는 초대 코드가 없습니다. 초대는 app.instinct.com/invite?t=… 형태의 비공개 링크로만 이루어지며, 입력할 코드가 따로 없습니다.',
        '이 페이지는 사용자들이 공유한 Instinct 초대 링크를 모아 둔 커뮤니티 풀입니다. 가입 없이 링크를 하나 랜덤으로 받아 바로 가입하고, 가입이 끝나면 내 초대 링크도 공유해 다음 사람을 이어 주세요.',
      ],
      stepsTitle: '초대 링크를 받아 가입하는 방법',
      steps: [
        ['랜덤 링크 받기', '위 카드의 버튼을 눌러 유효한 초대 링크를 하나 랜덤으로 받으세요. 아래 풀 목록에서 고를 수도 있습니다. 목록의 링크는 일부가 가려져 있고, 복사를 누르면 전체 링크가 공개되며 복사됩니다.'],
        ['링크 열기', '받은 초대 링크를 여세요. 링크는 app.instinct.com/invite?t=… 형태이며, 이 링크 자체가 초대입니다. 따로 입력할 초대 코드는 없습니다.'],
        ['휴대폰 번호로 확인하기', '링크를 연 뒤 휴대폰 번호를 입력하고, 문자로 받은 6자리 로그인 코드로 확인하세요. 이 6자리 코드는 내 번호로 오는 일회용 로그인 코드로, 공유하는 초대 코드가 아닙니다. 누구에게도 알려 주지 말고 이 페이지에도 입력하지 마세요.'],
        ['내 링크 공유하기', '가입 후 받은 내 초대 링크를 풀에 공유해 다음 사람이 가입할 수 있게 해 주세요.'],
      ],
      exhaustedTitle: '링크가 소진됐거나 안 되는 경우',
      exhausted: [
        '초대 링크는 보통 1회만 쓸 수 있어, 이미 누군가 쓴 링크는 열리지 않을 수 있습니다. 링크가 안 되면 소진 신고를 눌러 알려 주고 새 링크를 받으세요. 신고 1~2회는 뽑기 후순위가 되고, 서로 다른 세 사람의 신고가 모이면 풀에서 제외됩니다. 링크를 보여준 것만으로는 풀에서 빠지지 않으며, 링크 옆 남은 횟수는 공유자가 밝힌 참고값입니다.',
        '초대 링크가 없어도 가입할 수 있습니다. instinct.com 또는 app.instinct.com에서 휴대폰 번호로 대기자 명단에 등록하면 됩니다.',
      ],
      poolTitle: '풀은 어떻게 동작하나요',
      pool: [
        '풀에는 사용자들이 공유한 초대 링크가 모여 있습니다. 랜덤 뽑기는 신고받은 링크가 뽑힐 확률을 낮추고, 목록은 한 페이지에 10개씩 번호 페이지로 나뉩니다. 랜덤, 남은 횟수 많은 순, 최신순으로 정렬할 수 있습니다.',
        '목록의 링크는 app.instinct.com/invite?t=ab•••• 처럼 앞부분만 보입니다. 전체 링크는 복사할 때 하나씩만 공개됩니다. 이는 링크를 한꺼번에 긁어 가 소진시키는 자동 수집을 막기 위한 것으로, 실제 사용에는 방해가 되지 않습니다.',
      ],
      shareTitle: '내 링크를 공유하면 좋은 점',
      share: [
        '내 초대 링크를 공유하면 다음 사람이 그 링크로 가입할 수 있습니다. 새 링크는 보통 남은 횟수가 1회이며, 여러 번 쓸 수 있는 링크는 남은 횟수를 입력하면 됩니다. 마지막 신고 30일 뒤에 다시 등록할 수 있습니다. 이미 공유한 링크를 다시 넣으면 남은 횟수가 새로 고쳐집니다. 공유된 링크가 많을수록 릴레이가 오래 이어집니다.',
      ],
      linksIntro: '다른 서비스의 초대도 같은 방식으로 공유됩니다.',
    },
  });
  Object.assign(I18N.en, {
    guideTitle: 'How to use an Instinct invite link',
    rateLimited: 'Too many requests. Please try again in a moment.',
    shareNotice: 'Submitting fake or invalid links may lead to IP restriction. Please share only your own link that actually works.',
    alreadyReported: 'You already reported this link.',
    prevPage: 'Prev', nextPage: 'Next',
    guide: {
      intro: [
        'Instinct is a personal AI assistant you text or call via iMessage, WhatsApp or email. There is no app to install. Fees and conditions follow the policy of each service. Instinct has no invite code: invites are private links only, like app.instinct.com/invite?t=…, and there is no code to type in.',
        'This page is a community pool of Instinct invite links shared by users. Draw one link at random with no sign-up, join right away, and once you are in, share your own invite link so the next person can join.',
      ],
      stepsTitle: 'How to get a link and join',
      steps: [
        ['Draw a random link', 'Press the draw button in the card above to get one valid invite link at random, or pick one from the pool list below. Listed links are partly masked; pressing copy reveals and copies the full link.'],
        ['Open the link', 'Open the invite link you received. It looks like app.instinct.com/invite?t=… and the link itself is the invite — there is no invite code to enter.'],
        ['Confirm by phone', 'After opening the link, enter your phone number and confirm with the 6-digit sign-in code texted to you. That 6-digit code is a one-time sign-in code for your own number, not a shareable invite code. Never tell it to anyone and never enter it on this page.'],
        ['Share your link', 'Add your own Instinct invite link to the pool so the next person can join.'],
      ],
      exhaustedTitle: 'If a link is exhausted or does not work',
      exhausted: [
        'An invite link usually works once, so a link someone already used may not open. If a link does not work, report it as exhausted and draw a new one. One or two reports deprioritise it in draws, and reports from three different people remove it from the pool. Merely showing a link never removes it, and the uses shown next to a link are a reference value stated by the sharer.',
        'You can also join without an invite link: register your phone number on the waitlist at instinct.com or app.instinct.com.',
      ],
      poolTitle: 'How the pool works',
      pool: [
        'The pool collects invite links shared by users. A random draw prefers links with no reports, and the pool list is paged 10 at a time with numbered pages. You can sort by random, most uses left, or newest.',
        'Listed links show only the beginning, like app.instinct.com/invite?t=ab••••; the full link is revealed one at a time when you copy it. This stops bulk scraping that would drain the pool, without getting in the way of real use.',
      ],
      shareTitle: 'Why share your link',
      share: [
        'When you share your invite link, the next person can join with it. A new link usually has 1 use left; if yours can be used more than once, enter the remaining uses in the share card. You can share it again 30 days after the last report. Re-entering a link you already shared refreshes its remaining uses. The more links are shared, the longer the relay runs.',
      ],
      linksIntro: 'Invites for other services are shared the same way.',
    },
  });
  Object.assign(I18N.es, {
    guideTitle: 'Cómo usar un enlace de invitación de Instinct',
    rateLimited: 'Demasiadas solicitudes. Inténtalo de nuevo en un momento.',
    shareNotice: 'Enviar enlaces falsos o no válidos puede llevar a la restricción de tu IP. Comparte solo tu propio enlace que realmente funcione.',
    alreadyReported: 'Ya reportaste este enlace.',
    prevPage: 'Anterior', nextPage: 'Siguiente',
    guide: {
      intro: [
        'Instinct es un asistente personal de IA al que escribes o llamas por iMessage, WhatsApp o correo electrónico. No hay que instalar ninguna app. Las tarifas y condiciones siguen las normas de cada servicio. Instinct no tiene código de invitación: las invitaciones son solo enlaces privados, como app.instinct.com/invite?t=…, y no hay ningún código que escribir.',
        'Esta página es un fondo comunitario de enlaces de invitación de Instinct compartidos por los usuarios. Obtén un enlace al azar sin registrarte, únete enseguida y, una vez dentro, comparte tu propio enlace para que la siguiente persona pueda unirse.',
      ],
      stepsTitle: 'Cómo obtener un enlace y unirte',
      steps: [
        ['Obtén un enlace al azar', 'Pulsa el botón de la tarjeta de arriba para obtener un enlace de invitación válido al azar, o elige uno de la lista de abajo. Los enlaces de la lista están parcialmente ocultos; al pulsar copiar se revela y se copia el enlace completo.'],
        ['Abre el enlace', 'Abre el enlace de invitación que recibiste. Tiene la forma app.instinct.com/invite?t=… y el enlace en sí es la invitación: no hay ningún código de invitación que introducir.'],
        ['Confirma por teléfono', 'Después de abrir el enlace, introduce tu número de teléfono y confírmalo con el código de inicio de sesión de 6 dígitos enviado por SMS. Ese código es de un solo uso para tu propio número, no es un código de invitación para compartir. No se lo digas a nadie ni lo introduzcas en esta página.'],
        ['Comparte tu enlace', 'Añade tu propio enlace de invitación de Instinct al fondo para que la siguiente persona pueda unirse.'],
      ],
      exhaustedTitle: 'Si un enlace está agotado o no funciona',
      exhausted: [
        'Un enlace de invitación suele funcionar una sola vez, así que un enlace ya usado puede no abrirse. Si un enlace no funciona, repórtalo como agotado y obtén uno nuevo. Uno o dos reportes le bajan la prioridad en los sorteos, y los reportes de tres personas distintas lo eliminan del fondo. Mostrar un enlace nunca lo elimina, y los usos junto a cada enlace son un valor de referencia indicado por quien lo compartió.',
        'También puedes unirte sin enlace de invitación: registra tu número de teléfono en la lista de espera en instinct.com o app.instinct.com.',
      ],
      poolTitle: 'Cómo funciona el fondo',
      pool: [
        'El fondo reúne enlaces de invitación compartidos por los usuarios. El sorteo aleatorio prefiere enlaces sin reportes, y la lista se muestra de 10 en 10 con páginas numeradas. Puedes ordenar por aleatorio, más usos restantes o más recientes.',
        'Los enlaces de la lista muestran solo el principio, como app.instinct.com/invite?t=ab••••; el enlace completo se revela de uno en uno al copiarlo. Esto evita la extracción masiva que agotaría el fondo, sin dificultar el uso real.',
      ],
      shareTitle: 'Por qué compartir tu enlace',
      share: [
        'Cuando compartes tu enlace de invitación, la siguiente persona puede unirse con él. Un enlace nuevo suele tener 1 uso restante; si el tuyo se puede usar más de una vez, introduce los usos restantes en la tarjeta de compartir. Puedes volver a compartirlo 30 días después del último reporte. Volver a introducir un enlace ya compartido actualiza sus usos restantes. Cuantos más enlaces se compartan, más dura el relevo.',
      ],
      linksIntro: 'Las invitaciones de otros servicios se comparten de la misma manera.',
    },
  });
  Object.assign(I18N.zh, {
    guideTitle: 'Instinct 邀请链接使用指南',
    rateLimited: '请求过多，请稍后再试。',
    shareNotice: '提交虚假或无效链接可能导致 IP 受限。请只分享你自己真实可用的链接。',
    alreadyReported: '你已经举报过此链接。',
    prevPage: '上一页', nextPage: '下一页',
    guide: {
      intro: [
        'Instinct 是通过 iMessage、WhatsApp 或电子邮件用短信或电话使用的个人 AI 助手，无需安装应用。费用与条件以各服务规定为准。Instinct 没有邀请码：邀请只有私密链接，形如 app.instinct.com/invite?t=…，没有需要输入的代码。',
        '本页是由用户分享的 Instinct 邀请链接组成的社区链接池。无需注册即可随机领取一个链接，马上加入；加入后也分享你自己的邀请链接，让下一个人继续。',
      ],
      stepsTitle: '如何领取链接并加入',
      steps: [
        ['随机领取链接', '点击上方卡片的按钮，随机领取一个有效的邀请链接，也可以从下方链接池列表中挑选。列表中的链接部分被遮挡，点击复制即可显示并复制完整链接。'],
        ['打开链接', '打开你领到的邀请链接。它形如 app.instinct.com/invite?t=…，链接本身就是邀请，没有需要输入的邀请码。'],
        ['用手机确认', '打开链接后输入手机号，再用短信收到的 6 位登录码确认。这 6 位数字是你自己手机号的一次性登录码，不是可分享的邀请码。请勿告诉任何人，也不要在本页输入。'],
        ['分享你的链接', '把你自己的 Instinct 邀请链接加入链接池，让下一个人也能加入。'],
      ],
      exhaustedTitle: '链接已用完或无效时',
      exhausted: [
        '邀请链接通常只能使用一次，已被他人用过的链接可能打不开。如链接无效，请举报为已用完，再领一个。举报 1~2 次会在抽取中降级，三个不同的人举报后将移出链接池。仅仅展示链接不会将其移出，链接旁显示的次数是分享者提供的参考值。',
        '没有邀请链接也可以加入：在 instinct.com 或 app.instinct.com 用手机号加入等候名单即可。',
      ],
      poolTitle: '链接池如何运作',
      pool: [
        '链接池汇集了用户分享的邀请链接。随机抽取优先选择无举报的链接，列表每页显示 10 个并带页码，可按随机、剩余次数最多或最新排序。',
        '列表中的链接只显示开头部分，如 app.instinct.com/invite?t=ab••••；完整链接在复制时逐个显示。这样可以防止批量抓取耗尽链接池，同时不影响正常使用。',
      ],
      shareTitle: '为什么分享你的链接',
      share: [
        '分享你的邀请链接后，下一个人就能用它加入。新链接通常剩余 1 次；如你的链接可多次使用，请在分享卡片中填写剩余次数。最后一次举报满30天后可再次分享。再次输入已分享的链接可刷新其剩余次数。分享的链接越多，接力持续得越久。',
      ],
      linksIntro: '其他服务的邀请也以同样方式分享。',
    },
  });
  Object.assign(I18N.ja, {
    guideTitle: 'Instinct招待リンクの使い方',
    rateLimited: 'リクエストが多すぎます。しばらくしてからもう一度お試しください。',
    shareNotice: '偽のリンクや無効なリンクを登録すると、IPが制限される場合があります。実際に使える自分のリンクだけをシェアしてください。',
    alreadyReported: 'このリンクはすでに報告済みです。',
    prevPage: '前へ', nextPage: '次へ',
    guide: {
      intro: [
        'InstinctはiMessage、WhatsApp、メールでテキストや通話をして使うパーソナルAIアシスタントです。アプリのインストールは不要です。料金と条件は各サービスの規定に従います。Instinctに招待コードはありません。招待は app.instinct.com/invite?t=… のような非公開リンクのみで、入力するコードはありません。',
        'このページはユーザーがシェアしたInstinct招待リンクを集めたコミュニティプールです。登録なしでリンクを1つランダムで受け取ってすぐ参加でき、参加できたら自分の招待リンクもシェアして次の人へつなげましょう。',
      ],
      stepsTitle: 'リンクを受け取って参加する方法',
      steps: [
        ['ランダムでリンクを受け取る', '上のカードのボタンを押すと、有効な招待リンクを1つランダムで受け取れます。下のプール一覧から選ぶこともできます。一覧のリンクは一部が隠れており、コピーを押すと全体が表示されてコピーされます。'],
        ['リンクを開く', '受け取った招待リンクを開いてください。リンクは app.instinct.com/invite?t=… の形で、リンクそのものが招待です。入力する招待コードはありません。'],
        ['電話番号で確認する', 'リンクを開いたら電話番号を入力し、SMSで届く6桁のログインコードで確認します。この6桁のコードは自分の番号宛てのワンタイムログインコードで、共有できる招待コードではありません。誰にも伝えず、このページにも入力しないでください。'],
        ['自分のリンクをシェアする', '自分のInstinct招待リンクをプールに追加して、次の人が参加できるようにしましょう。'],
      ],
      exhaustedTitle: 'リンクが使い切れていたり使えない場合',
      exhausted: [
        '招待リンクは通常1回だけ使えるため、すでに使われたリンクは開けないことがあります。リンクが使えない場合は、使い切れとして報告して新しいリンクを受け取ってください。報告1〜2回で抽選の後回しになり、異なる3人からの報告でプールから外れます。リンクを表示しただけではプールから外れず、リンクの横の回数はシェアした人が示した参考値です。',
        '招待リンクなしでも参加できます。instinct.comまたはapp.instinct.comで電話番号を登録してウェイティングリストに加わることができます。',
      ],
      poolTitle: 'プールの仕組み',
      pool: [
        'プールにはユーザーがシェアした招待リンクが集まっています。ランダム抽選は報告のないリンクを優先し、一覧は10件ずつ番号付きページで表示されます。ランダム、残り回数が多い順、新しい順で並べ替えられます。',
        '一覧のリンクは app.instinct.com/invite?t=ab•••• のように冒頭だけが表示され、全体はコピーするときに1つずつ公開されます。これはリンクを一括収集して使い切る自動取得を防ぐためで、実際の利用の妨げにはなりません。',
      ],
      shareTitle: '自分のリンクをシェアするメリット',
      share: [
        '自分の招待リンクをシェアすると、次の人がそのリンクで参加できます。新しいリンクは通常残り1回で、複数回使える場合はシェアカードに残り回数を入力してください。最後の報告から30日後に再登録できます。すでにシェアしたリンクを再入力すると残り回数が更新されます。シェアされるリンクが多いほど、リレーは長く続きます。',
      ],
      linksIntro: '他のサービスの招待も同じ方式で共有されています。',
    },
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = I18N;
  root.I18N = I18N;
})(typeof window !== 'undefined' ? window : globalThis);
