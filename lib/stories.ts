import type { Entry, Level } from "./content";

export const places = [
  {
    en: "London Café",
    ru: "Лондонская кофейня",
    district: "Soho",
    name: "Mia",
    color: "#ffc985",
  },
  {
    en: "Airport Check-in",
    ru: "Аэропорт Хитроу",
    district: "Heathrow",
    name: "Ava",
    color: "#a9deff",
  },
  {
    en: "Tech Hub",
    ru: "Офис стартапа",
    district: "Shoreditch",
    name: "Zoe",
    color: "#aeedd4",
  },
  {
    en: "Art Gallery",
    ru: "Арт-галерея",
    district: "South Bank",
    name: "Ivy",
    color: "#f2bbef",
  },
];

export type Line = Entry & { focus: string; note: string; tip: string };
export type Story = { ru: string; en: string; lines: Line[]; answers: Line[] };
export type Progress = { reply: number; passed: string[] };
export type Journal = Record<string, Progress>;
export const keyFor = (level: Level, stop: number) => level + "-" + stop;
export const route = ["phrase", "audio", "slash"] as const;
export const completed = (record?: Progress) =>
  route.every((id) => record?.passed.includes(id));

function story(ru: string, en: string, script: string): Story {
  const turns = script
    .trim()
    .split("\n")
    .map((row) => {
      const [en, ru, focus, note, tip] = row.split("|");
      return { en, ru, focus, note, tip };
    });
  return { ru, en, lines: turns.slice(0, 5), answers: turns.slice(5) };
}
export const stories: Story[][] = [
  [
    story(
      "Закажи напиток",
      "Order a drink",
      `
Tea or coffee?|Чай или кофе?|tea|Or соединяет два варианта.|Or links two choices.
Coffee, please.|Кофе, пожалуйста.|coffee|Please делает заказ вежливым.|Add please to a request.
Do you want milk?|Хочешь молока?|milk|Do начинает вопрос о желании.|Start a question with do.
I like oat milk.|Я люблю овсяное молоко.|oat|Oat перед milk указывает на вид молока.|Oat tells us the type of milk.
Hot or cold?|Горячий или холодный?|cold|В коротком вопросе можно опустить глагол.|Short questions can omit the verb.
Hot coffee, please.|Горячий кофе, пожалуйста.|hot|Hot ставится перед названием напитка.|Put hot before the drink.
Cold coffee, please.|Холодный кофе, пожалуйста.|coffee|Cold описывает температуру кофе.|Cold describes the temperature.
`,
    ),
    story(
      "Зарегистрируйся на рейс",
      "Check in for a flight",
      `
Your passport, please.|Ваш паспорт, пожалуйста.|passport|Your означает «ваш» или «твой».|Your shows who something belongs to.
Here you are.|Вот, пожалуйста.|here|Так говорят, когда передают предмет.|Say this when handing something over.
Any bags today?|Сегодня есть багаж?|bags|Any помогает спросить о количестве.|Use any to ask if there are bags.
Just one bag.|Только одна сумка.|bag|После one нужна форма единственного числа.|Use the singular after one.
Window or aisle?|У окна или у прохода?|window|В аэропорту так предлагают место.|This question offers a choice of seats.
A window seat, please.|Место у окна, пожалуйста.|seat|Window уточняет, где место.|Window tells us where the seat is.
An aisle seat, please.|Место у прохода, пожалуйста.|aisle|An стоит перед гласным звуком.|Use an before a vowel sound.
`,
    ),
    story(
      "Познакомься с командой",
      "Meet the team",
      `
Welcome to our office!|Добро пожаловать в наш офис!|office|Welcome to — приветствие в новом месте.|Use welcome to when greeting a visitor.
I am new here.|Я здесь новенький.|new|После I ставим am.|Use am after I.
This is your desk.|Это твой стол.|desk|This is указывает на предмет рядом.|This is points to something nearby.
Where is the team?|Где команда?|team|Where открывает вопрос о месте.|Ask about location with where.
We are upstairs. Ready?|Мы наверху. Готов?|upstairs|Upstairs уже означает «на верхнем этаже».|Upstairs needs no extra preposition.
Yes, I am ready!|Да, я готов!|ready|Ready показывает состояние.|Ready describes how you feel.
One minute, please.|Одну минуту, пожалуйста.|minute|Так можно попросить немного времени.|Ask for a little more time.
`,
    ),
    story(
      "Опиши картину",
      "Describe a painting",
      `
Look at this painting.|Посмотри на эту картину.|painting|После look перед предметом нужен at.|Use look at with an object.
I see a river.|Я вижу реку.|river|See означает, что объект виден.|See describes what is visible.
What colour is it?|Какого она цвета?|colour|Colour — британское написание слова.|Colour is the British spelling.
The river is blue.|Река синяя.|blue|The указывает на знакомую нам реку.|The points to the river we mentioned.
Do you like it?|Тебе нравится картина?|like|It заменяет уже названную картину.|It refers to the painting.
I love the colours!|Мне очень нравятся цвета!|colours|Love выражает сильную симпатию.|Love is stronger than like.
I prefer the sky.|Мне больше нравится небо.|sky|Prefer выражает предпочтение.|Use prefer to make a comparison.
`,
    ),
  ],
  [
    story(
      "Уточни состав заказа",
      "Ask about ingredients",
      `
Would you like to try our special?|Хотите попробовать наше фирменное блюдо?|special|Would you like звучит вежливо.|Would you like is a polite offer.
Does it contain any nuts?|В нём есть орехи?|nuts|После does используется начальная форма contain.|After does, keep the verb in its base form.
It comes with almonds and honey.|Его подают с миндалём и мёдом.|almonds|Comes with описывает дополнения к блюду.|Comes with introduces extras.
Could you leave out the almonds?|Можно без миндаля?|leave|Leave out значит «не добавлять».|Leave out means to omit.
Of course. Anything else with that?|Конечно. Что-нибудь ещё к заказу?|else|Else следует за anything.|Put else after anything.
I would like some tea as well.|Ещё я бы хотел чай.|tea|As well ставится в конце фразы.|Place as well at the end.
That will be all, thank you.|Это всё, спасибо.|all|Вежливый способ завершить заказ.|A polite way to finish ordering.
`,
    ),
    story(
      "Успей на пересадку",
      "Make a connection",
      `
Your flight has been delayed again.|Ваш рейс снова задержали.|flight|Has been delayed — результат задержки важен сейчас.|The present perfect highlights a current result.
Will I miss my connection?|Я опоздаю на пересадку?|connection|Miss a connection значит не успеть на следующий рейс.|A connection is the next leg of your trip.
You have forty minutes between flights.|Между рейсами у вас сорок минут.|minutes|Between обозначает промежуток между событиями.|Between marks the gap separating events.
Can I change my ticket here?|Я могу поменять билет здесь?|ticket|После can идёт глагол без to.|Use a bare verb after can.
Shall I book a later flight?|Забронировать вам более поздний рейс?|later|Shall I предлагает помощь.|Use shall I to offer help.
Yes, please book the next flight.|Да, забронируйте следующий рейс.|next|Next указывает на ближайший следующий рейс.|Next means the one immediately after this.
I will keep my original ticket.|Я оставлю свой первоначальный билет.|original|Will подходит для решения в момент речи.|Use will for a decision made now.
`,
    ),
    story(
      "Спланируй запуск",
      "Plan a release",
      `
Have you tried the new app yet?|Ты уже попробовал новое приложение?|app|Yet часто завершает вопрос в Present Perfect.|Yet often ends a present perfect question.
I came across a small bug.|Я случайно обнаружил небольшую ошибку.|bug|Come across означает «случайно обнаружить».|Come across means to find by chance.
Could you show me what happened?|Можешь показать, что случилось?|show|Show me указывает, кому показать.|Me identifies who should see it.
The screen froze during the demo.|Во время демонстрации экран завис.|screen|Froze — прошедшая форма freeze.|Froze is the past tense of freeze.
Should we put off the launch?|Стоит отложить запуск?|launch|Put off значит «отложить».|Put off means to postpone.
We should fix the bug first.|Сначала стоит исправить ошибку.|fix|Should выражает совет.|Should expresses advice.
Let us test it again today.|Давай проверим ещё раз сегодня.|test|Let us предлагает совместное действие.|Let us suggests doing something together.
`,
    ),
    story(
      "Выбери экскурсию",
      "Choose a tour",
      `
This exhibition features local artists.|На выставке представлены местные художники.|exhibition|Features вводит тех, чьи работы представлены.|Features introduces the people on display.
How long does the tour take?|Сколько длится экскурсия?|tour|How long спрашивает о длительности.|Ask about duration with how long.
It usually takes about an hour.|Обычно она занимает примерно час.|hour|Перед hour ставят an из-за немой h.|The h in hour is silent.
Can we take photos inside?|Внутри можно фотографировать?|photos|Take photos — устойчивое сочетание.|Use take with photos.
Yes, without flash. Shall we start?|Да, без вспышки. Начнём?|flash|Without указывает на отсутствие чего-то.|Without means something is absent.
Let us start with the portraits.|Давай начнём с портретов.|portraits|Start with указывает на первый пункт.|Start with names the first item.
I would rather explore alone.|Я бы предпочёл осмотреть всё сам.|alone|После would rather глагол идёт без to.|Would rather takes a bare verb.
`,
    ),
  ],
  [
    story(
      "Разреши недоразумение",
      "Resolve a mix-up",
      `
I gather your order was not quite what you expected.|Насколько я понимаю, заказ не совсем оправдал ваши ожидания.|order|I gather смягчает предположение.|I gather softens an inference.
Had I known about the syrup, I would have ordered tea.|Знай я о сиропе, я бы заказал чай.|syrup|Had I known заменяет if I had known.|Had I known is an inverted conditional.
The menu should have made that distinction much clearer.|В меню следовало гораздо яснее обозначить это различие.|distinction|Should have указывает на упущение в прошлом.|Should have identifies a missed opportunity.
I appreciate your willingness to put things right.|Я ценю вашу готовность всё исправить.|willingness|Put things right значит исправить ситуацию.|Put things right means to resolve a problem.
Would a replacement be acceptable, or would you prefer a refund?|Вам подойдёт замена или вы предпочтёте возврат денег?|refund|Would you prefer тактично предлагает альтернативу.|Would you prefer introduces an alternative tactfully.
A replacement would be fine, provided it comes without syrup.|Замена подойдёт при условии, что в напитке не будет сиропа.|replacement|Provided вводит обязательное условие.|Provided introduces a necessary condition.
On balance, I would be grateful for a refund.|Взвесив всё, я был бы признателен за возврат денег.|grateful|On balance обозначает взвешенный вывод.|On balance signals a considered decision.
`,
    ),
    story(
      "Обсуди альтернативный маршрут",
      "Negotiate a new route",
      `
Your connection is in jeopardy owing to severe weather.|Из-за непогоды ваша пересадка под угрозой.|weather|In jeopardy значит «под угрозой».|In jeopardy means at risk.
Is there any prospect of reaching London by midnight?|Есть ли шанс добраться до Лондона к полуночи?|midnight|После prospect of используем форму с окончанием ing.|A gerund follows prospect of.
Were you to travel via Leeds, you might arrive earlier.|Если бы вы полетели через Лидс, то могли бы прибыть раньше.|earlier|Were you to вводит формальное условие.|Were you to introduces a formal hypothetical.
Would that entail collecting my luggage between flights?|Потребуется ли при этом получать багаж между рейсами?|luggage|За entail может идти герундий.|Entail can be followed by a gerund.
No, it goes straight through. Shall I amend the booking?|Нет, багаж отправят до конца маршрута. Изменить бронь?|booking|Straight through означает «сразу до места назначения».|Straight through means directly to the destination.
Please go ahead, provided the fare remains unchanged.|Оформляйте, если стоимость останется прежней.|fare|Go ahead даёт разрешение действовать.|Go ahead gives permission to proceed.
On second thoughts, I would rather wait until tomorrow.|Я передумал и предпочёл бы подождать до завтра.|wait|On second thoughts обозначает смену решения.|On second thoughts signals a change of mind.
`,
    ),
    story(
      "Согласуй стратегию запуска",
      "Agree on a launch strategy",
      `
The feedback casts doubt on our initial assumptions.|Отзывы ставят под сомнение наши исходные предположения.|feedback|Cast doubt on значит «поставить под сомнение».|Cast doubt on means to question.
Had we consulted users sooner, we might have anticipated this.|Если бы мы раньше спросили пользователей, мы могли бы это предвидеть.|users|Might have выражает нереализованную возможность.|Might have suggests an unrealised possibility.
A phased rollout could mitigate the risk of disruption.|Поэтапный запуск мог бы снизить риск сбоев.|risk|Mitigate означает уменьшить негативный эффект.|Mitigate means to reduce harm.
Only then would we know whether the changes were worthwhile.|Только тогда мы бы узнали, стоили ли того изменения.|changes|После only then в начале фразы нужна инверсия.|Only then at the start triggers inversion.
Should we proceed despite the remaining uncertainty?|Стоит ли продолжать, несмотря на сохраняющуюся неопределённость?|uncertainty|После despite здесь идёт именная группа.|Despite introduces a noun phrase here.
I favour a limited trial before we commit further resources.|Я за ограниченное испытание до выделения дополнительных ресурсов.|trial|Favour здесь означает «поддерживать».|Favour here means to support.
I suggest we hold off until the evidence is compelling.|Предлагаю повременить, пока доказательства не станут убедительными.|evidence|Hold off значит «повременить».|Hold off means to delay taking action.
`,
    ),
    story(
      "Поспорь о замысле художника",
      "Debate artistic intent",
      `
At first glance, the portrait appears almost deliberately unfinished.|На первый взгляд портрет кажется почти намеренно незавершённым.|portrait|At first glance описывает первое впечатление.|At first glance introduces an initial impression.
What strikes me most is the absence of a reflection.|Больше всего меня поражает отсутствие отражения.|reflection|What strikes me most выделяет главную деталь.|The opening clause puts the detail in focus.
The artist may have intended to challenge our assumptions.|Возможно, художник хотел оспорить наши представления.|artist|May have выражает догадку о прошлом.|May have expresses a guess about the past.
Yet the mirror hints at a rather different interpretation.|Однако зеркало намекает на совершенно иное толкование.|mirror|Hint at означает «косвенно указывать».|Hint at means to suggest indirectly.
To what extent does the title influence your reading?|Насколько название влияет на твоё прочтение картины?|title|To what extent спрашивает о степени влияния.|To what extent asks about degree.
Without the title, I would have overlooked the irony entirely.|Без названия я бы совсем не заметил иронии.|irony|Without передаёт условие без if.|Without expresses an implicit condition.
I suspect the ambiguity is precisely what the artist intended.|Подозреваю, что художник как раз и стремился к неоднозначности.|ambiguity|Precisely усиливает смысл следующей части фразы.|Precisely emphasises the clause that follows.
`,
    ),
  ],
];
