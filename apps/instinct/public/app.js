// Instinct Code Relay — client. All pool state lives on the server (/api/*);
// only the language choice and the pagination seed live in the browser.
//
// This is a LINK relay: there is no invite code. Every entry is a full
// Instinct invite link (app.instinct.com/invite?t=...). The 6-digit SMS
// sign-in code is never collected, displayed or asked for here.
const I18N = {
  ko: { tagline: 'Instinct에 사용 가능한 초대 링크를 공유합니다', heroTitle: 'Instinct 초대 링크를 랜덤으로 받으세요', heroSub: '링크를 열고 휴대폰 번호를 입력한 뒤 문자로 받은 6자리 로그인 코드로 확인하세요. Instinct는 문자나 전화로 쓰는 개인 AI 비서입니다 — 설치할 앱이 없고, 지금은 무료입니다.', statOpen: '열린 링크', statUses: '남은 사용', statShared: '공유된 링크', statJoins: '가입 확인', drawBtn: '랜덤 링크 받기', copyBtn: '링크 복사', joinBtn: '초대 링크 열기', confirmBtn: '이 링크로 가입했어요', newCodeBtn: '새 링크 받기', reportBtn: '이 링크 소진됐어요', drawNote: '링크를 받은 뒤 실제로 사용했는지는 이 풀에서 알 수 없습니다. 링크가 안 되면 다른 링크를 받으세요.', addTitle: '내 링크 남기기', addSub: '새 링크는 1회 남았습니다. 여러 번 쓸 수 있는 링크면 남은 횟수를 입력하세요. 초대 링크 통째로 붙여넣으세요 (app.instinct.com/invite?t=…). Instinct 링크만 받습니다.', codeLabel: 'Instinct 초대 링크', usesLabel: '남은 횟수', addBtn: '내 링크를 풀에 추가', checkLabel: '내 링크 상태 확인', checkBtn: '확인', poolTitle: '풀에 있는 링크', searchPh: '링크 검색…', sortRandom: '랜덤', sortUses: '남은 횟수 많은 순', sortNewest: '최신순', loadMore: '더보기 +10', poolEnd: '풀이 여기까지입니다.', faqTitle: '자주 묻는 질문', shortTitle: '한눈에 보기', shortBody: 'Instinct에 사용 가능한 초대 링크를 공유하는 페이지입니다. 초대 링크를 열고 휴대폰 번호를 입력한 뒤, 문자로 받은 6자리 로그인 코드로 확인하세요. 설치할 앱은 없으며, 지금은 무료입니다. 아래에서 링크를 랜덤으로 받고, 가입이 끝나면 내 링크도 남겨 다음 사람을 이어 주세요.', shortFacts: ['형식: 초대 링크만 있음 (app.instinct.com/invite?t=…)', '확인: 휴대폰 번호 + 문자 6자리 코드', '설치할 앱: 없음, 지금은 무료', '주의: 문자 6자리 코드는 공유용 초대 코드가 아님'], footer: 'Instinct에 사용 가능한 초대 링크를 공유합니다. 추가한 링크는 공개됩니다. 지금은 무료이며, 조건은 Instinct 정책을 따릅니다.',
    usesLeft: (n) => `남은 사용 ${n}회`, reported: '신고됨', emptyPool: '풀이 비어 있습니다. 첫 링크를 남겨 릴레이를 시작하세요.', copied: '링크를 복사했습니다.', added: '링크를 풀에 추가했습니다.', confirmed: '가입을 확인했습니다. 남은 횟수가 1 줄었습니다.', exhaustedNow: '이 링크가 소진되어 풀에서 제외됐습니다. 새 링크를 받아보세요.', reported1: '소진 신고를 접수했습니다. 이 링크는 이제 뽑기 후순위가 됩니다.', reported2: '신고가 2회 누적되어 풀에서 제외됐습니다.', confirmReport: '이 링크를 소진 처리할까요?', confirmUse: '정말 가입을 마쳤나요? 남은 횟수가 1 줄어듭니다.', invalidLink: 'Instinct 초대 링크 전체를 붙여넣어 주세요 (app.instinct.com/invite?t=…).', linkOpen: (n) => `이 링크는 열려 있습니다. 남은 사용 ${n}회.`, linkExhausted: '이 링크는 소진됐습니다.', linkNotFound: '풀에 없는 링크입니다.', serverError: '서버 오류가 발생했습니다. 다시 시도해 주세요.', noCode: '받을 수 있는 링크가 없습니다.',
    slides: [
      { title: '초대 링크 요청하기', body: 'Instinct에 초대 링크를 달라고 물어보세요. 설치할 앱은 없습니다. 링크는 app.instinct.com/invite?t=… 형태의 비공개 링크입니다.', cta: '랜덤 링크 받기', chat: [['out', '안녕하세요! Instinct 초대 링크 하나 받을 수 있을까요?'], ['in', '물론이죠. 여기 링크 하나 드릴게요.'], ['in', 'app.instinct.com/invite?t=…', 'link']] },
      { title: '링크 받고 휴대폰으로 확인하기', body: '링크를 열고 휴대폰 번호를 입력한 뒤, 문자로 받은 6자리 코드로 확인하세요. 이 6자리 코드는 로그인용으로, 공유하는 초대 코드가 아닙니다.', cta: '초대 링크 열기', chat: [['in', '링크 잘 받았어요. 휴대폰 번호를 입력할게요.'], ['out', '6자리 로그인 코드가 문자로 발송됐습니다.'], ['out', '코드 확인 완료 — 가입됐어요!', '']] },
      { title: '내 링크 남기기', body: '가입이 끝나면 내 초대 링크도 풀에 남겨 다음 사람을 이어 주세요. 남긴 링크는 공개되며, 누군가 가입을 확인하면 남은 횟수가 1씩 줄어듭니다.', cta: '내 링크 남기기', chat: [['out', '가입했어요! 제 초대 링크도 풀에 남길게요.'], ['in', '고마워요. 다음 사람이 그 링크로 가입할 수 있어요.'], ['in', 'Instinct에 오신 것을 환영합니다.', '']] },
    ],
    faq: [
      ['Instinct가 무엇인가요?', 'Instinct는 iMessage, WhatsApp, 이메일로 문자나 전화를 걸어 쓰는 개인 AI 비서입니다. 설치할 앱이 없습니다. 지금은 무료입니다.'],
      ['초대 코드가 있나요?', '없습니다. Instinct 초대는 코드가 아니라 비공개 링크(app.instinct.com/invite?t=…)로만 이루어집니다. 입력할 코드가 따로 없습니다.'],
      ['문자로 받은 6자리 코드는 무엇인가요?', '가입할 때 내 휴대폰 번호로 오는 일회용 로그인 코드입니다. 초대 코드가 아니므로 누구에게도 공유하지 마세요. 이 사이트에도 입력하지 않습니다.'],
      ['초대 링크로 어떻게 가입하나요?', '링크를 열고 휴대폰 번호를 입력한 뒤, 문자로 받은 6자리 로그인 코드로 확인하면 됩니다. 앱 설치가 필요 없습니다.'],
      ['링크가 안 되면 어떻게 하나요?', '소진 신고를 눌러 알려 주고 새 링크를 받으세요. 신고 1회는 후순위, 2회는 풀에서 제외됩니다.'],
      ['초대 링크가 없어도 가입할 수 있나요?', '네. instinct.com 또는 app.instinct.com에서 휴대폰 번호로 대기자 명단에 등록할 수 있습니다.'],
    ] },
  en: { tagline: 'Sharing invite links you can use in Instinct', heroTitle: 'Get an Instinct invite link, at random', heroSub: 'Open the link, enter your phone number and confirm with the 6-digit sign-in code texted to you. Instinct is a personal AI assistant you text or call — no app to install, free for now.', statOpen: 'Open links', statUses: 'Uses left', statShared: 'Links shared', statJoins: 'Confirmed joins', drawBtn: 'Draw a random link', copyBtn: 'Copy link', joinBtn: 'Open invite link', confirmBtn: 'I joined with this link', newCodeBtn: 'Get a new link', reportBtn: 'This link is exhausted', drawNote: 'After a link is taken, this pool cannot tell whether it was actually used. If a link does not work, take another.', addTitle: 'Leave your link', addSub: 'A new link has 1 use left. If it can be used more than once, enter the remaining uses. Paste the full invite link (app.instinct.com/invite?t=…). Only Instinct links are accepted.', codeLabel: 'Instinct invite link', usesLabel: 'Uses left', addBtn: 'Add my link to the pool', checkLabel: "Check my link's status", checkBtn: 'Check', poolTitle: 'In the pool', searchPh: 'Search links…', sortRandom: 'Random', sortUses: 'Most uses left', sortNewest: 'Newest', loadMore: 'Load more +10', poolEnd: "That's the whole pool.", faqTitle: 'Frequently asked questions', shortTitle: 'The short answer', shortBody: 'This is a page for sharing invite links you can use in Instinct. Open the link, enter your phone number and confirm with the 6-digit sign-in code texted to you. There is no app to install, and it is free for now. Draw a link below, and once you are in, leave your own link so the next person can join.', shortFacts: ['Format: invite links only (app.instinct.com/invite?t=…)', 'Confirm: phone number + 6-digit SMS code', 'App to install: none, free for now', 'Note: the 6-digit SMS code is not a shareable invite code'], footer: 'Sharing invite links you can use in Instinct. Links you add are public. Free for now; conditions follow Instinct.',
    usesLeft: (n) => `${n} use${n === 1 ? '' : 's'} left`, reported: 'Reported', emptyPool: 'The pool is empty. Leave the first link to start the relay.', copied: 'Link copied.', added: 'Link added to the pool.', confirmed: 'Join confirmed. Remaining uses decreased by 1.', exhaustedNow: 'This link is exhausted and left the pool. Get a new link.', reported1: 'Report received. This link is now deprioritised in draws.', reported2: 'Two reports: this link was removed from the pool.', confirmReport: 'Mark this link as exhausted?', confirmUse: 'Did you really finish joining? Remaining uses will decrease by 1.', invalidLink: 'Please paste the full Instinct invite link (app.instinct.com/invite?t=…).', linkOpen: (n) => `This link is open. ${n} use${n === 1 ? '' : 's'} left.`, linkExhausted: 'This link is exhausted.', linkNotFound: 'This link is not in the pool.', serverError: 'Server error. Please try again.', noCode: 'No link is available to draw.',
    slides: [
      { title: 'Ask for an invite link', body: 'Ask Instinct for an invite link. There is no app to install. Links are private, like app.instinct.com/invite?t=…', cta: 'Draw a random link', chat: [['out', 'Hi! Could I get an Instinct invite link?'], ['in', 'Of course — here is one for you.'], ['in', 'app.instinct.com/invite?t=…', 'link']] },
      { title: 'Open the link and confirm by phone', body: 'Open the link, enter your phone number, and confirm with the 6-digit code texted to you. That 6-digit code is for sign-in only — it is not a shareable invite code.', cta: 'Open invite link', chat: [['in', 'Got the link — entering my phone number now.'], ['out', 'Your 6-digit sign-in code was texted to you.'], ['out', 'Code confirmed — I am in!', '']] },
      { title: 'Leave your link', body: 'Once you are in, leave your own invite link so the next person can join. Links you leave are public, and each confirmed sign-up drops the remaining uses by 1.', cta: 'Leave your link', chat: [['out', 'I joined! Leaving my invite link in the pool too.'], ['in', 'Thank you — the next person can join with it.'], ['in', 'Welcome to Instinct.', '']] },
    ],
    faq: [
      ['What is Instinct?', 'Instinct is a personal AI assistant you text or call via iMessage, WhatsApp or email. No app to install. Free for now.'],
      ['Is there an invite code?', 'No. Instinct invites are private links only (app.instinct.com/invite?t=…). There is no code to type in.'],
      ['What is the 6-digit code texted to me?', 'It is a one-time sign-in code for your own phone number when you join. It is NOT a shareable invite code — never share it with anyone, and never enter it here.'],
      ['How do I join with a link?', 'Open the link, enter your phone number, and confirm with the 6-digit sign-in code texted to you. No app install needed.'],
      ['What if a link does not work?', 'Report it as exhausted and draw a new one. One report deprioritises it; two remove it from the pool.'],
      ['Can I join without an invite link?', 'Yes — join the waitlist at instinct.com or app.instinct.com with your phone number.'],
    ] },
  es: { tagline: 'Compartimos enlaces de invitación que puedes usar en Instinct', heroTitle: 'Obtén un enlace de invitación de Instinct, al azar', heroSub: 'Abre el enlace, introduce tu número de teléfono y confírmalo con el código de inicio de sesión de 6 dígitos que recibirás por SMS. Instinct es un asistente personal de IA al que escribes o llamas: no hay que instalar ninguna app, gratis por ahora.', statOpen: 'Enlaces abiertos', statUses: 'Usos restantes', statShared: 'Enlaces compartidos', statJoins: 'Registros confirmados', drawBtn: 'Obtener un enlace al azar', copyBtn: 'Copiar enlace', joinBtn: 'Abrir enlace de invitación', confirmBtn: 'Me uní con este enlace', newCodeBtn: 'Obtener un enlace nuevo', reportBtn: 'Este enlace está agotado', drawNote: 'Después de tomar un enlace, este fondo no puede saber si realmente se usó. Si un enlace no funciona, toma otro.', addTitle: 'Deja tu enlace', addSub: 'Un enlace nuevo tiene 1 uso restante. Si se puede usar más de una vez, introduce los usos restantes. Pega el enlace de invitación completo (app.instinct.com/invite?t=…). Solo se aceptan enlaces de Instinct.', codeLabel: 'Enlace de invitación de Instinct', usesLabel: 'Usos restantes', addBtn: 'Añadir mi enlace al fondo', checkLabel: 'Comprobar el estado de mi enlace', checkBtn: 'Comprobar', poolTitle: 'En el fondo', searchPh: 'Buscar enlaces…', sortRandom: 'Aleatorio', sortUses: 'Más usos restantes', sortNewest: 'Más recientes', loadMore: 'Ver más +10', poolEnd: 'Eso es todo el fondo.', faqTitle: 'Preguntas frecuentes', shortTitle: 'La respuesta corta', shortBody: 'Una página para compartir enlaces de invitación que puedes usar en Instinct. Abre el enlace, introduce tu número de teléfono y confírmalo con el código de 6 dígitos enviado por SMS. No hay que instalar ninguna app y por ahora es gratis. Obtén un enlace abajo y, una vez dentro, deja el tuyo para la siguiente persona.', shortFacts: ['Formato: solo enlaces de invitación (app.instinct.com/invite?t=…)', 'Confirmación: número de teléfono + código de 6 dígitos por SMS', 'App a instalar: ninguna, gratis por ahora', 'Nota: el código de 6 dígitos por SMS no es un código de invitación para compartir'], footer: 'Compartimos enlaces de invitación que puedes usar en Instinct. Los enlaces que añades son públicos. Gratis por ahora; las condiciones siguen las normas de Instinct.',
    usesLeft: (n) => `${n} uso${n === 1 ? '' : 's'} restante${n === 1 ? '' : 's'}`, reported: 'Reportado', emptyPool: 'El fondo está vacío. Deja el primer enlace para iniciar el relevo.', copied: 'Enlace copiado.', added: 'Enlace añadido al fondo.', confirmed: 'Registro confirmado. Los usos restantes disminuyeron en 1.', exhaustedNow: 'Este enlace está agotado y salió del fondo. Obtén un enlace nuevo.', reported1: 'Reporte recibido. Este enlace ahora tiene menor prioridad en los sorteos.', reported2: 'Dos reportes: este enlace fue eliminado del fondo.', confirmReport: '¿Marcar este enlace como agotado?', confirmUse: '¿Realmente terminaste el registro? Los usos restantes disminuirán en 1.', invalidLink: 'Pega el enlace de invitación completo de Instinct (app.instinct.com/invite?t=…).', linkOpen: (n) => `Este enlace está abierto. ${n} uso${n === 1 ? '' : 's'} restante${n === 1 ? '' : 's'}.`, linkExhausted: 'Este enlace está agotado.', linkNotFound: 'Este enlace no está en el fondo.', serverError: 'Error del servidor. Inténtalo de nuevo.', noCode: 'No hay ningún enlace disponible.',
    slides: [
      { title: 'Pide un enlace de invitación', body: 'Pídele a Instinct un enlace de invitación. No hay que instalar ninguna app. Los enlaces son privados, como app.instinct.com/invite?t=…', cta: 'Obtener un enlace al azar', chat: [['out', '¡Hola! ¿Podría recibir un enlace de invitación de Instinct?'], ['in', 'Claro, aquí tienes uno.'], ['in', 'app.instinct.com/invite?t=…', 'link']] },
      { title: 'Abre el enlace y confirma por teléfono', body: 'Abre el enlace, introduce tu número de teléfono y confírmalo con el código de 6 dígitos enviado por SMS. Ese código es solo para iniciar sesión, no es un código de invitación para compartir.', cta: 'Abrir enlace de invitación', chat: [['in', 'Recibí el enlace, introduzco mi número de teléfono.'], ['out', 'Tu código de inicio de sesión de 6 dígitos fue enviado por SMS.'], ['out', '¡Código confirmado, ya estoy dentro!', '']] },
      { title: 'Deja tu enlace', body: 'Una vez dentro, deja tu propio enlace de invitación para que la siguiente persona pueda unirse. Los enlaces que dejas son públicos y cada registro confirmado reduce sus usos restantes en 1.', cta: 'Deja tu enlace', chat: [['out', '¡Me uní! También dejo mi enlace de invitación en el fondo.'], ['in', 'Gracias, la siguiente persona podrá unirse con él.'], ['in', 'Bienvenido a Instinct.', '']] },
    ],
    faq: [
      ['¿Qué es Instinct?', 'Instinct es un asistente personal de IA al que escribes o llamas por iMessage, WhatsApp o correo electrónico. No hay que instalar ninguna app. Gratis por ahora.'],
      ['¿Hay un código de invitación?', 'No. Las invitaciones de Instinct son solo enlaces privados (app.instinct.com/invite?t=…). No hay ningún código que escribir.'],
      ['¿Qué es el código de 6 dígitos que recibí por SMS?', 'Es un código de inicio de sesión de un solo uso para tu propio número de teléfono al registrarte. NO es un código de invitación para compartir: no lo compartas con nadie ni lo introduzcas aquí.'],
      ['¿Cómo me uno con un enlace?', 'Abre el enlace, introduce tu número de teléfono y confírmalo con el código de inicio de sesión de 6 dígitos enviado por SMS. No necesitas instalar ninguna app.'],
      ['¿Qué hago si un enlace no funciona?', 'Repórtalo como agotado y obtén uno nuevo. Un reporte le baja la prioridad; dos lo eliminan del fondo.'],
      ['¿Puedo unirme sin enlace de invitación?', 'Sí, apúntate a la lista de espera en instinct.com o app.instinct.com con tu número de teléfono.'],
    ] },
  zh: { tagline: '分享可在 Instinct 中使用的邀请链接', heroTitle: '随机领取一个 Instinct 邀请链接', heroSub: '打开链接，输入手机号，再用短信收到的 6 位登录码确认即可。Instinct 是用短信或电话使用的个人 AI 助手，无需安装应用，目前免费。', statOpen: '可用链接', statUses: '剩余次数', statShared: '已分享链接', statJoins: '已确认加入', drawBtn: '随机领取链接', copyBtn: '复制链接', joinBtn: '打开邀请链接', confirmBtn: '我已用此链接加入', newCodeBtn: '领取新链接', reportBtn: '此链接已用完', drawNote: '领取链接后，本链接池无法确认它是否真的被使用。如链接无效，请再领一个。', addTitle: '留下你的链接', addSub: '新链接剩余 1 次。如可多次使用，请输入剩余次数。请粘贴完整邀请链接（app.instinct.com/invite?t=…），仅接受 Instinct 链接。', codeLabel: 'Instinct 邀请链接', usesLabel: '剩余次数', addBtn: '把我的链接加入链接池', checkLabel: '查询我的链接状态', checkBtn: '查询', poolTitle: '链接池', searchPh: '搜索链接…', sortRandom: '随机', sortUses: '剩余次数最多', sortNewest: '最新', loadMore: '加载更多 +10', poolEnd: '链接池就这么多了。', faqTitle: '常见问题', shortTitle: '一句话总结', shortBody: '分享可在 Instinct 中使用的邀请链接的页面。打开链接，输入手机号，再用短信收到的 6 位登录验证码确认。无需安装应用，目前免费。在下方随机领取一个链接，加入后也留下你自己的链接，让下一个人继续。', shortFacts: ['形式：仅邀请链接（app.instinct.com/invite?t=…）', '确认：手机号 + 短信 6 位验证码', '需要安装应用：无，目前免费', '注意：短信 6 位验证码不是可分享的邀请码'], footer: '分享可在 Instinct 中使用的邀请链接。你添加的链接是公开的。目前免费，条件以 Instinct 规定为准。',
    usesLeft: (n) => `剩余 ${n} 次`, reported: '已被举报', emptyPool: '链接池是空的。留下第一个链接，开始接力吧。', copied: '已复制链接。', added: '已把链接加入链接池。', confirmed: '已确认加入，使用次数减 1。', exhaustedNow: '此链接已用完并退出链接池，请领取新链接。', reported1: '已收到举报，此链接在抽取中降级。', reported2: '累计举报 2 次，此链接已移出链接池。', confirmReport: '要把此链接标记为已用完吗？', confirmUse: '你真的已完成加入吗？剩余次数将减 1。', invalidLink: '请粘贴完整的 Instinct 邀请链接（app.instinct.com/invite?t=…）。', linkOpen: (n) => `此链接可用，剩余 ${n} 次。`, linkExhausted: '此链接已用完。', linkNotFound: '链接池中没有这个链接。', serverError: '服务器出错，请重试。', noCode: '暂无可领取的链接。',
    slides: [
      { title: '索取邀请链接', body: '向 Instinct 索取一个邀请链接，无需安装应用。链接为非公开链接，形如 app.instinct.com/invite?t=…', cta: '随机领取链接', chat: [['out', '你好！可以给我一个 Instinct 邀请链接吗？'], ['in', '当然，这是给你的链接。'], ['in', 'app.instinct.com/invite?t=…', 'link']] },
      { title: '打开链接并用手机确认', body: '打开链接，输入手机号，再用短信收到的 6 位验证码确认。这 6 位验证码仅用于登录，不是可分享的邀请码。', cta: '打开邀请链接', chat: [['in', '收到链接了，现在输入我的手机号。'], ['out', '6 位登录码已通过短信发送。'], ['out', '验证码已确认，我加入了！', '']] },
      { title: '留下你的链接', body: '加入后，把自己的邀请链接也留下，让下一个人继续接力。留下的链接是公开的，每次确认注册后剩余次数减 1。', cta: '留下你的链接', chat: [['out', '我加入了！也把我的邀请链接留下来。'], ['in', '谢谢，下一个人可以用它加入。'], ['in', '欢迎加入 Instinct。', '']] },
    ],
    faq: [
      ['Instinct 是什么？', 'Instinct 是通过 iMessage、WhatsApp 或电子邮件用短信或电话使用的个人 AI 助手，无需安装应用，目前免费。'],
      ['有邀请码吗？', '没有。Instinct 邀请只有私密链接（app.instinct.com/invite?t=…），没有需要输入的代码。'],
      ['短信收到的 6 位数字是什么？', '是你加入时发到自己手机号上的一次性登录码。它不是可分享的邀请码——请勿分享给任何人，也不要在这里输入。'],
      ['如何用链接加入？', '打开链接，输入手机号，再用短信收到的 6 位登录码确认即可，无需安装应用。'],
      ['链接无效怎么办？', '点击举报为已用完，再领一个。举报 1 次降级，2 次移出链接池。'],
      ['没有邀请链接也能加入吗？', '可以，在 instinct.com 或 app.instinct.com 用手机号加入等候名单。'],
    ] },
  ja: { tagline: 'Instinctで使える招待リンクを共有します', heroTitle: 'Instinct招待リンクをランダムで受け取る', heroSub: 'リンクを開き、電話番号を入力して、SMSで届く6桁のログインコードで確認します。Instinctはテキストや通話で使うパーソナルAIアシスタントで、アプリのインストールは不要、今は無料です。', statOpen: '有効なリンク', statUses: '残り回数', statShared: '共有されたリンク', statJoins: '参加の確認', drawBtn: 'ランダムでリンクを受け取る', copyBtn: 'リンクをコピー', joinBtn: '招待リンクを開く', confirmBtn: 'このリンクで参加しました', newCodeBtn: '新しいリンクを受け取る', reportBtn: 'このリンクは使い切れています', drawNote: 'リンクを受け取った後、実際に使われたかどうかはこのプールでは分かりません。使えない場合は別のリンクを受け取ってください。', addTitle: '自分のリンクを残す', addSub: '新しいリンクは残り1回です。複数回使える場合は残り回数を入力してください。招待リンクをそのまま貼り付けてください（app.instinct.com/invite?t=…）。Instinctのリンクのみ受け付けます。', codeLabel: 'Instinct招待リンク', usesLabel: '残り回数', addBtn: '自分のリンクをプールに追加', checkLabel: '自分のリンクの状態を確認', checkBtn: '確認', poolTitle: 'プール内のリンク', searchPh: 'リンクを検索…', sortRandom: 'ランダム', sortUses: '残り回数が多い順', sortNewest: '新しい順', loadMore: 'もっと見る +10', poolEnd: 'プールは以上です。', faqTitle: 'よくある質問', shortTitle: '要点', shortBody: 'Instinctで使える招待リンクを共有するページです。リンクを開き、電話番号を入力して、SMSで届く6桁のログインコードで確認します。アプリのインストールは不要で、今は無料です。下でリンクをランダムで受け取り、参加できたら自分のリンクも残して次の人へつなげましょう。', shortFacts: ['形式：招待リンクのみ（app.instinct.com/invite?t=…）', '確認：電話番号 + SMSの6桁コード', 'インストールするアプリ：なし、今は無料', '注意：SMSの6桁コードは共有用の招待コードではありません'], footer: 'Instinctで使える招待リンクを共有します。追加したリンクは公開されます。今は無料で、条件はInstinctの規定に従います。',
    usesLeft: (n) => `残り${n}回`, reported: '報告済み', emptyPool: 'プールは空です。最初のリンクを残してリレーを始めましょう。', copied: 'リンクをコピーしました。', added: 'リンクをプールに追加しました。', confirmed: '参加を確認しました。残り回数が1減りました。', exhaustedNow: 'このリンクは使い切れてプールから外れました。新しいリンクを受け取ってください。', reported1: '報告を受け付けました。このリンクは抽選で後回しになります。', reported2: '報告が2回たまったため、プールから外れました。', confirmReport: 'このリンクを使い切れたものとして報告しますか？', confirmUse: '本当に参加を完了しましたか？残り回数が1減ります。', invalidLink: 'Instinctの招待リンク全体を貼り付けてください（app.instinct.com/invite?t=…）。', linkOpen: (n) => `このリンクは有効です。残り${n}回。`, linkExhausted: 'このリンクは使い切れています。', linkNotFound: 'このリンクはプールにありません。', serverError: 'サーバーエラーが発生しました。もう一度お試しください。', noCode: '受け取れるリンクがありません。',
    slides: [
      { title: '招待リンクを頼む', body: 'Instinctに招待リンクを頼みましょう。アプリのインストールは不要です。リンクは app.instinct.com/invite?t=… のような非公開リンクです。', cta: 'ランダムでリンクを受け取る', chat: [['out', 'こんにちは！Instinctの招待リンクをいただけますか？'], ['in', 'もちろんです。こちらがリンクです。'], ['in', 'app.instinct.com/invite?t=…', 'link']] },
      { title: 'リンクを開いて電話で確認する', body: 'リンクを開き、電話番号を入力して、SMSで届く6桁のコードで確認します。この6桁のコードはログイン専用で、共有用の招待コードではありません。', cta: '招待リンクを開く', chat: [['in', 'リンクを受け取りました。電話番号を入力します。'], ['out', '6桁のログインコードをSMSで送信しました。'], ['out', 'コードを確認しました。参加できました！', '']] },
      { title: '自分のリンクを残す', body: '参加できたら、自分の招待リンクもプールに残して次の人へつなげましょう。残したリンクは公開され、登録が確認されるたびに残り回数が1減ります。', cta: '自分のリンクを残す', chat: [['out', '参加しました！自分の招待リンクもプールに残します。'], ['in', 'ありがとうございます。次の方がそのリンクで参加できます。'], ['in', 'Instinctへようこそ。', '']] },
    ],
    faq: [
      ['Instinctとは何ですか？', 'InstinctはiMessage、WhatsApp、メールでテキストや通話をして使うパーソナルAIアシスタントです。アプリのインストールは不要で、今は無料です。'],
      ['招待コードはありますか？', 'ありません。Instinctの招待は非公開リンク（app.instinct.com/invite?t=…）のみで、入力するコードはありません。'],
      ['SMSで届いた6桁のコードは何ですか？', '参加時に自分の電話番号へ届くワンタイムログインコードです。共有できる招待コードではありません。誰にも共有せず、ここにも入力しないでください。'],
      ['リンクでどう参加しますか？', 'リンクを開き、電話番号を入力して、SMSで届く6桁のログインコードで確認します。アプリのインストールは不要です。'],
      ['リンクが使えない場合は？', '使い切れたと報告して新しいリンクを受け取ってください。報告1回で後回し、2回でプールから外れます。'],
      ['招待リンクなしでも参加できますか？', 'はい。instinct.comまたはapp.instinct.comで電話番号を登録してウェイティングリストに加わることができます。'],
    ] },
};
const LANGS = [['ko', '한국어'], ['en', 'EN'], ['zh', '中文'], ['ja', '日本語'], ['es', 'ES']];
let lang = 'ko';
let t = I18N.ko;
let current = null; // drawn link object
let poolOffset = 0;
let poolTotal = 0;
let poolSeed = sessionStorage.getItem('relay-seed') || (Math.random().toString(36).slice(2) + Date.now().toString(36));
sessionStorage.setItem('relay-seed', poolSeed);
let searchTimer = null;
let slideIdx = 0;
let slideTimer = null;

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Stick figure in a circle — the only mark used (header + empty-pool state).
// No animal/blob character anywhere in this app.
const MARK_SVG = '<svg viewBox="0 0 48 48" role="img" aria-label="Instinct Code Relay"><circle cx="24" cy="24" r="22" fill="#e8f3ff" stroke="#3182f6" stroke-width="2"/><circle cx="24" cy="15" r="4.5" fill="none" stroke="#191f28" stroke-width="2.2"/><path d="M24 21 v9 M24 24.5 L17.5 29 M24 24.5 L30.5 29 M24 30 L18.5 39 M24 30 L29.5 39" fill="none" stroke="#191f28" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function detectLang() {
  const url = new URLSearchParams(location.search).get('lang');
  if (url && I18N[url]) return url;
  const stored = localStorage.getItem('relay-lang');
  if (stored && I18N[stored]) return stored;
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return I18N[nav] ? nav : 'en';
}
// Analytics: push a UI event to the GTM dataLayer. Harmless without GTM.
// Never put invite codes, links, or other user input in the params.
function track(event, params) {
  (window.dataLayer = window.dataLayer || []).push(Object.assign({ event }, params || {}));
}
function setLang(l) {
  lang = l; t = I18N[l];
  localStorage.setItem('relay-lang', l);
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach((el) => { const k = el.dataset.i18n; if (t[k]) el.textContent = t[k]; });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { const k = el.dataset.i18nPh; if (t[k]) el.placeholder = t[k]; });
  document.querySelectorAll('#langs button').forEach((b) => b.classList.toggle('active', b.dataset.lang === l));
  renderCarousel(); renderFaq(); renderShortFacts(); updateDrawnBox();
  loadPool(true);
}
function toast(msg) {
  const el = $('toast'); el.textContent = msg; el.hidden = false;
  clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, 3200);
}
async function api(path, opts) {
  const res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...(opts || {}) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || t.serverError);
  return data;
}

// ---- carousel: iMessage-style chat bubbles, no mascot ----
function chatHTML(chat) {
  return `<div class="chat-wrap"><div class="chat-head"><span class="mark">${MARK_SVG}</span><span>Instinct</span></div>` +
    chat.map(([side, text, kind]) => `<div class="bubble ${side}${kind === 'link' ? ' link-bubble' : ''}">${esc(text)}</div>`).join('') +
    `</div>`;
}
function renderCarousel() {
  const slides = $('slides');
  slides.innerHTML = t.slides.map((s, i) => `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} / 3">${chatHTML(s.chat)}<p class="slide-title">${esc(s.title)}</p><p>${esc(s.body)}</p><button class="btn car-cta" data-cta="${i}">${esc(s.cta)}</button></div>`).join('');
  $('dots').innerHTML = t.slides.map((_, i) => `<button data-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join('');
  slides.querySelectorAll('[data-cta]').forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.cta;
    if (i === 0) { $('drawCard').scrollIntoView({ behavior: 'smooth' }); drawLink(); }
    if (i === 1) { track('join_click', { location: 'carousel' }); window.open(current ? current.link : 'https://app.instinct.com', '_blank', 'noopener'); }
    if (i === 2) $('addCard').scrollIntoView({ behavior: 'smooth' });
  }));
  slides.querySelectorAll('[data-dot]').forEach((b) => b.addEventListener('click', () => goSlide(+b.dataset.dot)));
  goSlide(slideIdx);
}
function goSlide(i) {
  slideIdx = (i + t.slides.length) % t.slides.length;
  $('slides').style.transform = `translateX(-${slideIdx * 100}%)`;
  document.querySelectorAll('#dots button').forEach((b, j) => b.classList.toggle('active', j === slideIdx));
  clearInterval(slideTimer);
  slideTimer = setInterval(() => goSlide(slideIdx + 1), 5000);
}
function renderShortFacts() {
  const el = $('shortFacts');
  if (!el || !t.shortFacts) return;
  el.innerHTML = t.shortFacts.map((f) => `<li>${esc(f)}</li>`).join('');
}
function renderFaq() {
  $('faqList').innerHTML = t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
}

// Accept only a full Instinct invite link; returns the trimmed link or ''.
function extractLink(v) {
  const u = String(v || '').trim();
  return /^(https?:\/\/)?(app\.instinct\.com|instinct\.com|www\.instinct\.com)\/invite\?t=[A-Za-z0-9_-]{6,128}/i.test(u) ? u : '';
}
// Token from a full link (for the status lookup, which also accepts a token).
function extractToken(v) {
  const u = String(v || '').trim();
  const m = u.match(/instinct\.com\/invite\?t=([A-Za-z0-9_-]{6,128})/i);
  if (m) return m[1];
  return u.replace(/[^A-Za-z0-9_-]/g, '');
}

// ---- stats / pool ----
async function loadStats() {
  try {
    const s = await api('/api/stats');
    $('stOpen').textContent = s.openLinks ?? s.openCodes; $('stUses').textContent = s.remainingUses;
    $('stShared').textContent = s.sharedLinks ?? s.sharedCodes; $('stJoins').textContent = s.confirmedJoins;
  } catch (e) { /* stats are best-effort */ }
}
function poolRow(c) {
  return `<div class="pool-item"><div class="pool-row1"><a class="pool-link" href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.link)}</a>${c.deprioritised ? ` <span class="badge">${esc(t.reported)}</span>` : ''}<span class="uses">${esc(t.usesLeft(c.usesLeft))}</span></div><div class="pool-row2"><span class="meta">${new Date(c.createdAt).toLocaleDateString(lang)}</span><span class="pool-actions"><button class="copy-btn" data-copy="${esc(c.link)}">${esc(t.copyBtn)}</button><button class="report-btn" data-report="${c.id}">${esc(t.reportBtn)}</button></span></div></div>`;
}
async function loadPool(reset) {
  if (reset) { poolOffset = 0; $('poolList').innerHTML = '<div class="skeleton"></div><div class="skeleton"></div>'; }
  const q = $('poolSearch').value.trim();
  const sort = $('poolSort').value;
  try {
    const d = await api(`/api/pool?offset=${poolOffset}&limit=10&q=${encodeURIComponent(q)}&sort=${sort}&seed=${poolSeed}`);
    poolTotal = d.total;
    $('poolTotal').textContent = `${d.total} · ${t.statUses}`;
    if (reset) $('poolList').innerHTML = '';
    if (!d.codes.length && reset) $('poolList').innerHTML = `<div class="empty-mark">${MARK_SVG}</div><p class="muted" style="text-align:center">${esc(t.emptyPool)}</p>`;
    d.codes.forEach((c) => $('poolList').insertAdjacentHTML('beforeend', poolRow(c)));
    poolOffset += d.codes.length;
    $('loadMoreBtn').style.display = d.hasMore ? '' : 'none';
    $('poolEnd').hidden = d.hasMore;
    bindReportButtons();
  } catch (e) { $('poolList').innerHTML = `<p class="muted">${esc(t.serverError)}</p>`; }
}
function bindReportButtons() {
  document.querySelectorAll('[data-report]').forEach((b) => b.addEventListener('click', async () => {
    if (!confirm(t.confirmReport)) return;
    try {
      const d = await api('/api/report-exhausted', { method: 'POST', body: JSON.stringify({ id: b.dataset.report }) });
      track('link_report', { location: 'pool', exhausted: !!d.exhausted });
      toast(d.exhausted ? t.reported2 : t.reported1);
      loadStats(); loadPool(true);
    } catch (e) { toast(e.message); }
  }));
}

// ---- draw flow ----
function updateDrawnBox() {
  $('drawnBox').hidden = !current;
  if (!current) return;
  const a = $('drawnLink');
  a.textContent = current.link;
  a.href = current.link;
  $('drawnUses').textContent = t.usesLeft(current.usesLeft);
  $('drawnWarn').innerHTML = current.deprioritised ? `<span class="warn-badge">${esc(t.reported)}</span>` : '';
}
async function drawLink(excludeId) {
  try {
    const d = await api('/api/draw', { method: 'POST', body: JSON.stringify({ excludeId: excludeId || (current && current.id) || null }) });
    const picked = d.link || d.code;
    if (!picked) { track('link_draw', { result: 'empty' }); toast(t.noCode); return; }
    track('link_draw', { result: 'ok' });
    current = picked; updateDrawnBox();
    $('drawnBox').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (e) { toast(e.message); }
}
async function refreshStatsAndPool() { await loadStats(); await loadPool(true); }

// ---- events ----
$('drawBtn').addEventListener('click', () => drawLink());
$('newCodeBtn').addEventListener('click', () => drawLink(current && current.id));
$('copyBtn').addEventListener('click', async () => {
  if (!current) return;
  track('link_copy');
  try { await navigator.clipboard.writeText(current.link); toast(t.copied); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = current.link; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast(t.copied); }
});
$('joinBtn').addEventListener('click', () => { track('join_click', { location: 'drawn_box' }); window.open(current ? current.link : 'https://app.instinct.com', '_blank', 'noopener'); });
$('confirmBtn').addEventListener('click', async () => {
  if (!current || !confirm(t.confirmUse)) return;
  try {
    const d = await api('/api/confirm-used', { method: 'POST', body: JSON.stringify({ id: current.id }) });
    track('link_confirm', { exhausted: !!d.exhausted });
    toast(d.exhausted ? t.exhaustedNow : t.confirmed);
    if (d.exhausted) { current = null; updateDrawnBox(); } else { current = d.link || d.code; updateDrawnBox(); }
    refreshStatsAndPool();
  } catch (e) { toast(e.message); }
});
$('reportBtn').addEventListener('click', async () => {
  if (!current || !confirm(t.confirmReport)) return;
  try {
    const d = await api('/api/report-exhausted', { method: 'POST', body: JSON.stringify({ id: current.id }) });
    track('link_report', { location: 'drawn_box', exhausted: !!d.exhausted });
    toast(d.exhausted ? t.reported2 : t.reported1);
    if (d.exhausted) { current = null; updateDrawnBox(); } else { current = d.link || d.code; updateDrawnBox(); }
    refreshStatsAndPool();
  } catch (e) { toast(e.message); }
});
$('addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const link = extractLink($('newCode').value);
  if (!link) { toast(t.invalidLink); return; }
  try {
    const d = await api('/api/links', { method: 'POST', body: JSON.stringify({ link, usesLeft: +$('newUses').value || 1 }) });
    track('link_add', { restored: !!d.restored });
    toast(t.added); $('newCode').value = '';
    refreshStatsAndPool();
  } catch (err) { toast(err.message); }
});
$('checkBtn').addEventListener('click', async () => {
  const token = extractToken($('checkCode').value);
  if (!token) { $('checkResult').textContent = t.invalidLink; return; }
  try {
    const d = await api('/api/links/' + encodeURIComponent(token));
    $('checkResult').textContent = !d.found ? t.linkNotFound : (d.exhausted ? t.linkExhausted : t.linkOpen((d.link || d.code).usesLeft));
  } catch (e) { $('checkResult').textContent = t.serverError; }
});
$('loadMoreBtn').addEventListener('click', () => loadPool(false));
$('poolSearch').addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => loadPool(true), 300); });
$('poolSort').addEventListener('change', () => loadPool(true));
$('carPrev').addEventListener('click', () => goSlide(slideIdx - 1));
$('carNext').addEventListener('click', () => goSlide(slideIdx + 1));
// Pool-row copy buttons (event delegation: rows are re-rendered by loadPool).
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  const val = b.dataset.copy || '';
  track('code_copy', { location: 'pool' });
  try { await navigator.clipboard.writeText(val); toast(t.copied); }
  catch (err) {
    const ta = document.createElement('textarea');
    ta.value = val; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove(); toast(t.copied);
  }
});
// swipe
let touchX = null;
$('carousel').addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
$('carousel').addEventListener('touchend', (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) goSlide(slideIdx + (dx < 0 ? 1 : -1));
  touchX = null;
}, { passive: true });

// ---- init ----
$('logoMark').innerHTML = MARK_SVG;
$('langs').innerHTML = LANGS.map(([l, label]) => `<button data-lang="${l}">${label}</button>`).join('');
document.querySelectorAll('#langs button').forEach((b) => b.addEventListener('click', () => { setLang(b.dataset.lang); track('language_change', { language: b.dataset.lang }); }));
setLang(detectLang());
loadStats();
