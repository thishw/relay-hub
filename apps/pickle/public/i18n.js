// Translations — single source of truth, shared by the server
// (Node require) and the browser (loaded as a <script> before app.js).
(function (root) {
  const I18N = {
  ko: {
    privacy: '개인정보 안내',
    shareMine: '내 코드 공유하기', shareAfter: '가입 후 내 코드 공유하기', noOther: '지금은 다른 코드가 없습니다.',
    tagline: '피클에 사용 가능한 추천코드를 공유합니다', heroTitle: '피클 AI 초대 코드를 랜덤으로 받으세요', seoTitle: '피클 AI 초대 코드 공유 — 랜덤 초대 코드 풀, 리셋 티켓 | Pickle Code Relay', seoDesc: '실시간 업데이트: 현재 유효한 피클 초대 코드 {count}개. 초대 링크를 열고 앱 설치와 휴대폰 인증을 마치면 당신과 코드 주인 모두 일일 사용량 전체 리셋 티켓 1장을 받습니다. 내 코드도 공유할 수 있습니다.', seoDescEmpty: '피클 초대 코드를 랜덤으로 받으세요. 초대 링크를 열고 앱 설치와 휴대폰 인증을 마치면 당신과 코드 주인 모두 일일 사용량 전체 리셋 티켓 1장을 받습니다. 내 코드도 공유할 수 있습니다.', heroSub: '초대 링크를 열고 피클 앱을 설치한 뒤 휴대폰 인증을 마치면, 당신과 코드 주인 모두 일일 사용량 전체 리셋 티켓 1장을 받습니다. 보상과 조건은 앱 초대 화면에서 확인하세요.', statOpen: '열린 코드', statShared: '공유된 코드', drawBtn: '랜덤 코드 받기', copyBtn: '코드 복사', joinBtn: '초대 링크 열기', newCodeBtn: '새 코드 받기', reportBtn: '이 코드 소진됐어요', drawNote: '코드를 받은 뒤 실제로 사용했는지는 이 풀에서 알 수 없습니다. 코드가 안 되면 다른 코드를 받으세요.', addTitle: '코드 공유하기', addSub: '남은 횟수를 모르면 이 목록에 기본값 30회로 저장합니다. 초대 링크 전체를 붙여넣어도 됩니다.', codeLabel: '초대 코드 (8–12자) 또는 초대 링크', usesLabel: '남은 횟수', addBtn: '내 코드를 공유하기', poolTitle: '풀에 있는 코드', sortRandom: '랜덤', sortUses: '남은 횟수 많은 순', sortNewest: '최신순', faqTitle: '자주 묻는 질문', noscriptJs: '이 페이지에서 실시간 풀의 코드를 받으려면 JavaScript가 필요합니다.', shortTitle: '한눈에 보기', shortBody: '피클에 사용 가능한 추천코드를 공유하는 페이지입니다. 초대 링크를 열고 피클 앱을 설치한 뒤 한국 휴대폰 번호로 인증을 마치면, 당신과 코드 주인 모두 일일 사용량 전체 리셋 티켓 1장을 받습니다. 아래에서 코드를 랜덤으로 받고, 가입이 끝나면 내 코드도 공유해 다음 사람을 이어 주세요.', shortFacts: ['코드 형식: 영문·숫자 8–12자리 또는 초대 링크', '보상: 양쪽 모두 일일 사용량 전체 리셋 티켓 1장', '조건: 앱 설치 + 한국 휴대폰 인증', '이 목록의 남은 횟수는 매일 자정(한국 시간)에 등록할 때 값으로 돌아갑니다.'], footer: '피클에 사용 가능한 추천코드를 공유합니다. 추가한 코드는 공개됩니다. 보상과 조건은 피클 정책을 따릅니다. 요금과 조건은 각 서비스 정책을 따릅니다.', footerAbout: '이 풀은 사용자들이 공유한 피클 초대 코드 목록입니다. 누구나 초대 링크를 받아 피클 앱을 설치하고 한국 휴대폰 번호로 인증을 마치면, 코드 주인과 함께 일일 사용량 전체 리셋 티켓 1장을 받을 수 있습니다.', footerRelays: '다른 릴레이',
    usesLeft: (n) => `남은 사용 ${n}회`, reported: '신고됨', emptyPool: '풀이 비어 있습니다. 첫 코드를 공유해 릴레이를 시작하세요.', emptyTitle: "지금 받을 수 있는 코드가 없습니다", emptyShare: "초대 코드가 있다면 아래 공유 칸에 넣어 다음 사람이 받을 수 있게 해 주세요.", emptyOfficial: "다른 가입 방법은 공식 사이트에서 확인하세요", carouselLabel: "피클 코드 릴레이 이용 방법", copied: '코드를 복사했습니다.', alreadyShared: '이미 공유된 코드입니다.', excluded: '신고로 제외된 코드입니다. 마지막 신고 30일 뒤에 다시 등록할 수 있습니다.', added: '코드를 공유했습니다.', reported1: '소진 신고를 접수했습니다. 이 코드는 이제 뽑기 후순위가 됩니다.', reported2: '신고가 3회 누적되어 풀에서 제외됐습니다.', confirmReport: '이 코드를 소진 처리할까요?', invalidCode: '코드는 영문·숫자 8–12자여야 합니다.', serverError: '서버 오류가 발생했습니다. 다시 시도해 주세요.', busy: '접속자가 많아 잠시 후 다시 시도합니다.', busyPressAgain: '접속자가 많습니다. 잠시 후 다시 눌러 주세요.', noCode: '받을 수 있는 코드가 없습니다.',
    slides: [
      { title: '랜덤 코드 받기', body: '풀에서 코드 하나를 무작위로 받으세요. 복사 한 번이면 됩니다. 코드는 영문·숫자 8–12자리입니다.', cta: '랜덤 코드 받기' },
      { title: '초대 링크 열고 인증하기', body: 'pickle.com/i/ 링크를 열고 피클 앱을 설치한 뒤 한국 휴대폰 번호로 인증을 마치세요. 인증을 마치면 양쪽 모두 리셋 티켓 1장을 받습니다.', cta: '초대 링크 열기' },
      { title: '코드 공유하기', body: '초대 링크 전체를 붙여넣어도 됩니다. 이 목록의 남은 횟수는 매일 자정(한국 시간)에 등록할 때 값으로 돌아갑니다.', cta: '코드 공유하기' },
    ],
    faq: [
      ['양쪽이 받는 혜택은 무엇인가요?', '새 사용자가 앱을 설치하고 휴대폰 인증까지 마치면, 새 사용자와 코드 주인 모두 일일 사용량 전체 리셋 티켓 1장을 받습니다. 보상과 조건은 앱 초대 화면에서 확인하세요.'],
      ['코드는 어떻게 사용하나요?', '초대 링크(pickle.com/i/코드)를 열고 피클 앱을 설치한 뒤, 한국 휴대폰 번호로 가입·인증하세요. 앱 설치만으로는 혜택이 지급되지 않습니다.'],
      ['코드 형식이 어떻게 되나요?', '영문·숫자 8–12자 코드입니다. 대소문자를 구분하지 않습니다. 초대 링크 통째로 붙여넣어도 됩니다.'],
      ['코드가 안 되면 어떻게 하나요?', '소진 신고를 눌러 알려 주고 새 코드를 받으세요. 신고 1~2회는 후순위, 3회는 풀에서 제외됩니다.'],
      ['내 코드를 공유하면 어떻게 되나요?', '실제 코드만 공유해 주세요. 가짜·유효하지 않은 코드를 등록하면 IP가 제한될 수 있습니다. 코드 옆 남은 횟수는 공유자가 등록할 때 밝힌 참고값입니다. 코드를 받거나 복사해도 이 풀에서 횟수가 차감되지 않습니다.'],
      ['남은 횟수는 초기화되나요?', '이 목록의 남은 횟수는 매일 자정(한국 시간)에 등록할 때 값으로 돌아갑니다. 피클 앱의 일일 사용량 한도는 매일 새벽 4시(한국 시간)에 초기화됩니다.'],
      ['피클이 무엇인가요?', '피클은 전화나 예약을 대신해 주는 개인 AI 비서 앱입니다. OTT 구독을 공유하는 피클플러스와는 다른 서비스입니다.'],
      ['내 초대 링크는 어디서 보내나요?', '기본 채팅 탭 위쪽의 초대 버튼을 누르세요. 연락처에서 연락처 추가 → 피클 안 쓰는 친구 초대하기를 선택해도 됩니다.'],
      ['하루 한도와 초기화 티켓은 어디서 보나요?', '나의 피클 탭 맨 위의 일일 사용량 한도 카드에서 사용 비율과 보유 티켓을 확인하세요. 피클 앱의 일일 사용량 한도는 매일 새벽 4시(한국 시간)에 초기화됩니다.'],
    ] },
  en: {
    privacy: 'Privacy notice',
    shareMine: 'Share my code', shareAfter: 'Share my code after joining', noOther: 'There’s no other code right now.',
    tagline: 'Sharing referral codes you can use in Pickle', heroTitle: 'Pickle invite codes, drawn at random', seoTitle: 'Pickle Invite Codes — Random Pool, Reset Ticket | Pickle Relay', seoDesc: '{count} Pickle AI invites. Open a Pickle AI invite link and verify your phone in the app. Check the invite screen for reset ticket terms.', seoDescEmpty: 'Open a Pickle AI invite link and verify your phone in the app. Check the invite screen for reset ticket terms.', heroSub: 'Open the invite link, install the Pickle app and finish phone verification — you and the code owner both get one full reset ticket for the daily usage limit. Check the app’s invite screen for rewards and terms.', statOpen: 'Open codes', statShared: 'Codes shared', drawBtn: 'Draw a random code', copyBtn: 'Copy code', joinBtn: 'Open invite link', newCodeBtn: 'Get a new code', reportBtn: 'This code is exhausted', drawNote: 'After a code is taken, this pool cannot tell whether it was actually used. If a code does not work, take another.', addTitle: 'Share your code', addSub: 'If you’re unsure how many uses remain, this list defaults to 30. You can also paste the full invite link.', codeLabel: 'Invite code (8–12 characters) or invite link', usesLabel: 'Uses left', addBtn: 'Share my code', poolTitle: 'In the pool', sortRandom: 'Random', sortUses: 'Most uses left', sortNewest: 'Newest', faqTitle: 'Frequently asked questions', noscriptJs: 'This page needs JavaScript to draw codes from the live pool.', shortTitle: 'The short answer', shortBody: 'This is a page for sharing referral codes you can use in Pickle. Open the invite link, install the Pickle app and finish phone verification with a Korean mobile number — you and the code owner both get one full reset ticket for the daily usage limit. Draw a code below, and once you are in, share your own code so the next person can join.', shortFacts: ['Code format: 8–12 alphanumeric characters, or the invite link', 'Reward: one full daily-usage reset ticket for both sides', 'Requirement: app install + Korean phone verification', 'At midnight KST each day, this list restores the count entered when the code was shared.'], footer: 'Sharing referral codes you can use in Pickle. Codes you add are public. Rewards and conditions follow Pickle. Fees and conditions follow each service’s policy.', footerAbout: 'This pool is a community list of Pickle invite codes shared by users. Anyone can open an invite link, install the app, finish phone verification, and get one full daily-usage reset ticket with the code owner.', footerRelays: 'More relays',
    usesLeft: (n) => `${n} uses left`, reported: 'Reported', emptyPool: 'The pool is empty. Share the first code to start the relay.', emptyTitle: "No codes are available right now", emptyShare: "If you have an invite code, share it in the form below so the next person can join.", emptyOfficial: "Check the official site for other ways to join", carouselLabel: "How to use the Pickle Code Relay", copied: 'Code copied.', alreadyShared: 'This code has already been shared.', excluded: 'This code was removed after reports. You can share it again 30 days after the last report.', added: 'Code shared.', reported1: 'Report received. This code is now deprioritised in draws.', reported2: 'Three reports: this code was removed from the pool.', confirmReport: 'Mark this code as exhausted?', invalidCode: 'Code must be 8–12 alphanumeric characters.', serverError: 'Server error. Please try again.', busy: 'Too many visitors right now. Please try again in a moment.', busyPressAgain: 'Too many visitors right now. Please press again in a moment.', noCode: 'No code is available to draw.',
    slides: [
      { title: 'Draw a random code', body: 'Get one random code from the pool. One copy is all it takes. Codes are 8–12 alphanumeric characters.', cta: 'Draw a random code' },
      { title: 'Open the link and verify', body: 'Open the pickle.com/i/ link, install the Pickle app, and verify with a Korean mobile number. Once verified, both sides get one reset ticket.', cta: 'Open invite link' },
      { title: 'Share your code', body: 'You can also paste the full invite link. At midnight KST each day, this list restores the count entered when the code was shared.', cta: 'Share your code' },
    ],
    faq: [
      ['What do both sides get?', 'When the new user installs the app and finishes phone verification, the new user and the code owner both get one full reset ticket for the daily usage limit. Check the app’s invite screen for rewards and terms.'],
      ['How do I use a code?', 'Open the invite link (pickle.com/i/<code>), install the Pickle app, and sign up with a Korean mobile number. Installing the app alone does not grant the reward.'],
      ['What is the code format?', 'An 8–12 character alphanumeric code. It is not case-sensitive. You can also paste the whole invite link.'],
      ['What if a code does not work?', 'Report it as exhausted and draw a new one. One or two reports deprioritise it; three remove it from the pool.'],
      ['What happens when I share my code?', 'Please share only real codes. Fake or invalid codes may lead to IP restriction. The uses left shown next to a code is a reference value stated by the person who shared it. Drawing or copying a code does not deduct uses in this pool.'],
      ['Do remaining uses reset?', 'At midnight KST each day, this list restores the count entered when the code was shared. Pickle’s daily usage limit resets at 4 a.m. KST.'],
      ['What is Pickle AI?', 'Pickle is a personal AI assistant that can make calls and bookings for you. Pickle Plus is a separate streaming subscription sharing service.'],
      ['Where can I send my invite link?', 'Tap Invite at the top of the main chat tab. You can also go to Contacts → Add contact and invite friends who don’t use Pickle.'],
      ['Where can I see my daily limit and reset tickets?', 'The daily usage card at the top of My Pickle shows your usage percentage and remaining tickets. Pickle’s daily usage limit resets at 4 a.m. KST.'],
    ] },
  es: {
    privacy: 'Aviso de privacidad',
    shareMine: 'Compartir mi código', shareAfter: 'Compartir mi código después de registrarme', noOther: 'Ahora mismo no hay otro código.',
    tagline: 'Compartimos códigos de recomendación que puedes usar en Pickle', heroTitle: 'Obtén un código de invitación de Pickle, al azar', seoTitle: 'Códigos de Pickle — Fondo aleatorio, ticket de reinicio | Relay', seoDesc: '{count} invitaciones a Pickle AI. Abre un enlace de Pickle AI y verifica tu teléfono en la app. Consulta allí las condiciones del ticket de reinicio.', seoDescEmpty: 'Abre un enlace de Pickle AI y verifica tu teléfono en la app. Consulta allí las condiciones del ticket de reinicio.', heroSub: 'Abre el enlace de invitación, instala la app de Pickle y completa la verificación telefónica: tú y el dueño del código recibiréis un ticket de restablecimiento completo del límite diario. Consulta las recompensas y condiciones en la pantalla de invitaciones de la app.', statOpen: 'Códigos abiertos', statShared: 'Códigos compartidos', drawBtn: 'Obtener un código al azar', copyBtn: 'Copiar código', joinBtn: 'Abrir enlace de invitación', newCodeBtn: 'Obtener un código nuevo', reportBtn: 'Este código está agotado', drawNote: 'Después de tomar un código, este fondo no puede saber si realmente se usó. Si un código no funciona, toma otro.', addTitle: 'Comparte tu código', addSub: 'Si no sabes cuántos usos quedan, esta lista guarda 30 de forma predeterminada. También puedes pegar el enlace de invitación completo.', codeLabel: 'Código de invitación (8–12 caracteres) o enlace', usesLabel: 'Usos restantes', addBtn: 'Compartir mi código', poolTitle: 'En el fondo', sortRandom: 'Aleatorio', sortUses: 'Más usos restantes', sortNewest: 'Más recientes', faqTitle: 'Preguntas frecuentes', noscriptJs: 'Esta página necesita JavaScript para obtener códigos del fondo en vivo.', shortTitle: 'La respuesta corta', shortBody: 'Una página para compartir códigos de recomendación que puedes usar en Pickle. Abre el enlace de invitación, instala la app de Pickle y completa la verificación con un número de móvil coreano: tú y el dueño del código recibiréis un ticket de restablecimiento completo del límite diario. Obtén un código abajo y, una vez dentro, comparte el tuyo con la siguiente persona.', shortFacts: ['Formato: 8–12 caracteres alfanuméricos, o el enlace de invitación', 'Recompensa: un ticket de restablecimiento completo del límite diario para ambas partes', 'Requisito: instalar la app y verificar con un número coreano', 'Cada día a medianoche, hora de Corea, esta lista recupera la cantidad indicada al compartir el código.'], footer: 'Compartimos códigos de recomendación que puedes usar en Pickle. Los códigos que añades son públicos. Las recompensas y las condiciones siguen las normas de Pickle. Las tarifas y condiciones siguen las normas de cada servicio.', footerAbout: 'Este fondo es una lista comunitaria de códigos de invitación de Pickle compartidos por los usuarios. Cualquiera puede abrir un enlace de invitación, instalar la app, verificar su teléfono y obtener un ticket de restablecimiento total del uso diario junto con el dueño del código.', footerRelays: 'Más relevos',
    usesLeft: (n) => `${n} usos restantes`, reported: 'Reportado', emptyPool: 'El fondo está vacío. Comparte el primer código para iniciar el relevo.', emptyTitle: "Ahora mismo no hay códigos disponibles", emptyShare: "Si tienes un código de invitación, compártelo en el formulario de abajo para que la siguiente persona pueda unirse.", emptyOfficial: "Consulta el sitio oficial para ver otras formas de unirte", carouselLabel: "Cómo usar el relevo de códigos de Pickle", copied: 'Código copiado.', alreadyShared: 'Este código ya se ha compartido.', excluded: 'Este código se retiró tras recibir reportes. Puedes volver a compartirlo 30 días después del último reporte.', added: 'Código compartido.', reported1: 'Reporte recibido. Este código ahora tiene menor prioridad en los sorteos.', reported2: 'Tres reportes: este código fue eliminado del fondo.', confirmReport: '¿Marcar este código como agotado?', invalidCode: 'El código debe tener entre 8 y 12 caracteres alfanuméricos.', serverError: 'Error del servidor. Inténtalo de nuevo.', busy: 'Hay demasiados visitantes. Inténtalo de nuevo en un momento.', busyPressAgain: 'Hay demasiados visitantes. Vuelve a pulsar en un momento.', noCode: 'No hay ningún código disponible.',
    slides: [
      { title: 'Obtén un código al azar', body: 'Recibe un código aleatorio del fondo. Basta con copiarlo. Los códigos tienen de 8 a 12 caracteres alfanuméricos.', cta: 'Obtener un código al azar' },
      { title: 'Abre el enlace y verifica', body: 'Abre el enlace pickle.com/i/, instala la app de Pickle y verifica con un número de móvil coreano. Al verificar, ambas partes reciben un ticket de restablecimiento.', cta: 'Abrir enlace de invitación' },
      { title: 'Comparte tu código', body: 'También puedes pegar el enlace de invitación completo. Cada día a medianoche, hora de Corea, esta lista recupera la cantidad indicada al compartir el código.', cta: 'Comparte tu código' },
    ],
    faq: [
      ['¿Qué reciben ambas partes?', 'Cuando el nuevo usuario instala la app y completa la verificación telefónica, tanto el nuevo usuario como el dueño del código reciben un ticket de restablecimiento completo del límite diario. Consulta las recompensas y condiciones en la pantalla de invitaciones de la app.'],
      ['¿Cómo uso un código?', 'Abre el enlace de invitación (pickle.com/i/<código>), instala la app de Pickle y regístrate con un número de móvil coreano. Solo instalar la app no otorga la recompensa.'],
      ['¿Qué formato tiene el código?', 'Un código alfanumérico de 8–12 caracteres. No distingue entre mayúsculas y minúsculas. También puedes pegar el enlace de invitación completo.'],
      ['¿Qué hago si un código no funciona?', 'Repórtalo como agotado y obtén uno nuevo. Uno o dos reportes le bajan la prioridad; tres lo eliminan del fondo.'],
      ['¿Qué pasa cuando comparto mi código?', 'Comparte solo códigos reales. Los códigos falsos o no válidos pueden llevar a la restricción de tu IP. Los usos restantes junto a un código son un valor de referencia indicado por quien lo compartió. Obtener o copiar un código no descuenta usos en este fondo.'],
      ['¿Se restablecen los usos restantes?', 'Cada día a medianoche, hora de Corea, esta lista recupera la cantidad indicada al compartir el código. El límite diario de Pickle se restablece a las 4:00 de la mañana, hora de Corea.'],
      ['¿Qué es Pickle AI?', 'Pickle es un asistente personal de IA que hace llamadas y reservas por ti. Pickle Plus es otro servicio para compartir suscripciones de streaming.'],
      ['¿Desde dónde envío mi enlace de invitación?', 'Pulsa Invitar en la parte superior del chat principal. También puedes ir a Contactos → Añadir contacto e invitar a amigos que no usen Pickle.'],
      ['¿Dónde veo mi límite diario y mis tickets de reinicio?', 'La tarjeta de uso diario en la parte superior de Mi Pickle muestra el porcentaje usado y tus tickets disponibles. El límite diario de Pickle se restablece a las 4:00 de la mañana, hora de Corea.'],
    ] },
  zh: {
    privacy: '隐私说明',
    shareMine: '分享我的邀请码', shareAfter: '注册后分享我的邀请码', noOther: '目前没有其他邀请码。',
    tagline: '分享可在 Pickle 中使用的推荐码', heroTitle: '随机领取一个 Pickle 邀请码', seoTitle: 'Pickle 邀请码分享 — 随机邀请码池，重置券 | Pickle Code Relay', seoDesc: '实时更新：当前有效的 Pickle 邀请码 {count} 个。打开邀请链接，安装应用并完成手机验证，你和码主都可获得 1 张每日用量全额重置券。也可以分享你自己的邀请码。', seoDescEmpty: '随机领取 Pickle 邀请码。打开邀请链接，安装应用并完成手机验证，你和码主都可获得 1 张每日用量全额重置券。也可以分享你自己的邀请码。', heroSub: '打开邀请链接，安装 Pickle 应用并完成手机验证，你和码主都可获得 1 张每日用量全额重置券。奖励及条件请查看应用内的邀请页面。', statOpen: '可用代码', statShared: '已分享代码', drawBtn: '随机领取代码', copyBtn: '复制代码', joinBtn: '打开邀请链接', newCodeBtn: '领取新代码', reportBtn: '此代码已用完', drawNote: '领取代码后，本代码池无法确认它是否真的被使用。如代码无效，请再领一个。', addTitle: '分享你的代码', addSub: '如果不清楚剩余次数，本列表默认记为 30 次。也可以粘贴完整的邀请链接。', codeLabel: '邀请码（8–12 个字符）或邀请链接', usesLabel: '剩余次数', addBtn: '分享我的代码', poolTitle: '代码池', sortRandom: '随机', sortUses: '剩余次数最多', sortNewest: '最新', faqTitle: '常见问题', noscriptJs: '此页面需要启用 JavaScript 才能从实时代码池中领取代码。', shortTitle: '一句话总结', shortBody: '分享可在 Pickle 中使用的推荐码的页面。打开邀请链接，安装 Pickle 应用并用韩国手机号完成验证，你和码主都可获得 1 张每日用量全额重置券。在下方随机领取一个代码，加入后也分享你自己的代码，让下一个人继续。', shortFacts: ['代码格式：8–12 位字母数字组合，或邀请链接', '奖励：双方各得 1 张每日用量全额重置券', '条件：安装应用 + 韩国手机号验证', '本列表每天在韩国时间零点将剩余次数恢复为登记时的数值。'], footer: '分享可在 Pickle 中使用的推荐码。你添加的代码是公开的。奖励与条件以 Pickle 规定为准。费用与条件以各服务规定为准。', footerAbout: '这个代码池是由用户分享的 Pickle 邀请码列表。任何人都可以打开邀请链接、安装应用并完成手机验证，与代码主人一起获得 1 张每日用量全额重置券。', footerRelays: '更多接力',
    usesLeft: (n) => `剩余 ${n} 次`, reported: '已被举报', emptyPool: '代码池是空的。分享第一个代码，开始接力吧。', emptyTitle: "目前没有可领取的代码", emptyShare: "如果你有邀请码，请在下方表单中分享，让下一个人也能加入。", emptyOfficial: "其他加入方式请查看官方网站", carouselLabel: "Pickle 代码接力使用方法", copied: '已复制代码。', alreadyShared: '此代码已分享。', excluded: '此代码因举报已被移除。最后一次举报满30天后可再次分享。', added: '代码已分享。', reported1: '已收到举报，此代码在抽取中降级。', reported2: '累计举报 3 次，此代码已移出代码池。', confirmReport: '要把此代码标记为已用完吗？', invalidCode: '代码须为 8–12 位字母或数字。', serverError: '服务器出错，请重试。', busy: '当前访问人数过多，请稍后再试。', busyPressAgain: '当前访问人数过多，请稍后再按一次。', noCode: '暂无可领取的代码。',
    slides: [
      { title: '随机领取代码', body: '从代码池随机领取一个代码，复制即可。代码为 8–12 位字母数字组合。', cta: '随机领取代码' },
      { title: '打开链接并验证', body: '打开 pickle.com/i/ 链接，安装 Pickle 应用，并用韩国手机号完成验证。验证完成后，双方各得 1 张重置券。', cta: '打开邀请链接' },
      { title: '分享你的代码', body: '也可以粘贴完整的邀请链接。本列表每天在韩国时间零点将剩余次数恢复为登记时的数值。', cta: '分享你的代码' },
    ],
    faq: [
      ['双方能获得什么？', '新用户安装应用并完成手机验证后，新用户和码主都可获得 1 张每日用量全额重置券。奖励及条件请查看应用内的邀请页面。'],
      ['如何使用代码？', '打开邀请链接（pickle.com/i/<代码>），安装 Pickle 应用，并用韩国手机号注册验证。仅安装应用不会获得奖励。'],
      ['代码是什么格式？', '8–12 位字母数字代码，不区分大小写。也可以直接粘贴完整邀请链接。'],
      ['代码无效怎么办？', '点击举报为已用完，再领一个。举报 1~2 次降级，3 次移出代码池。'],
      ['分享我的代码会怎样？', '请只分享真实代码。提交虚假或无效代码可能会导致 IP 受限。代码旁显示的剩余次数是分享者登记时填写的参考值。领取或复制代码不会在本代码池中扣除次数。'],
      ['剩余次数会重置吗？', '本列表每天在韩国时间零点将剩余次数恢复为登记时的数值。Pickle 应用的每日用量上限在韩国时间每天凌晨 4 点重置。'],
      ['什么是 Pickle AI？', 'Pickle 是能帮你打电话、预约的个人 AI 助手，与共享流媒体订阅的 Pickle Plus 是不同的服务。'],
      ['在哪里发送我的邀请链接？', '点击主聊天页顶部的邀请按钮，或在通讯录中选择添加联系人，邀请尚未使用 Pickle 的朋友。'],
      ['在哪里查看每日上限和重置券？', '在“我的 Pickle”顶部的每日用量卡片中可查看使用比例和剩余重置券。Pickle 应用的每日用量上限在韩国时间每天凌晨 4 点重置。'],
    ] },
  ja: {
    privacy: 'プライバシーについて',
    shareMine: '自分のコードを共有する', shareAfter: '登録後に自分のコードを共有する', noOther: '現在、ほかのコードはありません。',
    tagline: 'Pickleで使える紹介コードを共有します', heroTitle: 'Pickle招待コードをランダムで受け取る', seoTitle: 'Pickle招待コード共有 — ランダム招待コードプール、リセットチケット | Pickle Code Relay', seoDesc: 'リアルタイム更新：現在有効なPickle招待コード{count}件。招待リンクを開き、アプリのインストールと電話認証を完了すると、あなたとコードの持ち主の両方が1日利用量の全リセットチケット1枚を受け取れます。自分のコードもシェアできます。', seoDescEmpty: 'Pickle招待コードをランダムで受け取りましょう。招待リンクを開き、アプリのインストールと電話認証を完了すると、あなたとコードの持ち主の両方が1日利用量の全リセットチケット1枚を受け取れます。自分のコードもシェアできます。', heroSub: '招待リンクを開き、Pickleアプリをインストールして電話認証を完了すると、あなたとコードの持ち主の両方が1日利用量の全リセットチケット1枚を受け取れます。特典と条件はアプリの招待画面でご確認ください。', statOpen: '有効なコード', statShared: '共有されたコード', drawBtn: 'ランダムでコードを受け取る', copyBtn: 'コードをコピー', joinBtn: '招待リンクを開く', newCodeBtn: '新しいコードを受け取る', reportBtn: 'このコードは使い切れています', drawNote: 'コードを受け取った後、実際に使われたかどうかはこのプールでは分かりません。使えない場合は別のコードを受け取ってください。', addTitle: 'コードをシェアする', addSub: '残り回数がわからない場合、この一覧では初期値の30回で登録します。招待リンクをそのまま貼り付けることもできます。', codeLabel: '招待コード（8–12文字）または招待リンク', usesLabel: '残り回数', addBtn: '自分のコードをシェアする', poolTitle: 'プール内のコード', sortRandom: 'ランダム', sortUses: '残り回数が多い順', sortNewest: '新しい順', faqTitle: 'よくある質問', noscriptJs: 'このページでライブプールからコードを受け取るには JavaScript が必要です。', shortTitle: '要点', shortBody: 'Pickleで使える紹介コードを共有するページです。招待リンクを開き、Pickleアプリをインストールして韓国の携帯番号で認証を完了すると、あなたとコードの持ち主の両方が1日利用量の全リセットチケット1枚を受け取れます。下でコードをランダムで受け取り、参加できたら自分のコードもシェアして次の人へつなげましょう。', shortFacts: ['コード形式：英数字8–12文字、または招待リンク', '報酬：両方に1日利用量の全リセットチケット1枚', '条件：アプリのインストール + 韓国の携帯番号認証', 'この一覧の残り回数は毎日午前0時（韓国時間）に登録時の値に戻ります。'], footer: 'Pickleで使える紹介コードを共有します。追加したコードは公開されます。報酬と条件はPickleの規定に従います。料金と条件は各サービスの規定に従います。', footerAbout: 'このプールはユーザーが共有した Pickle 招待コードの一覧です。招待リンクを開いてアプリをインストールし、電話認証を済ませれば、コードの持ち主と一緒に 1 日の利用量リセットチケットを 1 枚獲得できます。', footerRelays: '他のリレー',
    usesLeft: (n) => `残り${n}回`, reported: '報告済み', emptyPool: 'プールは空です。最初のコードをシェアしてリレーを始めましょう。', emptyTitle: "現在受け取れるコードがありません", emptyShare: "招待コードをお持ちの方は、下のフォームで共有して次の人が参加できるようにしてください。", emptyOfficial: "その他の参加方法は公式サイトでご確認ください", carouselLabel: "Pickle コードリレーの使い方", copied: 'コードをコピーしました。', alreadyShared: 'このコードはすでにシェアされています。', excluded: 'このコードは報告により除外されました。最後の報告から30日後に再登録できます。', added: 'コードをシェアしました。', reported1: '報告を受け付けました。このコードは抽選で後回しになります。', reported2: '報告が3回たまったため、プールから外れました。', confirmReport: 'このコードを使い切れたものとして報告しますか？', invalidCode: 'コードは英数字8–12文字である必要があります。', serverError: 'サーバーエラーが発生しました。もう一度お試しください。', busy: 'アクセスが集中しています。しばらくしてからもう一度お試しください。', busyPressAgain: 'アクセスが集中しています。しばらくしてからもう一度押してください。', noCode: '受け取れるコードがありません。',
    slides: [
      { title: 'ランダムでコードを受け取る', body: 'プールからコードを1つランダムで受け取ります。コピーするだけです。コードは英数字8–12文字です。', cta: 'ランダムでコードを受け取る' },
      { title: 'リンクを開いて認証する', body: 'pickle.com/i/ リンクを開き、Pickleアプリをインストールして韓国の携帯番号で認証します。認証が完了すると、両方にリセットチケット1枚が届きます。', cta: '招待リンクを開く' },
      { title: 'コードをシェアする', body: '招待リンクをそのまま貼り付けることもできます。この一覧の残り回数は毎日午前0時（韓国時間）に登録時の値に戻ります。', cta: 'コードをシェアする' },
    ],
    faq: [
      ['両方が受け取る特典は何ですか？', '新しいユーザーがアプリをインストールして電話認証を完了すると、新しいユーザーとコードの持ち主の両方が1日利用量の全リセットチケット1枚を受け取れます。特典と条件はアプリの招待画面でご確認ください。'],
      ['コードはどう使いますか？', '招待リンク（pickle.com/i/<コード>）を開き、Pickleアプリをインストールして韓国の携帯番号で登録・認証します。アプリのインストールだけでは特典は付与されません。'],
      ['コードの形式は？', '英数字8–12文字のコードです。大文字・小文字は区別されません。招待リンクをそのまま貼り付けても構いません。'],
      ['コードが使えない場合は？', '使い切れたと報告して新しいコードを受け取ってください。報告1〜2回で後回し、3回でプールから外れます。'],
      ['自分のコードをシェアするとどうなりますか？', '本物のコードだけをシェアしてください。偽のコードや無効なコードを登録すると、IPが制限される場合があります。コードの横に表示される残り回数は、シェアした人が登録時に示した参考値です。コードを受け取ったりコピーしたりしても、このプールで回数が差し引かれることはありません。'],
      ['残り回数はリセットされますか？', 'この一覧の残り回数は毎日午前0時（韓国時間）に登録時の値に戻ります。Pickleアプリの利用上限は毎日午前4時（韓国時間）にリセットされます。'],
      ['Pickle AIとは何ですか？', 'Pickleは電話や予約を代行する個人向けAIアシスタントです。動画配信サービスの契約を共有するPickle Plusとは別のサービスです。'],
      ['招待リンクはどこから送れますか？', 'メインチャット上部の招待ボタンを押してください。連絡先の「連絡先を追加」からもPickleを使っていない友達を招待できます。'],
      ['毎日の利用上限とリセットチケットはどこで確認できますか？', '「マイPickle」タブ上部の利用上限カードに使用率と保有チケットが表示されます。Pickleアプリの利用上限は毎日午前4時（韓国時間）にリセットされます。'],
    ] },
};

  // ---- strategy update: pagination, bot speed-bump, guide content ----------
  // Pickle has no pill section nav, so no navGuide key; the guide is
  // reached by scrolling (guideTitle heads the section).
  Object.assign(I18N.ko, {
  "guideTitle": "피클 초대 코드 이용 가이드",
  "usesNote": "코드 옆 남은 횟수는 공유자가 등록할 때 밝힌 참고값입니다. 코드를 받거나 복사해도 이 풀에서 횟수가 차감되지 않습니다.",
  "rateLimited": "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
    "shareNotice": "실제 코드만 공유해 주세요. 가짜·유효하지 않은 코드를 등록하면 IP가 제한될 수 있습니다.",
  "alreadyReported": "이미 이 코드를 신고하셨습니다.",
  "prevPage": "이전",
  "nextPage": "다음",
  "guide": {
    "intro": [
      "피클 초대 코드는 영문·숫자 8–12자리 코드로, 초대 링크는 pickle.com/i/코드 형식입니다. 초대 링크를 열고 피클 앱을 설치한 뒤 한국 휴대폰 번호로 인증까지 마치면, 가입한 사람과 코드 주인 모두 일일 사용량 전체 리셋 티켓 1장을 받습니다. 앱 설치만으로는 혜택이 지급되지 않고, 휴대폰 인증을 마쳐야 합니다.",
      '이 목록의 남은 횟수는 매일 자정(한국 시간)에 등록할 때 값으로 돌아갑니다. 피클 앱의 일일 사용량 한도는 매일 새벽 4시(한국 시간)에 초기화됩니다.'
    ],
    "stepsTitle": "초대 코드 받는 방법",
    "steps": [
      [
        "랜덤 코드 받기",
        "위 카드에서 랜덤 코드 받기 버튼을 누르면 풀에 있는 유효한 코드 중 하나를 무작위로 받습니다. 풀 목록에서 골라 복사해도 됩니다. 목록의 코드는 일부만 표시되며, 복사 버튼을 누르면 전체 코드가 표시되고 복사됩니다."
      ],
      [
        "초대 링크 열고 앱 설치하기",
        "받은 코드의 초대 링크(pickle.com/i/코드)를 열고 피클 앱을 설치하세요. 초대 링크 열기 버튼을 누르면 받은 코드의 링크가 바로 열립니다."
      ],
      [
        "휴대폰 인증 마치기",
        "한국 휴대폰 번호로 가입·인증을 마치세요. 인증이 완료되면 가입한 사람과 코드 주인 모두 일일 사용량 전체 리셋 티켓 1장을 받습니다."
      ],
      [
        "내 코드 공유하기",
        "가입이 끝나면 내 초대 코드나 초대 링크 통째로 공유해 다음 사람을 이어 주세요. 누군가 내 코드로 인증을 마치면 나도 리셋 티켓 1장을 받습니다."
      ]
    ],
    "exhaustedTitle": "코드가 소진됐거나 안 될 때",
    "exhausted": [
      '소진 신고를 눌러 알려 주고 새 코드를 받으세요. 신고 1~2회는 후순위, 3회는 풀에서 제외됩니다.'
    ],
    "poolTitle": "풀은 어떻게 작동하나요",
    "pool": [
      "풀에는 사용자들이 공유한 초대 코드가 모여 있습니다. 랜덤 뽑기는 신고가 없는 코드를 우선해 무작위로 하나를 골라 주고, 풀 목록은 10개씩 페이지 단위로 넘겨 볼 수 있습니다. 정렬은 랜덤, 남은 횟수 많은 순, 최신순 중에서 고를 수 있습니다.",
      "목록의 코드는 앞부분만 보여 주고 전체 코드는 복사할 때 하나씩 공개됩니다. 이는 코드를 한꺼번에 긁어 가 소진시키는 자동 수집을 막기 위한 것으로, 실제 사용에는 불편이 없습니다."
    ],
    "shareTitle": "내 코드를 공유하면 좋은 점",
    "share": [
      '내 초대 코드를 공유하면 누군가 그 링크로 앱을 설치하고 휴대폰 인증을 마칠 때마다 나도 일일 사용량 전체 리셋 티켓 1장을 받습니다. 보상과 조건은 앱 초대 화면에서 확인하세요. 남은 횟수를 모르면 이 목록에 기본값 30회로 저장합니다. 초대 링크 전체를 붙여넣어도 됩니다. 이미 공유한 항목은 남은 횟수를 수정할 수 있습니다. 신고로 제외된 항목은 마지막 신고 30일 뒤에 다시 등록할 수 있습니다.'
    ],
    "linksIntro": "다른 서비스의 초대 코드도 같은 방식으로 공유하고 있습니다."
  }
});
  Object.assign(I18N.en, {
  "guideTitle": "How to use a Pickle invite code",
  "usesNote": "The uses left shown next to a code is a reference value stated by the person who shared it. Drawing or copying a code does not deduct uses in this pool.",
  "rateLimited": "Too many requests. Please try again in a moment.",
    "shareNotice": "Please share only real codes. Fake or invalid codes may lead to IP restriction.",
  "alreadyReported": "You already reported this code.",
  "prevPage": "Prev",
  "nextPage": "Next",
  "guide": {
    "intro": [
      "A Pickle invite code is an 8–12 character alphanumeric code, and its invite link looks like pickle.com/i/<code>. Open the invite link, install the Pickle app and finish verification with a Korean mobile number, and both the new user and the code owner get one full reset ticket for the daily usage limit. Installing the app alone does not grant the reward — phone verification has to be completed.",
      'At midnight KST each day, this list restores the count entered when the code was shared. Pickle’s daily usage limit resets at 4 a.m. KST.'
    ],
    "stepsTitle": "How to get and use a code",
    "steps": [
      [
        "Draw a random code",
        "Press the draw button in the card above to get one random open code from the pool, or pick one from the pool list below. Listed codes are partly hidden; pressing copy reveals and copies the full code."
      ],
      [
        "Open the invite link and install the app",
        "Open the invite link for your code (pickle.com/i/<code>) and install the Pickle app. The \"Open invite link\" button opens the link for the code you drew."
      ],
      [
        "Finish phone verification",
        "Sign up and verify with a Korean mobile number. Once verification is complete, both you and the code owner get one full reset ticket for the daily usage limit."
      ],
      [
        "Share your code",
        "Once you are in, share your own invite code — or paste the whole invite link — so the next person can join. When someone verifies with your code, you get a reset ticket too."
      ]
    ],
    "exhaustedTitle": "If a code is exhausted or does not work",
    "exhausted": [
      'Report it as exhausted and draw a new one. One or two reports deprioritise it; three remove it from the pool.'
    ],
    "poolTitle": "How the pool works",
    "pool": [
      "The pool collects invite codes shared by users. The random draw prefers codes with no reports, and the list is paged 10 at a time. You can sort by random, most uses left, or newest.",
      "Listed codes show only the first characters; the full code is revealed one at a time when you copy it. This stops bulk scraping that would drain the pool, without getting in the way of real use."
    ],
    "shareTitle": "Why share your code",
    "share": [
      'When someone installs the app through your invite link and finishes phone verification, you also get one full reset ticket for the daily usage limit. Check the app’s invite screen for rewards and terms. If you’re unsure how many uses remain, this list defaults to 30. You can also paste the full invite link. You can update the count for an open entry. Removed entries can be shared again 30 days after the last report.'
    ],
    "linksIntro": "Invite codes for other services are shared the same way."
  }
});
  Object.assign(I18N.es, {
  "guideTitle": "Cómo usar un código de invitación de Pickle",
  "usesNote": "Los usos restantes junto a un código son un valor de referencia indicado por quien lo compartió. Obtener o copiar un código no descuenta usos en este fondo.",
  "rateLimited": "Demasiadas solicitudes. Inténtalo de nuevo en un momento.",
    "shareNotice": "Comparte solo códigos reales. Los códigos falsos o no válidos pueden llevar a la restricción de tu IP.",
  "alreadyReported": "Ya reportaste este código.",
  "prevPage": "Anterior",
  "nextPage": "Siguiente",
  "guide": {
    "intro": [
      "Un código de invitación de Pickle tiene de 8 a 12 caracteres alfanuméricos y su enlace es pickle.com/i/<código>. Abre el enlace de invitación, instala la app de Pickle y completa la verificación con un número de móvil coreano, y tanto el nuevo usuario como el dueño del código recibiréis un ticket de restablecimiento completo del límite diario. Solo instalar la app no otorga la recompensa: hay que completar la verificación telefónica.",
      'Cada día a medianoche, hora de Corea, esta lista recupera la cantidad indicada al compartir el código. El límite diario de Pickle se restablece a las 4:00 de la mañana, hora de Corea.'
    ],
    "stepsTitle": "Cómo obtener y usar un código",
    "steps": [
      [
        "Obtén un código al azar",
        "Pulsa el botón de la tarjeta de arriba para recibir un código válido al azar, o elige uno de la lista del fondo. Los códigos de la lista se muestran parcialmente; al copiar se revela el código completo."
      ],
      [
        "Abre el enlace e instala la app",
        "Abre el enlace de invitación de tu código (pickle.com/i/<código>) e instala la app de Pickle. El botón de abrir el enlace lleva directamente al enlace del código que obtuviste."
      ],
      [
        "Completa la verificación telefónica",
        "Regístrate y verifica con un número de móvil coreano. Al completar la verificación, tú y el dueño del código recibiréis un ticket de restablecimiento completo del límite diario."
      ],
      [
        "Comparte tu código",
        "Una vez dentro, comparte tu propio código de invitación, o pega el enlace completo, para que la siguiente persona pueda unirse. Cuando alguien se verifica con tu código, tú también recibes un ticket."
      ]
    ],
    "exhaustedTitle": "Si un código está agotado o no funciona",
    "exhausted": [
      'Repórtalo como agotado y obtén uno nuevo. Uno o dos reportes le bajan la prioridad; tres lo eliminan del fondo.'
    ],
    "poolTitle": "Cómo funciona el fondo",
    "pool": [
      "El fondo reúne códigos de invitación compartidos por los usuarios. El sorteo aleatorio prefiere códigos sin reportes y la lista se pagina de 10 en 10. Puedes ordenar por aleatorio, más usos restantes o más recientes.",
      "Los códigos de la lista muestran solo los primeros caracteres; el código completo se revela uno a uno al copiarlo. Esto evita la extracción masiva que agotaría el fondo, sin dificultar el uso real."
    ],
    "shareTitle": "Por qué compartir tu código",
    "share": [
      'Cuando alguien instala la app con tu enlace y completa la verificación telefónica, tú también recibes un ticket de restablecimiento completo del límite diario. Consulta las recompensas y condiciones en la pantalla de invitaciones de la app. Si no sabes cuántos usos quedan, esta lista guarda 30 de forma predeterminada. También puedes pegar el enlace de invitación completo. Puedes actualizar los usos de una entrada activa. Si se retiró, puedes volver a compartirla 30 días después del último aviso.'
    ],
    "linksIntro": "Los códigos de invitación de otros servicios se comparten de la misma manera."
  }
});
  Object.assign(I18N.zh, {
  "guideTitle": "Pickle 邀请码使用指南",
  "usesNote": "代码旁显示的剩余次数是分享者登记时填写的参考值。领取或复制代码不会在本代码池中扣除次数。",
  "rateLimited": "请求过多，请稍后再试。",
    "shareNotice": "请只分享真实代码。提交虚假或无效代码可能会导致 IP 受限。",
  "alreadyReported": "你已经举报过此代码。",
  "prevPage": "上一页",
  "nextPage": "下一页",
  "guide": {
    "intro": [
      "Pickle 邀请码为 8–12 位字母数字组合，邀请链接为 pickle.com/i/<代码>。打开邀请链接，安装 Pickle 应用并用韩国手机号完成验证，新用户和码主都可获得 1 张每日用量全额重置券。仅安装应用不会获得奖励，必须完成手机验证。",
      '本列表每天在韩国时间零点将剩余次数恢复为登记时的数值。Pickle 应用的每日用量上限在韩国时间每天凌晨 4 点重置。'
    ],
    "stepsTitle": "如何领取并使用邀请码",
    "steps": [
      [
        "随机领取代码",
        "点击上方卡片中的按钮，随机领取一个有效代码，也可以从下方代码池列表中挑选。列表中的代码只显示一部分，点击复制时会显示并复制完整代码。"
      ],
      [
        "打开链接并安装应用",
        "打开你领取的代码的邀请链接（pickle.com/i/<代码>），安装 Pickle 应用。点击“打开邀请链接”按钮即可直接打开所领代码的链接。"
      ],
      [
        "完成手机验证",
        "用韩国手机号注册并完成验证。验证完成后，你和码主都可获得 1 张每日用量全额重置券。"
      ],
      [
        "分享你的代码",
        "加入后，把自己的邀请码分享出去，也可以直接粘贴完整邀请链接，让下一个人继续接力。有人用你的代码完成验证时，你也能获得 1 张重置券。"
      ]
    ],
    "exhaustedTitle": "代码已用完或无效时",
    "exhausted": [
      '点击举报为已用完，再领一个。举报 1~2 次降级，3 次移出代码池。'
    ],
    "poolTitle": "代码池如何运作",
    "pool": [
      "代码池汇集了用户分享的邀请码。随机抽取优先选择无举报的代码，列表每页显示 10 个，可按随机、剩余次数最多或最新排序。",
      "列表中的代码只显示开头部分，完整代码在复制时逐个显示。这样可以防止批量抓取耗尽代码池，同时不影响正常使用。"
    ],
    "shareTitle": "为什么分享你的代码",
    "share": [
      '当有人通过你的邀请链接安装应用并完成手机验证时，你也能获得 1 张每日用量全额重置券。奖励及条件请查看应用内的邀请页面。如果不清楚剩余次数，本列表默认记为 30 次。也可以粘贴完整的邀请链接。可更新在列条目的剩余次数。因举报被移除的条目可在最后一次举报 30 天后重新提交。'
    ],
    "linksIntro": "其他服务的邀请码也以同样方式分享。"
  }
});
  Object.assign(I18N.ja, {
  "guideTitle": "Pickle招待コードの使い方",
  "usesNote": "コードの横に表示される残り回数は、シェアした人が登録時に示した参考値です。コードを受け取ったりコピーしたりしても、このプールで回数が差し引かれることはありません。",
  "rateLimited": "リクエストが多すぎます。しばらくしてからもう一度お試しください。",
    "shareNotice": "本物のコードだけをシェアしてください。偽のコードや無効なコードを登録すると、IPが制限される場合があります。",
  "alreadyReported": "このコードはすでに報告済みです。",
  "prevPage": "前へ",
  "nextPage": "次へ",
  "guide": {
    "intro": [
      "Pickle招待コードは英数字8–12文字で、招待リンクは pickle.com/i/<コード> の形式です。招待リンクを開き、Pickleアプリをインストールして韓国の携帯番号で認証を完了すると、新しいユーザーとコードの持ち主の両方が1日利用量の全リセットチケット1枚を受け取れます。アプリのインストールだけでは特典は付与されず、電話認証を完了する必要があります。",
      'この一覧の残り回数は毎日午前0時（韓国時間）に登録時の値に戻ります。Pickleアプリの利用上限は毎日午前4時（韓国時間）にリセットされます。'
    ],
    "stepsTitle": "コードの受け取り方と使い方",
    "steps": [
      [
        "ランダムでコードを受け取る",
        "上のカードのボタンを押すと、有効なコードを1つランダムで受け取れます。下のプール一覧から選ぶこともできます。一覧のコードは一部だけ表示され、コピーを押すと全体が表示されてコピーされます。"
      ],
      [
        "リンクを開いてアプリを入れる",
        "受け取ったコードの招待リンク（pickle.com/i/<コード>）を開き、Pickleアプリをインストールします。「招待リンクを開く」ボタンで、受け取ったコードのリンクが直接開きます。"
      ],
      [
        "電話認証を完了する",
        "韓国の携帯番号で登録・認証します。認証が完了すると、あなたとコードの持ち主の両方が1日利用量の全リセットチケット1枚を受け取れます。"
      ],
      [
        "自分のコードをシェアする",
        "参加できたら、自分の招待コードをシェアするか招待リンクをそのまま貼り付けて、次の人へつなげましょう。誰かがあなたのコードで認証を完了すると、あなたもリセットチケット1枚を受け取れます。"
      ]
    ],
    "exhaustedTitle": "コードが使い切れていたり使えない場合",
    "exhausted": [
      '使い切れたと報告して新しいコードを受け取ってください。報告1〜2回で後回し、3回でプールから外れます。'
    ],
    "poolTitle": "プールの仕組み",
    "pool": [
      "プールにはユーザーがシェアした招待コードが集まっています。ランダム抽選は報告のないコードを優先し、一覧は10件ずつページで表示されます。並び順はランダム、残り回数が多い順、新しい順から選べます。",
      "一覧のコードは冒頭だけが表示され、全体はコピーするときに1つずつ公開されます。これはコードを一括収集して使い切る自動取得を防ぐためで、通常の使用には影響しません。"
    ],
    "shareTitle": "自分のコードをシェアするメリット",
    "share": [
      '誰かがあなたの招待リンクからアプリをインストールして電話認証を完了すると、あなたも1日利用量の全リセットチケット1枚を受け取れます。特典と条件はアプリの招待画面でご確認ください。残り回数がわからない場合、この一覧では初期値の30回で登録します。招待リンクをそのまま貼り付けることもできます。掲載中の残り回数は更新できます。通報で削除された場合、最後の通報から30日後に再登録できます。'
    ],
    "linksIntro": "他のサービスの招待コードも同じ方式で共有されています。"
  }
});
  if (typeof module !== 'undefined' && module.exports) module.exports = I18N;
  root.I18N = I18N;
})(typeof window !== 'undefined' ? window : globalThis);
