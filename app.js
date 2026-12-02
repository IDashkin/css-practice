const $=s=>document.querySelector(s);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const card='<div class="card"><span class="tag">ВЕБ-РАЗРАБОТКА</span><h2>Привет, CSS!</h2><p>Моя первая стильная карточка.</p><button>Узнать больше</button></div>';
const boxes='<div class="container"><div class="item">01</div><div class="item">02</div><div class="item">03</div></div>';
const tasks=[
{title:'Ваш первый стиль',desc:'Пусть заголовок станет главным акцентом карточки.',html:card,start:'.card h2 {\n  /* Добавьте цвет и размер текста */\n\n}',requirements:['Задайте заголовку h2 цвет #7355d8.','Установите размер шрифта 28px.'],hint:'Внутри .card h2 используйте свойства color и font-size. Не забывайте px и точку с запятой.',solution:'.card h2 {\n  color: #7355d8;\n  font-size: 28px;\n}',check:d=>style(d,'.card h2').color==='rgb(115, 85, 216)'&&style(d,'.card h2').fontSize==='28px'},
{title:'Выбираем нужный элемент',desc:'Выделите только метку над заголовком с помощью её класса.',html:card,start:'.tag {\n  /* Оформите метку */\n\n}',requirements:['У метки .tag должен быть цвет #7355d8.','Установите font-weight: 700.'],hint:'Точка перед именем .tag означает селектор класса. Свойство font-weight отвечает за насыщенность.',solution:'.tag {\n  color: #7355d8;\n  font-weight: 700;\n}',check:d=>style(d,'.tag').color==='rgb(115, 85, 216)'&&style(d,'.tag').fontWeight==='700'},
{title:'Кнопка с характером',desc:'Оформите кнопку так, чтобы её хотелось нажать.',html:card,start:'button {\n  /* Фон, текст и скругление */\n\n}',requirements:['Фон кнопки — #7355d8, цвет текста — white.','Радиус скругления — 8px.'],hint:'Вам понадобятся background-color, color и border-radius.',solution:'button {\n  background-color: #7355d8;\n  color: white;\n  border-radius: 8px;\n}',check:d=>{let s=style(d,'button');return s.backgroundColor==='rgb(115, 85, 216)'&&s.color==='rgb(255, 255, 255)'&&s.borderTopLeftRadius==='8px'}},
{title:'Текст, который легко читать',desc:'Настройте текст абзаца. Межстрочный интервал без единиц зависит от размера шрифта.',html:card,start:'.card p {\n  /* Настройте типографику */\n\n}',requirements:['Размер шрифта абзаца — 16px.','Межстрочный интервал — 1.5 (то есть 24px).'],hint:'Используйте font-size: 16px и line-height: 1.5.',solution:'.card p {\n  font-size: 16px;\n  line-height: 1.5;\n}',check:d=>style(d,'.card p').fontSize==='16px'&&style(d,'.card p').lineHeight==='24px'},
{title:'Дайте карточке воздух',desc:'Отделите содержимое карточки от её краёв и добавьте рамку.',html:card,start:'.card {\n  /* Внутренние отступы и рамка */\n\n}',requirements:['Внутренние отступы со всех сторон — 24px.','Рамка со всех сторон — 1px solid #ddd.','Используйте box-sizing: border-box.'],hint:'Сокращения padding: 24px и border: 1px solid #ddd применяются ко всем сторонам.',solution:'.card {\n  padding: 24px;\n  border: 1px solid #ddd;\n  box-sizing: border-box;\n}',check:d=>{let s=style(d,'.card');return ['Top','Right','Bottom','Left'].every(k=>s['padding'+k]==='24px'&&s['border'+k+'Width']==='1px'&&s['border'+k+'Style']==='solid'&&s['border'+k+'Color']==='rgb(221, 221, 221)')&&s.boxSizing==='border-box'}},
{title:'Расставьте отступы',desc:'Внутренний отступ кнопки увеличивает её область нажатия. Внешний отодвигает её от текста.',html:card,start:'button {\n  /* Два вида отступов */\n\n}',requirements:['Отступ внутри кнопки: 12px сверху и снизу, 24px слева и справа.','Внешний отступ сверху — 16px.'],hint:'В padding с двумя значениями первое отвечает за вертикаль, второе — за горизонталь.',solution:'button {\n  padding: 12px 24px;\n  margin-top: 16px;\n}',check:d=>{let s=style(d,'button');return s.paddingTop==='12px'&&s.paddingBottom==='12px'&&s.paddingLeft==='24px'&&s.paddingRight==='24px'&&s.marginTop==='16px'}},
{title:'Первая гибкая строка',desc:'Сделайте родительский элемент flex-контейнером. Его прямые потомки станут flex-элементами.',html:boxes,start:'.container {\n  /* Расположите элементы в ряд */\n\n}',requirements:['Задайте контейнеру display: flex.','Расстояние между элементами — 16px.','Направление — строка (row).'],hint:'Свойства display и gap нужно задать .container, а не .item. Направление row уже используется по умолчанию.',solution:'.container {\n  display: flex;\n  gap: 16px;\n}',check:d=>{let s=style(d,'.container');return s.display==='flex'&&s.columnGap==='16px'&&s.flexDirection==='row'}},
{title:'Меняем направление',desc:'Те же элементы могут образовать вертикальный список.',html:boxes,start:'.container {\n  display: flex;\n  gap: 12px;\n  /* Измените направление */\n\n}',requirements:['Сохраните display: flex.','Задайте flex-direction: column.','Расстояние между элементами — 12px.'],hint:'Значение column поворачивает главную ось контейнера в вертикальное направление.',solution:'.container {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}',check:d=>{let s=style(d,'.container');return s.display==='flex'&&s.flexDirection==='column'&&s.rowGap==='12px'}},
{title:'Точно по центру',desc:'Расположите один элемент в центре контейнера по обеим осям.',html:'<div class="container"><div class="item">CSS</div></div>',start:'.container {\n  display: flex;\n  min-height: 180px;\n  /* Выравнивание по двум осям */\n\n}',requirements:['Оставьте display: flex и min-height: 180px.','Используйте justify-content: center.','Используйте align-items: center.'],hint:'При направлении row justify-content работает по горизонтали, а align-items — по вертикали.',solution:'.container {\n  display: flex;\n  min-height: 180px;\n  justify-content: center;\n  align-items: center;\n}',check:d=>{let s=style(d,'.container');return s.display==='flex'&&s.justifyContent==='center'&&s.alignItems==='center'&&parseFloat(s.minHeight)>=180}},
{title:'Соберите шапку сайта',desc:'Логотип слева, навигация справа. Все элементы выровнены по вертикали.',html:'<header class="site-header"><strong>studio.</strong><nav class="links"><a href="#">Работы</a><a href="#">О нас</a></nav></header>',start:'.site-header {\n  min-height: 100px;\n  padding: 16px;\n  /* Разнесите логотип и меню */\n\n}\n.links {\n  display: flex;\n  gap: 16px;\n}',requirements:['У .site-header задайте display: flex.','Разнесите элементы с помощью justify-content: space-between.','Выровняйте их через align-items: center.'],hint:'space-between размещает первый элемент у начала, а последний — у конца главной оси.',solution:'.site-header {\n  min-height: 100px;\n  padding: 16px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.links {\n  display: flex;\n  gap: 16px;\n}',check:d=>{let s=style(d,'.site-header');return s.display==='flex'&&s.justifyContent==='space-between'&&s.alignItems==='center'}},
{title:'Карточки с переносом',desc:'Создайте гибкую галерею: карточки должны переходить на следующую строку, когда места не хватает.',html:'<div class="gallery">'+Array.from({length:6},(_,i)=>'<div class="tile">Карточка '+(i+1)+'</div>').join('')+'</div>',start:'.gallery {\n  /* Гибкий контейнер с переносом */\n\n}\n.tile {\n  flex: 0 0 120px;\n}',requirements:['Для .gallery задайте display: flex.','Разрешите перенос: flex-wrap: wrap.','Расстояние между карточками по обеим осям — 12px.'],hint:'Без flex-wrap: wrap элементы по умолчанию пытаются остаться в одной строке.',solution:'.gallery {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.tile {\n  flex: 0 0 120px;\n}',check:d=>{let s=style(d,'.gallery');return s.display==='flex'&&s.flexWrap==='wrap'&&s.columnGap==='12px'&&s.rowGap==='12px'}},
{title:'Финал: гибкий каталог',desc:'Соберите адаптивный каталог. Карточки делят свободное место, а при нехватке ширины переносятся. Измените ширину окна, чтобы увидеть поведение.',html:'<div class="catalog">'+['Дизайн','Разработка','Идеи'].map((x,i)=>'<article class="product"><span class="tag">0'+(i+1)+'</span><h3>'+x+'</h3><p>Создавайте что-то своё.</p></article>').join('')+'</div>',start:'.catalog {\n  /* Контейнер */\n\n}\n.product {\n  /* Гибкий размер карточек */\n\n}',requirements:['У .catalog: display: flex, flex-wrap: wrap и gap: 16px.','У .product: flex: 1 1 180px.','У .product: padding: 20px и border-radius: 12px.'],hint:'flex: 1 1 180px — разрешить рост, разрешить сжатие, установить базовый размер 180px. Это свойство карточки, а не контейнера.',solution:'.catalog {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.product {\n  flex: 1 1 180px;\n  padding: 20px;\n  border-radius: 12px;\n}',check:d=>{let c=style(d,'.catalog'),p=style(d,'.product');return c.display==='flex'&&c.flexWrap==='wrap'&&c.columnGap==='16px'&&c.rowGap==='16px'&&p.flexGrow==='1'&&p.flexShrink==='1'&&p.flexBasis==='180px'&&['Top','Right','Bottom','Left'].every(k=>p['padding'+k]==='20px')&&p.borderTopLeftRadius==='12px'}}
];
const lessons=[
{title:'Знакомство с CSS',time:'8 минут',tasks:[0],intro:'<p><strong>HTML отвечает за структуру, а CSS — за внешний вид.</strong> С помощью CSS мы меняем цвета, размеры, отступы и расположение элементов на странице.</p><p>Правило CSS состоит из <strong>селектора</strong> и объявлений в фигурных скобках. Селектор <code>h2</code> выбирает заголовки второго уровня. В объявлении <code>color: #7355d8;</code> слева записано свойство, справа — значение.</p><p>В обычном проекте создайте <code>style.css</code> рядом с HTML-файлом и подключите его внутри <code>&lt;head&gt;</code>: <code>&lt;link rel="stylesheet" href="style.css"&gt;</code>. Здесь файл уже подключён: можно сразу писать стили.</p>',note:'После свойства ставьте двоеточие, после значения — точку с запятой. CSS чувствителен к опечаткам в названиях свойств.',example:'h2 {\n  color: #7355d8;\n  font-size: 28px;\n}',result:'<h2 style="color:#7355d8;font-size:28px;margin:0">Привет, CSS!</h2>'},
{title:'Селекторы и каскад',time:'10 минут',tasks:[1],intro:'<p><strong>Селектор указывает, к каким элементам применить стиль.</strong> <code>p</code> выбирает все абзацы, <code>.tag</code> — элементы с классом <code>tag</code>, <code>#intro</code> — элемент с таким id.</p><p>Классы можно использовать много раз. Один id должен быть уникален на странице. Селектор <code>.card p</code> выбирает абзацы внутри карточки.</p><p>Когда правила спорят за одно свойство, учитывается специфичность: id сильнее класса, класс сильнее тега. При одинаковой специфичности выигрывает правило ниже в коде. Некоторые свойства, например цвет текста, наследуются от родителя.</p>',note:'В HTML пишем class="tag", в CSS — .tag. Точка нужна в селекторе, но не в значении атрибута class.',example:'p { color: #888; }\n.note { color: #7355d8; }\n/* Класс сильнее селектора тега */',result:'<p class="note" style="color:#7355d8;font-weight:600">Этот абзац выбран по классу.</p>'},
{title:'Цвета и оформление',time:'10 минут',tasks:[2],intro:'<p>Свойство <code>color</code> задаёт цвет текста, а <code>background-color</code> — фон элемента. Цвета можно записывать именем <code>white</code>, HEX-кодом <code>#7355d8</code> или функцией <code>rgb(115, 85, 216)</code>.</p><p><code>border</code> создаёт рамку: толщина, тип линии и цвет. <code>border-radius</code> скругляет углы. Старайтесь сохранять заметный контраст между текстом и фоном.</p><p>Состояние <code>:hover</code> позволяет изменить стиль при наведении: например, <code>button:hover { background-color: #5b40b6; }</code>. Для клавиатуры используйте видимый стиль <code>:focus-visible</code>.</p>',note:'color меняет текст, а не фон. Для фона используйте background-color. Размеры скруглений обычно задают в px.',example:'button {\n  background-color: #7355d8;\n  color: white;\n  border: none;\n  border-radius: 8px;\n  padding: 12px 20px;\n}',result:'<button style="background:#7355d8;color:white;border:0;border-radius:8px;padding:12px 20px;font:14px Arial">Узнать больше</button>'},
{title:'Текст и единицы',time:'10 минут',tasks:[3],intro:'<p><strong>Хорошую страницу легко читать.</strong> <code>font-family</code> задаёт шрифт, <code>font-size</code> — его размер, <code>font-weight</code> — насыщенность, а <code>line-height</code> — высоту строки.</p><p><code>px</code> — CSS-пиксели. <code>rem</code> зависит от размера шрифта корневого элемента: если он равен 16px, то 1.5rem = 24px. <code>%</code> зависит от свойства и контекста; например, width: 50% — половина ширины содержащего блока.</p><p>Для основного текста удобно начать с <code>font-size: 16px</code> и <code>line-height: 1.5</code>. Безразмерный межстрочный интервал умножается на размер шрифта.</p>',note:'Не убирайте единицы у размеров: font-size: 16 не сработает. Исключение — ноль. У line-height значение без единиц допустимо.',example:'p {\n  font-family: Arial, sans-serif;\n  font-size: 16px;\n  line-height: 1.5;\n  color: #635b71;\n}',result:'<p style="font:16px/1.5 Arial;color:#635b71;max-width:230px;margin:0">Немного воздуха между строками — и читать становится легче.</p>'},
{title:'Блочная модель',time:'15 минут',tasks:[4,5],intro:'<p>Каждый элемент — прямоугольник. Изнутри наружу: <strong>содержимое → padding → border → margin.</strong> <code>padding</code> — расстояние от содержимого до рамки, <code>margin</code> — внешний отступ.</p><p>При <code>box-sizing: content-box</code> ширина width относится только к содержимому. С <code>box-sizing: border-box</code> ширина включает padding и border. Margin в ширину не входит.</p><p>Запись <code>padding: 12px 24px</code> задаёт 12px по вертикали и 24px по горизонтали. Четыре значения идут по часовой стрелке: верх, право, низ, лево. <code>display: block</code> создаёт блочный элемент; <code>inline</code> оставляет элемент в строке.</p>',note:'Если width: 200px, padding: 20px и border: 1px, то при content-box итоговая ширина — 242px, при border-box — 200px.',example:'.card {\n  box-sizing: border-box;\n  padding: 20px;\n  border: 1px solid #d7c9ed;\n  border-radius: 10px;\n  margin: 12px;\n}',result:'<div style="background:#f2edfc;border:1px dashed #c4afdF;padding:14px;border-radius:5px"><div style="border:1px solid #c7b6df;background:#fff;padding:18px 28px;border-radius:8px;color:#8c70ac;font-size:12px">Место для содержимого</div></div>'},
{title:'Знакомство с Flexbox',time:'15 минут',tasks:[6,7],intro:'<p><strong>Flexbox помогает расположить элементы в строку или столбец.</strong> Задайте родителю <code>display: flex</code> — его прямые дочерние элементы станут flex-элементами.</p><p><code>flex-direction: row</code> располагает элементы по горизонтали (по умолчанию), <code>column</code> — по вертикали. <code>gap</code> задаёт промежуток между соседними элементами без внешних отступов у краёв.</p><p>У контейнера есть <strong>главная</strong> и <strong>поперечная</strong> оси. Направление главной оси задаётся flex-direction. При column главная ось вертикальная, а поперечная — горизонтальная.</p>',note:'display: flex пишут родителю. Если назначить flex каждому дочернему элементу, это не расположит их рядом друг с другом.',example:'.container {\n  display: flex;\n  flex-direction: row;\n  gap: 12px;\n}',result:'<div style="display:flex;gap:12px">'+[1,2,3].map(i=>'<div style="padding:17px 21px;background:'+['#c5b5e9','#dfd5f3','#eee8fa'][i-1]+';color:#8061a8;border-radius:7px;font:12px monospace">0'+i+'</div>').join('')+'</div>'},
{title:'Выравнивание элементов',time:'15 минут',tasks:[8,9],intro:'<p><code>justify-content</code> распределяет свободное место вдоль <strong>главной оси</strong>. Значения: <code>flex-start</code>, <code>center</code>, <code>flex-end</code>, <code>space-between</code>, <code>space-around</code>, <code>space-evenly</code>.</p><p><code>align-items</code> выравнивает элементы по <strong>поперечной оси</strong>. Попробуйте <code>center</code>, <code>flex-start</code>, <code>flex-end</code>, <code>stretch</code>. Для одного элемента используйте <code>align-self</code>.</p><p>Чтобы заметить вертикальное выравнивание в строке, контейнеру нужна свободная высота. Например, <code>min-height: 180px</code>. Помните: при column роли горизонтали и вертикали меняются.</p>',note:'justify-content — главная ось, align-items — поперечная. Сначала определите направление flex-direction, затем выбирайте выравнивание.',example:'.container {\n  display: flex;\n  min-height: 100px;\n  justify-content: center;\n  align-items: center;\n}',result:'<div style="display:flex;align-items:center;justify-content:center;min-height:90px;width:100%;border:1px dashed #dacbef;border-radius:8px"><div style="padding:12px 25px;border-radius:7px;background:#e9dff9;color:#8867aa;font-size:12px">Точно в центре</div></div>'},
{title:'Перенос и гибкий размер',time:'20 минут',tasks:[10,11],intro:'<p>По умолчанию flex-элементы не переносятся: контейнер использует <code>flex-wrap: nowrap</code>. Значение <code>wrap</code> разрешает новые строки, если элементы не помещаются.</p><p><code>flex</code> задают <strong>дочерним элементам</strong>. Запись <code>flex: 1 1 180px</code> означает: flex-grow: 1 — делить свободное место, flex-shrink: 1 — разрешать сжатие, flex-basis: 180px — начальный размер вдоль главной оси.</p><p>Сочетание wrap и flex позволяет создать адаптивные карточки. Для точного переключения направления можно добавить <code>@media (max-width: 600px) { .catalog { flex-direction: column; } }</code>. Сначала выполните задания, затем поэкспериментируйте с этим правилом.</p>',note:'gap и flex-wrap относятся к контейнеру. flex-grow, flex-shrink, flex-basis и align-self — к его дочерним элементам.',example:'.catalog {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.product { flex: 1 1 100px; }',result:'<div style="display:flex;flex-wrap:wrap;gap:8px;width:100%">'+['Дизайн','Код','Идеи'].map(x=>'<div style="flex:1 1 85px;padding:18px 10px;background:#eee6fa;border-radius:7px;text-align:center;font-size:11px;color:#8969a9">'+x+'</div>').join('')+'</div>'}
];

// Additional exercises retain original numeric IDs, so existing progress remains valid.
const extraExercises = [
  {
    "lesson": 0,
    "title": "Цвет абзаца",
    "desc": "Добавьте объявление в готовое правило и посмотрите, как меняется абзац.",
    "htmlKey": "card",
    "requirements": [
      "Для .card p задайте color: #4056a1."
    ],
    "hint": "Свойство цвета текста называется color. HEX-значение начинается с #.",
    "solution": ".card p {\n  color: #4056a1;\n}",
    "start": ".card p {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card p",
        "color",
        "rgb(64, 86, 161)"
      ]
    ]
  },
  {
    "lesson": 0,
    "title": "Светлый фон",
    "desc": "Оформите поверхность карточки одним свойством.",
    "htmlKey": "card",
    "requirements": [
      "Для .card задайте background-color: #f1eafa."
    ],
    "hint": "background-color задаёт цвет фона; не перепутайте его с color.",
    "solution": ".card {\n  background-color: #f1eafa;\n}",
    "start": ".card {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card",
        "background-color",
        "rgb(241, 234, 250)"
      ]
    ]
  },
  {
    "lesson": 0,
    "title": "Два объявления",
    "desc": "Объедините свойства текста и фона в одном CSS-правиле.",
    "htmlKey": "card",
    "requirements": [
      "Для button задайте color: white.",
      "Для button задайте background-color: #4056a1."
    ],
    "hint": "Каждое объявление записывается отдельно: свойство, двоеточие, значение и точка с запятой.",
    "solution": "button {\n  color: white;\n  background-color: #4056a1;\n}",
    "start": "button {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        "button",
        "color",
        "rgb(255, 255, 255)"
      ],
      [
        "button",
        "background-color",
        "rgb(64, 86, 161)"
      ]
    ]
  },
  {
    "lesson": 0,
    "title": "Исправьте размер",
    "desc": "Исправьте размер заголовка. CSS-размеру нужна единица измерения.",
    "htmlKey": "card",
    "requirements": [
      "Для .card h2 задайте font-size: 32px."
    ],
    "hint": "Запись font-size: 32 не задаёт размер. Добавьте px.",
    "solution": ".card h2 {\n  font-size: 32px;\n}",
    "start": ".card h2 {\n  font-size: 32;\n}",
    "rules": [
      [
        ".card h2",
        "font-size",
        "32px"
      ]
    ]
  },
  {
    "lesson": 0,
    "title": "Разные элементы — разные правила",
    "desc": "Оформите заголовок и абзац двумя отдельными правилами.",
    "htmlKey": "card",
    "requirements": [
      "Для .card h2 задайте color: #7355d8.",
      "Для .card p задайте color: #4056a1."
    ],
    "hint": "Для каждого селектора нужна своя пара фигурных скобок.",
    "solution": ".card h2 {\n  color: #7355d8;\n}\n\n.card p {\n  color: #4056a1;\n}",
    "start": ".card h2 {\n  /* Ваши стили */\n\n}\n.card p {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card h2",
        "color",
        "rgb(115, 85, 216)"
      ],
      [
        ".card p",
        "color",
        "rgb(64, 86, 161)"
      ]
    ]
  },
  {
    "lesson": 0,
    "title": "Исправьте синтаксис",
    "desc": "В правиле три ошибки: отсутствует двоеточие, свойство написано неверно, у размера нет единицы.",
    "htmlKey": "card",
    "requirements": [
      "Для .card h2 задайте color: #7355d8.",
      "Для .card h2 задайте font-size: 30px."
    ],
    "hint": "Исправьте color #7355d8 на color: #7355d8; затем используйте font-size: 30px;.",
    "solution": ".card h2 {\n  color: #7355d8;\n  font-size: 30px;\n}",
    "start": ".card h2 {\n  color #7355d8;\n  font-sise: 30;\n}",
    "rules": [
      [
        ".card h2",
        "color",
        "rgb(115, 85, 216)"
      ],
      [
        ".card h2",
        "font-size",
        "30px"
      ]
    ]
  },
  {
    "lesson": 0,
    "title": "Мини-оформление карточки",
    "desc": "Соберите первые стили в небольшую композицию: фон, заголовок и абзац.",
    "htmlKey": "card",
    "requirements": [
      "Для .card задайте background-color: #f1eafa.",
      "Для .card h2 задайте font-size: 26px.",
      "Для .card h2 задайте color: #7355d8.",
      "Для .card p задайте font-size: 16px."
    ],
    "hint": "Разделите оформление на три правила. Каждый селектор меняет свой элемент.",
    "solution": ".card {\n  background-color: #f1eafa;\n}\n\n.card h2 {\n  font-size: 26px;\n  color: #7355d8;\n}\n\n.card p {\n  font-size: 16px;\n}",
    "start": ".card {\n  /* Ваши стили */\n\n}\n.card h2 {\n  /* Ваши стили */\n\n}\n.card p {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card",
        "background-color",
        "rgb(241, 234, 250)"
      ],
      [
        ".card h2",
        "font-size",
        "26px"
      ],
      [
        ".card h2",
        "color",
        "rgb(115, 85, 216)"
      ],
      [
        ".card p",
        "font-size",
        "16px"
      ]
    ]
  },
  {
    "lesson": 1,
    "title": "Селектор тега",
    "desc": "Выберите все абзацы на странице по имени тега.",
    "htmlKey": "<section class=\"news\"><h2 id=\"intro\">Новости курса</h2><p class=\"lead\">Важное объявление</p><p>Обычная новость</p><a href=\"#\">Читать</a></section><aside class=\"other\"><p>Другой раздел</p></aside>",
    "requirements": [
      "Для p задайте color: #4056a1."
    ],
    "hint": "Селектор тега пишется без точки: p. Для проверки цвет должен измениться у всех трёх абзацев.",
    "solution": "p {\n  color: #4056a1;\n}",
    "start": "p {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".news .lead",
        "color",
        "rgb(64, 86, 161)"
      ],
      [
        ".news p:not(.lead)",
        "color",
        "rgb(64, 86, 161)"
      ],
      [
        ".other p",
        "color",
        "rgb(64, 86, 161)"
      ]
    ]
  },
  {
    "lesson": 1,
    "title": "Уникальный заголовок",
    "desc": "Используйте id для оформления заголовка.",
    "htmlKey": "<section class=\"news\"><h2 id=\"intro\">Новости курса</h2><p class=\"lead\">Важное объявление</p><p>Обычная новость</p><a href=\"#\">Читать</a></section><aside class=\"other\"><p>Другой раздел</p></aside>",
    "requirements": [
      "Для #intro задайте color: #7355d8.",
      "Для #intro задайте font-size: 30px."
    ],
    "hint": "Селектор id начинается с #. В HTML у заголовка id=\"intro\".",
    "solution": "#intro {\n  color: #7355d8;\n  font-size: 30px;\n}",
    "start": "#intro {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        "#intro",
        "color",
        "rgb(115, 85, 216)"
      ],
      [
        "#intro",
        "font-size",
        "30px"
      ]
    ]
  },
  {
    "lesson": 1,
    "title": "Только внутри раздела",
    "desc": "Измените абзацы внутри .news, сохранив цвет абзаца в .other.",
    "htmlKey": "<section class=\"news\"><h2 id=\"intro\">Новости курса</h2><p class=\"lead\">Важное объявление</p><p>Обычная новость</p><a href=\"#\">Читать</a></section><aside class=\"other\"><p>Другой раздел</p></aside>",
    "requirements": [
      "Для .news p задайте color: #7355d8."
    ],
    "hint": "Селектор потомка записывается через пробел: .news p.",
    "solution": ".news p {\n  color: #7355d8;\n}",
    "start": ".news p {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".news p",
        "color",
        "rgb(115, 85, 216)"
      ],
      [
        ".other p",
        "color",
        "rgb(138, 124, 154)"
      ]
    ]
  },
  {
    "lesson": 1,
    "title": "Один стиль для двух элементов",
    "desc": "Группа селекторов через запятую применяет одни объявления к нескольким элементам.",
    "htmlKey": "<section class=\"news\"><h2 id=\"intro\">Новости курса</h2><p class=\"lead\">Важное объявление</p><p>Обычная новость</p><a href=\"#\">Читать</a></section><aside class=\"other\"><p>Другой раздел</p></aside>",
    "requirements": [
      "Для #intro, .lead задайте color: #4056a1."
    ],
    "hint": "Напишите #intro, .lead { color: #4056a1; }. Обычный абзац менять не нужно.",
    "solution": "#intro, .lead {\n  color: #4056a1;\n}",
    "start": "#intro, .lead {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        "#intro",
        "color",
        "rgb(64, 86, 161)"
      ],
      [
        ".lead",
        "color",
        "rgb(64, 86, 161)"
      ],
      [
        ".news p:not(.lead)",
        "color",
        "rgb(138, 124, 154)"
      ]
    ]
  },
  {
    "lesson": 1,
    "title": "Последнее правило побеждает",
    "desc": "Два правила имеют одинаковую специфичность. Измените последнее, чтобы метка стала зелёной.",
    "htmlKey": "card",
    "requirements": [
      "Для .tag задайте color: #237450."
    ],
    "hint": "При равной специфичности учитывается порядок в коде. Второе правило должно задавать зелёный цвет.",
    "solution": ".tag { color: #7355d8; }\n\n.tag {\n  color: #237450;\n}",
    "start": ".tag { color: #7355d8; }\n\n.tag {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".tag",
        "color",
        "rgb(35, 116, 80)"
      ]
    ]
  },
  {
    "lesson": 1,
    "title": "Класс сильнее тега",
    "desc": "Обычные абзацы должны остаться синими, а вводный абзац .lead — стать фиолетовым.",
    "htmlKey": "<section class=\"news\"><h2 id=\"intro\">Новости курса</h2><p class=\"lead\">Важное объявление</p><p>Обычная новость</p><a href=\"#\">Читать</a></section><aside class=\"other\"><p>Другой раздел</p></aside>",
    "requirements": [
      "Для .lead задайте color: #7355d8."
    ],
    "hint": "Правило класса сильнее правила тега. Добавьте .lead после базовых правил.",
    "solution": "p { color: #4056a1; }\n\n.lead {\n  color: #7355d8;\n}",
    "start": "p { color: #4056a1; }\n\n.lead {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".lead",
        "color",
        "rgb(115, 85, 216)"
      ],
      [
        ".news p:not(.lead)",
        "color",
        "rgb(64, 86, 161)"
      ],
      [
        ".other p",
        "color",
        "rgb(64, 86, 161)"
      ]
    ]
  },
  {
    "lesson": 1,
    "title": "Оформите раздел новостей",
    "desc": "Объедините селектор id, класс и селектор потомка в одном задании.",
    "htmlKey": "<section class=\"news\"><h2 id=\"intro\">Новости курса</h2><p class=\"lead\">Важное объявление</p><p>Обычная новость</p><a href=\"#\">Читать</a></section><aside class=\"other\"><p>Другой раздел</p></aside>",
    "requirements": [
      "Для #intro задайте font-size: 28px.",
      "Для .lead задайте font-weight: 700.",
      "Для .news a задайте color: #7355d8."
    ],
    "hint": "Используйте #intro для заголовка, .lead для вводного абзаца и .news a для ссылки.",
    "solution": "#intro {\n  font-size: 28px;\n}\n\n.lead {\n  font-weight: 700;\n}\n\n.news a {\n  color: #7355d8;\n}",
    "start": "#intro {\n  /* Ваши стили */\n\n}\n.lead {\n  /* Ваши стили */\n\n}\n.news a {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        "#intro",
        "font-size",
        "28px"
      ],
      [
        ".lead",
        "font-weight",
        "700"
      ],
      [
        ".news a",
        "color",
        "rgb(115, 85, 216)"
      ]
    ]
  },
  {
    "lesson": 2,
    "title": "Рамка карточки",
    "desc": "Создайте тонкую сплошную рамку.",
    "htmlKey": "card",
    "requirements": [
      "Для .card задайте border: 2px solid #7355d8."
    ],
    "hint": "У border три части: толщина, вид линии и цвет.",
    "solution": ".card {\n  border: 2px solid #7355d8;\n}",
    "start": ".card {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card",
        "border-top-width",
        "2px"
      ],
      [
        ".card",
        "border-top-style",
        "solid"
      ],
      [
        ".card",
        "border-top-color",
        "rgb(115, 85, 216)"
      ]
    ]
  },
  {
    "lesson": 2,
    "title": "Мягкие углы",
    "desc": "Задайте светлый фон и заметное скругление карточки.",
    "htmlKey": "card",
    "requirements": [
      "Для .card задайте background-color: #f1eafa.",
      "Для .card задайте border-radius: 16px."
    ],
    "hint": "border-radius принимает размер радиуса. Одно значение применяется ко всем углам.",
    "solution": ".card {\n  background-color: #f1eafa;\n  border-radius: 16px;\n}",
    "start": ".card {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card",
        "background-color",
        "rgb(241, 234, 250)"
      ],
      [
        ".card",
        "border-top-left-radius",
        "16px"
      ],
      [
        ".card",
        "border-top-right-radius",
        "16px"
      ],
      [
        ".card",
        "border-bottom-right-radius",
        "16px"
      ],
      [
        ".card",
        "border-bottom-left-radius",
        "16px"
      ]
    ]
  },
  {
    "lesson": 2,
    "title": "Цвет в RGB",
    "desc": "Запишите цвет метки через функцию rgb.",
    "htmlKey": "card",
    "requirements": [
      "Для .tag задайте color: rgb(35, 116, 80)."
    ],
    "hint": "Три числа в rgb — красный, зелёный и синий каналы.",
    "solution": ".tag {\n  color: rgb(35, 116, 80);\n}",
    "start": ".tag {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".tag",
        "color",
        "rgb(35, 116, 80)"
      ]
    ]
  },
  {
    "lesson": 2,
    "title": "Кнопка-контур",
    "desc": "Сделайте кнопку с белым фоном, фиолетовой рамкой и текстом.",
    "htmlKey": "card",
    "requirements": [
      "Для button задайте background-color: white.",
      "Для button задайте color: #7355d8.",
      "Для button задайте border: 2px solid #7355d8."
    ],
    "hint": "Для контурной кнопки фон и цвет текста задаются отдельно; добавьте border.",
    "solution": "button {\n  background-color: white;\n  color: #7355d8;\n  border: 2px solid #7355d8;\n}",
    "start": "button {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        "button",
        "background-color",
        "rgb(255, 255, 255)"
      ],
      [
        "button",
        "color",
        "rgb(115, 85, 216)"
      ],
      [
        "button",
        "border-top-width",
        "2px"
      ],
      [
        "button",
        "border-top-style",
        "solid"
      ],
      [
        "button",
        "border-top-color",
        "rgb(115, 85, 216)"
      ]
    ]
  },
  {
    "lesson": 2,
    "title": "Метка-капсула",
    "desc": "Большое скругление превращает небольшую метку в капсулу. Во вводном примере есть внутренний отступ.",
    "htmlKey": "card",
    "requirements": [
      "Для .tag задайте background-color: #e6daf5.",
      "Для .tag задайте border-radius: 999px.",
      "Для .tag задайте color: #7355d8."
    ],
    "hint": "Задайте border-radius: 999px. Для узкого элемента это создаёт форму капсулы.",
    "solution": ".tag { display: inline-block; padding: 4px 10px; }\n\n.tag {\n  background-color: #e6daf5;\n  border-radius: 999px;\n  color: #7355d8;\n}",
    "start": ".tag { display: inline-block; padding: 4px 10px; }\n\n.tag {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".tag",
        "background-color",
        "rgb(230, 218, 245)"
      ],
      [
        ".tag",
        "border-top-left-radius",
        "999px"
      ],
      [
        ".tag",
        "border-top-right-radius",
        "999px"
      ],
      [
        ".tag",
        "border-bottom-right-radius",
        "999px"
      ],
      [
        ".tag",
        "border-bottom-left-radius",
        "999px"
      ],
      [
        ".tag",
        "color",
        "rgb(115, 85, 216)"
      ]
    ]
  },
  {
    "lesson": 2,
    "title": "Тень без рамки",
    "desc": "box-shadow задаёт смещение по X, по Y, размытие и цвет тени.",
    "htmlKey": "card",
    "requirements": [
      "Для .card задайте box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15)."
    ],
    "hint": "Запишите box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);.",
    "solution": ".card {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n}",
    "start": ".card {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card",
        "box-shadow",
        "rgba(0, 0, 0, 0.15) 0px 4px 12px 0px"
      ]
    ]
  },
  {
    "lesson": 2,
    "title": "Цветовая система",
    "desc": "Оформите карточку и кнопку в согласованной палитре.",
    "htmlKey": "card",
    "requirements": [
      "Для .card задайте background-color: #f1eafa.",
      "Для .card задайте border-radius: 12px.",
      "Для button задайте background-color: #237450.",
      "Для button задайте color: white.",
      "Для button задайте border-radius: 8px."
    ],
    "hint": "Разделите стили поверхности и кнопки на два правила.",
    "solution": ".card {\n  background-color: #f1eafa;\n  border-radius: 12px;\n}\n\nbutton {\n  background-color: #237450;\n  color: white;\n  border-radius: 8px;\n}",
    "start": ".card {\n  /* Ваши стили */\n\n}\nbutton {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card",
        "background-color",
        "rgb(241, 234, 250)"
      ],
      [
        ".card",
        "border-top-left-radius",
        "12px"
      ],
      [
        ".card",
        "border-top-right-radius",
        "12px"
      ],
      [
        ".card",
        "border-bottom-right-radius",
        "12px"
      ],
      [
        ".card",
        "border-bottom-left-radius",
        "12px"
      ],
      [
        "button",
        "background-color",
        "rgb(35, 116, 80)"
      ],
      [
        "button",
        "color",
        "rgb(255, 255, 255)"
      ],
      [
        "button",
        "border-top-left-radius",
        "8px"
      ],
      [
        "button",
        "border-top-right-radius",
        "8px"
      ],
      [
        "button",
        "border-bottom-right-radius",
        "8px"
      ],
      [
        "button",
        "border-bottom-left-radius",
        "8px"
      ]
    ]
  },
  {
    "lesson": 3,
    "title": "Акцентный заголовок",
    "desc": "Настройте размер и насыщенность заголовка.",
    "htmlKey": "card",
    "requirements": [
      "Для .card h2 задайте font-size: 32px.",
      "Для .card h2 задайте font-weight: 700."
    ],
    "hint": "Размер задаётся через font-size, насыщенность — через font-weight.",
    "solution": ".card h2 {\n  font-size: 32px;\n  font-weight: 700;\n}",
    "start": ".card h2 {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card h2",
        "font-size",
        "32px"
      ],
      [
        ".card h2",
        "font-weight",
        "700"
      ]
    ]
  },
  {
    "lesson": 3,
    "title": "Системный шрифт",
    "desc": "Используйте системное семейство без засечек для текста.",
    "htmlKey": "card",
    "requirements": [
      "Для .card p задайте font-family: sans-serif.",
      "Для .card p задайте font-size: 18px."
    ],
    "hint": "Обобщённое имя sans-serif записывается без кавычек.",
    "solution": ".card p {\n  font-family: sans-serif;\n  font-size: 18px;\n}",
    "start": ".card p {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card p",
        "font-family",
        "sans-serif"
      ],
      [
        ".card p",
        "font-size",
        "18px"
      ]
    ]
  },
  {
    "lesson": 3,
    "title": "Центрируем текст",
    "desc": "text-align выравнивает строчный контент внутри блока.",
    "htmlKey": "card",
    "requirements": [
      "Для .card h2 задайте text-align: center.",
      "Для .card p задайте text-align: center."
    ],
    "hint": "Задайте text-align: center и заголовку, и абзацу.",
    "solution": ".card h2 {\n  text-align: center;\n}\n\n.card p {\n  text-align: center;\n}",
    "start": ".card h2 {\n  /* Ваши стили */\n\n}\n.card p {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card h2",
        "text-align",
        "center"
      ],
      [
        ".card p",
        "text-align",
        "center"
      ]
    ]
  },
  {
    "lesson": 3,
    "title": "Регистр и расстояние между буквами",
    "desc": "text-transform меняет регистр отображаемого текста, letter-spacing — расстояние между буквами. HTML изменять не нужно.",
    "htmlKey": "card",
    "requirements": [
      "Для .tag задайте text-transform: lowercase.",
      "Для .tag задайте letter-spacing: 2px."
    ],
    "hint": "Используйте text-transform: lowercase и letter-spacing: 2px.",
    "solution": ".tag {\n  text-transform: lowercase;\n  letter-spacing: 2px;\n}",
    "start": ".tag {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".tag",
        "text-transform",
        "lowercase"
      ],
      [
        ".tag",
        "letter-spacing",
        "2px"
      ]
    ]
  },
  {
    "lesson": 3,
    "title": "Размер в rem",
    "desc": "В предпросмотре корневой размер задан равным 16px. Получите заголовок 24px через rem.",
    "htmlKey": "card",
    "requirements": [
      "Для .card h2 задайте font-size: 1.5rem."
    ],
    "hint": "1.5 × 16px = 24px. Запишите font-size: 1.5rem.",
    "solution": "html { font-size: 16px; }\n\n.card h2 {\n  font-size: 1.5rem;\n}",
    "start": "html { font-size: 16px; }\n\n.card h2 {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card h2",
        "font-size",
        "24px"
      ]
    ]
  },
  {
    "lesson": 3,
    "title": "Разреженный текст",
    "desc": "Увеличьте межстрочный интервал абзаца без изменения размера.",
    "htmlKey": "card",
    "requirements": [
      "Для .card p задайте font-size: 18px.",
      "Для .card p задайте line-height: 1.8."
    ],
    "hint": "Высота строки равна 18 × 1.8 = 32.4px. line-height можно задать числом без единиц.",
    "solution": ".card p {\n  font-size: 18px;\n  line-height: 1.8;\n}",
    "start": ".card p {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card p",
        "font-size",
        "18px"
      ],
      [
        ".card p",
        "line-height",
        "32.4px"
      ]
    ]
  },
  {
    "lesson": 3,
    "title": "Типографическая иерархия",
    "desc": "Соберите заголовок, основной текст и мелкую метку в читаемую иерархию.",
    "htmlKey": "card",
    "requirements": [
      "Для .card h2 задайте font-size: 28px.",
      "Для .card h2 задайте font-weight: 700.",
      "Для .card p задайте font-size: 16px.",
      "Для .card p задайте line-height: 1.5.",
      "Для .tag задайте font-size: 12px.",
      "Для .tag задайте letter-spacing: 1px."
    ],
    "hint": "Используйте три селектора. У каждого элемента своя роль и свой размер.",
    "solution": ".card h2 {\n  font-size: 28px;\n  font-weight: 700;\n}\n\n.card p {\n  font-size: 16px;\n  line-height: 1.5;\n}\n\n.tag {\n  font-size: 12px;\n  letter-spacing: 1px;\n}",
    "start": ".card h2 {\n  /* Ваши стили */\n\n}\n.card p {\n  /* Ваши стили */\n\n}\n.tag {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card h2",
        "font-size",
        "28px"
      ],
      [
        ".card h2",
        "font-weight",
        "700"
      ],
      [
        ".card p",
        "font-size",
        "16px"
      ],
      [
        ".card p",
        "line-height",
        "24px"
      ],
      [
        ".tag",
        "font-size",
        "12px"
      ],
      [
        ".tag",
        "letter-spacing",
        "1px"
      ]
    ]
  },
  {
    "lesson": 4,
    "title": "Внешнее расстояние",
    "desc": "Отодвиньте абзац от соседей внешними отступами.",
    "htmlKey": "card",
    "requirements": [
      "Для .card p задайте margin-top: 20px.",
      "Для .card p задайте margin-bottom: 24px."
    ],
    "hint": "margin-top и margin-bottom управляют расстоянием снаружи блока.",
    "solution": ".card p {\n  margin-top: 20px;\n  margin-bottom: 24px;\n}",
    "start": ".card p {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card p",
        "margin-top",
        "20px"
      ],
      [
        ".card p",
        "margin-bottom",
        "24px"
      ]
    ]
  },
  {
    "lesson": 4,
    "title": "Четыре стороны",
    "desc": "Задайте разные внутренние отступы по часовой стрелке.",
    "htmlKey": "card",
    "requirements": [
      "Для .card задайте padding: 10px 20px 30px 40px."
    ],
    "hint": "Порядок значений: верх, право, низ, лево.",
    "solution": ".card {\n  padding: 10px 20px 30px 40px;\n}",
    "start": ".card {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card",
        "padding-top",
        "10px"
      ],
      [
        ".card",
        "padding-right",
        "20px"
      ],
      [
        ".card",
        "padding-bottom",
        "30px"
      ],
      [
        ".card",
        "padding-left",
        "40px"
      ]
    ]
  },
  {
    "lesson": 4,
    "title": "Предсказуемая ширина",
    "desc": "Сделайте карточку шириной 240px с учётом внутренних отступов.",
    "htmlKey": "card",
    "requirements": [
      "Для .card задайте width: 240px.",
      "Для .card задайте padding: 20px.",
      "Для .card задайте box-sizing: border-box."
    ],
    "hint": "box-sizing: border-box включает padding и border в заданную width.",
    "solution": ".card {\n  width: 240px;\n  padding: 20px;\n  box-sizing: border-box;\n}",
    "start": ".card {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card",
        "width",
        "240px"
      ],
      [
        ".card",
        "padding-top",
        "20px"
      ],
      [
        ".card",
        "padding-right",
        "20px"
      ],
      [
        ".card",
        "padding-bottom",
        "20px"
      ],
      [
        ".card",
        "padding-left",
        "20px"
      ],
      [
        ".card",
        "box-sizing",
        "border-box"
      ]
    ]
  },
  {
    "lesson": 4,
    "title": "Превратите метку в блок",
    "desc": "Блочный элемент начинает новую строку. Добавьте пространство под меткой.",
    "htmlKey": "card",
    "requirements": [
      "Для .tag задайте display: block.",
      "Для .tag задайте margin-bottom: 16px."
    ],
    "hint": "Используйте display: block и margin-bottom.",
    "solution": ".tag {\n  display: block;\n  margin-bottom: 16px;\n}",
    "start": ".tag {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".tag",
        "display",
        "block"
      ],
      [
        ".tag",
        "margin-bottom",
        "16px"
      ]
    ]
  },
  {
    "lesson": 4,
    "title": "Ширина и высота",
    "desc": "Управляйте размерами небольшой карточки. При нехватке высоты содержимое может выйти за её края — рассмотрите результат.",
    "htmlKey": "card",
    "requirements": [
      "Для .card задайте width: 240px.",
      "Для .card задайте min-height: 180px.",
      "Для .card задайте padding: 16px."
    ],
    "hint": "min-height задаёт минимальную высоту, позволяя блоку расти вместе с текстом.",
    "solution": ".card {\n  width: 240px;\n  min-height: 180px;\n  padding: 16px;\n}",
    "start": ".card {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card",
        "width",
        "240px"
      ],
      [
        ".card",
        "min-height",
        "180px"
      ],
      [
        ".card",
        "padding-top",
        "16px"
      ],
      [
        ".card",
        "padding-right",
        "16px"
      ],
      [
        ".card",
        "padding-bottom",
        "16px"
      ],
      [
        ".card",
        "padding-left",
        "16px"
      ]
    ]
  },
  {
    "lesson": 4,
    "title": "Соберите карточку профиля",
    "desc": "Объедините размеры, внутренний отступ, рамку и внешний отступ.",
    "htmlKey": "card",
    "requirements": [
      "Для .card задайте width: 260px.",
      "Для .card задайте box-sizing: border-box.",
      "Для .card задайте padding: 24px.",
      "Для .card задайте margin-top: 12px.",
      "Для .card задайте border: 1px solid #ddd.",
      "Для .card задайте border-radius: 12px."
    ],
    "hint": "При border-box рамка и padding остаются внутри ширины 260px.",
    "solution": ".card {\n  width: 260px;\n  box-sizing: border-box;\n  padding: 24px;\n  margin-top: 12px;\n  border: 1px solid #ddd;\n  border-radius: 12px;\n}",
    "start": ".card {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".card",
        "width",
        "260px"
      ],
      [
        ".card",
        "box-sizing",
        "border-box"
      ],
      [
        ".card",
        "padding-top",
        "24px"
      ],
      [
        ".card",
        "padding-right",
        "24px"
      ],
      [
        ".card",
        "padding-bottom",
        "24px"
      ],
      [
        ".card",
        "padding-left",
        "24px"
      ],
      [
        ".card",
        "margin-top",
        "12px"
      ],
      [
        ".card",
        "border-top-left-radius",
        "12px"
      ],
      [
        ".card",
        "border-top-right-radius",
        "12px"
      ],
      [
        ".card",
        "border-bottom-right-radius",
        "12px"
      ],
      [
        ".card",
        "border-bottom-left-radius",
        "12px"
      ],
      [
        ".card",
        "border-top-width",
        "1px"
      ],
      [
        ".card",
        "border-top-style",
        "solid"
      ],
      [
        ".card",
        "border-top-color",
        "rgb(221, 221, 221)"
      ]
    ]
  },
  {
    "lesson": 5,
    "title": "Плотная строка",
    "desc": "Сделайте компактный ряд элементов с небольшим промежутком.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте display: flex.",
      "Для .container задайте gap: 8px."
    ],
    "hint": "display: flex и gap пишутся в правиле контейнера.",
    "solution": ".container {\n  display: flex;\n  gap: 8px;\n}",
    "start": ".container {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "row-gap",
        "8px"
      ],
      [
        ".container",
        "column-gap",
        "8px"
      ]
    ]
  },
  {
    "lesson": 5,
    "title": "Читаемый список",
    "desc": "Превратите контейнер в вертикальный список с широкими промежутками.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте display: flex.",
      "Для .container задайте flex-direction: column.",
      "Для .container задайте gap: 20px."
    ],
    "hint": "При column главная ось направлена вертикально.",
    "solution": ".container {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}",
    "start": ".container {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "flex-direction",
        "column"
      ],
      [
        ".container",
        "row-gap",
        "20px"
      ],
      [
        ".container",
        "column-gap",
        "20px"
      ]
    ]
  },
  {
    "lesson": 5,
    "title": "Обратная строка",
    "desc": "row-reverse визуально разворачивает порядок элементов. Порядок в HTML при этом сохраняется.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте display: flex.",
      "Для .container задайте flex-direction: row-reverse.",
      "Для .container задайте gap: 12px."
    ],
    "hint": "Задайте flex-direction: row-reverse. Не используйте разворот для исправления неправильной структуры HTML.",
    "solution": ".container {\n  display: flex;\n  flex-direction: row-reverse;\n  gap: 12px;\n}",
    "start": ".container {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "flex-direction",
        "row-reverse"
      ],
      [
        ".container",
        "row-gap",
        "12px"
      ],
      [
        ".container",
        "column-gap",
        "12px"
      ]
    ]
  },
  {
    "lesson": 5,
    "title": "Столбец снизу вверх",
    "desc": "Проверьте направление column-reverse на тех же элементах.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте display: flex.",
      "Для .container задайте flex-direction: column-reverse.",
      "Для .container задайте gap: 10px."
    ],
    "hint": "column-reverse меняет направление главной оси. Первый элемент визуально оказывается внизу.",
    "solution": ".container {\n  display: flex;\n  flex-direction: column-reverse;\n  gap: 10px;\n}",
    "start": ".container {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "flex-direction",
        "column-reverse"
      ],
      [
        ".container",
        "row-gap",
        "10px"
      ],
      [
        ".container",
        "column-gap",
        "10px"
      ]
    ]
  },
  {
    "lesson": 5,
    "title": "Вложенные контейнеры",
    "desc": "Расположите заголовок и блок кнопок в столбец, а сами кнопки — в строку.",
    "htmlKey": "<div class=\"toolbar\"><strong>Редактор</strong><div class=\"actions\"><button>Сохранить</button><button>Закрыть</button></div></div>",
    "requirements": [
      "Для .toolbar задайте display: flex.",
      "Для .toolbar задайте flex-direction: column.",
      "Для .toolbar задайте gap: 16px.",
      "Для .actions задайте display: flex.",
      "Для .actions задайте gap: 8px."
    ],
    "hint": "Каждый flex-контейнер управляет только своими прямыми потомками.",
    "solution": ".toolbar {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.actions {\n  display: flex;\n  gap: 8px;\n}",
    "start": ".toolbar {\n  /* Ваши стили */\n\n}\n.actions {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".toolbar",
        "display",
        "flex"
      ],
      [
        ".toolbar",
        "flex-direction",
        "column"
      ],
      [
        ".toolbar",
        "row-gap",
        "16px"
      ],
      [
        ".toolbar",
        "column-gap",
        "16px"
      ],
      [
        ".actions",
        "display",
        "flex"
      ],
      [
        ".actions",
        "row-gap",
        "8px"
      ],
      [
        ".actions",
        "column-gap",
        "8px"
      ]
    ]
  },
  {
    "lesson": 5,
    "title": "Карточка с действиями",
    "desc": "Сделайте карточку вертикальным flex-контейнером, а панель кнопок — горизонтальным.",
    "htmlKey": "<article class=\"profile\"><h3>Анна — разработчик</h3><p>Учу CSS и собираю проекты.</p><div class=\"actions\"><button>Профиль</button><button>Написать</button></div></article>",
    "requirements": [
      "Для .profile задайте display: flex.",
      "Для .profile задайте flex-direction: column.",
      "Для .profile задайте gap: 12px.",
      "Для .actions задайте display: flex.",
      "Для .actions задайте gap: 16px."
    ],
    "hint": "Здесь два родителя: .profile для содержимого и .actions для кнопок.",
    "solution": ".profile {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.actions {\n  display: flex;\n  gap: 16px;\n}",
    "start": ".profile {\n  /* Ваши стили */\n\n}\n.actions {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".profile",
        "display",
        "flex"
      ],
      [
        ".profile",
        "flex-direction",
        "column"
      ],
      [
        ".profile",
        "row-gap",
        "12px"
      ],
      [
        ".profile",
        "column-gap",
        "12px"
      ],
      [
        ".actions",
        "display",
        "flex"
      ],
      [
        ".actions",
        "row-gap",
        "16px"
      ],
      [
        ".actions",
        "column-gap",
        "16px"
      ]
    ]
  },
  {
    "lesson": 6,
    "title": "К правому краю",
    "desc": "При направлении row конец главной оси находится справа в этом документе.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте justify-content: flex-end."
    ],
    "hint": "Используйте justify-content: flex-end.",
    "solution": ".container { display: flex; min-height: 180px; gap: 12px; }\n\n.container {\n  justify-content: flex-end;\n}",
    "start": ".container { display: flex; min-height: 180px; gap: 12px; }\n\n.container {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "justify-content",
        "flex-end"
      ],
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "flex-direction",
        "row"
      ]
    ]
  },
  {
    "lesson": 6,
    "title": "Равномерное распределение",
    "desc": "Оставьте одинаковые промежутки между элементами и краями контейнера.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте justify-content: space-evenly."
    ],
    "hint": "У space-evenly все промежутки равны; у space-between у краёв нет добавленного пространства.",
    "solution": ".container { display: flex; min-height: 180px; gap: 12px; }\n\n.container {\n  justify-content: space-evenly;\n}",
    "start": ".container { display: flex; min-height: 180px; gap: 12px; }\n\n.container {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "justify-content",
        "space-evenly"
      ],
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "flex-direction",
        "row"
      ]
    ]
  },
  {
    "lesson": 6,
    "title": "К нижнему краю",
    "desc": "В строке поперечная ось вертикальна. Прижмите элементы к низу контейнера.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте align-items: flex-end."
    ],
    "hint": "Используйте align-items: flex-end, сохранив flex-контейнер.",
    "solution": ".container { display: flex; min-height: 180px; gap: 12px; }\n\n.container {\n  align-items: flex-end;\n}",
    "start": ".container { display: flex; min-height: 180px; gap: 12px; }\n\n.container {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "align-items",
        "flex-end"
      ],
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "flex-direction",
        "row"
      ]
    ]
  },
  {
    "lesson": 6,
    "title": "Верхний край вместо растяжения",
    "desc": "Уберите растяжение элементов по высоте и выровняйте их сверху.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте align-items: flex-start."
    ],
    "hint": "По умолчанию align-items использует растяжение. flex-start оставляет элементы у начала поперечной оси.",
    "solution": ".container { display: flex; min-height: 180px; gap: 12px; }\n\n.container {\n  align-items: flex-start;\n}",
    "start": ".container { display: flex; min-height: 180px; gap: 12px; }\n\n.container {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "align-items",
        "flex-start"
      ],
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "flex-direction",
        "row"
      ]
    ]
  },
  {
    "lesson": 6,
    "title": "Исключение для второго элемента",
    "desc": "Первый и третий элементы остаются сверху, второй выравнивается снизу.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте align-items: flex-start.",
      "Для .item:nth-child(2) задайте align-self: flex-end."
    ],
    "hint": "align-self переопределяет выравнивание одного элемента. :nth-child(2) выбирает второго ребёнка.",
    "solution": ".container { display: flex; min-height: 180px; gap: 12px; }\n\n.container {\n  align-items: flex-start;\n}\n\n.item:nth-child(2) {\n  align-self: flex-end;\n}",
    "start": ".container { display: flex; min-height: 180px; gap: 12px; }\n\n.container {\n  /* Ваши стили */\n\n}\n.item:nth-child(2) {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "align-items",
        "flex-start"
      ],
      [
        ".item:nth-child(2)",
        "align-self",
        "flex-end"
      ],
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "flex-direction",
        "row"
      ]
    ]
  },
  {
    "lesson": 6,
    "title": "Оси в столбце",
    "desc": "В столбце горизонталь — поперечная ось. Выровняйте элементы справа и по центру по вертикали.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте display: flex.",
      "Для .container задайте flex-direction: column.",
      "Для .container задайте min-height: 260px.",
      "Для .container задайте justify-content: center.",
      "Для .container задайте align-items: flex-end.",
      "Для .container задайте gap: 8px."
    ],
    "hint": "В column свойство justify-content работает по вертикали, align-items — по горизонтали.",
    "solution": ".container {\n  display: flex;\n  flex-direction: column;\n  min-height: 260px;\n  justify-content: center;\n  align-items: flex-end;\n  gap: 8px;\n}",
    "start": ".container {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "flex-direction",
        "column"
      ],
      [
        ".container",
        "min-height",
        "260px"
      ],
      [
        ".container",
        "justify-content",
        "center"
      ],
      [
        ".container",
        "align-items",
        "flex-end"
      ],
      [
        ".container",
        "row-gap",
        "8px"
      ],
      [
        ".container",
        "column-gap",
        "8px"
      ]
    ]
  },
  {
    "lesson": 7,
    "title": "Запрет переноса",
    "desc": "Сравните nowrap с wrap: оставьте все карточки в одной строке. Полоса может выходить за границы.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте display: flex.",
      "Для .container задайте flex-wrap: nowrap.",
      "Для .container задайте gap: 12px.",
      "Для .item задайте flex: 0 0 140px."
    ],
    "hint": "flex: 0 0 140px отключает рост и сжатие; nowrap запрещает перенос.",
    "solution": ".container {\n  display: flex;\n  flex-wrap: nowrap;\n  gap: 12px;\n}\n\n.item {\n  flex: 0 0 140px;\n}",
    "start": ".container {\n  /* Ваши стили */\n\n}\n.item {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "flex-wrap",
        "nowrap"
      ],
      [
        ".container",
        "row-gap",
        "12px"
      ],
      [
        ".container",
        "column-gap",
        "12px"
      ],
      [
        ".item",
        "flex-grow",
        "0"
      ],
      [
        ".item",
        "flex-shrink",
        "0"
      ],
      [
        ".item",
        "flex-basis",
        "140px"
      ]
    ]
  },
  {
    "lesson": 7,
    "title": "Разные промежутки",
    "desc": "Сделайте расстояние между строками больше, чем между колонками.",
    "htmlKey": "<div class=\"gallery\"><div class=\"tile\">Карточка 1</div><div class=\"tile\">Карточка 2</div><div class=\"tile\">Карточка 3</div><div class=\"tile\">Карточка 4</div><div class=\"tile\">Карточка 5</div><div class=\"tile\">Карточка 6</div></div>",
    "requirements": [
      "Для .gallery задайте display: flex.",
      "Для .gallery задайте flex-wrap: wrap.",
      "Для .gallery задайте row-gap: 24px.",
      "Для .gallery задайте column-gap: 12px.",
      "Для .tile задайте flex: 0 0 120px."
    ],
    "hint": "У gap с двумя значениями сначала идёт расстояние между строками. Можно использовать row-gap и column-gap отдельно.",
    "solution": ".gallery {\n  display: flex;\n  flex-wrap: wrap;\n  row-gap: 24px;\n  column-gap: 12px;\n}\n\n.tile {\n  flex: 0 0 120px;\n}",
    "start": ".gallery {\n  /* Ваши стили */\n\n}\n.tile {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".gallery",
        "display",
        "flex"
      ],
      [
        ".gallery",
        "flex-wrap",
        "wrap"
      ],
      [
        ".gallery",
        "row-gap",
        "24px"
      ],
      [
        ".gallery",
        "column-gap",
        "12px"
      ],
      [
        ".tile",
        "flex-basis",
        "120px"
      ],
      [
        ".tile",
        "flex-shrink",
        "0"
      ],
      [
        ".tile",
        "flex-grow",
        "0"
      ]
    ]
  },
  {
    "lesson": 7,
    "title": "Равные гибкие колонки",
    "desc": "Пусть три элемента делят доступную ширину поровну.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте display: flex.",
      "Для .container задайте gap: 12px.",
      "Для .item задайте flex: 1 1 0px."
    ],
    "hint": "Нулевой flex-basis даёт всем одинаковый стартовый размер, flex-grow: 1 делит свободное место поровну.",
    "solution": ".container {\n  display: flex;\n  gap: 12px;\n}\n\n.item {\n  flex: 1 1 0px;\n}",
    "start": ".container {\n  /* Ваши стили */\n\n}\n.item {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "row-gap",
        "12px"
      ],
      [
        ".container",
        "column-gap",
        "12px"
      ],
      [
        ".item",
        "flex-grow",
        "1"
      ],
      [
        ".item",
        "flex-shrink",
        "1"
      ],
      [
        ".item",
        "flex-basis",
        "0px"
      ]
    ]
  },
  {
    "lesson": 7,
    "title": "Карточка с двойным ростом",
    "desc": "Пусть средняя колонка получает в два раза большую долю свободного места.",
    "htmlKey": "boxes",
    "requirements": [
      "Для .container задайте display: flex.",
      "Для .container задайте gap: 12px.",
      "Для .item задайте flex: 1 1 0px.",
      "Для .item:nth-child(2) задайте flex-grow: 2."
    ],
    "hint": "Задайте всем flex: 1 1 0px, затем переопределите flex-grow только для второго элемента.",
    "solution": ".container {\n  display: flex;\n  gap: 12px;\n}\n\n.item {\n  flex: 1 1 0px;\n}\n\n.item:nth-child(2) {\n  flex-grow: 2;\n}",
    "start": ".container {\n  /* Ваши стили */\n\n}\n.item {\n  /* Ваши стили */\n\n}\n.item:nth-child(2) {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".container",
        "display",
        "flex"
      ],
      [
        ".container",
        "row-gap",
        "12px"
      ],
      [
        ".container",
        "column-gap",
        "12px"
      ],
      [
        ".item:nth-child(2)",
        "flex-grow",
        "2"
      ],
      [
        ".item:first-child",
        "flex-grow",
        "1"
      ],
      [
        ".item:last-child",
        "flex-grow",
        "1"
      ],
      [
        ".item",
        "flex-basis",
        "0px"
      ],
      [
        ".item",
        "flex-shrink",
        "1"
      ]
    ]
  },
  {
    "lesson": 7,
    "title": "Фиксированное меню и гибкий контент",
    "desc": "Боковая панель не растёт и не сжимается, а основная область занимает остаток ширины.",
    "htmlKey": "<div class=\"layout\"><aside class=\"menu\">Меню</aside><main class=\"content\">Содержимое страницы</main></div>",
    "requirements": [
      "Для .layout задайте display: flex.",
      "Для .layout задайте gap: 16px.",
      "Для .menu задайте flex: 0 0 100px.",
      "Для .content задайте flex: 1 1 0px."
    ],
    "hint": "У меню flex: 0 0 100px, у содержимого flex: 1 1 0px. Все свойства flex относятся к детям.",
    "solution": ".layout {\n  display: flex;\n  gap: 16px;\n}\n\n.menu {\n  flex: 0 0 100px;\n}\n\n.content {\n  flex: 1 1 0px;\n}",
    "start": ".layout {\n  /* Ваши стили */\n\n}\n.menu {\n  /* Ваши стили */\n\n}\n.content {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".layout",
        "display",
        "flex"
      ],
      [
        ".layout",
        "row-gap",
        "16px"
      ],
      [
        ".layout",
        "column-gap",
        "16px"
      ],
      [
        ".menu",
        "flex-grow",
        "0"
      ],
      [
        ".menu",
        "flex-shrink",
        "0"
      ],
      [
        ".menu",
        "flex-basis",
        "100px"
      ],
      [
        ".content",
        "flex-grow",
        "1"
      ],
      [
        ".content",
        "flex-shrink",
        "1"
      ],
      [
        ".content",
        "flex-basis",
        "0px"
      ]
    ]
  },
  {
    "lesson": 7,
    "title": "Финальный проект: каталог услуг",
    "desc": "Соберите сетку гибких карточек: перенос, промежутки, базовый размер и оформление.",
    "htmlKey": "<div class=\"services\"><article class=\"service\"><h3>Дизайн</h3><p>От идеи до результата</p><button>Подробнее</button></article><article class=\"service\"><h3>Вёрстка</h3><p>От идеи до результата</p><button>Подробнее</button></article><article class=\"service\"><h3>Поддержка</h3><p>От идеи до результата</p><button>Подробнее</button></article><article class=\"service\"><h3>Разработка</h3><p>От идеи до результата</p><button>Подробнее</button></article></div>",
    "requirements": [
      "Для .services задайте display: flex.",
      "Для .services задайте flex-wrap: wrap.",
      "Для .services задайте gap: 16px.",
      "Для .service задайте flex: 1 1 180px.",
      "Для .service задайте padding: 20px.",
      "Для .service задайте border-radius: 12px.",
      "Для .service задайте background-color: #f1eafa."
    ],
    "hint": "Контейнер отвечает за перенос и gap; карточка — за flex, отступы и оформление.",
    "solution": ".services {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n\n.service {\n  flex: 1 1 180px;\n  padding: 20px;\n  border-radius: 12px;\n  background-color: #f1eafa;\n}",
    "start": ".services {\n  /* Ваши стили */\n\n}\n.service {\n  /* Ваши стили */\n\n}",
    "rules": [
      [
        ".services",
        "display",
        "flex"
      ],
      [
        ".services",
        "flex-wrap",
        "wrap"
      ],
      [
        ".services",
        "row-gap",
        "16px"
      ],
      [
        ".services",
        "column-gap",
        "16px"
      ],
      [
        ".service",
        "padding-top",
        "20px"
      ],
      [
        ".service",
        "padding-right",
        "20px"
      ],
      [
        ".service",
        "padding-bottom",
        "20px"
      ],
      [
        ".service",
        "padding-left",
        "20px"
      ],
      [
        ".service",
        "border-top-left-radius",
        "12px"
      ],
      [
        ".service",
        "border-top-right-radius",
        "12px"
      ],
      [
        ".service",
        "border-bottom-right-radius",
        "12px"
      ],
      [
        ".service",
        "border-bottom-left-radius",
        "12px"
      ],
      [
        ".service",
        "background-color",
        "rgb(241, 234, 250)"
      ],
      [
        ".service",
        "flex-grow",
        "1"
      ],
      [
        ".service",
        "flex-shrink",
        "1"
      ],
      [
        ".service",
        "flex-basis",
        "180px"
      ]
    ]
  }
];
for (const entry of extraExercises) {
  const {lesson, htmlKey, rules, ...task} = entry;
  task.html = htmlKey === 'card' ? card : htmlKey === 'boxes' ? boxes : htmlKey;
  task.check = d => rules.every(([selector, property, expected]) => {
    const elements = [...d.querySelectorAll(selector)];
    return elements.length > 0 && elements.every(el => {
      const actual = d.defaultView.getComputedStyle(el).getPropertyValue(property);
      if (/^-?[\d.]+px$/.test(expected) && /^-?[\d.]+px$/.test(actual)) {
        return Math.abs(parseFloat(expected) - parseFloat(actual)) < 0.05;
      }
      return actual === expected;
    });
  });
  const id = tasks.push(task) - 1;
  lessons[lesson].tasks.push(id);
}

const taskBriefs = [
  {
    "id": 0,
    "desc": "Сделайте заголовок главным акцентом карточки.",
    "requirements": [
      "Цвет текста — #7355d8.",
      "Размер шрифта — 28px."
    ]
  },
  {
    "id": 1,
    "desc": "Выделите метку над заголовком, не меняя остальной текст.",
    "requirements": [
      "Цвет метки — #7355d8.",
      "Насыщенность шрифта — 700 (полужирный)."
    ]
  },
  {
    "id": 2,
    "desc": "Оформите кнопку в цветах курса.",
    "requirements": [
      "Фон — #7355d8, текст — белый.",
      "Радиус скругления углов — 8px."
    ]
  },
  {
    "id": 3,
    "desc": "Сделайте абзац удобным для чтения.",
    "requirements": [
      "Размер шрифта — 16px.",
      "Высота строки в полтора раза больше размера шрифта (24px)."
    ]
  },
  {
    "id": 4,
    "desc": "Отделите содержимое карточки от её краёв.",
    "requirements": [
      "Внутренние отступы со всех сторон — 24px.",
      "Сплошная рамка толщиной 1px и цветом #ddd.",
      "Указанные размеры должны включать отступы и рамку."
    ]
  },
  {
    "id": 5,
    "desc": "Увеличьте область нажатия кнопки и отделите её от текста.",
    "requirements": [
      "Внутри: по 12px сверху и снизу, по 24px слева и справа.",
      "Внешний отступ сверху — 16px."
    ]
  },
  {
    "id": 6,
    "desc": "Расположите пронумерованные элементы в одну гибкую строку.",
    "requirements": [
      "Используйте Flexbox.",
      "Расстояние между элементами — 16px.",
      "Порядок — слева направо."
    ]
  },
  {
    "id": 7,
    "desc": "Превратите ту же группу в вертикальный список.",
    "requirements": [
      "Сохраните гибкую раскладку.",
      "Порядок — сверху вниз.",
      "Расстояние между элементами — 12px."
    ]
  },
  {
    "id": 8,
    "desc": "Поместите элемент точно в середину области.",
    "requirements": [
      "Используйте Flexbox и минимальную высоту области 180px.",
      "Расположите элемент по центру по горизонтали.",
      "Расположите элемент по центру по вертикали."
    ]
  },
  {
    "id": 9,
    "desc": "Соберите шапку: логотип слева, меню справа.",
    "requirements": [
      "Используйте Flexbox.",
      "Разместите логотип и меню у противоположных краёв.",
      "Выровняйте их по вертикальному центру."
    ]
  },
  {
    "id": 10,
    "desc": "Соберите галерею, которая подстраивается под ширину окна.",
    "requirements": [
      "Используйте Flexbox.",
      "При нехватке места карточки переходят на следующую строку.",
      "Промежутки между строками и колонками — 12px."
    ]
  },
  {
    "id": 11,
    "desc": "Соберите адаптивный каталог и проверьте его при разной ширине окна.",
    "requirements": [
      "Гибкая раскладка с переносом, промежутки — 16px.",
      "Карточки: начальная ширина 180px, рост и сжатие разрешены с долей 1.",
      "Внутренние отступы карточек — 20px, радиус углов — 12px."
    ]
  },
  {
    "id": 12,
    "requirements": [
      "Абзац: цвет текста — #4056a1."
    ],
    "desc": "Измените цвет текста абзаца."
  },
  {
    "id": 13,
    "requirements": [
      "Карточка: цвет фона — #f1eafa."
    ],
    "desc": "Добавьте карточке светлый фон."
  },
  {
    "id": 14,
    "requirements": [
      "Кнопка: цвет текста — белый.",
      "Кнопка: цвет фона — #4056a1."
    ],
    "desc": "Объедините оформление текста и фона кнопки."
  },
  {
    "id": 15,
    "requirements": [
      "Заголовок: размер шрифта — 32px."
    ],
    "desc": "Исправьте размер заголовка."
  },
  {
    "id": 16,
    "requirements": [
      "Заголовок: цвет текста — #7355d8.",
      "Абзац: цвет текста — #4056a1."
    ],
    "desc": "Заголовок и абзац должны отличаться по цвету."
  },
  {
    "id": 17,
    "requirements": [
      "Заголовок: цвет текста — #7355d8.",
      "Заголовок: размер шрифта — 30px."
    ],
    "desc": "Исправьте ошибки в готовом правиле."
  },
  {
    "id": 18,
    "requirements": [
      "Карточка: цвет фона — #f1eafa.",
      "Заголовок: размер шрифта — 26px.",
      "Заголовок: цвет текста — #7355d8.",
      "Абзац: размер шрифта — 16px."
    ],
    "desc": "Соберите небольшую композицию из фона и текста."
  },
  {
    "id": 19,
    "requirements": [
      "Цвет текста всех трёх абзацев — #4056a1."
    ],
    "desc": "Оформите все абзацы одинаково."
  },
  {
    "id": 20,
    "requirements": [
      "Заголовок новостей: цвет текста — #7355d8.",
      "Заголовок новостей: размер шрифта — 30px."
    ],
    "desc": "Выделите заголовок новостей."
  },
  {
    "id": 21,
    "requirements": [
      "Цвет абзацев в разделе новостей — #7355d8.",
      "Абзац в соседнем разделе сохраняет исходный цвет."
    ],
    "desc": "Измените текст только в разделе новостей."
  },
  {
    "id": 22,
    "requirements": [
      "Заголовок и вводный абзац: цвет текста — #4056a1.",
      "Обычный абзац должен сохранить исходный цвет."
    ],
    "desc": "Оформите одинаково заголовок и вводный абзац."
  },
  {
    "id": 23,
    "requirements": [
      "Итоговый цвет метки — #237450.",
      "Измените последнее правило, сохранив первое."
    ],
    "desc": "Измените последнее правило: метка должна стать зелёной."
  },
  {
    "id": 24,
    "requirements": [
      "Вводный абзац: цвет текста — #7355d8.",
      "Обычные абзацы остаются синими (#4056a1)."
    ],
    "desc": "Вводный абзац должен отличаться от остальных."
  },
  {
    "id": 25,
    "requirements": [
      "Заголовок новостей: размер шрифта — 28px.",
      "Вводный абзац: насыщенность шрифта — 700 (полужирный).",
      "Ссылка в новостях: цвет текста — #7355d8."
    ],
    "desc": "Оформите заголовок, вводный абзац и ссылку в разделе новостей."
  },
  {
    "id": 26,
    "requirements": [
      "Карточка: сплошная рамка толщиной 2px, цвет #7355d8."
    ],
    "desc": "Добавьте карточке тонкую рамку."
  },
  {
    "id": 27,
    "requirements": [
      "Карточка: цвет фона — #f1eafa.",
      "Карточка: радиус скругления углов — 16px."
    ],
    "desc": "Сделайте карточку светлой, с мягкими углами."
  },
  {
    "id": 28,
    "requirements": [
      "Метка: цвет текста — rgb(35, 116, 80)."
    ],
    "desc": "Задайте метке зелёный цвет."
  },
  {
    "id": 29,
    "requirements": [
      "Кнопка: цвет фона — белый.",
      "Кнопка: цвет текста — #7355d8.",
      "Кнопка: сплошная рамка толщиной 2px, цвет #7355d8."
    ],
    "desc": "Сделайте контурную кнопку."
  },
  {
    "id": 30,
    "requirements": [
      "Метка: цвет фона — #e6daf5.",
      "Метка: радиус скругления углов — 999px.",
      "Метка: цвет текста — #7355d8."
    ],
    "desc": "Превратите метку в небольшую капсулу."
  },
  {
    "id": 31,
    "requirements": [
      "Карточка: тень: без смещения вправо, на 4px вниз, размытие 12px, чёрный цвет с непрозрачностью 15%."
    ],
    "desc": "Добавьте карточке мягкую тень."
  },
  {
    "id": 32,
    "requirements": [
      "Карточка: цвет фона — #f1eafa.",
      "Карточка: радиус скругления углов — 12px.",
      "Кнопка: цвет фона — #237450.",
      "Кнопка: цвет текста — белый.",
      "Кнопка: радиус скругления углов — 8px."
    ],
    "desc": "Оформите карточку и кнопку в согласованной палитре."
  },
  {
    "id": 33,
    "requirements": [
      "Заголовок: размер шрифта — 32px.",
      "Заголовок: насыщенность шрифта — 700 (полужирный)."
    ],
    "desc": "Выделите заголовок размером и насыщенностью."
  },
  {
    "id": 34,
    "requirements": [
      "Абзац: шрифт без засечек из системного семейства.",
      "Абзац: размер шрифта — 18px."
    ],
    "desc": "Сделайте текст крупнее и используйте шрифт без засечек."
  },
  {
    "id": 35,
    "requirements": [
      "Заголовок: текст выровнен по центру.",
      "Абзац: текст выровнен по центру."
    ],
    "desc": "Выровняйте заголовок и абзац по центру."
  },
  {
    "id": 36,
    "requirements": [
      "Метка: все буквы метки отображаются строчными.",
      "Метка: расстояние между буквами — 2px."
    ],
    "desc": "Измените регистр метки и расстояние между буквами."
  },
  {
    "id": 37,
    "requirements": [
      "Заголовок: размер шрифта — 1.5rem."
    ],
    "desc": "Получите заголовок размером 24px через относительные единицы. Корневой размер — 16px."
  },
  {
    "id": 38,
    "requirements": [
      "Абзац: размер шрифта — 18px.",
      "Абзац: высота строки в 1.8 раза больше размера шрифта."
    ],
    "desc": "Добавьте воздуха между строками абзаца."
  },
  {
    "id": 39,
    "requirements": [
      "Заголовок: размер шрифта — 28px.",
      "Заголовок: насыщенность шрифта — 700 (полужирный).",
      "Абзац: размер шрифта — 16px.",
      "Абзац: высота строки в 1.5 раза больше размера шрифта.",
      "Метка: размер шрифта — 12px.",
      "Метка: расстояние между буквами — 1px."
    ],
    "desc": "Создайте иерархию: крупный заголовок, читаемый абзац и небольшая метка."
  },
  {
    "id": 40,
    "requirements": [
      "Абзац: внешний отступ сверху — 20px.",
      "Абзац: внешний отступ снизу — 24px."
    ],
    "desc": "Отделите абзац от соседних элементов."
  },
  {
    "id": 41,
    "requirements": [
      "Внутренние отступы: сверху 10px, справа 20px, снизу 30px, слева 40px."
    ],
    "desc": "Сделайте внутренние отступы с каждой стороны разными."
  },
  {
    "id": 42,
    "requirements": [
      "Карточка: ширина — 240px.",
      "Карточка: внутренние отступы — 20px.",
      "Карточка: указанная ширина должна включать внутренние отступы и рамку."
    ],
    "desc": "Получите предсказуемую ширину карточки с учётом отступов."
  },
  {
    "id": 43,
    "requirements": [
      "Метка: элемент начинается с новой строки и занимает доступную ширину.",
      "Метка: внешний отступ снизу — 16px."
    ],
    "desc": "Пусть метка занимает собственную строку."
  },
  {
    "id": 44,
    "requirements": [
      "Карточка: ширина — 240px.",
      "Карточка: минимальная высота — 180px.",
      "Карточка: внутренние отступы — 16px."
    ],
    "desc": "Задайте карточке ширину, минимальную высоту и внутреннее пространство."
  },
  {
    "id": 45,
    "requirements": [
      "Карточка: ширина — 260px.",
      "Карточка: указанная ширина должна включать внутренние отступы и рамку.",
      "Карточка: внутренние отступы — 24px.",
      "Карточка: внешний отступ сверху — 12px.",
      "Карточка: сплошная рамка толщиной 1px, цвет #ddd.",
      "Карточка: радиус скругления углов — 12px."
    ],
    "desc": "Соберите аккуратную карточку профиля."
  },
  {
    "id": 46,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 8px."
    ],
    "desc": "Соберите компактную горизонтальную группу."
  },
  {
    "id": 47,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: элементы идут сверху вниз в столбец.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 20px."
    ],
    "desc": "Расположите элементы вертикально с увеличенным расстоянием."
  },
  {
    "id": 48,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: элементы идут в обратном порядке справа налево.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 12px."
    ],
    "desc": "Визуально разверните порядок элементов в строке."
  },
  {
    "id": 49,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: элементы идут в обратном порядке снизу вверх.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 10px."
    ],
    "desc": "Визуально разверните порядок элементов в столбце."
  },
  {
    "id": 50,
    "requirements": [
      "Панель редактора: используйте гибкую раскладку Flexbox.",
      "Панель редактора: элементы идут сверху вниз в столбец.",
      "Панель редактора: расстояние между соседними элементами — 16px.",
      "Группа кнопок: используйте гибкую раскладку Flexbox.",
      "Группа кнопок: расстояние между соседними элементами — 8px."
    ],
    "desc": "Заголовок находится над кнопками, сами кнопки стоят рядом."
  },
  {
    "id": 51,
    "requirements": [
      "Карточка профиля: используйте гибкую раскладку Flexbox.",
      "Карточка профиля: элементы идут сверху вниз в столбец.",
      "Карточка профиля: расстояние между соседними элементами — 12px.",
      "Группа кнопок: используйте гибкую раскладку Flexbox.",
      "Группа кнопок: расстояние между соседними элементами — 16px."
    ],
    "desc": "Содержимое профиля идёт вертикально, кнопки действий — горизонтально."
  },
  {
    "id": 52,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 12px.",
      "Область с пронумерованными элементами: группа прижата к концу главной оси."
    ],
    "desc": "Прижмите всю группу к правому краю области."
  },
  {
    "id": 53,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 12px.",
      "Область с пронумерованными элементами: промежутки между элементами и у краёв одинаковые."
    ],
    "desc": "Распределите свободное место одинаково между элементами и у краёв."
  },
  {
    "id": 54,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 12px.",
      "Область с пронумерованными элементами: элементы прижаты к концу поперечной оси."
    ],
    "desc": "Прижмите элементы к нижнему краю области."
  },
  {
    "id": 55,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 12px.",
      "Область с пронумерованными элементами: элементы прижаты к началу поперечной оси и не растягиваются."
    ],
    "desc": "Уберите растяжение по высоте и выровняйте элементы сверху."
  },
  {
    "id": 56,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 12px.",
      "Область с пронумерованными элементами: элементы прижаты к началу поперечной оси и не растягиваются.",
      "Второй элемент: только этот элемент прижат к концу поперечной оси."
    ],
    "desc": "Первый и третий элементы остаются сверху, второй — снизу."
  },
  {
    "id": 57,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: элементы идут сверху вниз в столбец.",
      "Область с пронумерованными элементами: минимальная высота — 260px.",
      "Область с пронумерованными элементами: группа расположена по центру главной оси.",
      "Область с пронумерованными элементами: элементы прижаты к концу поперечной оси.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 8px."
    ],
    "desc": "Соберите столбец, выровненный справа и расположенный по центру по вертикали."
  },
  {
    "id": 58,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: все элементы остаются в одной строке, даже если не помещаются.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 12px.",
      "Каждый элемент: начальный размер вдоль главной оси — 140px; запретите рост; запретите сжатие."
    ],
    "desc": "Сохраните все элементы в одной строке, даже если они не помещаются."
  },
  {
    "id": 59,
    "requirements": [
      "Галерея: используйте гибкую раскладку Flexbox.",
      "Галерея: при нехватке ширины карточки переходят на следующую строку.",
      "Галерея: расстояние между строками — 24px.",
      "Галерея: расстояние между колонками — 12px.",
      "Каждая карточка: начальный размер вдоль главной оси — 120px; запретите рост; запретите сжатие."
    ],
    "desc": "Между строками галереи должно быть больше места, чем между колонками."
  },
  {
    "id": 60,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 12px.",
      "Каждый элемент: начальный размер вдоль главной оси — 0px; разрешите рост с долей 1; разрешите сжатие."
    ],
    "desc": "Пусть три колонки делят свободное место поровну."
  },
  {
    "id": 61,
    "requirements": [
      "Область с пронумерованными элементами: используйте гибкую раскладку Flexbox.",
      "Область с пронумерованными элементами: расстояние между соседними элементами — 12px.",
      "Каждый элемент: начальный размер вдоль главной оси — 0px; разрешите рост с долей 1; разрешите сжатие.",
      "Второй элемент: доля свободного пространства при росте — 2; у остальных — 1."
    ],
    "desc": "Пусть средняя колонка получает двойную долю свободного места."
  },
  {
    "id": 62,
    "requirements": [
      "Макет страницы: используйте гибкую раскладку Flexbox.",
      "Макет страницы: расстояние между соседними элементами — 16px.",
      "Боковая панель: начальный размер вдоль главной оси — 100px; запретите рост; запретите сжатие.",
      "Основная область: начальный размер вдоль главной оси — 0px; разрешите рост с долей 1; разрешите сжатие."
    ],
    "desc": "Сделайте боковую панель фиксированной ширины, а основную область — гибкой."
  },
  {
    "id": 63,
    "requirements": [
      "Каталог услуг: используйте гибкую раскладку Flexbox.",
      "Каталог услуг: при нехватке ширины карточки переходят на следующую строку.",
      "Каталог услуг: расстояние между соседними элементами — 16px.",
      "Каждая карточка услуги: начальный размер вдоль главной оси — 180px; разрешите рост с долей 1; разрешите сжатие.",
      "Каждая карточка услуги: внутренние отступы — 20px.",
      "Каждая карточка услуги: радиус скругления углов — 12px.",
      "Каждая карточка услуги: цвет фона — #f1eafa."
    ],
    "desc": "Соберите каталог услуг с гибкими карточками и переносом строк."
  }
];
for (const brief of taskBriefs) {
  Object.assign(tasks[brief.id], {desc: brief.desc, requirements: brief.requirements});
}
for (const task of tasks) {
  task.start = task.start.replace(/[^{}]+\{\s*\/\*[\s\S]*?\*\/\s*\}/g, '').trim() || '/* Напишите своё решение. HTML доступен в соседней вкладке. */';
}

tasks[23].start = '.tag { color: #7355d8; }\n\n.tag { color: #7355d8; }';
const totalTasks = tasks.length;

let saved={};try{saved=JSON.parse(localStorage.getItem('css-practice-v1')||'{}')||{}}catch(e){};const done=new Set((saved.done||[]).filter(n=>Number.isInteger(n)&&n>=0&&n<tasks.length));let drafts=saved.drafts||{};let lessonIndex=0,taskIndex=0,showingSolution=false;
function save(){try{localStorage.setItem('css-practice-v1',JSON.stringify({done:[...done],drafts}))}catch(e){}}
function style(d,s){return d.defaultView.getComputedStyle(d.querySelector(s))}
function navigation(){let out='';lessons.forEach((l,i)=>{if(i===0)out+='<div class="nav-group">НАЧИНАЕМ С ОСНОВ</div>';if(i===5)out+='<div class="nav-group">РАСПОЛАГАЕМ ЭЛЕМЕНТЫ</div>';out+='<button class="nav-lesson '+(i===lessonIndex?'active ':'')+(l.tasks.every(x=>done.has(x))?'done':'')+'" data-lesson="'+i+'" '+(i===lessonIndex?'aria-current="step"':'')+'><span class="nav-num">'+String(i+1).padStart(2,'0')+'</span>'+l.title+' <small class="chapter-count">'+l.tasks.filter(x=>done.has(x)).length+'/'+l.tasks.length+'</small></button>'});$('#navigation').innerHTML=out;$('#progress-text').textContent=done.size+' из '+totalTasks;$('#progress-bar').style.width=(done.size/totalTasks*100)+'%';const link=document.createElement('a');link.href='#final-project';link.className='nav-project';link.textContent='✦ Итоговый проект';$('#navigation').append(link)}
function renderLesson(scroll=false){const l=lessons[lessonIndex];navigation();$('#lesson-eyebrow').textContent='УРОК '+String(lessonIndex+1).padStart(2,'0')+' / 08';$('#lesson-title').textContent=l.title;$('#lesson-time').textContent='◷ Теория '+l.time+' · 8 заданий';$('#theory').innerHTML=l.intro;$('#takeaway').textContent=l.note;$('#example-area').innerHTML='<h3 class="example-heading">Посмотрим на примере</h3><div class="example-grid"><pre class="example-code">'+esc(l.example)+'</pre><div class="example-result">'+l.result+'</div></div>';$('#task-tabs').innerHTML=l.tasks.map((n,i)=>'<button class="task-tab" data-task="'+n+'">Задание '+(i+1)+(done.has(n)?' ✓':'')+'</button>').join('');taskIndex=l.tasks[0];renderTask();$('#prev').disabled=lessonIndex===0;$('#next').textContent=lessonIndex===7?'Перейти к проекту':'Следующий урок +';if(scroll)$('#lesson').scrollIntoView({behavior:'smooth'})}
const base='*{box-sizing:border-box}body{margin:0;padding:24px;font:14px/1.5 Arial,sans-serif;color:#3d354b;background:#fff}h2{font-size:21px;margin:10px 0}h3{margin:8px 0}p{color:#8a7c9a;font-size:13px;margin:8px 0}.tag{font-size:10px;letter-spacing:1px;color:#a292b6}button{font:12px Arial;padding:8px 14px;color:#746186;background:#f0eaf8;border:0;cursor:pointer}.container{background:#f8f5fc;border:1px dashed #d8c9e9;padding:12px}.item{background:#d9c7ef;color:#735292;padding:16px 20px;border-radius:6px;min-width:54px}.item:nth-child(2){background:#e6daf5}.item:nth-child(3){background:#eee6f9}.site-header{background:#f4eefb;border-radius:8px}.links a{color:#80639c;font-size:12px;text-decoration:none}.tile{background:#e9def7;padding:20px 12px;border-radius:7px;color:#806199;font-size:12px}.product{background:#f1eafa;min-width:0}.product p{font-size:12px}';
function renderTask(){showingSolution=false;const t=tasks[taskIndex];$('#task-number').textContent='Задание '+(lessons[lessonIndex].tasks.indexOf(taskIndex)+1)+' из '+lessons[lessonIndex].tasks.length+' · Раздел '+(lessonIndex+1)+' из '+lessons.length;$('#task-title').textContent=t.title;$('#task-description').textContent=t.desc;$('#requirements').innerHTML=t.requirements.map(x=>'<li>'+esc(x)+'</li>').join('');$('#hint-box').hidden=true;$('#solution').textContent='Показать решение';$('#css-editor').value=drafts[taskIndex]??t.start;$('#html-view').textContent=t.html.replaceAll('><','>\n<');$('#feedback').className=done.has(taskIndex)?'success':'';$('#feedback').textContent=done.has(taskIndex)?'✓ Это задание уже выполнено. Можно повторить.':'Измените CSS и проверьте результат.';document.querySelectorAll('[data-task]').forEach(b=>b.classList.toggle('active',Number(b.dataset.task)===taskIndex));$('#next-task').disabled=lessons[lessonIndex].tasks.indexOf(taskIndex)===lessons[lessonIndex].tasks.length-1;editorPanel('css');updatePreview()}
let previewVersion=0,loadedVersion=0;
function updatePreview(){const css=$('#css-editor').value;$('#line-numbers').textContent=Array.from({length:css.split('\n').length},(_,i)=>i+1).join('\n');const frame=$('#preview');let version=++previewVersion;loadedVersion=0;frame.onload=()=>{loadedVersion=version};frame.srcdoc='<!DOCTYPE html><html lang="ru"><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:;"><style>'+base+'\n'+css.replace(/<\/style/gi,'<\\/style')+'</style><body>'+tasks[taskIndex].html+'</body></html>'}
function editorPanel(panel){const isCss=panel==='css';$('#css-editor').hidden=!isCss;$('#line-numbers').hidden=!isCss;$('#html-view').hidden=isCss;document.querySelectorAll('[data-panel]').forEach(b=>b.classList.toggle('active',b.dataset.panel===panel))}
$('#navigation').addEventListener('click',e=>{let b=e.target.closest('[data-lesson]');if(b){lessonIndex=Number(b.dataset.lesson);renderLesson(true)}});$('#task-tabs').addEventListener('click',e=>{let b=e.target.closest('[data-task]');if(b){taskIndex=Number(b.dataset.task);renderTask()}});document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>editorPanel(b.dataset.panel));$('#css-editor').addEventListener('input',()=>{drafts[taskIndex]=$('#css-editor').value;save();updatePreview();$('#feedback').className='';$('#feedback').textContent='Код изменён. Проверьте новое решение.'});$('#css-editor').addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();const x=e.target,a=x.selectionStart,b=x.selectionEnd;x.setRangeText('  ',a,b,'end');x.dispatchEvent(new Event('input'))}});$('#reset').onclick=()=>{delete drafts[taskIndex];save();renderTask()};$('#hint').onclick=()=>{let box=$('#hint-box');box.textContent=tasks[taskIndex].hint;box.hidden=!box.hidden};$('#solution').onclick=()=>{showingSolution=!showingSolution;const box=$('#hint-box');box.hidden=!showingSolution;box.innerHTML=showingSolution?'<strong>Вариант решения</strong><pre style="white-space:pre-wrap;font-family:var(--mono);margin-bottom:0">'+esc(tasks[taskIndex].solution)+'</pre>':'';$('#solution').textContent=showingSolution?'Скрыть решение':'Показать решение'};$('#check').onclick=()=>{const f=$('#feedback');if(loadedVersion!==previewVersion){f.textContent='Результат обновляется. Нажмите проверку ещё раз.';return}let ok=false;try{ok=tasks[taskIndex].check($('#preview').contentDocument)}catch(e){}f.className=ok?'success':'error';if(ok){done.add(taskIndex);save();navigation();document.querySelector('[data-task="'+taskIndex+'"]').textContent='Задание '+(lessons[lessonIndex].tasks.indexOf(taskIndex)+1)+' ✓';f.textContent=done.size===totalTasks?'✓ Все '+totalTasks+' задания выполнены! Теперь создайте свой сайт в итоговом проекте ниже.':'✓ Отлично! Все условия выполнены. Переходите дальше.'}else f.textContent='Пока не всё готово. Проверьте каждый пункт задания или откройте подсказку.'};$('#start').onclick=()=>$('#lesson').scrollIntoView({behavior:'smooth'});$('#prev').onclick=()=>{if(lessonIndex>0){lessonIndex--;renderLesson(true)}};$('#next').onclick=()=>{if(lessonIndex===lessons.length-1){$('#final-project').scrollIntoView({behavior:'smooth'});return}lessonIndex++;renderLesson(true)};$('#help-open').onclick=()=>$('#help-dialog').showModal();document.querySelectorAll('.dialog-close').forEach(b=>b.onclick=()=>$('#help-dialog').close());$('#help-dialog').addEventListener('click',e=>{if(e.target===$('#help-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
$('#cheatsheet').onclick=()=>{const content='ШПАРГАЛКА CSS\nОт основ до Flexbox\n\n'+lessons.map(l=>l.title.toUpperCase()+'\n'+l.example+'\n\nЗапомните: '+l.note).join('\n\n------------------------------\n\n')+'\n\nБЛОЧНАЯ МОДЕЛЬ\ncontent → padding → border → margin\n\nОСИ FLEXBOX\njustify-content — главная ось\nalign-items — поперечная ось\nflex-direction: row — главная ось горизонтальная\nflex-direction: column — главная ось вертикальная\n\nСВОЙСТВА КОНТЕЙНЕРА\ndisplay, flex-direction, flex-wrap, gap, justify-content, align-items\n\nСВОЙСТВА ЭЛЕМЕНТА\nflex-grow, flex-shrink, flex-basis, align-self\n';const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+content],{type:'text/plain;charset=utf-8'}));a.download='CSS_Flexbox_S hpargalka.txt'.replace('S h','Sh');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('#next-task').onclick=()=>{const ids=lessons[lessonIndex].tasks;const index=ids.indexOf(taskIndex);if(index<ids.length-1){taskIndex=ids[index+1];renderTask();$('.task-description').scrollIntoView({behavior:'smooth',block:'start'})}};
renderLesson();

let projectDone = [];
try { const parsed = JSON.parse(localStorage.getItem('css-project-v1') || '[]'); if (Array.isArray(parsed)) projectDone = parsed.filter(n => Number.isInteger(n) && n >= 0 && n < 9); } catch(e) {}
const projectSet = new Set(projectDone);
function updateProjectProgress() { $('#project-progress').textContent = 'Этапы: ' + projectSet.size + ' из 9'; }
document.querySelectorAll('[data-project-step]').forEach(input => {
  const id = Number(input.dataset.projectStep);
  input.checked = projectSet.has(id);
  input.addEventListener('change', () => {
    input.checked ? projectSet.add(id) : projectSet.delete(id);
    try { localStorage.setItem('css-project-v1', JSON.stringify([...projectSet])); } catch(e) {}
    updateProjectProgress();
  });
});
updateProjectProgress();
