// Translations — single source of truth, shared by the server
// (Node require) and the browser (loaded as a <script> before app.js).
(function (root) {
  const I18N = {
  ko: {
    privacy: '개인정보 안내',
    shareMine: '내 코드 공유하기', shareAfter: '가입 후 내 코드 공유하기', noOther: '지금은 다른 코드가 없습니다.',
    tagline: '부이에 사용 가능한 추천코드를 공유합니다', heroTitle: 'Vooy(부이) 초대 코드를 랜덤으로 받으세요', seoTitle: 'Vooy(부이) 초대 코드 공유 — 랜덤 초대 코드 풀 | Vooy Code Relay', seoDesc: '이 목록에 공개된 Vooy(부이) 초대 코드 {count}개. Vooy(부이) iOS·Android 앱에서 가입하면서 초대 코드를 입력하세요.', seoDescEmpty: 'Vooy(부이) 초대 코드를 랜덤으로 받으세요. Vooy(부이) iOS·Android 앱에서 가입하면서 초대 코드를 입력하세요.', heroSub: 'Vooy(부이) iOS·Android 앱에서 가입하면서 초대 코드를 입력하세요. 확인된 토큰 보상은 없습니다.', statOpen: '열린 코드', statShared: '공유된 코드', drawBtn: '랜덤 코드 받기', copyBtn: '코드 복사', joinBtn: 'vooy.com 열기', newCodeBtn: '새 코드 받기', reportBtn: '이 코드 소진됐어요', drawNote: '코드를 받은 뒤 실제로 사용했는지는 이 풀에서 알 수 없습니다. 코드가 안 되면 다른 코드를 받으세요.', addTitle: '코드 공유하기', addSub: '남은 횟수를 모르면 이 목록에 기본값 30회로 저장합니다. 초대 링크 전체를 붙여넣어도 됩니다.', codeLabel: '초대 코드 (예: VY-XXXX-XXXX) 또는 초대 링크', usesLabel: '남은 횟수', addBtn: '내 코드를 공유하기', poolTitle: '풀에 있는 코드', usesNote: '코드 옆 남은 횟수는 공유자가 밝힌 참고값입니다. 실제로 쓸 수 있는지는 보장되지 않으며, 안 되는 코드는 소진 신고해 주세요.', sortRandom: '랜덤', sortUses: '남은 횟수 많은 순', sortNewest: '최신순', faqTitle: '자주 묻는 질문', noscriptJs: '이 페이지에서 실시간 풀의 코드를 받으려면 JavaScript가 필요합니다.', shortTitle: '한눈에 보기', shortBody: 'Vooy(부이) iOS·Android 앱에서 가입하면서 초대 코드를 입력하세요. 보상과 조건은 앱 초대 화면에서 확인하세요.', shortFacts: ['코드 형식: VY-XXXX-XXXX', 'Vooy(부이) iOS·Android 앱에서 가입하면서 초대 코드를 입력하세요.', '확인된 토큰 보상: 없음', '안 되는 코드: 소진 신고 후 새 코드 받기'], footer: '부이에 사용 가능한 추천코드를 공유합니다. 추가한 코드는 공개됩니다. 부이 초대 코드에 확인된 토큰 보상은 없습니다. 보상과 조건은 앱 초대 화면에서 확인하세요.', footerAbout: '부이에 사용 가능한 추천코드를 공유합니다', footerRelays: '다른 릴레이',
    usesLeft: (n) => `남은 사용 ${n}회`, reported: '신고됨', emptyPool: '풀이 비어 있습니다. 첫 코드를 공유해 릴레이를 시작하세요.', emptyTitle: "지금 받을 수 있는 코드가 없습니다", emptyShare: "초대 코드가 있다면 아래 공유 칸에 넣어 다음 사람이 받을 수 있게 해 주세요.", emptyOfficial: "다른 가입 방법은 공식 사이트에서 확인하세요", carouselLabel: "부이 코드 릴레이 이용 방법", copied: '코드를 복사했습니다.', alreadyShared: '이미 공유된 코드입니다.', excluded: '신고로 제외된 코드입니다. 마지막 신고 30일 뒤에 다시 등록할 수 있습니다.', added: '코드를 공유했습니다.', reported1: '소진 신고를 접수했습니다. 이 코드는 이제 뽑기 후순위가 됩니다.', reported2: '신고가 3회 누적되어 풀에서 제외됐습니다.', confirmReport: '이 코드를 소진 처리할까요?', invalidCode: '코드는 영문·숫자 8–12자여야 합니다(예: VY-XXXX-XXXX).', serverError: '서버 오류가 발생했습니다. 다시 시도해 주세요.', busy: '접속자가 많아 잠시 후 다시 시도합니다.', busyPressAgain: '접속자가 많습니다. 잠시 후 다시 눌러 주세요.', noCode: '받을 수 있는 코드가 없습니다.',
    slides: [
      { title: '랜덤 코드 받기', body: '풀에서 코드 하나를 무작위로 받으세요. 복사 한 번이면 됩니다. 코드는 VY-XXXX-XXXX 형식입니다.', cta: '랜덤 코드 받기' },
      { title: '가입 중에 코드 입력하기', body: 'Vooy(부이) iOS·Android 앱에서 가입하면서 초대 코드를 입력하세요.', cta: 'vooy.com 열기' },
      { title: '코드 공유하기', body: '가입이 끝나면 내 초대 코드도 공유해 다음 사람을 이어 주세요. 공유한 코드는 풀에 공개됩니다. 코드를 보여준 것만으로 소진되지 않으며, 소진 신고가 3회 쌓이면 풀에서 빠집니다.', cta: '코드 공유하기' },
    ],
    faq: [
      ['Vooy가 무엇인가요?', 'vooy.com의 초대제 AI 어시스턴트입니다. 웹과 모바일에서 전 세계적으로 이용할 수 있고, 카카오톡·텔레그램 같은 메신저 방식으로 대화하며 취향을 배우고, 검색·비교·예약을 도와줍니다.'],
      ['코드는 어디에 입력하나요?', 'Vooy(부이) iOS·Android 앱에서 가입하면서 초대 코드를 입력하세요.'],
      ['코드 형식이 어떻게 되나요?', '영문·숫자 8–12자, 하이픈이 들어간 형태입니다(예: VY-XXXX-XXXX). 대소문자를 구분하지 않습니다. 초대 링크 통째로 붙여넣어도 됩니다.'],
      ['코드가 안 되면 어떻게 하나요?', '소진 신고를 눌러 알려 주고 새 코드를 받으세요. 신고 1~2회는 후순위, 3회는 풀에서 제외됩니다.'],
      ['내 코드를 공유하면 어떻게 되나요?', '풀에 공개됩니다. 남은 횟수는 공유자가 밝힌 참고값이며, 코드를 보여준 것만으로 줄어들지 않습니다. 소진 신고가 3회 쌓이면 풀에서 빠집니다. 확인된 토큰 보상은 없습니다.'],
    ] },
  en: {
    privacy: 'Privacy notice',
    shareMine: 'Share my code', shareAfter: 'Share my code after joining', noOther: 'There’s no other code right now.',
    tagline: 'Sharing referral codes you can use in Vooy', heroTitle: 'Vooy invite codes, drawn at random', seoTitle: 'Vooy Invite Codes — Random Code Pool | Vooy Code Relay', seoDesc: '{count} Vooy invite codes. Get a Vooy invite code and enter it when you sign up in the iOS or Android app.', seoDescEmpty: 'Get a Vooy invite code and enter it when you sign up in the iOS or Android app.', heroSub: 'Enter the invite code when you sign up in the Vooy app for iOS or Android. No token reward has been confirmed.', statOpen: 'Open codes', statShared: 'Codes shared', drawBtn: 'Draw a random code', copyBtn: 'Copy code', joinBtn: 'Open vooy.com', newCodeBtn: 'Get a new code', reportBtn: 'This code is exhausted', drawNote: 'After a code is taken, this pool cannot tell whether it was actually used. If a code does not work, take another.', addTitle: 'Share your code', addSub: 'If you’re unsure how many uses remain, this list defaults to 30. You can also paste the full invite link.', codeLabel: 'Invite code (e.g. VY-XXXX-XXXX) or invite link', usesLabel: 'Uses left', addBtn: 'Share my code', poolTitle: 'In the pool', usesNote: 'Uses shown next to each code are a reference value stated by the sharer, not a guarantee. If a code does not work, please report it as exhausted.', sortRandom: 'Random', sortUses: 'Most uses left', sortNewest: 'Newest', faqTitle: 'Frequently asked questions', noscriptJs: 'This page needs JavaScript to draw codes from the live pool.', shortTitle: 'The short answer', shortBody: 'Enter the invite code when you sign up in the Vooy app for iOS or Android. Check the app’s invite screen for rewards and terms.', shortFacts: ['Code format: VY-XXXX-XXXX', 'Enter the invite code when you sign up in the Vooy app for iOS or Android.', 'Confirmed token reward: none', 'Dead code: report it as exhausted and draw a new one'], footer: 'Sharing referral codes you can use in Vooy. Codes you add are public. No token reward is confirmed for Vooy invite codes. Check the app’s invite screen for rewards and terms.', footerAbout: 'Sharing referral codes you can use in Vooy', footerRelays: 'More relays',
    usesLeft: (n) => `${n} uses left`, reported: 'Reported', emptyPool: 'The pool is empty. Share the first code to start the relay.', emptyTitle: "No codes are available right now", emptyShare: "If you have an invite code, share it in the form below so the next person can join.", emptyOfficial: "Check the official site for other ways to join", carouselLabel: "How to use the Vooy Code Relay", copied: 'Code copied.', alreadyShared: 'This code has already been shared.', excluded: 'This code was removed after reports. You can share it again 30 days after the last report.', added: 'Code shared.', reported1: 'Report received. This code is now deprioritised in draws.', reported2: 'Three reports: this code was removed from the pool.', confirmReport: 'Mark this code as exhausted?', invalidCode: 'Code must be 8–12 alphanumeric characters (e.g. VY-XXXX-XXXX).', serverError: 'Server error. Please try again.', busy: 'Too many visitors right now. Please try again in a moment.', busyPressAgain: 'Too many visitors right now. Please press again in a moment.', noCode: 'No code is available to draw.',
    slides: [
      { title: 'Draw a random code', body: 'Get one random code from the pool. One copy is all it takes. Codes look like VY-XXXX-XXXX.', cta: 'Draw a random code' },
      { title: 'Enter it while signing up', body: 'Enter the invite code when you sign up in the Vooy app for iOS or Android.', cta: 'Open vooy.com' },
      { title: 'Share your code', body: 'Once you are in, share your own invite code so the next person can join. Codes you share are public in the pool. Merely showing a code never consumes it; it leaves the pool only after three exhausted reports.', cta: 'Share your code' },
    ],
    faq: [
      ['What is Vooy?', 'Vooy is an invite-gated AI assistant at vooy.com. It works globally on web and mobile, chats like a messenger (KakaoTalk / Telegram style), learns your tastes, and helps you search, compare and book.'],
      ['Where do I enter the code?', 'Enter the invite code when you sign up in the Vooy app for iOS or Android.'],
      ['What is the code format?', '8–12 alphanumeric characters, hyphenated, e.g. VY-XXXX-XXXX. It is not case-sensitive. You can also paste the whole invite link.'],
      ['What if a code does not work?', 'Report it as exhausted and draw a new one. One or two reports deprioritise it; three remove it from the pool.'],
      ['What happens when I share my code?', 'It becomes public in the pool. The uses shown are a reference value stated by the sharer, and merely showing the code never consumes it. It leaves the pool only after three exhausted reports. No token reward is confirmed.'],
    ] },
  es: {
    privacy: 'Aviso de privacidad',
    shareMine: 'Compartir mi código', shareAfter: 'Compartir mi código después de registrarme', noOther: 'Ahora mismo no hay otro código.',
    tagline: 'Compartimos códigos de recomendación que puedes usar en Vooy', heroTitle: 'Obtén un código de invitación de Vooy, al azar', seoTitle: 'Códigos de invitación de Vooy | Vooy Code Relay', seoDesc: '{count} códigos de Vooy. Consigue un código de invitación a Vooy e introdúcelo al registrarte en la app para iOS o Android.', seoDescEmpty: 'Consigue un código de invitación a Vooy e introdúcelo al registrarte en la app para iOS o Android.', heroSub: 'Introduce el código al registrarte en la app de Vooy para iOS o Android. No se ha confirmado ninguna recompensa en tokens.', statOpen: 'Códigos abiertos', statShared: 'Códigos compartidos', drawBtn: 'Obtener un código al azar', copyBtn: 'Copiar código', joinBtn: 'Abrir vooy.com', newCodeBtn: 'Obtener un código nuevo', reportBtn: 'Este código está agotado', drawNote: 'Después de tomar un código, este fondo no puede saber si realmente se usó. Si un código no funciona, toma otro.', addTitle: 'Comparte tu código', addSub: 'Si no sabes cuántos usos quedan, esta lista guarda 30 de forma predeterminada. También puedes pegar el enlace de invitación completo.', codeLabel: 'Código de invitación (p. ej., VY-XXXX-XXXX) o enlace', usesLabel: 'Usos restantes', addBtn: 'Compartir mi código', poolTitle: 'En el fondo', usesNote: 'Los usos junto a cada código son un valor de referencia indicado por quien lo compartió, no una garantía. Si un código no funciona, repórtalo como agotado.', sortRandom: 'Aleatorio', sortUses: 'Más usos restantes', sortNewest: 'Más recientes', faqTitle: 'Preguntas frecuentes', noscriptJs: 'Esta página necesita JavaScript para obtener códigos del fondo en vivo.', shortTitle: 'La respuesta corta', shortBody: 'Introduce el código al registrarte en la app de Vooy para iOS o Android. Consulta las recompensas y condiciones en la pantalla de invitaciones de la app.', shortFacts: ['Formato: VY-XXXX-XXXX', 'Introduce el código al registrarte en la app de Vooy para iOS o Android.', 'Recompensa de tokens confirmada: ninguna', 'Código inválido: repórtalo como agotado y obtén uno nuevo'], footer: 'Compartimos códigos de recomendación que puedes usar en Vooy. Los códigos que añades son públicos. No hay ninguna recompensa de tokens confirmada para los códigos de invitación de Vooy. Consulta las recompensas y condiciones en la pantalla de invitaciones de la app.', footerAbout: 'Compartimos códigos de recomendación que puedes usar en Vooy', footerRelays: 'Más relevos',
    usesLeft: (n) => `${n} usos restantes`, reported: 'Reportado', emptyPool: 'El fondo está vacío. Comparte el primer código para iniciar el relevo.', emptyTitle: "Ahora mismo no hay códigos disponibles", emptyShare: "Si tienes un código de invitación, compártelo en el formulario de abajo para que la siguiente persona pueda unirse.", emptyOfficial: "Consulta el sitio oficial para ver otras formas de unirte", carouselLabel: "Cómo usar el relevo de códigos de Vooy", copied: 'Código copiado.', alreadyShared: 'Este código ya se ha compartido.', excluded: 'Este código se retiró tras recibir reportes. Puedes volver a compartirlo 30 días después del último reporte.', added: 'Código compartido.', reported1: 'Reporte recibido. Este código ahora tiene menor prioridad en los sorteos.', reported2: 'Tres reportes: este código fue eliminado del fondo.', confirmReport: '¿Marcar este código como agotado?', invalidCode: 'El código debe tener entre 8 y 12 caracteres alfanuméricos (p. ej., VY-XXXX-XXXX).', serverError: 'Error del servidor. Inténtalo de nuevo.', busy: 'Hay demasiados visitantes. Inténtalo de nuevo en un momento.', busyPressAgain: 'Hay demasiados visitantes. Vuelve a pulsar en un momento.', noCode: 'No hay ningún código disponible.',
    slides: [
      { title: 'Obtén un código al azar', body: 'Recibe un código aleatorio del fondo. Basta con copiarlo. Los códigos tienen el formato VY-XXXX-XXXX.', cta: 'Obtener un código al azar' },
      { title: 'Introdúcelo al registrarte', body: 'Introduce el código al registrarte en la app de Vooy para iOS o Android.', cta: 'Abrir vooy.com' },
      { title: 'Comparte tu código', body: 'Una vez dentro, comparte tu propio código de invitación para que la siguiente persona pueda unirse. Los códigos que compartes son públicos en el fondo. Mostrar un código nunca lo consume; solo sale del fondo tras tres reportes de agotamiento.', cta: 'Comparte tu código' },
    ],
    faq: [
      ['¿Qué es Vooy?', 'Vooy es un asistente de IA con invitación en vooy.com. Funciona en todo el mundo, en web y móvil, conversa como un mensajero (estilo KakaoTalk / Telegram), aprende tus gustos y te ayuda a buscar, comparar y reservar.'],
      ['¿Dónde introduzco el código?', 'Introduce el código al registrarte en la app de Vooy para iOS o Android.'],
      ['¿Qué formato tiene el código?', 'De 8 a 12 caracteres alfanuméricos, con guiones, p. ej., VY-XXXX-XXXX. No distingue entre mayúsculas y minúsculas. También puedes pegar el enlace de invitación completo.'],
      ['¿Qué hago si un código no funciona?', 'Repórtalo como agotado y obtén uno nuevo. Uno o dos reportes le bajan la prioridad; tres lo eliminan del fondo.'],
      ['¿Qué pasa cuando comparto mi código?', 'Se vuelve público en el fondo. Los usos mostrados son un valor de referencia indicado por quien lo compartió, y mostrar el código nunca lo consume. Solo sale del fondo tras tres reportes de agotamiento. No hay ninguna recompensa de tokens confirmada.'],
    ] },
  zh: {
    privacy: '隐私说明',
    shareMine: '分享我的邀请码', shareAfter: '注册后分享我的邀请码', noOther: '目前没有其他邀请码。',
    tagline: '分享可在 Vooy 中使用的推荐码', heroTitle: '随机领取一个 Vooy 邀请码', seoTitle: 'Vooy 邀请码分享 | Vooy Code Relay', seoDesc: '本列表有 {count} 个 Vooy 邀请码。在 iOS 或 Android 版 Vooy 应用中注册时输入邀请码。', seoDescEmpty: '随机领取一个 Vooy 邀请码。在 iOS 或 Android 版 Vooy 应用中注册时输入邀请码。', heroSub: '在 iOS 或 Android 版 Vooy 应用中注册时输入邀请码。目前没有已确认的代币奖励。', statOpen: '可用代码', statShared: '已分享代码', drawBtn: '随机领取代码', copyBtn: '复制代码', joinBtn: '打开 vooy.com', newCodeBtn: '领取新代码', reportBtn: '此代码已用完', drawNote: '领取代码后，本代码池无法确认它是否真的被使用。如代码无效，请再领一个。', addTitle: '分享你的代码', addSub: '如果不清楚剩余次数，本列表默认记为 30 次。也可以粘贴完整的邀请链接。', codeLabel: '邀请码（例如 VY-XXXX-XXXX）或邀请链接', usesLabel: '剩余次数', addBtn: '分享我的代码', poolTitle: '代码池', usesNote: '每个代码旁显示的次数是分享者提供的参考值，不保证实际可用。如代码无效，请举报为已用完。', sortRandom: '随机', sortUses: '剩余次数最多', sortNewest: '最新', faqTitle: '常见问题', noscriptJs: '此页面需要启用 JavaScript 才能从实时代码池中领取代码。', shortTitle: '一句话总结', shortBody: '在 iOS 或 Android 版 Vooy 应用中注册时输入邀请码。奖励及条件请查看应用内的邀请页面。', shortFacts: ['代码格式：VY-XXXX-XXXX', '在 iOS 或 Android 版 Vooy 应用中注册时输入邀请码。', '已确认的代币奖励：无', '无效代码：标记为已用完后领取新代码'], footer: '分享可在 Vooy 中使用的推荐码。你添加的代码是公开的。Vooy 邀请码没有已确认的代币奖励。奖励及条件请查看应用内的邀请页面。', footerAbout: '分享可在 Vooy 中使用的推荐码', footerRelays: '更多接力',
    usesLeft: (n) => `剩余 ${n} 次`, reported: '已被举报', emptyPool: '代码池是空的。分享第一个代码，开始接力吧。', emptyTitle: "目前没有可领取的代码", emptyShare: "如果你有邀请码，请在下方表单中分享，让下一个人也能加入。", emptyOfficial: "其他加入方式请查看官方网站", carouselLabel: "Vooy 代码接力使用方法", copied: '已复制代码。', alreadyShared: '此代码已分享。', excluded: '此代码因举报已被移除。最后一次举报满30天后可再次分享。', added: '代码已分享。', reported1: '已收到举报，此代码在抽取中降级。', reported2: '累计举报 3 次，此代码已移出代码池。', confirmReport: '要把此代码标记为已用完吗？', invalidCode: '代码须为 8–12 位字母或数字（例如 VY-XXXX-XXXX）。', serverError: '服务器出错，请重试。', busy: '当前访问人数过多，请稍后再试。', busyPressAgain: '当前访问人数过多，请稍后再按一次。', noCode: '暂无可领取的代码。',
    slides: [
      { title: '随机领取代码', body: '从代码池随机领取一个代码，复制即可。代码格式为 VY-XXXX-XXXX。', cta: '随机领取代码' },
      { title: '注册时输入代码', body: '在 iOS 或 Android 版 Vooy 应用中注册时输入邀请码。', cta: '打开 vooy.com' },
      { title: '分享你的代码', body: '加入后，把自己的邀请码也分享，让下一个人继续接力。分享的代码会在代码池中公开。仅仅展示代码不会消耗它；只有被举报已用完 3 次后才会移出代码池。', cta: '分享你的代码' },
    ],
    faq: [
      ['Vooy 是什么？', 'Vooy 是 vooy.com 上的邀请制 AI 助手。全球可用，支持网页和手机，像 KakaoTalk / Telegram 一样聊天，会学习你的喜好，帮你搜索、比较和预订。'],
      ['代码在哪里输入？', '在 iOS 或 Android 版 Vooy 应用中注册时输入邀请码。'],
      ['代码是什么格式？', '8–12 位字母数字，带连字符，例如 VY-XXXX-XXXX。不区分大小写。也可以直接粘贴完整邀请链接。'],
      ['代码无效怎么办？', '点击举报为已用完，再领一个。举报 1~2 次降级，3 次移出代码池。'],
      ['分享我的代码会怎样？', '它会公开在代码池中。显示的次数是分享者提供的参考值，仅仅展示代码不会消耗它。只有被举报已用完 3 次后才会移出代码池。没有已确认的代币奖励。'],
    ] },
  ja: {
    privacy: 'プライバシーについて',
    shareMine: '自分のコードを共有する', shareAfter: '登録後に自分のコードを共有する', noOther: '現在、ほかのコードはありません。',
    tagline: 'Vooyで使える紹介コードを共有します', heroTitle: 'Vooy招待コードをランダムで受け取る', seoTitle: 'Vooy招待コードの共有 | Vooy Code Relay', seoDesc: 'Vooyの招待コードを{count}件掲載中。iOS・Android版Vooyアプリで登録する際に招待コードを入力してください。', seoDescEmpty: 'Vooy招待コードをランダムで受け取る。iOS・Android版Vooyアプリで登録する際に招待コードを入力してください。', heroSub: 'iOS・Android版Vooyアプリで登録する際に招待コードを入力してください。トークン報酬は確認されていません。', statOpen: '有効なコード', statShared: '共有されたコード', drawBtn: 'ランダムでコードを受け取る', copyBtn: 'コードをコピー', joinBtn: 'vooy.comを開く', newCodeBtn: '新しいコードを受け取る', reportBtn: 'このコードは使い切れています', drawNote: 'コードを受け取った後、実際に使われたかどうかはこのプールでは分かりません。使えない場合は別のコードを受け取ってください。', addTitle: 'コードをシェアする', addSub: '残り回数がわからない場合、この一覧では初期値の30回で登録します。招待リンクをそのまま貼り付けることもできます。', codeLabel: '招待コード（例：VY-XXXX-XXXX）または招待リンク', usesLabel: '残り回数', addBtn: '自分のコードをシェアする', poolTitle: 'プール内のコード', usesNote: '各コードの横の回数は、シェアした人が示した参考値で、実際に使える保証ではありません。使えないコードは、使い切れとして報告してください。', sortRandom: 'ランダム', sortUses: '残り回数が多い順', sortNewest: '新しい順', faqTitle: 'よくある質問', noscriptJs: 'このページでライブプールからコードを受け取るには JavaScript が必要です。', shortTitle: '要点', shortBody: 'iOS・Android版Vooyアプリで登録する際に招待コードを入力してください。特典と条件はアプリの招待画面でご確認ください。', shortFacts: ['コード形式：VY-XXXX-XXXX', 'iOS・Android版Vooyアプリで登録する際に招待コードを入力してください。', '確認済みのトークン報酬：なし', '使えないコード：使い切り報告をして新しいコードを受け取る'], footer: 'Vooyで使える紹介コードを共有します。追加したコードは公開されます。Vooy招待コードに確認済みのトークン報酬はありません。特典と条件はアプリの招待画面でご確認ください。', footerAbout: 'Vooyで使える紹介コードを共有します', footerRelays: '他のリレー',
    usesLeft: (n) => `残り${n}回`, reported: '報告済み', emptyPool: 'プールは空です。最初のコードをシェアしてリレーを始めましょう。', emptyTitle: "現在受け取れるコードがありません", emptyShare: "招待コードをお持ちの方は、下のフォームで共有して次の人が参加できるようにしてください。", emptyOfficial: "その他の参加方法は公式サイトでご確認ください", carouselLabel: "Vooy コードリレーの使い方", copied: 'コードをコピーしました。', alreadyShared: 'このコードはすでにシェアされています。', excluded: 'このコードは報告により除外されました。最後の報告から30日後に再登録できます。', added: 'コードをシェアしました。', reported1: '報告を受け付けました。このコードは抽選で後回しになります。', reported2: '報告が3回たまったため、プールから外れました。', confirmReport: 'このコードを使い切れたものとして報告しますか？', invalidCode: 'コードは英数字8–12文字である必要があります（例：VY-XXXX-XXXX）。', serverError: 'サーバーエラーが発生しました。もう一度お試しください。', busy: 'アクセスが集中しています。しばらくしてからもう一度お試しください。', busyPressAgain: 'アクセスが集中しています。しばらくしてからもう一度押してください。', noCode: '受け取れるコードがありません。',
    slides: [
      { title: 'ランダムでコードを受け取る', body: 'プールからコードを1つランダムで受け取ります。コピーするだけです。コードはVY-XXXX-XXXX形式です。', cta: 'ランダムでコードを受け取る' },
      { title: '登録中にコードを入力する', body: 'iOS・Android版Vooyアプリで登録する際に招待コードを入力してください。', cta: 'vooy.comを開く' },
      { title: 'コードをシェアする', body: '参加できたら、自分の招待コードもシェアして次の人へつなげましょう。シェアしたコードはプールで公開されます。コードを表示しただけでは消費されず、使い切れ報告が3回集まったときだけプールから外れます。', cta: 'コードをシェアする' },
    ],
    faq: [
      ['Vooyとは何ですか？', 'Vooyはvooy.comの招待制AIアシスタントです。ウェブとモバイルで世界中から利用でき、KakaoTalk / Telegramのようなメッセンジャー形式で会話し、好みを学び、検索・比較・予約を手伝います。'],
      ['コードはどこに入力しますか？', 'iOS・Android版Vooyアプリで登録する際に招待コードを入力してください。'],
      ['コードの形式は？', '英数字8–12文字で、ハイフン付きです（例：VY-XXXX-XXXX）。大文字・小文字は区別されません。招待リンクをそのまま貼り付けても構いません。'],
      ['コードが使えない場合は？', '使い切れたと報告して新しいコードを受け取ってください。報告1〜2回で後回し、3回でプールから外れます。'],
      ['自分のコードをシェアするとどうなりますか？', 'プールで公開されます。表示される回数はシェアした人が示した参考値で、コードを表示しただけでは消費されません。使い切れ報告が3回集まったときだけプールから外れます。確認済みのトークン報酬はありません。'],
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
      "부이(Vooy)는 vooy.com의 초대제 AI 어시스턴트입니다. 웹과 모바일에서 이용할 수 있고, 메신저 방식으로 대화하며 취향을 배우고 검색·비교·예약을 도와줍니다. 초대 코드는 영문·숫자 8–12자로, 하이픈이 들어간 VY-XXXX-XXXX 같은 형식입니다.",
      'Vooy(부이) iOS·Android 앱에서 가입하면서 초대 코드를 입력하세요. 보상과 조건은 앱 초대 화면에서 확인하세요.'
    ],
    "stepsTitle": "코드 받는 법과 사용하는 법",
    "steps": [
      [
        "랜덤 코드 받기",
        "위 카드의 버튼을 눌러 유효한 코드 1개를 랜덤으로 받거나, 아래 풀 목록에서 고르세요. 목록의 코드는 일부만 보이고, 복사를 누르면 전체 코드가 표시되며 복사됩니다."
      ],
      [
        '부이 앱 열기',
        'iOS 또는 Android용 부이 앱을 설치하고 열어 주세요.'
      ],
      [
        "온보딩 중에 코드 입력하기",
        'Vooy(부이) iOS·Android 앱에서 가입하면서 초대 코드를 입력하세요.'
      ],
      [
        "내 코드 공유하기",
        '가입 후 내 코드 공유하기 초대 링크 전체를 붙여넣어도 됩니다.'
      ]
    ],
    "exhaustedTitle": "코드가 소진됐거나 안 될 때",
    "exhausted": [
      "코드 옆 남은 횟수는 공유자가 밝힌 참고값이라 실제와 다를 수 있고, 코드를 보여준 것만으로는 소진되지 않습니다. 코드가 안 되면 소진 신고를 누르고 새 코드를 받으세요. 신고 1~2회인 코드는 뽑기에서 후순위가 되고, 서로 다른 3명이 신고하면 풀에서 빠집니다."
    ],
    "poolTitle": "풀은 어떻게 동작하나요",
    "pool": [
      "풀에는 사용자들이 공유한 초대 코드가 모여 있습니다. 랜덤 뽑기는 신고 없는 코드를 우선하고, 목록은 한 페이지에 10개씩 번호 페이지로 나뉘며 랜덤·남은 횟수 많은 순·최신순으로 정렬할 수 있습니다.",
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
      "Vooy is an invite-gated AI assistant at vooy.com. It works on web and mobile, chats in a messenger style, learns your tastes, and helps you search, compare and book. An invite code is 8-12 alphanumeric characters, hyphenated, for example VY-XXXX-XXXX.",
      'Enter the invite code when you sign up in the Vooy app for iOS or Android. Check the app’s invite screen for rewards and terms.'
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
        "Enter the code during onboarding",
        'Enter the invite code when you sign up in the Vooy app for iOS or Android.'
      ],
      [
        "Share your code",
        'Share my code after joining You can also paste the full invite link.'
      ]
    ],
    "exhaustedTitle": "If a code is exhausted or does not work",
    "exhausted": [
      "The uses shown next to a code are a reference value stated by the sharer and may differ from reality; merely showing a code never consumes it. If a code does not work, report it as exhausted and draw a new one. A code with one or two reports is less likely to be drawn; reports from three different people remove it from the pool."
    ],
    "poolTitle": "How the pool works",
    "pool": [
      "The pool collects invite codes shared by users. The random draw prefers codes with no reports, and the list shows 10 codes per page with numbered pagination, sortable by random, most uses left, or newest.",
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
      "Vooy es un asistente de IA con acceso por invitación en vooy.com. Funciona en web y móvil, conversa como una app de mensajería, aprende tus gustos y te ayuda a buscar, comparar y reservar. Un código de invitación tiene de 8 a 12 caracteres alfanuméricos con guiones, por ejemplo VY-XXXX-XXXX.",
      'Introduce el código al registrarte en la app de Vooy para iOS o Android. Consulta las recompensas y condiciones en la pantalla de invitaciones de la app.'
    ],
    "stepsTitle": "Cómo obtener y usar un código",
    "steps": [
      [
        "Obtén un código al azar",
        "Pulsa el botón de la tarjeta superior para obtener un código válido al azar, o elige uno de la lista del fondo. Los códigos de la lista solo muestran una parte; al pulsar copiar se muestra y se copia el código completo."
      ],
      [
        'Abre la app de Vooy',
        'Instala y abre Vooy para iOS o Android.'
      ],
      [
        "Introduce el código durante la incorporación",
        'Introduce el código al registrarte en la app de Vooy para iOS o Android.'
      ],
      [
        "Comparte tu código",
        'Compartir mi código después de registrarme También puedes pegar el enlace de invitación completo.'
      ]
    ],
    "exhaustedTitle": "Si un código está agotado o no funciona",
    "exhausted": [
      "Los usos junto a cada código son un valor de referencia indicado por quien lo compartió y pueden diferir de la realidad; mostrar un código nunca lo consume. Si un código no funciona, repórtalo como agotado y obtén uno nuevo. Un código con uno o dos reportes tiene menos probabilidades de salir; los reportes de tres personas distintas lo retiran del fondo."
    ],
    "poolTitle": "Cómo funciona el fondo",
    "pool": [
      "El fondo reúne los códigos de invitación compartidos por los usuarios. El sorteo aleatorio prefiere códigos sin reportes, y la lista muestra 10 códigos por página con paginación numerada, ordenables al azar, por más usos restantes o por más recientes.",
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
      "Vooy 是 vooy.com 上的邀请制 AI 助手，支持网页和手机，像即时通讯应用一样聊天，会学习你的喜好，帮你搜索、比较和预订。邀请码为 8–12 位字母数字，带连字符，例如 VY-XXXX-XXXX。",
      '在 iOS 或 Android 版 Vooy 应用中注册时输入邀请码。奖励及条件请查看应用内的邀请页面。'
    ],
    "stepsTitle": "如何领取并使用邀请码",
    "steps": [
      [
        "随机领取代码",
        "点击上方卡片中的按钮，随机领取一个有效代码，也可以从下方代码池列表中挑选。列表中的代码只显示一部分，点击复制时会显示并复制完整代码。"
      ],
      [
        '打开 Vooy 应用',
        '安装并打开 iOS 或 Android 版 Vooy。'
      ],
      [
        "在引导流程中输入代码",
        '在 iOS 或 Android 版 Vooy 应用中注册时输入邀请码。'
      ],
      [
        "分享你的代码",
        '注册后分享我的邀请码也可以粘贴完整的邀请链接。'
      ]
    ],
    "exhaustedTitle": "代码已用完或无效时",
    "exhausted": [
      "每个代码旁显示的次数是分享者提供的参考值，可能与实际不同；仅仅展示代码不会消耗它。如代码无效，请举报为已用完并领取新代码。被举报 1~2 次的代码在抽取中降级，被三个不同的人举报后将移出代码池。"
    ],
    "poolTitle": "代码池如何运作",
    "pool": [
      "代码池汇集了用户分享的邀请码。随机抽取优先选择无举报的代码，列表每页显示 10 个并带编号分页，可按随机、剩余次数最多或最新排序。",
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
      "Vooyはvooy.comの招待制AIアシスタントです。ウェブとモバイルで利用でき、メッセンジャーのように会話し、好みを学び、検索・比較・予約を手伝います。招待コードは英数字8–12文字でハイフン付き、例えばVY-XXXX-XXXXという形式です。",
      'iOS・Android版Vooyアプリで登録する際に招待コードを入力してください。特典と条件はアプリの招待画面でご確認ください。'
    ],
    "stepsTitle": "コードの受け取り方と使い方",
    "steps": [
      [
        "ランダムでコードを受け取る",
        "上のカードのボタンを押すと、有効なコードを1つランダムで受け取れます。下のプール一覧から選ぶこともできます。一覧のコードは一部だけ表示され、コピーを押すと全体が表示されてコピーされます。"
      ],
      [
        'Vooyアプリを開く',
        'iOS・Android版Vooyをインストールして開きます。'
      ],
      [
        "オンボーディング中にコードを入力する",
        'iOS・Android版Vooyアプリで登録する際に招待コードを入力してください。'
      ],
      [
        "自分のコードをシェアする",
        '登録後に自分のコードを共有する招待リンクをそのまま貼り付けることもできます。'
      ]
    ],
    "exhaustedTitle": "コードが使い切れていたり使えない場合",
    "exhausted": [
      "各コードの横の回数はシェアした人が示した参考値で、実際と異なる場合があります。コードを表示しただけでは消費されません。コードが使えない場合は、使い切れたと報告して新しいコードを受け取ってください。報告が1〜2回あるコードは抽選で後回しになり、異なる3人が報告するとプールから外れます。"
    ],
    "poolTitle": "プールの仕組み",
    "pool": [
      "プールにはユーザーがシェアした招待コードが集まっています。ランダム抽選は報告のないコードを優先し、一覧は10件ずつ番号付きページで表示され、ランダム、残り回数が多い順、新しい順で並び替えできます。",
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
