// Pickle Code Relay — client. All pool state lives on the server (/api/*);
// only the language choice and the pagination seed live in the browser.
const I18N = {
  ko: { tagline: '피클에 사용 가능한 추천코드를 공유합니다', heroTitle: '피클 초대 코드를 랜덤으로 받으세요', heroSub: '초대 링크를 열고 피클 앱을 설치한 뒤 휴대폰 인증을 마치면, 당신과 코드 주인 모두 일일 사용량 전체 리셋 티켓 1장을 받습니다.', statOpen: '열린 코드', statUses: '남은 사용', statShared: '공유된 코드', statJoins: '가입 확인', drawBtn: '랜덤 코드 받기', copyBtn: '코드 복사', joinBtn: '초대 링크 열기', confirmBtn: '가입 완료 확인', newCodeBtn: '새 코드 받기', reportBtn: '이 코드 소진됐어요', drawNote: '코드를 받은 뒤 실제로 사용했는지는 이 풀에서 알 수 없습니다. 코드가 안 되면 다른 코드를 받으세요.', addTitle: '내 코드 남기기', addSub: '새 코드는 30회 남았습니다. 이미 일부 사용했다면 피클 앱에 표시되는 남은 횟수를 입력하세요. 초대 링크 통째로 붙여넣어도 됩니다.', codeLabel: '초대 코드 (8–12자) 또는 초대 링크', usesLabel: '남은 횟수', addBtn: '내 코드를 풀에 추가', checkLabel: '내 코드 상태 확인', checkBtn: '확인', poolTitle: '풀에 있는 코드', searchPh: '코드 검색…', sortRandom: '랜덤', sortUses: '남은 횟수 많은 순', sortNewest: '최신순', loadMore: '더보기 +10', poolEnd: '풀이 여기까지입니다.', faqTitle: '자주 묻는 질문', shortTitle: '한눈에 보기', shortBody: '피클에 사용 가능한 추천코드를 공유하는 페이지입니다. 초대 링크를 열고 피클 앱을 설치한 뒤 한국 휴대폰 번호로 인증을 마치면, 당신과 코드 주인 모두 일일 사용량 전체 리셋 티켓 1장을 받습니다. 아래에서 코드를 랜덤으로 받고, 가입이 끝나면 내 코드도 남겨 다음 사람을 이어 주세요.', shortFacts: ['코드 형식: 영문·숫자 8–12자리 또는 초대 링크', '보상: 양쪽 모두 일일 사용량 전체 리셋 티켓 1장', '조건: 앱 설치 + 한국 휴대폰 인증', '남은 횟수: 매일 자정(한국 시간)에 처음 횟수로 초기화'], footer: '피클에 사용 가능한 추천코드를 공유합니다. 추가한 코드는 공개됩니다. 보상과 조건은 피클 정책을 따릅니다.',
    usesLeft: (n) => `남은 사용 ${n}회`, reported: '신고됨', emptyPool: '풀이 비어 있습니다. 첫 코드를 남겨 릴레이를 시작하세요.', copied: '코드를 복사했습니다.', added: '코드를 풀에 추가했습니다.', confirmed: '가입을 확인했습니다. 남은 횟수가 1 줄었습니다.', exhaustedNow: '이 코드가 소진되어 풀에서 제외됐습니다. 새 코드를 받아보세요.', reported1: '소진 신고를 접수했습니다. 이 코드는 이제 뽑기 후순위가 됩니다.', reported2: '신고가 2회 누적되어 풀에서 제외됐습니다.', confirmReport: '이 코드를 소진 처리할까요?', confirmUse: '정말 가입을 마쳤나요? 남은 횟수가 1 줄어듭니다.', invalidCode: '코드는 영문·숫자 8–12자여야 합니다.', codeOpen: (n) => `이 코드는 열려 있습니다. 남은 사용 ${n}회.`, codeExhausted: '이 코드는 소진됐습니다.', codeNotFound: '풀에 없는 코드입니다.', serverError: '서버 오류가 발생했습니다. 다시 시도해 주세요.', noCode: '받을 수 있는 코드가 없습니다.',
    slides: [
      { title: '랜덤 코드 받기', body: '풀에서 코드 하나를 무작위로 받으세요. 복사 한 번이면 됩니다. 코드는 영문·숫자 8–12자리입니다.', cta: '랜덤 코드 받기' },
      { title: '초대 링크 열고 인증하기', body: 'pickle.com/i/ 링크를 열고 피클 앱을 설치한 뒤 한국 휴대폰 번호로 인증을 마치세요. 인증을 마치면 양쪽 모두 리셋 티켓 1장을 받습니다.', cta: '초대 링크 열기' },
      { title: '내 코드 남기기', body: '가입이 끝나면 내 초대 코드도 풀에 남겨 다음 사람을 이어 주세요. 남긴 코드는 공개되며, 남은 횟수는 매일 자정에 처음 횟수로 초기화됩니다.', cta: '내 코드 남기기' },
    ],
    faq: [
      ['양쪽이 받는 혜택은 무엇인가요?', '새 사용자가 앱을 설치하고 휴대폰 인증까지 마치면, 새 사용자와 코드 주인 모두 일일 사용량 전체 리셋 티켓 1장을 받습니다.'],
      ['코드는 어떻게 사용하나요?', '초대 링크(pickle.com/i/코드)를 열고 피클 앱을 설치한 뒤, 한국 휴대폰 번호로 가입·인증하세요. 앱 설치만으로는 혜택이 지급되지 않습니다.'],
      ['코드 형식이 어떻게 되나요?', '영문·숫자 8–12자 코드입니다. 대소문자를 구분하지 않습니다. 초대 링크 통째로 붙여넣어도 됩니다.'],
      ['코드가 안 되면 어떻게 하나요?', '소진 신고를 눌러 알려 주고 새 코드를 받으세요. 신고 1회는 후순위, 2회는 풀에서 제외됩니다.'],
      ['내 코드를 남기면 어떻게 되나요?', '풀에 공개되며, 누군가 가입을 확인하면 남은 횟수가 1씩 줄어듭니다. 0이 되면 풀에서 빠집니다.'],
      ['남은 횟수는 초기화되나요?', '네. 남은 횟수는 매일 자정(한국 시간)에 처음 횟수로 초기화됩니다.'],
    ] },
  en: { tagline: 'Sharing referral codes you can use in Pickle', heroTitle: 'Get a Pickle invite code, at random', heroSub: 'Open the invite link, install the Pickle app and finish phone verification — you and the code owner both get one full reset ticket for the daily usage limit.', statOpen: 'Open codes', statUses: 'Uses left', statShared: 'Codes shared', statJoins: 'Confirmed joins', drawBtn: 'Draw a random code', copyBtn: 'Copy code', joinBtn: 'Open invite link', confirmBtn: 'I finished signing up', newCodeBtn: 'Get a new code', reportBtn: 'This code is exhausted', drawNote: 'After a code is taken, this pool cannot tell whether it was actually used. If a code does not work, take another.', addTitle: 'Leave your code', addSub: 'A new code has 30 uses left. If some are already used, enter what the Pickle app still shows. You can paste the whole invite link.', codeLabel: 'Invite code (8–12 characters) or invite link', usesLabel: 'Uses left', addBtn: 'Add my code to the pool', checkLabel: "Check my code's status", checkBtn: 'Check', poolTitle: 'In the pool', searchPh: 'Search codes…', sortRandom: 'Random', sortUses: 'Most uses left', sortNewest: 'Newest', loadMore: 'Load more +10', poolEnd: "That's the whole pool.", faqTitle: 'Frequently asked questions', shortTitle: 'The short answer', shortBody: 'This is a page for sharing referral codes you can use in Pickle. Open the invite link, install the Pickle app and finish phone verification with a Korean mobile number — you and the code owner both get one full reset ticket for the daily usage limit. Draw a code below, and once you are in, leave your own code so the next person can join.', shortFacts: ['Code format: 8–12 alphanumeric characters, or the invite link', 'Reward: one full daily-usage reset ticket for both sides', 'Requirement: app install + Korean phone verification', 'Remaining uses: reset to the original count every day at midnight Korea time'], footer: 'Sharing referral codes you can use in Pickle. Codes you add are public. Rewards and conditions follow Pickle.',
    usesLeft: (n) => `${n} uses left`, reported: 'Reported', emptyPool: 'The pool is empty. Leave the first code to start the relay.', copied: 'Code copied.', added: 'Code added to the pool.', confirmed: 'Sign-up confirmed. Remaining uses decreased by 1.', exhaustedNow: 'This code is exhausted and left the pool. Get a new code.', reported1: 'Report received. This code is now deprioritised in draws.', reported2: 'Two reports: this code was removed from the pool.', confirmReport: 'Mark this code as exhausted?', confirmUse: 'Did you really finish signing up? Remaining uses will decrease by 1.', invalidCode: 'Code must be 8–12 alphanumeric characters.', codeOpen: (n) => `This code is open. ${n} uses left.`, codeExhausted: 'This code is exhausted.', codeNotFound: 'This code is not in the pool.', serverError: 'Server error. Please try again.', noCode: 'No code is available to draw.',
    slides: [
      { title: 'Draw a random code', body: 'Get one random code from the pool. One copy is all it takes. Codes are 8–12 alphanumeric characters.', cta: 'Draw a random code' },
      { title: 'Open the link and verify', body: 'Open the pickle.com/i/ link, install the Pickle app, and verify with a Korean mobile number. Once verified, both sides get one reset ticket.', cta: 'Open invite link' },
      { title: 'Leave your code', body: 'Once you are in, leave your own invite code so the next person can join. Codes you leave are public, and remaining uses reset to the original count every day at midnight Korea time.', cta: 'Leave your code' },
    ],
    faq: [
      ['What do both sides get?', 'When the new user installs the app and finishes phone verification, the new user and the code owner both get one full reset ticket for the daily usage limit.'],
      ['How do I use a code?', 'Open the invite link (pickle.com/i/<code>), install the Pickle app, and sign up with a Korean mobile number. Installing the app alone does not grant the reward.'],
      ['What is the code format?', 'An 8–12 character alphanumeric code. It is not case-sensitive. You can also paste the whole invite link.'],
      ['What if a code does not work?', 'Report it as exhausted and draw a new one. One report deprioritises it; two remove it from the pool.'],
      ['What happens when I leave my code?', 'It becomes public in the pool. Each confirmed sign-up decreases its remaining uses by 1. At 0 it leaves the pool.'],
      ['Do remaining uses reset?', 'Yes. Remaining uses reset to the original count every day at midnight Korea time.'],
    ] },
  es: { tagline: 'Compartimos códigos de recomendación que puedes usar en Pickle', heroTitle: 'Obtén un código de invitación de Pickle, al azar', heroSub: 'Abre el enlace de invitación, instala la app de Pickle y completa la verificación telefónica: tú y el dueño del código recibiréis un ticket de restablecimiento completo del límite diario.', statOpen: 'Códigos abiertos', statUses: 'Usos restantes', statShared: 'Códigos compartidos', statJoins: 'Registros confirmados', drawBtn: 'Obtener un código al azar', copyBtn: 'Copiar código', joinBtn: 'Abrir enlace de invitación', confirmBtn: 'Terminé el registro', newCodeBtn: 'Obtener un código nuevo', reportBtn: 'Este código está agotado', drawNote: 'Después de tomar un código, este fondo no puede saber si realmente se usó. Si un código no funciona, toma otro.', addTitle: 'Deja tu código', addSub: 'Un código nuevo tiene 30 usos restantes. Si ya se usaron algunos, introduce los que la app de Pickle aún muestra. Puedes pegar el enlace de invitación completo.', codeLabel: 'Código de invitación (8–12 caracteres) o enlace', usesLabel: 'Usos restantes', addBtn: 'Añadir mi código al fondo', checkLabel: 'Comprobar el estado de mi código', checkBtn: 'Comprobar', poolTitle: 'En el fondo', searchPh: 'Buscar códigos…', sortRandom: 'Aleatorio', sortUses: 'Más usos restantes', sortNewest: 'Más recientes', loadMore: 'Ver más +10', poolEnd: 'Eso es todo el fondo.', faqTitle: 'Preguntas frecuentes', shortTitle: 'La respuesta corta', shortBody: 'Una página para compartir códigos de recomendación que puedes usar en Pickle. Abre el enlace de invitación, instala la app de Pickle y completa la verificación con un número de móvil coreano: tú y el dueño del código recibiréis un ticket de restablecimiento completo del límite diario. Obtén un código abajo y, una vez dentro, deja el tuyo para la siguiente persona.', shortFacts: ['Formato: 8–12 caracteres alfanuméricos, o el enlace de invitación', 'Recompensa: un ticket de restablecimiento completo del límite diario para ambas partes', 'Requisito: instalar la app y verificar con un número coreano', 'Usos restantes: se restablecen a la cantidad original cada día a medianoche, hora de Corea'], footer: 'Compartimos códigos de recomendación que puedes usar en Pickle. Los códigos que añades son públicos. Las recompensas y las condiciones siguen las normas de Pickle.',
    usesLeft: (n) => `${n} usos restantes`, reported: 'Reportado', emptyPool: 'El fondo está vacío. Deja el primer código para iniciar el relevo.', copied: 'Código copiado.', added: 'Código añadido al fondo.', confirmed: 'Registro confirmado. Los usos restantes disminuyeron en 1.', exhaustedNow: 'Este código está agotado y salió del fondo. Obtén un código nuevo.', reported1: 'Reporte recibido. Este código ahora tiene menor prioridad en los sorteos.', reported2: 'Dos reportes: este código fue eliminado del fondo.', confirmReport: '¿Marcar este código como agotado?', confirmUse: '¿Realmente terminaste el registro? Los usos restantes disminuirán en 1.', invalidCode: 'El código debe tener entre 8 y 12 caracteres alfanuméricos.', codeOpen: (n) => `Este código está abierto. ${n} usos restantes.`, codeExhausted: 'Este código está agotado.', codeNotFound: 'Este código no está en el fondo.', serverError: 'Error del servidor. Inténtalo de nuevo.', noCode: 'No hay ningún código disponible.',
    slides: [
      { title: 'Obtén un código al azar', body: 'Recibe un código aleatorio del fondo. Basta con copiarlo. Los códigos tienen de 8 a 12 caracteres alfanuméricos.', cta: 'Obtener un código al azar' },
      { title: 'Abre el enlace y verifica', body: 'Abre el enlace pickle.com/i/, instala la app de Pickle y verifica con un número de móvil coreano. Al verificar, ambas partes reciben un ticket de restablecimiento.', cta: 'Abrir enlace de invitación' },
      { title: 'Deja tu código', body: 'Una vez dentro, deja tu propio código de invitación para que la siguiente persona pueda unirse. Los códigos que dejas son públicos y sus usos restantes se restablecen cada día a medianoche, hora de Corea.', cta: 'Deja tu código' },
    ],
    faq: [
      ['¿Qué reciben ambas partes?', 'Cuando el nuevo usuario instala la app y completa la verificación telefónica, tanto el nuevo usuario como el dueño del código reciben un ticket de restablecimiento completo del límite diario.'],
      ['¿Cómo uso un código?', 'Abre el enlace de invitación (pickle.com/i/<código>), instala la app de Pickle y regístrate con un número de móvil coreano. Solo instalar la app no otorga la recompensa.'],
      ['¿Qué formato tiene el código?', 'Un código alfanumérico de 8–12 caracteres. No distingue entre mayúsculas y minúsculas. También puedes pegar el enlace de invitación completo.'],
      ['¿Qué hago si un código no funciona?', 'Repórtalo como agotado y obtén uno nuevo. Un reporte le baja la prioridad; dos lo eliminan del fondo.'],
      ['¿Qué pasa cuando dejo mi código?', 'Se vuelve público en el fondo. Cada registro confirmado reduce sus usos restantes en 1. Al llegar a 0, sale del fondo.'],
      ['¿Se restablecen los usos restantes?', 'Sí. Los usos restantes se restablecen a la cantidad original todos los días a medianoche, hora de Corea.'],
    ] },
  zh: { tagline: '分享可在 Pickle 中使用的推荐码', heroTitle: '随机领取一个 Pickle 邀请码', heroSub: '打开邀请链接，安装 Pickle 应用并完成手机验证，你和码主都可获得 1 张每日用量全额重置券。', statOpen: '可用代码', statUses: '剩余次数', statShared: '已分享代码', statJoins: '已确认注册', drawBtn: '随机领取代码', copyBtn: '复制代码', joinBtn: '打开邀请链接', confirmBtn: '我已完成注册', newCodeBtn: '领取新代码', reportBtn: '此代码已用完', drawNote: '领取代码后，本代码池无法确认它是否真的被使用。如代码无效，请再领一个。', addTitle: '留下你的代码', addSub: '新代码剩余 30 次。如已用掉部分次数，请输入 Pickle 应用显示的剩余次数。也可以直接粘贴完整邀请链接。', codeLabel: '邀请码（8–12 个字符）或邀请链接', usesLabel: '剩余次数', addBtn: '把我的代码加入代码池', checkLabel: '查询我的代码状态', checkBtn: '查询', poolTitle: '代码池', searchPh: '搜索代码…', sortRandom: '随机', sortUses: '剩余次数最多', sortNewest: '最新', loadMore: '加载更多 +10', poolEnd: '代码池就这么多了。', faqTitle: '常见问题', shortTitle: '一句话总结', shortBody: '分享可在 Pickle 中使用的推荐码的页面。打开邀请链接，安装 Pickle 应用并用韩国手机号完成验证，你和码主都可获得 1 张每日用量全额重置券。在下方随机领取一个代码，加入后也留下你自己的代码，让下一个人继续。', shortFacts: ['代码格式：8–12 位字母数字组合，或邀请链接', '奖励：双方各得 1 张每日用量全额重置券', '条件：安装应用 + 韩国手机号验证', '剩余次数：每天午夜（韩国时间）重置为最初的次数'], footer: '分享可在 Pickle 中使用的推荐码。你添加的代码是公开的。奖励与条件以 Pickle 规定为准。',
    usesLeft: (n) => `剩余 ${n} 次`, reported: '已被举报', emptyPool: '代码池是空的。留下第一个代码，开始接力吧。', copied: '已复制代码。', added: '已把代码加入代码池。', confirmed: '已确认注册，使用次数减 1。', exhaustedNow: '此代码已用完并退出代码池，请领取新代码。', reported1: '已收到举报，此代码在抽取中降级。', reported2: '累计举报 2 次，此代码已移出代码池。', confirmReport: '要把此代码标记为已用完吗？', confirmUse: '你真的已完成注册吗？剩余次数将减 1。', invalidCode: '代码须为 8–12 位字母或数字。', codeOpen: (n) => `此代码可用，剩余 ${n} 次。`, codeExhausted: '此代码已用完。', codeNotFound: '代码池中没有这个代码。', serverError: '服务器出错，请重试。', noCode: '暂无可领取的代码。',
    slides: [
      { title: '随机领取代码', body: '从代码池随机领取一个代码，复制即可。代码为 8–12 位字母数字组合。', cta: '随机领取代码' },
      { title: '打开链接并验证', body: '打开 pickle.com/i/ 链接，安装 Pickle 应用，并用韩国手机号完成验证。验证完成后，双方各得 1 张重置券。', cta: '打开邀请链接' },
      { title: '留下你的代码', body: '加入后，把自己的邀请码也留下，让下一个人继续接力。留下的代码是公开的，剩余次数每天午夜（韩国时间）重置为最初的次数。', cta: '留下你的代码' },
    ],
    faq: [
      ['双方能获得什么？', '新用户安装应用并完成手机验证后，新用户和码主都可获得 1 张每日用量全额重置券。'],
      ['如何使用代码？', '打开邀请链接（pickle.com/i/<代码>），安装 Pickle 应用，并用韩国手机号注册验证。仅安装应用不会获得奖励。'],
      ['代码是什么格式？', '8–12 位字母数字代码，不区分大小写。也可以直接粘贴完整邀请链接。'],
      ['代码无效怎么办？', '点击举报为已用完，再领一个。举报 1 次降级，2 次移出代码池。'],
      ['留下我的代码会怎样？', '它会公开在代码池中，每次确认注册后剩余次数减 1，到 0 时退出代码池。'],
      ['剩余次数会重置吗？', '会的。剩余次数每天午夜（韩国时间）重置为最初的次数。'],
    ] },
  ja: { tagline: 'Pickleで使える紹介コードを共有します', heroTitle: 'Pickle招待コードをランダムで受け取る', heroSub: '招待リンクを開き、Pickleアプリをインストールして電話認証を完了すると、あなたとコードの持ち主の両方が1日利用量の全リセットチケット1枚を受け取れます。', statOpen: '有効なコード', statUses: '残り回数', statShared: '共有されたコード', statJoins: '登録の確認', drawBtn: 'ランダムでコードを受け取る', copyBtn: 'コードをコピー', joinBtn: '招待リンクを開く', confirmBtn: '登録を完了しました', newCodeBtn: '新しいコードを受け取る', reportBtn: 'このコードは使い切れています', drawNote: 'コードを受け取った後、実際に使われたかどうかはこのプールでは分かりません。使えない場合は別のコードを受け取ってください。', addTitle: '自分のコードを残す', addSub: '新しいコードは残り30回です。すでに一部使っている場合は、Pickleアプリに表示される残り回数を入力してください。招待リンクをそのまま貼り付けても構いません。', codeLabel: '招待コード（8–12文字）または招待リンク', usesLabel: '残り回数', addBtn: '自分のコードをプールに追加', checkLabel: '自分のコードの状態を確認', checkBtn: '確認', poolTitle: 'プール内のコード', searchPh: 'コードを検索…', sortRandom: 'ランダム', sortUses: '残り回数が多い順', sortNewest: '新しい順', loadMore: 'もっと見る +10', poolEnd: 'プールは以上です。', faqTitle: 'よくある質問', shortTitle: '要点', shortBody: 'Pickleで使える紹介コードを共有するページです。招待リンクを開き、Pickleアプリをインストールして韓国の携帯番号で認証を完了すると、あなたとコードの持ち主の両方が1日利用量の全リセットチケット1枚を受け取れます。下でコードをランダムで受け取り、参加できたら自分のコードも残して次の人へつなげましょう。', shortFacts: ['コード形式：英数字8–12文字、または招待リンク', '報酬：両方に1日利用量の全リセットチケット1枚', '条件：アプリのインストール + 韓国の携帯番号認証', '残り回数：毎日深夜（韓国時間）に最初の回数にリセット'], footer: 'Pickleで使える紹介コードを共有します。追加したコードは公開されます。報酬と条件はPickleの規定に従います。',
    usesLeft: (n) => `残り${n}回`, reported: '報告済み', emptyPool: 'プールは空です。最初のコードを残してリレーを始めましょう。', copied: 'コードをコピーしました。', added: 'コードをプールに追加しました。', confirmed: '登録を確認しました。残り回数が1減りました。', exhaustedNow: 'このコードは使い切れてプールから外れました。新しいコードを受け取ってください。', reported1: '報告を受け付けました。このコードは抽選で後回しになります。', reported2: '報告が2回たまったため、プールから外れました。', confirmReport: 'このコードを使い切れたものとして報告しますか？', confirmUse: '本当に登録を完了しましたか？残り回数が1減ります。', invalidCode: 'コードは英数字8–12文字である必要があります。', codeOpen: (n) => `このコードは有効です。残り${n}回。`, codeExhausted: 'このコードは使い切れています。', codeNotFound: 'このコードはプールにありません。', serverError: 'サーバーエラーが発生しました。もう一度お試しください。', noCode: '受け取れるコードがありません。',
    slides: [
      { title: 'ランダムでコードを受け取る', body: 'プールからコードを1つランダムで受け取ります。コピーするだけです。コードは英数字8–12文字です。', cta: 'ランダムでコードを受け取る' },
      { title: 'リンクを開いて認証する', body: 'pickle.com/i/ リンクを開き、Pickleアプリをインストールして韓国の携帯番号で認証します。認証が完了すると、両方にリセットチケット1枚が届きます。', cta: '招待リンクを開く' },
      { title: '自分のコードを残す', body: '参加できたら、自分の招待コードもプールに残して次の人へつなげましょう。残したコードは公開され、残り回数は毎日深夜（韓国時間）に最初の回数にリセットされます。', cta: '自分のコードを残す' },
    ],
    faq: [
      ['両方が受け取る特典は何ですか？', '新しいユーザーがアプリをインストールして電話認証を完了すると、新しいユーザーとコードの持ち主の両方が1日利用量の全リセットチケット1枚を受け取れます。'],
      ['コードはどう使いますか？', '招待リンク（pickle.com/i/<コード>）を開き、Pickleアプリをインストールして韓国の携帯番号で登録・認証します。アプリのインストールだけでは特典は付与されません。'],
      ['コードの形式は？', '英数字8–12文字のコードです。大文字・小文字は区別されません。招待リンクをそのまま貼り付けても構いません。'],
      ['コードが使えない場合は？', '使い切れたと報告して新しいコードを受け取ってください。報告1回で後回し、2回でプールから外れます。'],
      ['自分のコードを残すとどうなりますか？', 'プールで公開されます。登録が確認されるたびに残り回数が1減り、0になるとプールから外れます。'],
      ['残り回数はリセットされますか？', 'はい。残り回数は毎日深夜（韓国時間）に最初の回数にリセットされます。'],
    ] },
};
const LANGS = [['ko', '한국어'], ['en', 'EN'], ['zh', '中文'], ['ja', '日本語'], ['es', 'ES']];
let lang = 'ko';
let t = I18N.ko;
let current = null; // drawn code object
let poolOffset = 0;
let poolTotal = 0;
let poolSeed = sessionStorage.getItem('relay-seed') || (Math.random().toString(36).slice(2) + Date.now().toString(36));
sessionStorage.setItem('relay-seed', poolSeed);
let searchTimer = null;
let slideIdx = 0;
let slideTimer = null;

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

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

// ---- carousel (hero PNG files, like Muse) ----
// Pickle hero PNGs: bright green four-leaf-clover/plus matte 3D blob,
// ONLY two large black vertical oval eyes with small white highlight dots
// — no mouth, nose, limbs, stem or leaf.
const HERO_IMGS = ['hero-draw.png', 'hero-redeem.png', 'hero-relay.png'];
function renderCarousel() {
  const slides = $('slides');
  slides.innerHTML = t.slides.map((s, i) => `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} / 3"><img class=\"hero-img\" src=\"/${HERO_IMGS[i]}\" alt=\"\" width=\"720\" height=\"450\"><p class="slide-title">${esc(s.title)}</p><p>${esc(s.body)}</p><button class="btn car-cta" data-cta="${i}">${esc(s.cta)}</button></div>`).join('');
  $('dots').innerHTML = t.slides.map((_, i) => `<button data-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join('');
  slides.querySelectorAll('[data-cta]').forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.cta;
    if (i === 0) { $('drawCard').scrollIntoView({ behavior: 'smooth' }); drawCode(); }
    if (i === 1) { track('join_click', { location: 'carousel' }); window.open(current ? 'https://pickle.com/i/' + current.code : 'https://pickle.com', '_blank', 'noopener'); }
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


// Accept a bare code or a full invite link (pickle.com/i/<CODE>).
function extractCode(v) {
  const u = String(v || '').trim().toUpperCase();
  const m = u.match(/PICKLE\.COM\/I\/([A-Z0-9]{8,12})/);
  if (m) return m[1];
  return u.replace(/[^A-Z0-9]/g, '');
}

// ---- stats / pool ----
async function loadStats() {
  try {
    const s = await api('/api/stats');
    $('stOpen').textContent = s.openCodes; $('stUses').textContent = s.remainingUses;
    $('stShared').textContent = s.sharedCodes; $('stJoins').textContent = s.confirmedJoins;
  } catch (e) { /* stats are best-effort */ }
}
function poolRow(c) {
  return `<div class="pool-item"><div class="pool-row1"><code>${esc(c.code)}</code>${c.deprioritised ? ` <span class="badge">${esc(t.reported)}</span>` : ''}<span class="uses">${esc(t.usesLeft(c.usesLeft))}</span></div><div class="pool-row2"><span class="meta">${new Date(c.createdAt).toLocaleDateString(lang)}</span><span class="pool-actions"><button class="copy-btn" data-copy="${esc(c.code)}">${esc(t.copyBtn)}</button><button class="report-btn" data-report="${c.id}">${esc(t.reportBtn)}</button></span></div></div>`;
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
    if (!d.codes.length && reset) $('poolList').innerHTML = `<p class="muted">${esc(t.emptyPool)}</p>`;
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
      track('code_report', { location: 'pool', exhausted: !!d.exhausted });
      toast(d.exhausted ? t.reported2 : t.reported1);
      loadStats(); loadPool(true);
    } catch (e) { toast(e.message); }
  }));
}

// ---- draw flow ----
function updateDrawnBox() {
  $('drawnBox').hidden = !current;
  if (!current) return;
  $('drawnCode').textContent = current.code;
  $('drawnUses').textContent = t.usesLeft(current.usesLeft);
  $('drawnWarn').innerHTML = current.deprioritised ? `<span class="warn-badge">${esc(t.reported)}</span>` : '';
}
async function drawCode(excludeId) {
  try {
    const d = await api('/api/draw', { method: 'POST', body: JSON.stringify({ excludeId: excludeId || (current && current.id) || null }) });
    if (!d.code) { track('code_draw', { result: 'empty' }); toast(t.noCode); return; }
    track('code_draw', { result: 'ok' });
    current = d.code; updateDrawnBox();
    $('drawnBox').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (e) { toast(e.message); }
}
async function refreshStatsAndPool() { await loadStats(); await loadPool(true); }

// ---- events ----
$('drawBtn').addEventListener('click', () => drawCode());
$('newCodeBtn').addEventListener('click', () => drawCode(current && current.id));
$('copyBtn').addEventListener('click', async () => {
  if (!current) return;
  track('code_copy');
  try { await navigator.clipboard.writeText(current.code); toast(t.copied); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = current.code; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast(t.copied); }
});
$('joinBtn').addEventListener('click', () => { track('join_click', { location: 'drawn_box' }); window.open(current ? 'https://pickle.com/i/' + current.code : 'https://pickle.com', '_blank', 'noopener'); });
$('confirmBtn').addEventListener('click', async () => {
  if (!current || !confirm(t.confirmUse)) return;
  try {
    const d = await api('/api/confirm-used', { method: 'POST', body: JSON.stringify({ id: current.id }) });
    track('code_confirm', { exhausted: !!d.exhausted });
    toast(d.exhausted ? t.exhaustedNow : t.confirmed);
    if (d.exhausted) { current = null; updateDrawnBox(); } else { current = d.code; updateDrawnBox(); }
    refreshStatsAndPool();
  } catch (e) { toast(e.message); }
});
$('reportBtn').addEventListener('click', async () => {
  if (!current || !confirm(t.confirmReport)) return;
  try {
    const d = await api('/api/report-exhausted', { method: 'POST', body: JSON.stringify({ id: current.id }) });
    track('code_report', { location: 'drawn_box', exhausted: !!d.exhausted });
    toast(d.exhausted ? t.reported2 : t.reported1);
    if (d.exhausted) { current = null; updateDrawnBox(); } else { current = d.code; updateDrawnBox(); }
    refreshStatsAndPool();
  } catch (e) { toast(e.message); }
});
$('addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const code = extractCode($('newCode').value);
  if (!/^[A-Z0-9]{8,12}$/.test(code)) { toast(t.invalidCode); return; }
  try {
    const d = await api('/api/codes', { method: 'POST', body: JSON.stringify({ code, usesLeft: +$('newUses').value || 30 }) });
    track('code_add', { restored: !!d.restored });
    toast(t.added); $('newCode').value = '';
    refreshStatsAndPool();
  } catch (err) { toast(err.message); }
});
$('checkBtn').addEventListener('click', async () => {
  const code = extractCode($('checkCode').value);
  if (!/^[A-Z0-9]{8,12}$/.test(code)) { $('checkResult').textContent = t.invalidCode; return; }
  try {
    const d = await api('/api/codes/' + code);
    $('checkResult').textContent = !d.found ? t.codeNotFound : (d.exhausted ? t.codeExhausted : t.codeOpen(d.code.usesLeft));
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
$('langs').innerHTML = LANGS.map(([l, label]) => `<button data-lang="${l}">${label}</button>`).join('');
document.querySelectorAll('#langs button').forEach((b) => b.addEventListener('click', () => { setLang(b.dataset.lang); track('language_change', { language: b.dataset.lang }); }));
setLang(detectLang());
loadStats();
