// Translations — single source of truth, shared by the server
// (Node require) and the browser (loaded as a <script> before app.js).
(function (root) {
  const I18N = {
  ko: {
    privacy: '개인정보 안내',
    shareMine: '내 코드 공유하기', shareAfter: '가입 후 내 코드 공유하기', noOther: '지금은 다른 코드가 없습니다.',
    sharePage: '친구에게 이 페이지 보내기', sharePageCopied: '페이지 주소를 복사했습니다.', sharePageFailed: '주소를 복사하지 못했습니다. 아래 주소를 직접 복사해 주세요.',
    tagline: '커뮤니티 풀 · 메타 뮤즈(Muse) 초대코드 공유 페이지', heroTitle: '뮤즈(Muse) 초대코드, 랜덤으로 받으세요', seoTitle: '뮤즈(Muse) 초대코드 공유 — 메타 뮤즈 랜덤 초대 코드 풀, 10억 토큰 | Muse Code Relay', seoDesc: '지금 공유된 메타 뮤즈 초대코드 {count}개. 랜덤으로 받아 가입 후 48시간 안에 설정에서 입력하면 당신과 코드 주인 모두 10억 Muse 토큰을 받습니다. 내 6자리 코드도 공유할 수 있습니다.', seoDescEmpty: '메타 뮤즈(Muse) 초대코드를 랜덤으로 받으세요. 가입 후 48시간 안에 설정에서 입력하면 당신과 코드 주인 모두 10억 Muse 토큰을 받습니다. 내 6자리 코드도 공유할 수 있습니다.', heroSub: '가입 후 48시간 안에 설정 → 초대 코드 사용에서 코드를 입력하면, 당신과 코드 주인 모두 10억 Muse 토큰을 받습니다. 보상과 조건은 앱 초대 화면에서 확인하세요.', statOpen: '열린 코드', statShared: '공유된 코드', drawBtn: '랜덤 코드 받기', copyBtn: '코드 복사', joinBtn: 'muse.ai/join 열기', newCodeBtn: '새 코드 받기', reportBtn: '이 코드 소진됐어요', drawNote: '코드를 받은 뒤 실제로 사용했는지는 이 풀에서 알 수 없습니다. 코드가 안 되면 다른 코드를 받으세요.', addTitle: '코드 공유하기', addSub: '남은 횟수를 모르면 이 목록에 기본값 30회로 저장합니다.', codeLabel: '초대 코드 (6자)', usesLabel: '남은 횟수', addBtn: '내 코드를 공유하기', checkLabel: '내 코드 상태 확인', checkBtn: '확인', poolTitle: '풀에 있는 코드', searchPh: '코드 검색…', sortRandom: '랜덤', sortUses: '남은 횟수 많은 순', sortNewest: '최신순', loadMore: '더보기 +10', poolEnd: '풀이 여기까지입니다.', faqTitle: '자주 묻는 질문', noscriptJs: '이 페이지에서 실시간 풀의 코드를 받으려면 JavaScript가 필요합니다.', navGet: '코드 받기', navLeave: '코드 공유하기', navPool: '풀', navFaq: '자주 묻는 질문', shortTitle: '한눈에 보기', shortBody: '메타 뮤즈(Muse) 초대 코드를 공유하는 페이지입니다. 코드는 가입 후 48시간 안에 설정에서 입력하세요.', shortFacts: ['코드 형식: 영문자와 숫자 6자리', '보상: 양쪽 모두 10억 Muse 토큰', '기한: 가입 후 48시간 안에 입력', '안 되는 코드: 소진 신고 후 새 코드 받기'], yourCodeTitle: '내 코드', yourCodeSub: '공유한 코드가 아직 열려 있는지, 남은 횟수는 몇 회인지 확인하세요.', yourCodeNote: '방금 받은 코드가 있나요? 위 카드에 표시됩니다. 복사해 48시간 안에 입력한 뒤 “이 코드 사용 완료”를 눌러 주세요.', unofficial: '비공식 커뮤니티 페이지입니다. Meta가 운영하지 않습니다.', footer: '메타 뮤즈(Muse) 초대코드를 공유하는 페이지입니다. 추가한 코드는 공개됩니다. 보상과 기한은 Muse 정책을 따릅니다. 요금과 조건은 각 서비스 정책을 따릅니다.', footerAbout: '이 풀은 사용자들이 공유한 Muse 초대 코드 목록입니다. 누구나 코드를 받아 가입하고, 코드 주인과 함께 10억 Muse 토큰을 받을 수 있습니다.', footerRelays: '다른 릴레이',
    usesLeft: (n) => `남은 사용 ${n}회`, reported: '신고됨', emptyPool: '풀이 비어 있습니다. 첫 코드를 공유해 릴레이를 시작하세요.', emptyTitle: "지금 받을 수 있는 코드가 없습니다", emptyShare: "초대 코드가 있다면 아래 공유 칸에 넣어 다음 사람이 받을 수 있게 해 주세요.", emptyOfficial: "다른 가입 방법은 공식 사이트에서 확인하세요", carouselLabel: "Muse 코드 릴레이 이용 방법", copied: '코드를 복사했습니다.', alreadyShared: '이미 공유된 코드입니다.', excluded: '신고로 제외된 코드입니다. 마지막 신고 30일 뒤에 다시 등록할 수 있습니다.', added: '코드를 공유했습니다.', reported1: '소진 신고를 접수했습니다. 이 코드가 뽑힐 확률이 낮아졌습니다.', reported2: '신고가 3회 누적되어 풀에서 제외됐습니다.', confirmReport: '이 코드를 소진 처리할까요?', invalidCode: '코드는 영문자와 숫자 6자여야 합니다.', codeOpen: (n) => `이 코드는 열려 있습니다. 남은 사용 ${n}회.`, codeExhausted: '이 코드는 소진됐습니다.', codeNotFound: '풀에 없는 코드입니다.', serverError: '서버 오류가 발생했습니다. 다시 시도해 주세요.', busy: '접속자가 많아 잠시 후 다시 시도합니다.', busyPressAgain: '접속자가 많습니다. 잠시 후 다시 눌러 주세요.', noCode: '받을 수 있는 코드가 없습니다.',
    slides: [
      { title: '랜덤 코드 받기', body: '풀에서 코드 하나를 무작위로 받으세요. 복사 한 번이면 됩니다. 코드는 영문자와 숫자 6자리입니다.', cta: '랜덤 코드 받기' },
      { title: '48시간 안에 등록', body: '가입 후 48시간 안에 Muse 설정에서 초대 코드를 입력하세요.', cta: 'muse.ai/join 열기' },
      { title: '코드 공유하기', body: '가입이 끝나면 내 초대 코드도 공유해 다음 사람을 이어 주세요. 공유한 코드는 공개되며, 코드 옆 남은 횟수는 공유자가 밝힌 참고값입니다.', cta: '코드 공유하기' },
    ],
    faq: [
      ['보상은 무엇인가요?', '가입 후 48시간 안에 코드를 사용하면 당신과 코드 주인 모두 10억 Muse 토큰을 받습니다. 보상과 조건은 앱 초대 화면에서 확인하세요.'],
      ['코드는 어디에 입력하나요?', '가입 후 48시간 안에 Muse 설정에서 초대 코드를 입력하세요.'],
      ['코드는 몇 자리인가요?', '영문자와 숫자로 된 6자리 코드입니다. 대소문자를 구분하지 않습니다.'],
      ['코드가 안 되면 어떻게 하나요?', '소진 신고를 눌러 알려 주고 새 코드를 받으세요. 신고가 1~2회 쌓이면 뽑힐 확률이 낮아지고, 3회 쌓이면 풀에서 제외됩니다.'],
      ['내 코드를 공유하면 어떻게 되나요?', '풀에 공개됩니다. 코드 옆 남은 횟수는 공유자가 밝힌 참고값이며, 코드를 보여준 것만으로 차감되지 않습니다. 소진 신고가 3회 누적되면 풀에서 빠집니다.'],
      ['코드 하나로 몇 명이 가입할 수 있나요?', '코드마다 다릅니다. 남은 횟수는 앱의 초대 화면에서 확인하세요. 이 목록의 횟수는 공유자가 적은 참고값입니다.'],
      ['내 코드가 쓰였는지 어떻게 아나요?', '이 풀에서는 알 수 없습니다. 가입 확인 절차는 없으며, 코드가 소진되면 소진 신고 3회 누적으로 풀에서 빠집니다.'],
      ['이 페이지는 무엇인가요?', '메타 뮤즈(Muse) 초대코드를 공유하는 페이지입니다. 코드는 공개되며, 보상과 기한은 Muse 정책을 따릅니다. 요금과 조건은 각 서비스 정책을 따릅니다.'],
      ['풀이 비어 있으면 어떻게 하나요?', '내 코드를 먼저 공유해 릴레이를 시작하거나, 나중에 다시 확인하세요.'],
      ['내 코드를 삭제할 수 있나요?', '풀에서 직접 삭제하는 기능은 없습니다. 코드가 안 되면 소진 신고를 눌러 풀에서 제외되게 하세요.'],
      ['한국에서 쓸 수 있나요?', '네. 한국에서 muse.ai 웹과 iOS·Android 앱으로 이용할 수 있습니다.'],
      ['요금은 어디서 확인하나요?', 'Meta 고객센터의 Muse 구독 안내에서 최신 요금과 조건을 확인하세요.', 'https://www.meta.com/ko-kr/help/subscriptions/1021145227643680/'],
    ] },
  en: {
    privacy: 'Privacy notice',
    shareMine: 'Share my code', shareAfter: 'Share my code after joining', noOther: 'There’s no other code right now.',
    sharePage: 'Send this page to a friend', sharePageCopied: 'Page link copied.', sharePageFailed: 'Couldn’t copy the link. Copy the address below.',
    tagline: 'Community pool · a page for sharing Meta’s Muse invite codes', heroTitle: 'Muse invite codes, drawn at random', seoTitle: 'Muse Invite Codes — Random Pool, 1 Billion Tokens | Muse Relay', seoDesc: '{count} Muse invite codes. Get a Muse invite code and enter it in Settings within 48 hours of signing up. Check the app for reward terms.', seoDescEmpty: 'Get a Muse invite code and enter it in Settings within 48 hours of signing up. Check the app for reward terms.', heroSub: 'Redeem a code in Settings → Redeem invite code within 48 hours of joining and both you and the code owner get 1 billion Muse tokens. Check the app’s invite screen for rewards and terms.', statOpen: 'Open codes', statShared: 'Codes shared', drawBtn: 'Draw a random code', copyBtn: 'Copy code', joinBtn: 'Open muse.ai/join', newCodeBtn: 'Get a new code', reportBtn: 'This code is exhausted', drawNote: 'After a code is taken, this pool cannot tell whether it was actually used. If a code does not work, take another.', addTitle: 'Share your code', addSub: 'If you’re unsure how many uses remain, this list defaults to 30.', codeLabel: 'Invite code (6 characters)', usesLabel: 'Uses left', addBtn: 'Share my code', checkLabel: "Check my code's status", checkBtn: 'Check', poolTitle: 'In the pool', searchPh: 'Search codes…', sortRandom: 'Random', sortUses: 'Most uses left', sortNewest: 'Newest', loadMore: 'Load more +10', poolEnd: "That's the whole pool.", faqTitle: 'Frequently asked questions', noscriptJs: 'This page needs JavaScript to draw codes from the live pool.', navGet: 'Get a code', navLeave: 'Share a code', navPool: 'Pool', navFaq: 'FAQ', shortTitle: 'The short answer', shortBody: 'Find and share invite codes for Meta’s Muse here. Enter your code in Settings within 48 hours of signing up.', shortFacts: ['Code format: 6 alphanumeric characters', 'Reward: 1 billion Muse tokens for both sides', 'Deadline: redeem within 48 hours of joining', 'Dead code: report it as exhausted and draw a new one'], yourCodeTitle: 'Your code', yourCodeSub: 'Check whether a code you added is still open, and how many uses it has left.', yourCodeNote: 'Drawn a code just now? It shows in the card above — copy it, redeem it within 48 hours, then press “I redeemed this code”.', unofficial: 'This is an unofficial community page. It is not run by or affiliated with Meta.', footer: 'A page for sharing Meta’s Muse invite codes. Codes you add are public. Rewards and the deadline follow Muse. Fees and conditions follow each service’s policy.', footerAbout: 'This pool is a community list of Muse invite codes shared by users, so anyone can draw one, join, and earn 1 billion Muse tokens with the code owner.', footerRelays: 'More relays',
    usesLeft: (n) => `${n} uses left`, reported: 'Reported', emptyPool: 'The pool is empty. Share the first code to start the relay.', emptyTitle: "No codes are available right now", emptyShare: "If you have an invite code, share it in the form below so the next person can join.", emptyOfficial: "Check the official site for other ways to join", carouselLabel: "How to use the Muse Code Relay", copied: 'Code copied.', alreadyShared: 'This code has already been shared.', excluded: 'This code was removed after reports. You can share it again 30 days after the last report.', added: 'Code shared.', reported1: 'Report received. This code is now less likely to be drawn.', reported2: 'Three reports: this code was removed from the pool.', confirmReport: 'Mark this code as exhausted?', invalidCode: 'Code must be 6 alphanumeric characters.', codeOpen: (n) => `This code is open. ${n} uses left.`, codeExhausted: 'This code is exhausted.', codeNotFound: 'This code is not in the pool.', serverError: 'Server error. Please try again.', busy: 'Too many visitors right now. Please try again in a moment.', busyPressAgain: 'Too many visitors right now. Please press again in a moment.', noCode: 'No code is available to draw.',
    slides: [
      { title: 'Draw a random code', body: 'Get one random code from the pool. One copy is all it takes. Codes are 6 alphanumeric characters.', cta: 'Draw a random code' },
      { title: 'Redeem within 48 hours', body: 'Enter the invite code in Muse Settings within 48 hours of signing up.', cta: 'Open muse.ai/join' },
      { title: 'Share your code', body: 'Once you are in, share your own invite code so the next person can join. Codes you share are public, and the uses left shown next to a code is a reference value stated by the sharer.', cta: 'Share your code' },
    ],
    faq: [
      ['What is the reward?', 'If you redeem a code within 48 hours of joining, you and the code owner both get 1 billion Muse tokens. Check the app’s invite screen for rewards and terms.'],
      ['Where do I enter the code?', 'Enter the invite code in Muse Settings within 48 hours of signing up.'],
      ['How long is a code?', 'A 6-character alphanumeric code. It is not case-sensitive.'],
      ['What if a code does not work?', 'Report it as exhausted and draw a new one. One or two reports make it less likely to be drawn. Three remove it from the pool.'],
      ['What happens when I share my code?', 'It becomes public in the pool. The uses left shown next to it is a reference value stated by the sharer, and merely showing the code deducts nothing. It leaves the pool after three exhausted reports.'],
      ['How many people can join with one code?', 'It varies by code. Check the invite screen in the app for remaining uses. The count here is an estimate from the person who shared the code.'],
      ['How do I know if my code was used?', 'This pool cannot tell. There is no join-confirmation step; an exhausted code leaves the pool after three exhausted reports.'],
      ['What is this page?', 'A page for sharing Meta’s Muse invite codes. Codes are public, and rewards and deadlines follow Muse. Fees and terms follow each service’s policies.'],
      ['What if the pool is empty?', 'Share your own code to start the relay, or check back later.'],
      ['Can I delete my code?', 'There is no delete button in the pool. If a code stops working, report it as exhausted so it leaves the pool.'],
      ['Can I use Muse in South Korea?', 'Yes. Muse is available in South Korea at muse.ai and on iOS and Android.'],
      ['Where can I check pricing?', 'See the Muse subscription guide in the Meta Help Center for current prices and terms.', 'https://www.meta.com/ko-kr/help/subscriptions/1021145227643680/'],
    ] },
  es: {
    privacy: 'Aviso de privacidad',
    shareMine: 'Compartir mi código', shareAfter: 'Compartir mi código después de registrarme', noOther: 'Ahora mismo no hay otro código.',
    sharePage: 'Enviar esta página a alguien', sharePageCopied: 'Enlace de la página copiado.', sharePageFailed: 'No se pudo copiar el enlace. Copia la dirección de abajo.',
    tagline: 'Fondo comunitario · una página para compartir códigos de invitación de Muse de Meta', heroTitle: 'Obtén un código de invitación de Muse, al azar', seoTitle: 'Códigos de Muse — Fondo aleatorio, 1.000 M de tokens | Muse Relay', seoDesc: '{count} códigos de Muse. Consigue un código de Muse e introdúcelo en Ajustes en las 48 horas siguientes al registro. Consulta las condiciones en la app.', seoDescEmpty: 'Consigue un código de Muse e introdúcelo en Ajustes en las 48 horas siguientes al registro. Consulta las condiciones en la app.', heroSub: 'Canjea un código en Ajustes → Canjear código de invitación dentro de las 48 horas posteriores a unirte y tanto tú como el dueño del código recibiréis mil millones de tokens de Muse. Consulta las recompensas y condiciones en la pantalla de invitaciones de la app.', statOpen: 'Códigos abiertos', statShared: 'Códigos compartidos', drawBtn: 'Obtener un código al azar', copyBtn: 'Copiar código', joinBtn: 'Abrir muse.ai/join', newCodeBtn: 'Obtener un código nuevo', reportBtn: 'Este código está agotado', drawNote: 'Después de tomar un código, este fondo no puede saber si realmente se usó. Si un código no funciona, toma otro.', addTitle: 'Comparte tu código', addSub: 'Si no sabes cuántos usos quedan, esta lista guarda 30 de forma predeterminada.', codeLabel: 'Código de invitación (6 caracteres)', usesLabel: 'Usos restantes', addBtn: 'Compartir mi código', checkLabel: 'Comprobar el estado de mi código', checkBtn: 'Comprobar', poolTitle: 'En el fondo', searchPh: 'Buscar códigos…', sortRandom: 'Aleatorio', sortUses: 'Más usos restantes', sortNewest: 'Más recientes', loadMore: 'Ver más +10', poolEnd: 'Eso es todo el fondo.', faqTitle: 'Preguntas frecuentes', noscriptJs: 'Esta página necesita JavaScript para obtener códigos del fondo en vivo.', navGet: 'Obtener un código', navLeave: 'Compartir un código', navPool: 'Fondo', navFaq: 'Preguntas', shortTitle: 'La respuesta corta', shortBody: 'Aquí puedes compartir códigos de invitación para Muse de Meta. Introduce el tuyo en Ajustes en las 48 horas siguientes al registro.', shortFacts: ['Formato: 6 caracteres alfanuméricos', 'Recompensa: mil millones de tokens de Muse para ambas partes', 'Plazo: canjear dentro de las 48 horas posteriores a unirte', 'Código inválido: repórtalo como agotado y obtén uno nuevo'], yourCodeTitle: 'Tu código', yourCodeSub: 'Comprueba si un código que añadiste sigue abierto y cuántos usos le quedan.', yourCodeNote: '¿Acabas de obtener un código? Aparece en la tarjeta de arriba: cópialo, canjéalo en 48 horas y pulsa «Canjeé este código».', unofficial: 'Esta es una página comunitaria no oficial. No está gestionada por Meta ni afiliada a esta empresa.', footer: 'Una página para compartir códigos de invitación de Muse de Meta. Los códigos que añades son públicos. Las recompensas y el plazo siguen las normas de Muse. Las tarifas y condiciones siguen las normas de cada servicio.', footerAbout: 'Este fondo es una lista comunitaria de códigos de invitación de Muse compartidos por los usuarios: cualquiera puede tomar uno, unirse y ganar mil millones de tokens de Muse junto con el dueño del código.', footerRelays: 'Más relevos',
    usesLeft: (n) => `${n} usos restantes`, reported: 'Reportado', emptyPool: 'El fondo está vacío. Comparte el primer código para iniciar el relevo.', emptyTitle: "Ahora mismo no hay códigos disponibles", emptyShare: "Si tienes un código de invitación, compártelo en el formulario de abajo para que la siguiente persona pueda unirse.", emptyOfficial: "Consulta el sitio oficial para ver otras formas de unirte", carouselLabel: "Cómo usar el relevo de códigos de Muse", copied: 'Código copiado.', alreadyShared: 'Este código ya se ha compartido.', excluded: 'Este código se retiró tras recibir reportes. Puedes volver a compartirlo 30 días después del último reporte.', added: 'Código compartido.', reported1: 'Reporte recibido. Este código ahora tiene menos probabilidades de salir.', reported2: 'Tres reportes: este código fue eliminado del fondo.', confirmReport: '¿Marcar este código como agotado?', invalidCode: 'El código debe tener 6 caracteres alfanuméricos.', codeOpen: (n) => `Este código está abierto. ${n} usos restantes.`, codeExhausted: 'Este código está agotado.', codeNotFound: 'Este código no está en el fondo.', serverError: 'Error del servidor. Inténtalo de nuevo.', busy: 'Hay demasiados visitantes. Inténtalo de nuevo en un momento.', busyPressAgain: 'Hay demasiados visitantes. Vuelve a pulsar en un momento.', noCode: 'No hay ningún código disponible.',
    slides: [
      { title: 'Obtén un código al azar', body: 'Recibe un código aleatorio del fondo. Basta con copiarlo. Los códigos tienen 6 caracteres alfanuméricos.', cta: 'Obtener un código al azar' },
      { title: 'Canjéalo en 48 horas', body: 'Introduce el código en Ajustes de Muse en las 48 horas siguientes al registro.', cta: 'Abrir muse.ai/join' },
      { title: 'Comparte tu código', body: 'Una vez dentro, comparte tu propio código de invitación para que la siguiente persona pueda unirse. Los códigos que compartes son públicos y los usos restantes junto a un código son un valor de referencia indicado por quien lo compartió.', cta: 'Comparte tu código' },
    ],
    faq: [
      ['¿Cuál es la recompensa?', 'Si canjeas un código dentro de las 48 horas posteriores a unirte, tú y el dueño del código recibiréis mil millones de tokens de Muse. Consulta las recompensas y condiciones en la pantalla de invitaciones de la app.'],
      ['¿Dónde introduzco el código?', 'Introduce el código en Ajustes de Muse en las 48 horas siguientes al registro.'],
      ['¿Cuántos caracteres tiene un código?', 'Un código alfanumérico de 6 caracteres. No distingue entre mayúsculas y minúsculas.'],
      ['¿Qué hago si un código no funciona?', 'Repórtalo como agotado y obtén uno nuevo. Uno o dos reportes reducen la probabilidad de que salga. Tres lo eliminan del fondo.'],
      ['¿Qué pasa cuando comparto mi código?', 'Se vuelve público en el fondo. Los usos restantes junto al código son un valor de referencia indicado por quien lo compartió, y mostrar el código no descuenta nada. Sale del fondo tras tres reportes de agotamiento.'],
      ['¿Cuántas personas pueden registrarse con un mismo código?', 'Depende del código. Consulta los usos restantes en la pantalla de invitaciones de la app. La cifra de esta lista es una estimación de quien compartió el código.'],
      ['¿Cómo sé si se usó mi código?', 'Este fondo no puede saberlo. No hay un paso de confirmación de registro; un código agotado sale del fondo tras tres reportes de agotamiento.'],
      ['¿Qué es esta página?', 'Una página para compartir códigos de invitación de Muse de Meta. Los códigos son públicos y las recompensas y los plazos siguen las normas de Muse. Las tarifas y condiciones dependen de cada servicio.'],
      ['¿Qué hago si el fondo está vacío?', 'Comparte tu propio código para iniciar el relevo o vuelve más tarde.'],
      ['¿Puedo eliminar mi código?', 'No hay botón para eliminarlo. Si un código deja de funcionar, repórtalo como agotado para que salga del fondo.'],
      ['¿Puedo usar Muse en Corea del Sur?', 'Sí. En Corea del Sur puedes usar muse.ai y las apps para iOS y Android.'],
      ['¿Dónde puedo consultar los precios?', 'Consulta los precios y condiciones en la guía de suscripciones de Muse del servicio de ayuda de Meta.', 'https://www.meta.com/ko-kr/help/subscriptions/1021145227643680/'],
    ] },
  zh: {
    privacy: '隐私说明',
    shareMine: '分享我的邀请码', shareAfter: '注册后分享我的邀请码', noOther: '目前没有其他邀请码。',
    sharePage: '把本页发给朋友', sharePageCopied: '已复制本页链接。', sharePageFailed: '无法复制链接，请手动复制下方地址。',
    tagline: '社区代码池 · 分享 Meta Muse 邀请码的页面', heroTitle: '随机领取一个 Muse 邀请码', seoTitle: 'Muse 邀请码分享 — 随机邀请码池，10 亿代币 | Muse Code Relay', seoDesc: '目前已分享的 Meta Muse 邀请码 {count} 个。随机领取，在加入后 48 小时内于设置中兑换，你和码主都可获得 10 亿 Muse 代币。也可以分享你自己的 6 位邀请码。', seoDescEmpty: '随机领取 Meta Muse 邀请码。在加入后 48 小时内于设置中兑换，你和码主都可获得 10 亿 Muse 代币。也可以分享你自己的 6 位邀请码。', heroSub: '在加入后 48 小时内，于“设置 → 兑换邀请码”输入邀请码，你和码主都可获得 10 亿 Muse 代币。奖励及条件请查看应用内的邀请页面。', statOpen: '当前邀请码', statShared: '已分享代码', drawBtn: '随机领取代码', copyBtn: '复制代码', joinBtn: '打开 muse.ai/join', newCodeBtn: '领取新代码', reportBtn: '此代码已用完', drawNote: '领取代码后，本代码池无法确认它是否真的被使用。如代码无效，请再领一个。', addTitle: '分享你的代码', addSub: '如果不清楚剩余次数，本列表默认记为 30 次。', codeLabel: '邀请码（6 个字符）', usesLabel: '剩余次数', addBtn: '分享我的代码', checkLabel: '查询我的代码状态', checkBtn: '查询', poolTitle: '代码池', searchPh: '搜索代码…', sortRandom: '随机', sortUses: '剩余次数最多', sortNewest: '最新', loadMore: '加载更多 +10', poolEnd: '代码池就这么多了。', faqTitle: '常见问题', noscriptJs: '此页面需要启用 JavaScript 才能从实时代码池中领取代码。', navGet: '领取代码', navLeave: '分享代码', navPool: '代码池', navFaq: '常见问题', shortTitle: '一句话总结', shortBody: '这里可以分享 Meta Muse 邀请码。请在注册后 48 小时内到设置中输入邀请码。', shortFacts: ['代码格式：6 位字母数字组合', '奖励：双方各得 10 亿 Muse 代币', '期限：加入后 48 小时内兑换', '无效代码：标记为已用完后领取新代码'], yourCodeTitle: '我的代码', yourCodeSub: '查询你添加的代码是否仍在列表中，以及剩余次数。', yourCodeNote: '刚领取了代码？它显示在上方的卡片中，复制后在 48 小时内兑换，并点击“我已使用此代码”。', unofficial: '这是非官方的社区页面，并非由 Meta 运营，也与其没有关联。', footer: '分享 Meta Muse 邀请码的页面。你添加的代码是公开的。奖励与期限以 Muse 规定为准。费用与条件以各服务规定为准。', footerAbout: '这个代码池是由用户分享的 Muse 邀请码列表，任何人都可以领取代码、加入 Muse，并与代码主人一起获得 10 亿 Muse 代币。', footerRelays: '更多接力',
    usesLeft: (n) => `剩余 ${n} 次`, reported: '已被举报', emptyPool: '代码池是空的。分享第一个代码，开始接力吧。', emptyTitle: "目前没有可领取的代码", emptyShare: "如果你有邀请码，请在下方表单中分享，让下一个人也能加入。", emptyOfficial: "其他加入方式请查看官方网站", carouselLabel: "Muse 代码接力使用方法", copied: '已复制代码。', alreadyShared: '此代码已分享。', excluded: '此代码因举报已被移除。最后一次举报满30天后可再次分享。', added: '代码已分享。', reported1: '已收到举报，此代码被抽中的概率降低了。', reported2: '累计举报 3 次，此代码已移出代码池。', confirmReport: '要把此代码标记为已用完吗？', invalidCode: '代码须为 6 位字母或数字。', codeOpen: (n) => `此代码仍在列表中，剩余 ${n} 次。`, codeExhausted: '此代码已用完。', codeNotFound: '代码池中没有这个代码。', serverError: '服务器出错，请重试。', busy: '当前访问人数过多，请稍后再试。', busyPressAgain: '当前访问人数过多，请稍后再按一次。', noCode: '暂无可领取的代码。',
    slides: [
      { title: '随机领取代码', body: '从代码池随机领取一个代码，复制即可。代码为 6 位字母数字组合。', cta: '随机领取代码' },
      { title: '48 小时内兑换', body: '请在注册后 48 小时内到 Muse 设置中输入邀请码。', cta: '打开 muse.ai/join' },
      { title: '分享你的代码', body: '加入后，把自己的邀请码也分享，让下一个人继续接力。分享的代码是公开的，代码旁的剩余次数是分享者填写的参考值。', cta: '分享你的代码' },
    ],
    faq: [
      ['奖励是什么？', '加入后 48 小时内兑换代码，你和码主都可获得 10 亿 Muse 代币。奖励及条件请查看应用内的邀请页面。'],
      ['在哪里输入代码？', '请在注册后 48 小时内到 Muse 设置中输入邀请码。'],
      ['代码有几位？', '6 位字母数字代码，不区分大小写。'],
      ['代码无效怎么办？', '点击举报为已用完，再领一个。被举报 1~2 次后被抽中的概率会降低，3 次移出代码池。'],
      ['分享我的代码会怎样？', '它会公开在代码池中。代码旁的剩余次数是分享者填写的参考值，仅展示代码不会扣除次数。被举报已用完累计 3 次后退出代码池。'],
      ['一个邀请码可以供多少人注册？', '每个邀请码都不同。请在应用的邀请页面查看剩余次数。这里的次数由分享者填写，仅供参考。'],
      ['怎么知道我的代码被用了？', '本代码池无法得知。没有确认注册的步骤；代码用完后，被举报已用完累计 3 次即退出代码池。'],
      ['这是什么页面？', '分享 Meta Muse 邀请码的页面。代码是公开的，奖励与期限以 Muse 规定为准。费用与条件以各服务规定为准。'],
      ['代码池空了怎么办？', '先分享自己的代码开始接力，或稍后再来查看。'],
      ['能删除我的代码吗？', '代码池没有删除按钮。如代码失效，可举报为已用完，让它退出代码池。'],
      ['在韩国可以使用 Muse 吗？', '可以。在韩国可通过 muse.ai 网页或 iOS 和 Android 应用使用 Muse。'],
      ['在哪里查看价格？', '请在 Meta 帮助中心的 Muse 订阅指南查看最新价格和条件。', 'https://www.meta.com/ko-kr/help/subscriptions/1021145227643680/'],
    ] },
  ja: {
    privacy: 'プライバシーについて',
    shareMine: '自分のコードを共有する', shareAfter: '登録後に自分のコードを共有する', noOther: '現在、ほかのコードはありません。',
    sharePage: 'このページを友だちに送る', sharePageCopied: 'このページのリンクをコピーしました。', sharePageFailed: 'コピーできませんでした。下のアドレスをコピーしてください。',
    tagline: 'コミュニティプール · MetaのMuse招待コードを共有するページ', heroTitle: 'Muse招待コードをランダムで受け取る', seoTitle: 'Muse招待コード共有 — ランダム招待コードプール、10億トークン | Muse Code Relay', seoDesc: '現在共有されているMeta Muse招待コード{count}件。ランダムで受け取り、参加から48時間以内に設定で使うと、あなたとコードの持ち主の両方が10億Museトークンを受け取れます。自分の6文字コードもシェアできます。', seoDescEmpty: 'Meta Muse招待コードをランダムで受け取りましょう。参加から48時間以内に設定で使うと、あなたとコードの持ち主の両方が10億Museトークンを受け取れます。自分の6文字コードもシェアできます。', heroSub: '参加から48時間以内に「設定 → 招待コードを使う」でコードを入力すると、あなたとコードの持ち主の両方が10億Museトークンを受け取れます。特典と条件はアプリの招待画面でご確認ください。', statOpen: '掲載中のコード', statShared: '共有されたコード', drawBtn: 'ランダムでコードを受け取る', copyBtn: 'コードをコピー', joinBtn: 'muse.ai/joinを開く', newCodeBtn: '新しいコードを受け取る', reportBtn: 'このコードは使い切れています', drawNote: 'コードを受け取った後、実際に使われたかどうかはこのプールでは分かりません。使えない場合は別のコードを受け取ってください。', addTitle: 'コードをシェアする', addSub: '残り回数がわからない場合、この一覧では初期値の30回で登録します。', codeLabel: '招待コード（6文字）', usesLabel: '残り回数', addBtn: '自分のコードをシェアする', checkLabel: '自分のコードの状態を確認', checkBtn: '確認', poolTitle: 'プール内のコード', searchPh: 'コードを検索…', sortRandom: 'ランダム', sortUses: '残り回数が多い順', sortNewest: '新しい順', loadMore: 'もっと見る +10', poolEnd: 'プールは以上です。', faqTitle: 'よくある質問', noscriptJs: 'このページでライブプールからコードを受け取るには JavaScript が必要です。', navGet: 'コードを受け取る', navLeave: 'コードをシェアする', navPool: 'プール', navFaq: 'よくある質問', shortTitle: '要点', shortBody: 'MetaのMuseの招待コードを共有するページです。登録後48時間以内に設定画面でコードを入力してください。', shortFacts: ['コード形式：英数字6文字', '報酬：両方に10億Museトークン', '期限：参加から48時間以内に入力', '使えないコード：使い切り報告をして新しいコードを受け取る'], yourCodeTitle: '自分のコード', yourCodeSub: 'シェアしたコードがまだ掲載されているか、残り回数を確認できます。', yourCodeNote: '今受け取ったコードは上のカードに表示されます。コピーして48時間以内に入力し、「このコードを使いました」を押してください。', unofficial: '非公式のコミュニティページです。Metaが運営するものではなく、提携もしていません。', footer: 'MetaのMuse招待コードを共有するページです。追加したコードは公開されます。報酬と期限はMuseの規定に従います。料金と条件は各サービスの規定に従います。', footerAbout: 'このプールはユーザーが共有した Muse 招待コードの一覧です。誰でもコードを受け取って参加し、コードの持ち主と一緒に 10 億 Muse トークンを獲得できます。', footerRelays: '他のリレー',
    usesLeft: (n) => `残り${n}回`, reported: '報告済み', emptyPool: 'プールは空です。最初のコードをシェアしてリレーを始めましょう。', emptyTitle: "現在受け取れるコードがありません", emptyShare: "招待コードをお持ちの方は、下のフォームで共有して次の人が参加できるようにしてください。", emptyOfficial: "その他の参加方法は公式サイトでご確認ください", carouselLabel: "Muse コードリレーの使い方", copied: 'コードをコピーしました。', alreadyShared: 'このコードはすでにシェアされています。', excluded: 'このコードは報告により除外されました。最後の報告から30日後に再登録できます。', added: 'コードをシェアしました。', reported1: '報告を受け付けました。このコードは抽選で選ばれにくくなります。', reported2: '報告が3回たまったため、プールから外れました。', confirmReport: 'このコードを使い切れたものとして報告しますか？', invalidCode: 'コードは英数字6文字である必要があります。', codeOpen: (n) => `このコードは掲載中です。残り${n}回。`, codeExhausted: 'このコードは使い切れています。', codeNotFound: 'このコードはプールにありません。', serverError: 'サーバーエラーが発生しました。もう一度お試しください。', busy: 'アクセスが集中しています。しばらくしてからもう一度お試しください。', busyPressAgain: 'アクセスが集中しています。しばらくしてからもう一度押してください。', noCode: '受け取れるコードがありません。',
    slides: [
      { title: 'ランダムでコードを受け取る', body: 'プールからコードを1つランダムで受け取ります。コピーするだけです。コードは英数字6文字です。', cta: 'ランダムでコードを受け取る' },
      { title: '48時間以内に登録', body: '登録後48時間以内にMuseの設定で招待コードを入力してください。', cta: 'muse.ai/joinを開く' },
      { title: 'コードをシェアする', body: '参加できたら、自分の招待コードもシェアして次の人へつなげましょう。シェアしたコードは公開され、コードの横の残り回数はシェアした人が示した参考値です。', cta: 'コードをシェアする' },
    ],
    faq: [
      ['報酬は何ですか？', '参加から48時間以内にコードを使うと、あなたとコードの持ち主の両方が10億Museトークンを受け取れます。特典と条件はアプリの招待画面でご確認ください。'],
      ['コードはどこに入力しますか？', '登録後48時間以内にMuseの設定で招待コードを入力してください。'],
      ['コードは何文字ですか？', '英数字6文字のコードです。大文字・小文字は区別されません。'],
      ['コードが使えない場合は？', '使い切れたと報告して新しいコードを受け取ってください。報告が1〜2回あると選ばれにくくなり、3回でプールから外れます。'],
      ['自分のコードをシェアするとどうなりますか？', 'プールで公開されます。コードの横の残り回数はシェアした人が示した参考値で、コードを表示しただけでは差し引かれません。使い切り報告が3回たまるとプールから外れます。'],
      ['1つのコードで何人まで登録できますか？', 'コードによって異なります。残り回数はアプリの招待画面でご確認ください。一覧の回数は共有した人が入力した目安です。'],
      ['自分のコードが使われたか分かりますか？', 'このプールでは分かりません。参加を確認する手順はなく、使い切れたコードは使い切り報告が3回たまるとプールから外れます。'],
      ['このページは何ですか？', 'MetaのMuse招待コードを共有するページです。コードは公開され、報酬と期限はMuseの規定に従います。料金と条件は各サービスの規定に従います。'],
      ['プールが空の場合はどうすればいいですか？', '自分のコードをシェアしてリレーを始めるか、あとでまた確認してください。'],
      ['自分のコードを削除できますか？', 'プールに削除ボタンはありません。コードが使えなくなった場合は、使い切れとして報告すればプールから外れます。'],
      ['韓国でも使えますか？', 'はい。韓国ではmuse.aiのウェブ版とiOS・Androidアプリを利用できます。'],
      ['料金はどこで確認できますか？', 'MetaヘルプセンターのMuseサブスクリプションガイドで最新の料金と条件をご確認ください。', 'https://www.meta.com/ko-kr/help/subscriptions/1021145227643680/'],
    ] },
};
  // ---- strategy update: pagination, bot speed-bump, guide content -----
  // Removed UI (my-code check, pool search, load-more) drops its keys;
  // new keys + the SEO guide are added per language below.
  const REMOVED_KEYS = ['checkLabel', 'checkBtn', 'searchPh', 'loadMore', 'poolEnd',
    'yourCodeTitle', 'yourCodeSub', 'yourCodeNote', 'codeOpen', 'codeExhausted', 'codeNotFound'];
  for (const l of Object.keys(I18N)) for (const k of REMOVED_KEYS) delete I18N[l][k];
  Object.assign(I18N.ko, {
    navGuide: '이용 가이드', guideTitle: 'Muse 초대 코드 이용 가이드',
    usesNote: '코드 옆 남은 횟수는 공유자가 등록할 때 밝힌 참고값입니다. 코드를 받거나 복사해도 이 풀에서 횟수가 차감되지 않습니다.',
    rateLimited: '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
    shareNotice: '실제 코드만 공유해 주세요. 가짜 코드나 유효하지 않은 코드를 등록하면 IP가 제한될 수 있습니다.',
    alreadyReported: '이미 이 코드를 신고하셨습니다.',
    prevPage: '이전', nextPage: '다음',
    guide: {
      intro: [
        'Muse는 Meta의 개인 AI 에이전트입니다. 초대 코드는 영문자와 숫자 6자리로, 가입한 뒤 48시간 안에 입력하면 코드를 입력한 사람과 코드 주인 모두 10억 Muse 토큰을 받습니다. 토큰은 Muse를 사용할 때 쓰이는 사용량 단위라, 초대 코드 하나로 넉넉한 사용량을 확보할 수 있습니다.',
        '이 페이지는 Muse 초대 코드를 서로 공유하는 커뮤니티 풀입니다. 회원가입 없이 풀에서 코드 하나를 랜덤으로 받아 바로 사용할 수 있고, 가입이 끝나면 내 초대 코드도 공유해 다음 사람을 이어 줄 수 있습니다.',
      ],
      stepsTitle: '초대 코드 받는 방법',
      steps: [
        ['랜덤 코드 받기', '위 카드에서 랜덤 코드 받기 버튼을 누르면 공유된 코드 중 하나를 무작위로 받습니다. 풀 목록에서 마음에 드는 코드를 골라 복사해도 됩니다. 목록의 코드는 일부만 표시되며, 복사 버튼을 누르면 전체 코드가 복사됩니다.'],
        ['Muse 가입하기', 'muse.ai/join에서 가입하거나 앱을 설치해 계정을 만듭니다. 가입 시점부터 48시간이 카운트다운되므로, 코드를 먼저 받아 둔 뒤 가입하는 순서를 추천합니다.'],
        ['설정에서 코드 입력하기', '가입 후 48시간 안에 Muse 설정에서 초대 코드를 입력하세요.'],
        ['토큰 확인하기', '입력이 완료되면 당신과 코드 주인 모두에게 10억 Muse 토큰이 지급됩니다. 사용량 화면에서 확인할 수 있습니다.'],
        ['내 코드 공유하기', '가입이 끝나면 내 초대 코드를 공유해 다음 사람을 이어 주세요. 코드 옆 남은 횟수는 공유자가 밝힌 참고값입니다.'],
      ],
      exhaustedTitle: '코드가 소진됐거나 안 될 때',
      exhausted: [
        '소진 신고를 눌러 알려 주고 새 코드를 받으세요. 신고가 1~2회 쌓이면 뽑힐 확률이 낮아지고, 3회 쌓이면 풀에서 제외됩니다.',
      ],
      poolTitle: '풀은 어떻게 작동하나요',
      pool: [
        '신고받은 코드는 뽑힐 확률이 낮습니다. 목록은 한 페이지에 10개씩 표시하며 랜덤, 남은 횟수 많은 순, 최신순으로 정렬할 수 있습니다.',
        '목록의 코드는 앞부분만 보여 주고 전체 코드는 복사할 때 하나씩 공개됩니다. 이는 코드를 한꺼번에 긁어 가 소진시키는 자동 수집을 막기 위한 것으로, 실제 사용에는 불편이 없습니다.',
      ],
      shareTitle: '내 코드를 공유하면 좋은 점',
      share: [
        '내 초대 코드를 공유하면 누군가 그 코드로 가입할 때마다 나도 10억 Muse 토큰을 받습니다. 보상과 조건은 앱 초대 화면에서 확인하세요. 남은 횟수를 모르면 이 목록에 기본값 30회로 저장합니다. 이미 공유한 항목은 남은 횟수를 수정할 수 있습니다. 신고로 제외된 항목은 마지막 신고 30일 뒤에 다시 등록할 수 있습니다.',
      ],
      linksIntro: '다른 서비스의 초대 코드도 같은 방식으로 공유하고 있습니다.',
    },
  });
  Object.assign(I18N.en, {
    navGuide: 'Guide', guideTitle: 'How to use a Muse invite code',
    usesNote: 'The uses left shown next to a code is a reference value stated by the person who shared it. Drawing or copying a code does not deduct uses in this pool.',
    rateLimited: 'Too many requests. Please try again in a moment.',
    shareNotice: 'Please share only real codes. Fake or invalid codes may lead to IP restriction.',
    alreadyReported: 'You already reported this code.',
    prevPage: 'Prev', nextPage: 'Next',
    guide: {
      intro: [
        'Muse is Meta\u2019s personal AI agent. An invite code is 6 alphanumeric characters: redeem it within 48 hours of joining and both you and the code owner get 1 billion Muse tokens. Tokens are the usage unit for Muse, so one invite code secures a generous amount of use.',
        'This page is a community pool for sharing Muse invite codes. Draw one code at random with no sign-up, redeem it right away, and once you are in, share your own invite code so the next person can join.',
      ],
      stepsTitle: 'How to get and redeem a code',
      steps: [
        ['Draw a random code', 'Press the draw button in the card above to get one shared code at random, or pick one from the pool list below. Listed codes are partly masked; pressing copy reveals and copies the full code.'],
        ['Join Muse', 'Sign up at muse.ai/join or install the app. The 48-hour countdown starts when you join, so draw your code first and then sign up.'],
        ['Enter the code in Settings', 'Enter the invite code in Muse Settings within 48 hours of signing up.'],
        ['Check your tokens', 'Once redeemed, you and the code owner both receive 1 billion Muse tokens. You can confirm this on the usage screen.'],
        ['Share your code', 'Once you are in, share your own invite code so the next person can join. The uses left shown next to a code is a reference value stated by the sharer.'],
      ],
      exhaustedTitle: 'If a code is exhausted or does not work',
      exhausted: [
        'Report it as exhausted and draw a new one. One or two reports make it less likely to be drawn. Three remove it from the pool.',
      ],
      poolTitle: 'How the pool works',
      pool: [
        'Reported codes are less likely to be drawn. The list shows 10 codes per page. Sort them at random, by most uses left or by newest first.',
        'Listed codes show only the first characters; the full code is revealed one at a time when you copy it. This stops bulk scraping that would drain the pool, without getting in the way of real use.',
      ],
      shareTitle: 'Why share your code',
      share: [
        'When someone joins with your invite code, you also get 1 billion Muse tokens. Check the app’s invite screen for rewards and terms. If you’re unsure how many uses remain, this list defaults to 30. You can update the count for an open entry. Removed entries can be shared again 30 days after the last report.',
      ],
      linksIntro: 'Invite codes for other services are shared the same way.',
    },
  });
  Object.assign(I18N.es, {
    navGuide: 'Guía', guideTitle: 'Cómo usar un código de invitación de Muse',
    usesNote: 'Los usos restantes junto a un código son un valor de referencia indicado por quien lo compartió. Obtener o copiar un código no descuenta usos en este fondo.',
    rateLimited: 'Demasiadas solicitudes. Inténtalo de nuevo en un momento.',
    shareNotice: 'Comparte solo códigos reales. Los códigos falsos o no válidos pueden llevar a la restricción de tu IP.',
    alreadyReported: 'Ya reportaste este código.',
    prevPage: 'Anterior', nextPage: 'Siguiente',
    guide: {
      intro: [
        'Muse es el agente de IA personal de Meta. Un código de invitación tiene 6 caracteres alfanuméricos: canjéalo dentro de las 48 horas posteriores a unirte y tú y el dueño del código recibiréis mil millones de tokens de Muse. Los tokens son la unidad de uso de Muse, así que un código asegura un uso generoso.',
        'Esta página es un fondo comunitario para compartir códigos de invitación de Muse. Obtén un código al azar sin registrarte, canjéalo enseguida y, una vez dentro, comparte tu propio código para que la siguiente persona pueda unirse.',
      ],
      stepsTitle: 'Cómo obtener y canjear un código',
      steps: [
        ['Obtén un código al azar', 'Pulsa el botón de la tarjeta de arriba para recibir un código compartido al azar, o elige uno de la lista del fondo. Los códigos de la lista se muestran parcialmente; al copiar se revela el código completo.'],
        ['Únete a Muse', 'Regístrate en muse.ai/join o instala la app. La cuenta atrás de 48 horas empieza al unirte, así que obtén primero el código y luego regístrate.'],
        ['Introduce el código en Ajustes', 'Introduce el código en Ajustes de Muse en las 48 horas siguientes al registro.'],
        ['Comprueba tus tokens', 'Al canjearlo, tú y el dueño del código recibís mil millones de tokens de Muse. Puedes confirmarlo en la pantalla de uso.'],
        ['Comparte tu código', 'Una vez dentro, comparte tu propio código de invitación para que la siguiente persona pueda unirse. Los usos restantes junto a un código son un valor de referencia indicado por quien lo compartió.'],
      ],
      exhaustedTitle: 'Si un código está agotado o no funciona',
      exhausted: [
        'Repórtalo como agotado y obtén uno nuevo. Uno o dos reportes reducen la probabilidad de que salga. Tres lo eliminan del fondo.',
      ],
      poolTitle: 'Cómo funciona el fondo',
      pool: [
        'Los códigos reportados tienen menos probabilidades de salir. Cada página muestra 10 códigos. Puedes ordenarlos al azar, por usos restantes o por fecha de publicación.',
        'Los códigos de la lista muestran solo los primeros caracteres; el código completo se revela uno a uno al copiarlo. Esto evita la extracción masiva que agotaría el fondo, sin dificultar el uso real.',
      ],
      shareTitle: 'Por qué compartir tu código',
      share: [
        'Cuando alguien se une con tu código, tú también recibes mil millones de tokens de Muse. Consulta las recompensas y condiciones en la pantalla de invitaciones de la app. Si no sabes cuántos usos quedan, esta lista guarda 30 de forma predeterminada. Puedes actualizar los usos de una entrada activa. Si se retiró, puedes volver a compartirla 30 días después del último aviso.',
      ],
      linksIntro: 'Los códigos de invitación de otros servicios se comparten de la misma manera.',
    },
  });
  Object.assign(I18N.zh, {
    navGuide: '使用指南', guideTitle: 'Muse 邀请码使用指南',
    usesNote: '代码旁显示的剩余次数是分享者登记时填写的参考值。领取或复制代码不会在本代码池中扣除次数。',
    rateLimited: '请求过多，请稍后再试。',
    shareNotice: '请只分享真实代码。提交虚假或无效代码可能会导致 IP 受限。',
    alreadyReported: '你已经举报过此代码。',
    prevPage: '上一页', nextPage: '下一页',
    guide: {
      intro: [
        'Muse 是 Meta 的个人 AI 智能体。邀请码为 6 位字母数字组合，在加入后 48 小时内兑换，你和码主都可获得 10 亿 Muse 代币。代币是 Muse 的使用量单位，一个邀请码就能带来充足的使用量。',
        '本页面是分享 Muse 邀请码的社区代码池。无需注册即可随机领取一个代码并立即兑换，加入后也可以分享你自己的邀请码，让下一个人继续接力。',
      ],
      stepsTitle: '如何领取并兑换邀请码',
      steps: [
        ['随机领取代码', '点击上方卡片中的按钮，随机领取一个分享的邀请码，也可以从下方代码池列表中挑选。列表中的代码只显示一部分，点击复制时会显示并复制完整代码。'],
        ['加入 Muse', '在 muse.ai/join 注册或安装应用。48 小时倒计时从加入时开始，因此建议先领取代码再注册。'],
        ['在设置中输入代码', '请在注册后 48 小时内到 Muse 设置中输入邀请码。'],
        ['确认代币到账', '兑换完成后，你和码主都可获得 10 亿 Muse 代币，可在使用量页面确认。'],
        ['分享你的代码', '加入后分享你自己的邀请码，让下一个人继续接力。代码旁的剩余次数是分享者填写的参考值。'],
      ],
      exhaustedTitle: '代码已用完或无效时',
      exhausted: [
        '点击举报为已用完，再领一个。被举报 1~2 次后被抽中的概率会降低，3 次移出代码池。',
      ],
      poolTitle: '代码池如何运作',
      pool: [
        '被举报的邀请码被抽中的概率较低。列表每页显示 10 个，可随机排列，也可按剩余次数或发布时间排序。',
        '列表中的代码只显示开头部分，完整代码在复制时逐个显示。这样可以防止批量抓取耗尽代码池，同时不影响正常使用。',
      ],
      shareTitle: '为什么分享你的代码',
      share: [
        '当有人用你的邀请码加入时，你也能获得 10 亿 Muse 代币。奖励及条件请查看应用内的邀请页面。如果不清楚剩余次数，本列表默认记为 30 次。可更新在列条目的剩余次数。因举报被移除的条目可在最后一次举报 30 天后重新提交。',
      ],
      linksIntro: '其他服务的邀请码也以同样方式分享。',
    },
  });
  Object.assign(I18N.ja, {
    navGuide: 'ガイド', guideTitle: 'Muse招待コードの使い方',
    usesNote: 'コードの横に表示される残り回数は、シェアした人が登録時に示した参考値です。コードを受け取ったりコピーしたりしても、このプールで回数が差し引かれることはありません。',
    rateLimited: 'リクエストが多すぎます。しばらくしてからもう一度お試しください。',
    shareNotice: '本物のコードだけをシェアしてください。偽のコードや無効なコードを登録すると、IPが制限される場合があります。',
    alreadyReported: 'このコードはすでに報告済みです。',
    prevPage: '前へ', nextPage: '次へ',
    guide: {
      intro: [
        'MuseはMetaの個人AIエージェントです。招待コードは英数字6文字で、参加から48時間以内に使うと、あなたとコードの持ち主の両方が10億Museトークンを受け取れます。トークンはMuseの使用量の単位なので、招待コード1つで十分な使用量を確保できます。',
        'このページはMuse招待コードを共有するコミュニティプールです。登録なしでコードを1つランダムで受け取ってすぐ使え、参加できたら自分の招待コードもシェアして次の人へつなげられます。',
      ],
      stepsTitle: 'コードの受け取り方と使い方',
      steps: [
        ['ランダムでコードを受け取る', '上のカードのボタンを押すと、掲載中のコードを1つランダムで受け取れます。下のプール一覧から選ぶこともできます。一覧のコードは一部だけ表示され、コピーを押すと全体が表示されてコピーされます。'],
        ['Museに参加する', 'muse.ai/joinで登録するか、アプリをインストールします。48時間のカウントダウンは参加時点から始まるので、先にコードを受け取ってから登録するのがおすすめです。'],
        ['設定でコードを入力する', '登録後48時間以内にMuseの設定で招待コードを入力してください。'],
        ['トークンを確認する', '入力が完了すると、あなたとコードの持ち主の両方に10億Museトークンが付与されます。使用量画面で確認できます。'],
        ['自分のコードをシェアする', '参加できたら自分の招待コードをシェアして次の人へつなげましょう。コードの横の残り回数はシェアした人が示した参考値です。'],
      ],
      exhaustedTitle: 'コードが使い切れていたり使えない場合',
      exhausted: [
        '使い切れたと報告して新しいコードを受け取ってください。報告が1〜2回あると選ばれにくくなり、3回でプールから外れます。',
      ],
      poolTitle: 'プールの仕組み',
      pool: [
        '報告のあったコードは抽選で選ばれにくくなります。一覧は1ページに10件ずつ表示され、ランダム、残り回数の多い順、新着順に並べ替えられます。',
        '一覧のコードは冒頭だけが表示され、全体はコピーするときに1つずつ公開されます。これはコードを一括収集して使い切る自動取得を防ぐためで、通常の使用には影響しません。',
      ],
      shareTitle: '自分のコードをシェアするメリット',
      share: [
        '誰かがあなたの招待コードで参加すると、あなたも10億Museトークンを受け取れます。特典と条件はアプリの招待画面でご確認ください。残り回数がわからない場合、この一覧では初期値の30回で登録します。掲載中の残り回数は更新できます。通報で削除された場合、最後の通報から30日後に再登録できます。',
      ],
      linksIntro: '他のサービスの招待コードも同じ方式で共有されています。',
    },
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = I18N;
  root.I18N = I18N;
})(typeof window !== 'undefined' ? window : globalThis);
