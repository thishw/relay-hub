// Translations — single source of truth, shared by the server
// (Node require) and the browser (loaded as a <script> before app.js).
(function (root) {
  const I18N = {
  ko: {
    privacy: '개인정보 안내',
    shareMine: '내 코드 공유하기', shareAfter: '가입 후 내 코드 공유하기', noOther: '지금은 다른 코드가 없습니다.',
    sharePage: '친구에게 이 페이지 보내기', sharePageCopied: '페이지 주소를 복사했습니다.', sharePageFailed: '주소를 복사하지 못했습니다. 아래 주소를 직접 복사해 주세요.',
    tagline: '부이 초대 코드를 공유합니다', heroTitle: 'Vooy(부이) 초대 코드를 랜덤으로 받으세요', seoTitle: 'Vooy(부이) 초대 코드 공유 — 랜덤 초대 코드 풀 | Vooy Code Relay', seoDesc: '이 목록에 공개된 Vooy(부이) 초대 코드 {count}개. 받은 코드는 부이 앱에서 가입할 때 입력하세요.', seoDescEmpty: 'Vooy(부이) 초대 코드를 랜덤으로 받으세요. 받은 코드는 부이 앱에서 가입할 때 입력하세요.', heroSub: '공유된 코드를 받아 Vooy 앱에서 가입할 때 입력하세요. 확인된 토큰 보상은 없습니다.', statOpen: '열린 코드', statShared: '공유된 코드', drawBtn: '랜덤 코드 받기', copyBtn: '코드 복사', joinBtn: 'vooy.com 열기', newCodeBtn: '새 코드 받기', reportBtn: '이 코드 소진됐어요', drawNote: '코드를 받은 뒤 실제로 사용했는지는 이 풀에서 알 수 없습니다. 코드가 안 되면 다른 코드를 받으세요.', addTitle: '코드 공유하기', addSub: '남은 횟수를 모르면 이 목록에 기본값 30회로 저장합니다. 초대 링크 전체를 붙여넣어도 됩니다.', codeLabel: '초대 코드 (예: VY-XXXX-XXXX) 또는 초대 링크', usesLabel: '남은 횟수', addBtn: '내 코드를 공유하기', poolTitle: '풀에 있는 코드', usesNote: '코드 옆 남은 횟수는 공유자가 밝힌 참고값입니다. 실제로 쓸 수 있는지는 보장되지 않으며, 안 되는 코드는 소진 신고해 주세요.', sortRandom: '랜덤', sortUses: '남은 횟수 많은 순', sortNewest: '최신순', faqTitle: '자주 묻는 질문', noscriptJs: '이 페이지에서 실시간 풀의 코드를 받으려면 JavaScript가 필요합니다.', shortTitle: '한눈에 보기', shortBody: '부이(Vooy) 초대 코드를 공유하는 페이지입니다. 보상과 조건은 앱 초대 화면에서 확인하세요.', shortFacts: ['코드 형식: VY-XXXX-XXXX', '입력 시점: 앱에서 가입할 때', '확인된 토큰 보상: 없음', '안 되는 코드: 소진 신고 후 새 코드 받기'], unofficial: '비공식 커뮤니티 페이지입니다. 부이(Vooy)가 운영하지 않습니다.', footer: '부이 초대 코드를 공유합니다. 추가한 코드는 공개됩니다. 부이 초대 코드에 확인된 토큰 보상은 없습니다. 보상과 조건은 앱 초대 화면에서 확인하세요.', footerAbout: '부이 초대 코드를 공유합니다', footerRelays: '다른 릴레이',
    usesLeft: (n) => `남은 사용 ${n}회`, reported: '신고됨', emptyPool: '풀이 비어 있습니다. 첫 코드를 공유해 릴레이를 시작하세요.', emptyTitle: "지금 받을 수 있는 코드가 없습니다", emptyShare: "초대 코드가 있다면 아래 공유 칸에 넣어 다음 사람이 받을 수 있게 해 주세요.", emptyOfficial: "다른 가입 방법은 공식 사이트에서 확인하세요", carouselLabel: "부이 코드 릴레이 이용 방법", copied: '코드를 복사했습니다.', alreadyShared: '이미 공유된 코드입니다.', excluded: '신고로 제외된 코드입니다. 마지막 신고 30일 뒤에 다시 등록할 수 있습니다.', added: '코드를 공유했습니다.', reported1: '소진 신고를 접수했습니다. 이 코드가 뽑힐 확률이 낮아졌습니다.', reported2: '신고가 3회 누적되어 풀에서 제외됐습니다.', confirmReport: '이 코드를 소진 처리할까요?', invalidCode: '코드는 영문자와 숫자 8–12자여야 합니다(예: VY-XXXX-XXXX).', serverError: '서버 오류가 발생했습니다. 다시 시도해 주세요.', busy: '접속자가 많아 잠시 후 다시 시도합니다.', busyPressAgain: '접속자가 많습니다. 잠시 후 다시 눌러 주세요.', noCode: '받을 수 있는 코드가 없습니다.',
    slides: [
      { title: '랜덤 코드 받기', body: '풀에서 코드 하나를 무작위로 받으세요. 복사 한 번이면 됩니다. 코드는 VY-XXXX-XXXX 형식입니다.', cta: '랜덤 코드 받기' },
      { title: '가입 중에 코드 입력하기', body: 'iOS·Android 앱을 설치하고 가입하면서 코드를 입력하세요. 웹에서는 가입할 수 없습니다.', cta: 'vooy.com 열기' },
      { title: '코드 공유하기', body: '가입이 끝나면 내 초대 코드도 공유해 다음 사람을 이어 주세요. 공유한 코드는 풀에 공개됩니다. 코드를 보여준 것만으로 소진되지 않으며, 소진 신고가 3회 쌓이면 풀에서 빠집니다.', cta: '코드 공유하기' },
    ],
    faq: [
      ['Vooy가 무엇인가요?', '부이(Vooy)는 말하듯 부탁하면 취향과 일정, 대화 맥락을 바탕으로 정보를 찾고 비교·예약을 돕는 AI 에이전트입니다. 앱 스토어 소개에는 식당 찾기, 약속 준비, 장보기 계획, 친구들과의 그룹 대화가 예로 나옵니다.', 'https://vooy.com/ko'],
      ['어떤 계정으로 가입하나요?', '이용약관에는 이메일, Apple·Google 계정 등으로 가입한다고 되어 있습니다. 가입은 iOS·Android 앱에서 하며, 만 14세 미만은 이용할 수 없습니다.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['코드는 어디에 입력하나요?', 'Vooy(부이) iOS·Android 앱에서 가입하면서 초대 코드를 입력하세요.'],
      ['코드 형식이 어떻게 되나요?', '영문자와 숫자 8–12자, 하이픈이 들어간 형태입니다(예: VY-XXXX-XXXX). 대소문자를 구분하지 않습니다. 초대 링크 통째로 붙여넣어도 됩니다.'],
      ['코드가 안 되면 어떻게 하나요?', '소진 신고를 눌러 알려 주고 새 코드를 받으세요. 신고가 1~2회 쌓이면 뽑힐 확률이 낮아지고, 3회 쌓이면 풀에서 제외됩니다.'],
      ['내 코드를 공유하면 어떻게 되나요?', '풀에 공개됩니다. 남은 횟수는 공유자가 밝힌 참고값이며, 코드를 보여준 것만으로 줄어들지 않습니다. 소진 신고가 3회 쌓이면 풀에서 빠집니다. 확인된 토큰 보상은 없습니다.'],
      ['PC에서도 쓸 수 있나요?', 'PC 웹에서는 가입할 수 없고, 앱에서 만든 계정으로 vooy.com의 Vooy Studio에 로그인할 수 있습니다. 앱은 iOS 17.0 이상 아이폰 또는 Android 7.0 이상에서 쓰며, App Store에 표기된 언어는 한국어, 영어, 일본어입니다.', 'https://vooy.com/ko#login'],
      ['카카오톡이나 텔레그램에서도 쓸 수 있나요?', '아니요. 카카오톡, 텔레그램, 라인 상담톡을 통한 서비스는 2026년 11월 6일에 끝났고, 지금은 Vooy 앱과 웹에서 이용합니다. 그날까지 앱·웹으로 옮기지 않은 이용 계약은 종료된 것으로 처리됐습니다.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['리셋권이 무엇인가요?', '이용 한도를 되돌리는 권리로, 회사가 무료로 지급합니다. 다른 사람에게 넘기거나 현금으로 환급받을 수 없습니다. 약관의 리셋권 조항은 회사가 하루 이용 한도를 적용하기 시작하는 날부터 적용됩니다. 초대 보상과 조건은 앱 초대 화면에서 확인하세요.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['Vooy는 누가 운영하나요?', '주식회사 부이코리아(Vooy Korea Inc.)가 운영합니다. 계정이나 서비스 문의는 support@vooy.com으로 보내세요.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
    ] },
  en: {
    privacy: 'Privacy notice',
    shareMine: 'Share my code', shareAfter: 'Share my code after joining', noOther: 'There’s no other code right now.',
    sharePage: 'Send this page to a friend', sharePageCopied: 'Page link copied.', sharePageFailed: 'Couldn’t copy the link. Copy the address below.',
    tagline: 'Share Vooy invite codes', heroTitle: 'Vooy invite codes, drawn at random', seoTitle: 'Vooy Invite Codes — Random Code Pool | Vooy Code Relay', seoDesc: '{count} Vooy invite codes. Get a Vooy invite code and enter it when you sign up in the iOS or Android app.', seoDescEmpty: 'Get a Vooy invite code and enter it when you sign up in the iOS or Android app.', heroSub: 'Get a shared code and enter it when you sign up in the Vooy app. No token reward has been confirmed.', statOpen: 'Open codes', statShared: 'Codes shared', drawBtn: 'Draw a random code', copyBtn: 'Copy code', joinBtn: 'Open vooy.com', newCodeBtn: 'Get a new code', reportBtn: 'This code is exhausted', drawNote: 'After a code is taken, this pool cannot tell whether it was actually used. If a code does not work, take another.', addTitle: 'Share your code', addSub: 'If you’re unsure how many uses remain, this list defaults to 30. You can also paste the full invite link.', codeLabel: 'Invite code (e.g. VY-XXXX-XXXX) or invite link', usesLabel: 'Uses left', addBtn: 'Share my code', poolTitle: 'In the pool', usesNote: 'Uses shown next to each code are a reference value stated by the sharer, not a guarantee. If a code does not work, please report it as exhausted.', sortRandom: 'Random', sortUses: 'Most uses left', sortNewest: 'Newest', faqTitle: 'Frequently asked questions', noscriptJs: 'This page needs JavaScript to draw codes from the live pool.', shortTitle: 'The short answer', shortBody: 'Share and find Vooy invite codes here. Check the app’s invite screen for rewards and terms.', shortFacts: ['Code format: VY-XXXX-XXXX', 'When to enter it: during sign-up in the app', 'Confirmed token reward: none', 'Dead code: report it as exhausted and draw a new one'], unofficial: 'This is an unofficial community page. It is not run by or affiliated with Vooy.', footer: 'Share Vooy invite codes. Codes you add are public. No token reward is confirmed for Vooy invite codes. Check the app’s invite screen for rewards and terms.', footerAbout: 'Share Vooy invite codes', footerRelays: 'More relays',
    usesLeft: (n) => `${n} uses left`, reported: 'Reported', emptyPool: 'The pool is empty. Share the first code to start the relay.', emptyTitle: "No codes are available right now", emptyShare: "If you have an invite code, share it in the form below so the next person can join.", emptyOfficial: "Check the official site for other ways to join", carouselLabel: "How to use the Vooy Code Relay", copied: 'Code copied.', alreadyShared: 'This code has already been shared.', excluded: 'This code was removed after reports. You can share it again 30 days after the last report.', added: 'Code shared.', reported1: 'Report received. This code is now less likely to be drawn.', reported2: 'Three reports: this code was removed from the pool.', confirmReport: 'Mark this code as exhausted?', invalidCode: 'Code must be 8–12 alphanumeric characters (e.g. VY-XXXX-XXXX).', serverError: 'Server error. Please try again.', busy: 'Too many visitors right now. Please try again in a moment.', busyPressAgain: 'Too many visitors right now. Please press again in a moment.', noCode: 'No code is available to draw.',
    slides: [
      { title: 'Draw a random code', body: 'Get one random code from the pool. One copy is all it takes. Codes look like VY-XXXX-XXXX.', cta: 'Draw a random code' },
      { title: 'Enter it while signing up', body: 'Install the iOS or Android app and enter the code as you sign up. You can’t sign up on the web.', cta: 'Open vooy.com' },
      { title: 'Share your code', body: 'Once you are in, share your own invite code so the next person can join. Codes you share are public in the pool. Merely showing a code never consumes it; it leaves the pool only after three exhausted reports.', cta: 'Share your code' },
    ],
    faq: [
      ['What is Vooy?', 'Vooy is an AI agent you ask in everyday language. It uses your tastes, schedule and conversations to find information and help you compare and book. The app store listings give examples such as finding a restaurant, getting ready for a meet-up, planning groceries and group chats with friends.', 'https://vooy.com/en'],
      ['Which account can I sign up with?', 'The terms of service list email and Apple or Google accounts, among others. You sign up in the iOS or Android app, and you must be at least 14.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['Where do I enter the code?', 'Enter the invite code when you sign up in the Vooy app for iOS or Android.'],
      ['What is the code format?', '8–12 alphanumeric characters, hyphenated, e.g. VY-XXXX-XXXX. It is not case-sensitive. You can also paste the whole invite link.'],
      ['What if a code does not work?', 'Report it as exhausted and draw a new one. One or two reports make it less likely to be drawn. Three remove it from the pool.'],
      ['What happens when I share my code?', 'It becomes public in the pool. The uses shown are a reference value stated by the sharer, and merely showing the code never consumes it. It leaves the pool only after three exhausted reports. No token reward is confirmed.'],
      ['Can I use Vooy on a computer?', 'You can’t sign up on the web. With an account made in the app, you can log in to Vooy Studio at vooy.com. The app runs on iPhone with iOS 17.0 or later, or Android 7.0 or later, and the App Store lists Korean, English and Japanese.', 'https://vooy.com/en#login'],
      ['Does Vooy work in KakaoTalk or Telegram?', 'No. Service through the KakaoTalk, Telegram and LINE chat channels ended on November 6, 2026, and Vooy is now used in its own app and on the web. Agreements of users who had not moved over by that date were treated as ended.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['What is a reset ticket?', 'It restores your usage limit, and the company gives it free of charge. You can’t transfer it to someone else or exchange it for cash. The terms apply this once the company starts enforcing daily usage limits. Check the app’s invite screen for invite rewards and terms.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['Who runs Vooy?', 'Vooy is run by Vooy Korea Inc. For questions about your account or the service, email support@vooy.com.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
    ] },
  es: {
    privacy: 'Aviso de privacidad',
    shareMine: 'Compartir mi código', shareAfter: 'Compartir mi código después de registrarme', noOther: 'Ahora mismo no hay otro código.',
    sharePage: 'Enviar esta página a alguien', sharePageCopied: 'Enlace de la página copiado.', sharePageFailed: 'No se pudo copiar el enlace. Copia la dirección de abajo.',
    tagline: 'Compartimos códigos de invitación de Vooy', heroTitle: 'Obtén un código de invitación de Vooy, al azar', seoTitle: 'Códigos de invitación de Vooy | Vooy Code Relay', seoDesc: '{count} códigos de Vooy. Consigue un código de invitación a Vooy e introdúcelo al registrarte en la app para iOS o Android.', seoDescEmpty: 'Consigue un código de invitación a Vooy e introdúcelo al registrarte en la app para iOS o Android.', heroSub: 'Elige un código compartido e introdúcelo al registrarte en la app de Vooy. No se ha confirmado ninguna recompensa en tokens.', statOpen: 'Códigos abiertos', statShared: 'Códigos compartidos', drawBtn: 'Obtener un código al azar', copyBtn: 'Copiar código', joinBtn: 'Abrir vooy.com', newCodeBtn: 'Obtener un código nuevo', reportBtn: 'Este código está agotado', drawNote: 'Después de tomar un código, este fondo no puede saber si realmente se usó. Si un código no funciona, toma otro.', addTitle: 'Comparte tu código', addSub: 'Si no sabes cuántos usos quedan, esta lista guarda 30 de forma predeterminada. También puedes pegar el enlace de invitación completo.', codeLabel: 'Código de invitación (p. ej., VY-XXXX-XXXX) o enlace', usesLabel: 'Usos restantes', addBtn: 'Compartir mi código', poolTitle: 'En el fondo', usesNote: 'Los usos junto a cada código son un valor de referencia indicado por quien lo compartió, no una garantía. Si un código no funciona, repórtalo como agotado.', sortRandom: 'Aleatorio', sortUses: 'Más usos restantes', sortNewest: 'Más recientes', faqTitle: 'Preguntas frecuentes', noscriptJs: 'Esta página necesita JavaScript para obtener códigos del fondo en vivo.', shortTitle: 'La respuesta corta', shortBody: 'Aquí puedes buscar y compartir códigos de invitación de Vooy. Consulta las recompensas y condiciones en la pantalla de invitaciones de la app.', shortFacts: ['Formato: VY-XXXX-XXXX', 'Cuándo introducirlo: al registrarte en la app', 'Recompensa de tokens confirmada: ninguna', 'Código inválido: repórtalo como agotado y obtén uno nuevo'], unofficial: 'Esta es una página comunitaria no oficial. No está gestionada por Vooy ni afiliada a esta empresa.', footer: 'Compartimos códigos de invitación de Vooy. Los códigos que añades son públicos. No hay ninguna recompensa de tokens confirmada para los códigos de invitación de Vooy. Consulta las recompensas y condiciones en la pantalla de invitaciones de la app.', footerAbout: 'Compartimos códigos de invitación de Vooy', footerRelays: 'Más relevos',
    usesLeft: (n) => `${n} usos restantes`, reported: 'Reportado', emptyPool: 'El fondo está vacío. Comparte el primer código para iniciar el relevo.', emptyTitle: "Ahora mismo no hay códigos disponibles", emptyShare: "Si tienes un código de invitación, compártelo en el formulario de abajo para que la siguiente persona pueda unirse.", emptyOfficial: "Consulta el sitio oficial para ver otras formas de unirte", carouselLabel: "Cómo usar el relevo de códigos de Vooy", copied: 'Código copiado.', alreadyShared: 'Este código ya se ha compartido.', excluded: 'Este código se retiró tras recibir reportes. Puedes volver a compartirlo 30 días después del último reporte.', added: 'Código compartido.', reported1: 'Reporte recibido. Este código ahora tiene menos probabilidades de salir.', reported2: 'Tres reportes: este código fue eliminado del fondo.', confirmReport: '¿Marcar este código como agotado?', invalidCode: 'El código debe tener entre 8 y 12 caracteres alfanuméricos (p. ej., VY-XXXX-XXXX).', serverError: 'Error del servidor. Inténtalo de nuevo.', busy: 'Hay demasiados visitantes. Inténtalo de nuevo en un momento.', busyPressAgain: 'Hay demasiados visitantes. Vuelve a pulsar en un momento.', noCode: 'No hay ningún código disponible.',
    slides: [
      { title: 'Obtén un código al azar', body: 'Recibe un código aleatorio del fondo. Basta con copiarlo. Los códigos tienen el formato VY-XXXX-XXXX.', cta: 'Obtener un código al azar' },
      { title: 'Introdúcelo al registrarte', body: 'Instala la app para iOS o Android e introduce el código al registrarte. No puedes registrarte desde la web.', cta: 'Abrir vooy.com' },
      { title: 'Comparte tu código', body: 'Una vez dentro, comparte tu propio código de invitación para que la siguiente persona pueda unirse. Los códigos que compartes son públicos en el fondo. Mostrar un código nunca lo consume; solo sale del fondo tras tres reportes de agotamiento.', cta: 'Comparte tu código' },
    ],
    faq: [
      ['¿Qué es Vooy?', 'Vooy es un agente de IA al que le pides cosas con tus propias palabras. Usa tus gustos, tu agenda y la conversación para buscar información y ayudarte a comparar y reservar. Las fichas de las tiendas de apps ponen como ejemplos buscar restaurante, preparar una quedada, planificar la compra y chatear en grupo con amigos.', 'https://vooy.com/en'],
      ['¿Con qué cuenta puedo registrarme?', 'Las condiciones de uso mencionan el correo electrónico y las cuentas de Apple o Google, entre otras. El registro se hace en la app para iOS o Android y debes tener al menos 14 años.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['¿Dónde introduzco el código?', 'Introduce el código al registrarte en la app de Vooy para iOS o Android.'],
      ['¿Qué formato tiene el código?', 'De 8 a 12 caracteres alfanuméricos, con guiones, p. ej., VY-XXXX-XXXX. No distingue entre mayúsculas y minúsculas. También puedes pegar el enlace de invitación completo.'],
      ['¿Qué hago si un código no funciona?', 'Repórtalo como agotado y obtén uno nuevo. Uno o dos reportes reducen la probabilidad de que salga. Tres lo eliminan del fondo.'],
      ['¿Qué pasa cuando comparto mi código?', 'Se vuelve público en el fondo. Los usos mostrados son un valor de referencia indicado por quien lo compartió, y mostrar el código nunca lo consume. Solo sale del fondo tras tres reportes de agotamiento. No hay ninguna recompensa de tokens confirmada.'],
      ['¿Puedo usar Vooy en el ordenador?', 'No puedes registrarte desde la web. Con una cuenta creada en la app puedes iniciar sesión en Vooy Studio, en vooy.com. La app funciona en iPhone con iOS 17.0 o posterior y en Android 7.0 o posterior; App Store indica coreano, inglés y japonés como idiomas.', 'https://vooy.com/en#login'],
      ['¿Vooy funciona en KakaoTalk o Telegram?', 'No. El servicio a través de los chats de KakaoTalk, Telegram y LINE terminó el 6 de noviembre de 2026; ahora Vooy se usa en su app y en la web. Los contratos de quienes no se habían pasado antes de esa fecha se dieron por terminados.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['¿Qué es un reinicio de límite?', 'Sirve para restablecer tu límite de uso y la empresa lo entrega gratis. No se puede transferir a otra persona ni canjear por dinero. Las condiciones lo aplican desde que la empresa empiece a imponer límites de uso diarios. Consulta las recompensas y condiciones de invitación en la pantalla de invitaciones de la app.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['¿Quién gestiona Vooy?', 'Vooy lo gestiona Vooy Korea Inc. Para consultas sobre tu cuenta o el servicio, escribe a support@vooy.com.', 'https://vooy.com/ko/docs/terms/2026-11-11'],
    ] },
  zh: {
    privacy: '隐私说明',
    shareMine: '分享我的邀请码', shareAfter: '注册后分享我的邀请码', noOther: '目前没有其他邀请码。',
    sharePage: '把本页发给朋友', sharePageCopied: '已复制本页链接。', sharePageFailed: '无法复制链接，请手动复制下方地址。',
    tagline: '分享 Vooy 推荐码', heroTitle: '随机领取一个 Vooy 邀请码', seoTitle: 'Vooy 邀请码分享 | Vooy Code Relay', seoDesc: '本列表有 {count} 个 Vooy 邀请码。注册时在应用中填写即可。', seoDescEmpty: '随机领取一个 Vooy 邀请码。注册时在应用中填写即可。', heroSub: '领取分享的邀请码，在 Vooy 应用中注册时输入。目前尚未确认有代币奖励。', statOpen: '当前邀请码', statShared: '已分享代码', drawBtn: '随机领取代码', copyBtn: '复制代码', joinBtn: '打开 vooy.com', newCodeBtn: '领取新代码', reportBtn: '此代码已用完', drawNote: '领取代码后，本代码池无法确认它是否真的被使用。如代码无效，请再领一个。', addTitle: '分享你的代码', addSub: '如果不清楚剩余次数，本列表默认记为 30 次。也可以粘贴完整的邀请链接。', codeLabel: '邀请码（例如 VY-XXXX-XXXX）或邀请链接', usesLabel: '剩余次数', addBtn: '分享我的代码', poolTitle: '代码池', usesNote: '每个代码旁显示的次数是分享者提供的参考值，不保证实际可用。如代码无效，请举报为已用完。', sortRandom: '随机', sortUses: '剩余次数最多', sortNewest: '最新', faqTitle: '常见问题', noscriptJs: '此页面需要启用 JavaScript 才能从实时代码池中领取代码。', shortTitle: '一句话总结', shortBody: '这里可以领取和分享 Vooy 邀请码。奖励及条件请查看应用内的邀请页面。', shortFacts: ['代码格式：VY-XXXX-XXXX', '输入时间：在应用中注册时', '已确认的代币奖励：无', '无效代码：标记为已用完后领取新代码'], unofficial: '这是非官方的社区页面，并非由 Vooy 运营，也与其没有关联。', footer: '分享 Vooy 推荐码。你添加的代码是公开的。Vooy 邀请码没有已确认的代币奖励。奖励及条件请查看应用内的邀请页面。', footerAbout: '分享 Vooy 推荐码', footerRelays: '更多接力',
    usesLeft: (n) => `剩余 ${n} 次`, reported: '已被举报', emptyPool: '代码池是空的。分享第一个代码，开始接力吧。', emptyTitle: "目前没有可领取的代码", emptyShare: "如果你有邀请码，请在下方表单中分享，让下一个人也能加入。", emptyOfficial: "其他加入方式请查看官方网站", carouselLabel: "Vooy 代码接力使用方法", copied: '已复制代码。', alreadyShared: '此代码已分享。', excluded: '此代码因举报已被移除。最后一次举报满30天后可再次分享。', added: '代码已分享。', reported1: '已收到举报，此代码被抽中的概率降低了。', reported2: '累计举报 3 次，此代码已移出代码池。', confirmReport: '要把此代码标记为已用完吗？', invalidCode: '代码须为 8–12 位字母或数字（例如 VY-XXXX-XXXX）。', serverError: '服务器出错，请重试。', busy: '当前访问人数过多，请稍后再试。', busyPressAgain: '当前访问人数过多，请稍后再按一次。', noCode: '暂无可领取的代码。',
    slides: [
      { title: '随机领取代码', body: '从代码池随机领取一个代码，复制即可。代码格式为 VY-XXXX-XXXX。', cta: '随机领取代码' },
      { title: '注册时输入代码', body: '安装 iOS 或 Android 应用，注册时输入邀请码。网页版不支持注册。', cta: '打开 vooy.com' },
      { title: '分享你的代码', body: '加入后，把自己的邀请码也分享，让下一个人继续接力。分享的代码会在代码池中公开。仅仅展示代码不会消耗它；只有被举报已用完 3 次后才会移出代码池。', cta: '分享你的代码' },
    ],
    faq: [
      ['Vooy 是什么？', 'Vooy 是一款 AI 智能体，像平常说话那样提出请求即可。它会根据你的喜好、日程和聊天内容查找信息，帮你比较和预订。应用商店介绍中举的例子有找餐厅、准备聚会、规划采购，以及和朋友群聊。', 'https://vooy.com/en'],
      ['可以用什么账号注册？', '使用条款列出了电子邮箱、Apple 或 Google 账号等方式。需在 iOS 或 Android 应用中注册，未满 14 岁不能使用。', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['代码在哪里输入？', '在 iOS 或 Android 版 Vooy 应用中注册时输入邀请码。'],
      ['代码是什么格式？', '8–12 位字母数字，带连字符，例如 VY-XXXX-XXXX。不区分大小写。也可以直接粘贴完整邀请链接。'],
      ['代码无效怎么办？', '点击举报为已用完，再领一个。被举报 1~2 次后被抽中的概率会降低，3 次移出代码池。'],
      ['分享我的代码会怎样？', '它会公开在代码池中。显示的次数是分享者提供的参考值，仅仅展示代码不会消耗它。只有被举报已用完 3 次后才会移出代码池。没有已确认的代币奖励。'],
      ['电脑上能用吗？', '网页上不能注册。用应用里创建的账号，可以登录 vooy.com 的 Vooy Studio。应用支持 iOS 17.0 及以上的 iPhone 和 Android 7.0 及以上设备；App Store 标注的语言为韩语、英语和日语。', 'https://vooy.com/en#login'],
      ['还能在 KakaoTalk 或 Telegram 上使用吗？', '不能。通过 KakaoTalk、Telegram、LINE 聊天渠道提供的服务已于 2026 年 11 月 6 日结束，现在通过 Vooy 应用和网页使用。到当天仍未迁移的用户，其使用协议视为终止。', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['“重置券”是什么？', '重置券用于恢复使用额度，由公司免费发放，不能转给他人，也不能兑换现金。条款中的相关规定从公司开始实施每日使用额度之日起适用。邀请奖励及条件请查看应用内的邀请页面。', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['Vooy 由谁运营？', '由 Vooy Korea Inc. 运营。账号或服务问题请发邮件至 support@vooy.com。', 'https://vooy.com/ko/docs/terms/2026-11-11'],
    ] },
  ja: {
    privacy: 'プライバシーについて',
    shareMine: '自分のコードを共有する', shareAfter: '登録後に自分のコードを共有する', noOther: '現在、ほかのコードはありません。',
    sharePage: 'このページを友だちに送る', sharePageCopied: 'このページのリンクをコピーしました。', sharePageFailed: 'コピーできませんでした。下のアドレスをコピーしてください。',
    tagline: 'Vooyの紹介コードを共有します', heroTitle: 'Vooy招待コードをランダムで受け取る', seoTitle: 'Vooy招待コードの共有 | Vooy Code Relay', seoDesc: 'Vooyの招待コードを{count}件掲載中。コードはアプリでの新規登録時に使います。', seoDescEmpty: 'Vooy招待コードをランダムで受け取る。コードはアプリでの新規登録時に使います。', heroSub: '共有されたコードを受け取り、Vooyアプリで登録するときに入力してください。トークン特典は確認されていません。', statOpen: '掲載中のコード', statShared: '共有されたコード', drawBtn: 'ランダムでコードを受け取る', copyBtn: 'コードをコピー', joinBtn: 'vooy.comを開く', newCodeBtn: '新しいコードを受け取る', reportBtn: 'このコードは使い切れています', drawNote: 'コードを受け取った後、実際に使われたかどうかはこのプールでは分かりません。使えない場合は別のコードを受け取ってください。', addTitle: 'コードをシェアする', addSub: '残り回数がわからない場合、この一覧では初期値の30回で登録します。招待リンクをそのまま貼り付けることもできます。', codeLabel: '招待コード（例：VY-XXXX-XXXX）または招待リンク', usesLabel: '残り回数', addBtn: '自分のコードをシェアする', poolTitle: 'プール内のコード', usesNote: '各コードの横の回数は、シェアした人が示した参考値で、実際に使える保証ではありません。使えないコードは、使い切れとして報告してください。', sortRandom: 'ランダム', sortUses: '残り回数が多い順', sortNewest: '新しい順', faqTitle: 'よくある質問', noscriptJs: 'このページでライブプールからコードを受け取るには JavaScript が必要です。', shortTitle: '要点', shortBody: 'Vooyの招待コードを共有するページです。特典と条件はアプリの招待画面でご確認ください。', shortFacts: ['コード形式：VY-XXXX-XXXX', '入力のタイミング：アプリでの登録時', '確認済みのトークン報酬：なし', '使えないコード：使い切り報告をして新しいコードを受け取る'], unofficial: '非公式のコミュニティページです。Vooyが運営するものではなく、提携もしていません。', footer: 'Vooyの紹介コードを共有します。追加したコードは公開されます。Vooy招待コードに確認済みのトークン報酬はありません。特典と条件はアプリの招待画面でご確認ください。', footerAbout: 'Vooyの紹介コードを共有します', footerRelays: '他のリレー',
    usesLeft: (n) => `残り${n}回`, reported: '報告済み', emptyPool: 'プールは空です。最初のコードをシェアしてリレーを始めましょう。', emptyTitle: "現在受け取れるコードがありません", emptyShare: "招待コードをお持ちの方は、下のフォームで共有して次の人が参加できるようにしてください。", emptyOfficial: "その他の参加方法は公式サイトでご確認ください", carouselLabel: "Vooy コードリレーの使い方", copied: 'コードをコピーしました。', alreadyShared: 'このコードはすでにシェアされています。', excluded: 'このコードは報告により除外されました。最後の報告から30日後に再登録できます。', added: 'コードをシェアしました。', reported1: '報告を受け付けました。このコードは抽選で選ばれにくくなります。', reported2: '報告が3回たまったため、プールから外れました。', confirmReport: 'このコードを使い切れたものとして報告しますか？', invalidCode: 'コードは英数字8–12文字である必要があります（例：VY-XXXX-XXXX）。', serverError: 'サーバーエラーが発生しました。もう一度お試しください。', busy: 'アクセスが集中しています。しばらくしてからもう一度お試しください。', busyPressAgain: 'アクセスが集中しています。しばらくしてからもう一度押してください。', noCode: '受け取れるコードがありません。',
    slides: [
      { title: 'ランダムでコードを受け取る', body: 'プールからコードを1つランダムで受け取ります。コピーするだけです。コードはVY-XXXX-XXXX形式です。', cta: 'ランダムでコードを受け取る' },
      { title: '登録中にコードを入力する', body: 'iOSまたはAndroidアプリをインストールし、登録時にコードを入力してください。ウェブでは登録できません。', cta: 'vooy.comを開く' },
      { title: 'コードをシェアする', body: '参加できたら、自分の招待コードもシェアして次の人へつなげましょう。シェアしたコードはプールで公開されます。コードを表示しただけでは消費されず、使い切れ報告が3回集まったときだけプールから外れます。', cta: 'コードをシェアする' },
    ],
    faq: [
      ['Vooyとは何ですか？', 'Vooyは、普段の言葉で頼めるAIエージェントです。好みや予定、会話の流れをもとに情報を探し、比較や予約を手伝います。アプリストアの紹介では、お店探し、約束の準備、買い物の計画、友だちとのグループチャットが例に挙げられています。', 'https://vooy.com/ja'],
      ['どのアカウントで登録できますか？', '利用規約には、メールアドレスやApple・Googleアカウントなどで登録するとあります。登録はiOS・Androidアプリで行います。14歳未満は利用できません。', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['コードはどこに入力しますか？', 'iOS・Android版Vooyアプリで登録する際に招待コードを入力してください。'],
      ['コードの形式は？', '英数字8–12文字で、ハイフン付きです（例：VY-XXXX-XXXX）。大文字・小文字は区別されません。招待リンクをそのまま貼り付けても構いません。'],
      ['コードが使えない場合は？', '使い切れたと報告して新しいコードを受け取ってください。報告が1〜2回あると選ばれにくくなり、3回でプールから外れます。'],
      ['自分のコードをシェアするとどうなりますか？', 'プールで公開されます。表示される回数はシェアした人が示した参考値で、コードを表示しただけでは消費されません。使い切れ報告が3回集まったときだけプールから外れます。確認済みのトークン報酬はありません。'],
      ['パソコンでも使えますか？', 'ウェブでは登録できません。アプリで作ったアカウントがあれば、vooy.comのVooy Studioにログインできます。アプリはiOS 17.0以降のiPhoneかAndroid 7.0以降に対応し、App Storeの表記言語は韓国語・英語・日本語です。', 'https://vooy.com/ja#login'],
      ['KakaoTalkやTelegramでも使えますか？', '使えません。KakaoTalk・Telegram・LINEのチャット窓口を通じた提供は2026年11月6日に終了し、現在はVooyのアプリとウェブで利用します。その日までに移行しなかった利用者の契約は終了扱いになりました。', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['リセット権とは何ですか？', '利用上限を元に戻す権利で、会社が無料で配布します。他の人に譲ったり現金に換えたりはできません。規約のこの条項は、会社が1日の利用上限の適用を始める日から適用されます。招待の特典と条件はアプリの招待画面でご確認ください。', 'https://vooy.com/ko/docs/terms/2026-11-11'],
      ['Vooyはどこが運営していますか？', 'Vooy Korea Inc.が運営しています。アカウントやサービスの問い合わせ先はsupport@vooy.comです。', 'https://vooy.com/ko/docs/terms/2026-11-11'],
    ] },
};

  // Strategy update: guide + pagination strings.
  Object.assign(I18N.ko, {
  "guideTitle": "부이 초대 코드 이용 가이드",
  "shareNotice": "실제로 사용할 수 있는 코드만 공유해 주세요. 가짜 코드나 유효하지 않은 코드를 반복해서 등록하면 IP 이용이 제한될 수 있습니다.",
  "rateLimited": "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
  "alreadyReported": "이미 이 코드를 신고하셨습니다.",
  "prevPage": "이전",
  "nextPage": "다음",
  "guide": {
    "intro": [
      '부이(Vooy)는 대화하면서 취향을 익히고 검색, 비교, 예약을 도와주는 AI 비서 앱입니다.'
    ],
    "stepsTitle": "코드 받는 법과 사용하는 법",
    "steps": [
      [
        "랜덤 코드 받기",
        '위 카드의 버튼을 눌러 공유된 코드 1개를 랜덤으로 받거나, 아래 풀 목록에서 고르세요. 목록의 코드는 일부만 보이고, 복사를 누르면 전체 코드가 표시되며 복사됩니다.'
      ],
      [
        '부이 앱 열기',
        'iOS 또는 Android용 부이 앱을 설치하고 열어 주세요.'
      ],
      [
        '가입하면서 코드 입력하기',
        '앱을 설치해 가입을 시작하고, 초대 코드 칸이 나오면 입력하세요.'
      ],
      [
        "내 코드 공유하기",
        '가입이 끝나면 내 초대 코드를 공유하세요. 초대 링크 전체를 붙여넣어도 됩니다.'
      ]
    ],
    "exhaustedTitle": "코드가 소진됐거나 안 될 때",
    "exhausted": [
      '코드 옆 남은 횟수는 공유자가 밝힌 참고값이라 실제와 다를 수 있고, 코드를 보여준 것만으로는 소진되지 않습니다. 코드가 안 되면 소진 신고를 누르고 새 코드를 받으세요. 신고가 1~2회 쌓이면 뽑힐 확률이 낮아지고, 서로 다른 3명이 신고하면 풀에서 빠집니다.'
    ],
    "poolTitle": "풀은 어떻게 동작하나요",
    "pool": [
      '신고받은 코드는 뽑힐 확률이 낮습니다. 목록은 한 페이지에 10개씩 표시하며 랜덤, 남은 횟수 많은 순, 최신순으로 정렬할 수 있습니다.',
      "목록의 코드는 VY-••••처럼 앞부분만 보이고, 전체 코드는 복사할 때 한 개씩 공개됩니다. 코드를 한꺼번에 수집해 풀을 비우는 자동 수집을 막기 위한 것으로, 일반적인 사용에는 영향이 없습니다."
    ],
    "shareTitle": "내 코드를 공유하는 이유",
    "share": [
      '남은 횟수를 모르면 이 목록에 기본값 30회로 저장합니다. 초대 링크 전체를 붙여넣어도 됩니다. 이미 공유한 항목은 남은 횟수를 수정할 수 있습니다. 신고로 제외된 항목은 마지막 신고 30일 뒤에 다시 등록할 수 있습니다.'
    ],
    "linksIntro": "다른 서비스의 초대 코드도 같은 방식으로 공유되고 있습니다."
  }
});
  Object.assign(I18N.en, {
  "guideTitle": "How to use a Vooy invite code",
  "shareNotice": "Please share only codes that actually work. Repeatedly submitting fake or invalid codes may lead to IP restriction.",
  "rateLimited": "Too many requests. Please try again in a moment.",
  "alreadyReported": "You already reported this code.",
  "prevPage": "Prev",
  "nextPage": "Next",
  "guide": {
    "intro": [
      'Vooy is an AI assistant app that learns your preferences as you chat and helps you search, compare options and make bookings.'
    ],
    "stepsTitle": "How to get and use a code",
    "steps": [
      [
        "Draw a random code",
        "Press the button in the card above to draw one open code at random, or pick from the pool list below. Listed codes show only part of the code; pressing copy reveals and copies the full code."
      ],
      [
        'Open the Vooy app',
        'Install and open Vooy for iOS or Android.'
      ],
      [
        'Enter your code at sign-up',
        'After installing the app, start signing up. Enter your code when the invite code field appears.'
      ],
      [
        "Share your code",
        'Once you’ve signed up, share your own invite code. You can also paste the full invite link.'
      ]
    ],
    "exhaustedTitle": "If a code is exhausted or does not work",
    "exhausted": [
      "The uses shown next to a code are a reference value stated by the sharer and may differ from reality; merely showing a code never consumes it. If a code does not work, report it as exhausted and draw a new one. A code with one or two reports is less likely to be drawn; reports from three different people remove it from the pool."
    ],
    "poolTitle": "How the pool works",
    "pool": [
      'Reported codes are less likely to be drawn. The list shows 10 codes per page. Sort them at random, by most uses left or by newest first.',
      "Listed codes are masked, like VY-••••, and the full code is revealed one at a time when copied. This stops bulk collection from draining the pool, without affecting normal use."
    ],
    "shareTitle": "Why share your code",
    "share": [
      'If you’re unsure how many uses remain, this list defaults to 30. You can also paste the full invite link. You can update the count for an open entry. Removed entries can be shared again 30 days after the last report.'
    ],
    "linksIntro": "Invite codes for other services are shared the same way."
  }
});
  Object.assign(I18N.es, {
  "guideTitle": "Cómo usar un código de invitación de Vooy",
  "shareNotice": "Comparte solo códigos que funcionen de verdad. Enviar repetidamente códigos falsos o no válidos puede llevar a la restricción de tu IP.",
  "rateLimited": "Demasiadas solicitudes. Inténtalo de nuevo en un momento.",
  "alreadyReported": "Ya reportaste este código.",
  "prevPage": "Anterior",
  "nextPage": "Siguiente",
  "guide": {
    "intro": [
      'Vooy es una app con un asistente de IA que aprende tus gustos mientras conversáis y te ayuda a buscar, comparar opciones y hacer reservas.'
    ],
    "stepsTitle": "Cómo obtener y usar un código",
    "steps": [
      [
        "Obtén un código al azar",
        'Pulsa el botón de la tarjeta superior para obtener un código compartido al azar, o elige uno de la lista del fondo. Los códigos de la lista solo muestran una parte; al pulsar copiar se muestra y se copia el código completo.'
      ],
      [
        'Abre la app de Vooy',
        'Instala y abre Vooy para iOS o Android.'
      ],
      [
        'Introduce el código al registrarte',
        'Tras instalar la app, empieza el registro. Cuando aparezca el campo del código de invitación, introduce el tuyo.'
      ],
      [
        "Comparte tu código",
        'Al terminar el registro, comparte tu código de invitación. También puedes pegar el enlace completo.'
      ]
    ],
    "exhaustedTitle": "Si un código está agotado o no funciona",
    "exhausted": [
      "Los usos junto a cada código son un valor de referencia indicado por quien lo compartió y pueden diferir de la realidad; mostrar un código nunca lo consume. Si un código no funciona, repórtalo como agotado y obtén uno nuevo. Un código con uno o dos reportes tiene menos probabilidades de salir; los reportes de tres personas distintas lo retiran del fondo."
    ],
    "poolTitle": "Cómo funciona el fondo",
    "pool": [
      'Los códigos reportados tienen menos probabilidades de salir. Cada página muestra 10 códigos. Puedes ordenarlos al azar, por usos restantes o por fecha de publicación.',
      "Los códigos de la lista están enmascarados, como VY-••••, y el código completo se muestra de uno en uno al copiarlo. Esto evita que la recolección masiva vacíe el fondo, sin afectar al uso normal."
    ],
    "shareTitle": "Por qué compartir tu código",
    "share": [
      'Si no sabes cuántos usos quedan, esta lista guarda 30 de forma predeterminada. También puedes pegar el enlace de invitación completo. Puedes actualizar los usos de una entrada activa. Si se retiró, puedes volver a compartirla 30 días después del último aviso.'
    ],
    "linksIntro": "Los códigos de invitación de otros servicios se comparten de la misma manera."
  }
});
  Object.assign(I18N.zh, {
  "guideTitle": "Vooy 邀请码使用指南",
  "shareNotice": "请只分享真正可用的代码。反复提交虚假或无效代码可能会导致 IP 被限制。",
  "rateLimited": "请求过多，请稍后再试。",
  "alreadyReported": "你已经举报过此代码。",
  "prevPage": "上一页",
  "nextPage": "下一页",
  "guide": {
    "intro": [
      'Vooy 是一款 AI 助手应用，能在聊天中了解你的喜好，帮你搜索、比较和预订。'
    ],
    "stepsTitle": "如何领取并使用邀请码",
    "steps": [
      [
        "随机领取代码",
        '点击上方卡片中的按钮，随机领取一个分享的邀请码，也可以从下方代码池列表中挑选。列表中的代码只显示一部分，点击复制时会显示并复制完整代码。'
      ],
      [
        '打开 Vooy 应用',
        '安装并打开 iOS 或 Android 版 Vooy。'
      ],
      [
        '注册时输入邀请码',
        '安装应用后开始注册，看到邀请码一栏时填入代码。'
      ],
      [
        "分享你的代码",
        '注册完成后，分享自己的邀请码。也可以直接粘贴完整的邀请链接。'
      ]
    ],
    "exhaustedTitle": "代码已用完或无效时",
    "exhausted": [
      '每个代码旁显示的次数是分享者提供的参考值，可能与实际不同；仅仅展示代码不会消耗它。如代码无效，请举报为已用完并领取新代码。收到 1~2 次举报后，代码被抽中的概率会降低，被三个不同的人举报后将移出代码池。'
    ],
    "poolTitle": "代码池如何运作",
    "pool": [
      '被举报的邀请码被抽中的概率较低。列表每页显示 10 个，可随机排列，也可按剩余次数或发布时间排序。',
      "列表中的代码会被掩码，如 VY-••••，完整代码在复制时逐个显示。这样可以防止批量抓取耗尽代码池，同时不影响正常使用。"
    ],
    "shareTitle": "为什么分享你的代码",
    "share": [
      '如果不清楚剩余次数，本列表默认记为 30 次。也可以粘贴完整的邀请链接。可更新在列条目的剩余次数。因举报被移除的条目可在最后一次举报 30 天后重新提交。'
    ],
    "linksIntro": "其他服务的邀请码也以同样方式分享。"
  }
});
  Object.assign(I18N.ja, {
  "guideTitle": "Vooy招待コードの使い方",
  "shareNotice": "実際に使えるコードだけをシェアしてください。偽のコードや無効なコードを繰り返し登録すると、IPの利用が制限される場合があります。",
  "rateLimited": "リクエストが多すぎます。しばらくしてからもう一度お試しください。",
  "alreadyReported": "このコードはすでに報告済みです。",
  "prevPage": "前へ",
  "nextPage": "次へ",
  "guide": {
    "intro": [
      'Vooyは会話を通じて好みを学び、検索や比較、予約を手伝うAIアシスタントアプリです。'
    ],
    "stepsTitle": "コードの受け取り方と使い方",
    "steps": [
      [
        "ランダムでコードを受け取る",
        '上のカードのボタンを押すと、掲載中のコードを1つランダムで受け取れます。下のプール一覧から選ぶこともできます。一覧のコードは一部だけ表示され、コピーを押すと全体が表示されてコピーされます。'
      ],
      [
        'Vooyアプリを開く',
        'iOS・Android版Vooyをインストールして開きます。'
      ],
      [
        '登録時にコードを入力する',
        'アプリをインストールして登録を始め、招待コード欄が表示されたらコードを入力してください。'
      ],
      [
        "自分のコードをシェアする",
        '登録が済んだら、自分の招待コードを共有しましょう。招待リンクをそのまま貼り付けても構いません。'
      ]
    ],
    "exhaustedTitle": "コードが使い切れていたり使えない場合",
    "exhausted": [
      '各コードの横の回数はシェアした人が示した参考値で、実際と異なる場合があります。コードを表示しただけでは消費されません。コードが使えない場合は、使い切れたと報告して新しいコードを受け取ってください。報告が1〜2回あるコードは抽選で選ばれにくくなり、異なる3人が報告するとプールから外れます。'
    ],
    "poolTitle": "プールの仕組み",
    "pool": [
      '報告のあったコードは抽選で選ばれにくくなります。一覧は1ページに10件ずつ表示され、ランダム、残り回数の多い順、新着順に並べ替えられます。',
      "一覧のコードはVY-••••のように一部だけが表示され、全体はコピーするときに1つずつ公開されます。これはコードを一括収集して使い切る自動取得を防ぐためで、通常の使用には影響しません。"
    ],
    "shareTitle": "自分のコードをシェアする理由",
    "share": [
      '残り回数がわからない場合、この一覧では初期値の30回で登録します。招待リンクをそのまま貼り付けることもできます。掲載中の残り回数は更新できます。通報で削除された場合、最後の通報から30日後に再登録できます。'
    ],
    "linksIntro": "他のサービスの招待コードも同じ方式で共有されています。"
  }
});
  if (typeof module !== 'undefined' && module.exports) module.exports = I18N;
  root.I18N = I18N;
})(typeof window !== 'undefined' ? window : globalThis);
