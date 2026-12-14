export type Language = "ru" | "en";
export type Level = 0 | 1 | 2;
export type Game = "slash" | "phrase" | "audio";
export type Translate = (ru: string, en: string) => string;

export const levels = [
  {
    code: "A1–A2",
    ru: "Новичок",
    en: "Beginner",
    pace: [12, 30, 16],
    rate: 0.75,
  },
  {
    code: "B1–B2",
    ru: "Средний",
    en: "Intermediate",
    pace: [8, 24, 11],
    rate: 0.95,
  },
  { code: "C1–C2", ru: "Высокий", en: "Advanced", pace: [5, 19, 8], rate: 1.1 },
] as const;
export const games = [
  {
    id: "slash",
    title: "Word Slash",
    ru: "Словарный запас",
    en: "Vocabulary",
    help: [
      "Коснись слова с нужным переводом или проведи по нему пальцем, пока оно в полёте.",
      "Tap or swipe through the matching English word before it flies away.",
    ],
  },
  {
    id: "phrase",
    title: "Phrase Builder",
    ru: "Грамматика",
    en: "Grammar",
    help: [
      "Собери английскую фразу из блоков. Нажми на слово ещё раз, чтобы вернуть его обратно.",
      "Build the sentence with the English blocks. Tap a chosen word to put it back.",
    ],
  },
  {
    id: "audio",
    title: "Audio Rush",
    ru: "Аудирование",
    en: "Listening",
    help: [
      "Послушай кота и выбери, что он сказал. Нажми на динамик, чтобы услышать ещё раз.",
      "Listen to the cat and pick what you heard. Tap the speaker to listen again.",
    ],
  },
] as const;

// Prompts are always in Russian and answers in English, independent of the UI.
export type Entry = { en: string; ru: string };
function entries(data: string): Entry[] {
  return data
    .trim()
    .split("\n")
    .map((line) => {
      const [en, ru] = line.split("|");
      return { en, ru };
    });
}
export const words = [
  entries(`
apple|яблоко
water|вода
bread|хлеб
cheese|сыр
breakfast|завтрак
milk|молоко
orange|апельсин
chicken|курица
rice|рис
tea|чай
school|школа
teacher|учитель
book|книга
pencil|карандаш
window|окно
chair|стул
door|дверь
garden|сад
house|дом
kitchen|кухня
friend|друг
brother|брат
sister|сестра
family|семья
cat|кот
dog|собака
bird|птица
horse|лошадь
rabbit|кролик
fish|рыба
sun|солнце
moon|луна
cloud|облако
rain|дождь
snow|снег
flower|цветок
tree|дерево
sea|море
river|река
mountain|гора
morning|утро
evening|вечер
today|сегодня
tomorrow|завтра
happy|счастливый
hungry|голодный
tired|уставший
small|маленький
yellow|жёлтый
green|зелёный
sleep|спать
run|бежать
dance|танцевать
sing|петь
read|читать
draw|рисовать
swim|плавать
listen|слушать
open|открывать
close|закрывать
`),
  entries(`
give up|сдаться
put off|отложить
look after|присматривать за
find out|выяснить
turn down|отклонить
carry on|продолжать
run out of|исчерпать запас
get along|ладить
show up|появиться
bring up|поднять тему
set up|организовать
work out|тренироваться
come across|случайно встретить
pick up|подобрать
calm down|успокоиться
catch up|догнать
figure out|разобраться
look forward to|ждать с нетерпением
break down|сломаться
take off|взлететь
borrow|взять взаймы
lend|дать взаймы
afford|позволить себе
improve|улучшать
avoid|избегать
achieve|достичь
complain|жаловаться
encourage|подбадривать
suggest|предложить идею
remind|напомнить
realise|осознать
behave|вести себя
prefer|предпочитать
wonder|задаваться вопросом
trust|доверять
manage|справиться
instead|вместо этого
although|хотя
otherwise|иначе
probably|вероятно
opportunity|возможность
decision|решение
experience|опыт
challenge|сложная задача
neighbourhood|район
appointment|назначенная встреча
journey|путешествие
advice|совет
purpose|цель
effort|усилие
reliable|надёжный
curious|любопытный
embarrassed|смущённый
aware|осведомлённый
convenient|удобный
confident|уверенный
available|доступный
patient|терпеливый
crowded|многолюдный
reasonable|разумный
`),
  entries(`
ambiguous|двусмысленный
meticulous|скрупулёзный
reluctant|неохотный
inevitable|неизбежный
pervasive|повсеместный
resilient|стойкий
plausible|правдоподобный
arbitrary|произвольный
coherent|связный
obsolete|устаревший
scarce|дефицитный
elusive|неуловимый
compelling|убедительный
detrimental|пагубный
unprecedented|беспрецедентный
intricate|замысловатый
impartial|беспристрастный
negligible|незначительный
profound|глубокий по смыслу
exhaustive|исчерпывающий
alleviate|облегчить
undermine|подорвать
scrutinise|тщательно изучать
reconcile|примирить
exacerbate|усугубить
acknowledge|признать
anticipate|предвидеть
convey|передавать смысл
withstand|выдержать
substantiate|обосновать
contemplate|обдумывать
deteriorate|ухудшаться
infer|делать вывод
contradict|противоречить
overlook|упустить из виду
discrepancy|расхождение
integrity|честность и принципы
incentive|стимул
ambiguity|неоднозначность
constraint|ограничение
on the fence|в нерешительности
out of the blue|как гром среди ясного неба
cut corners|сэкономить на качестве
spill the beans|выдать секрет
break the ice|разрядить обстановку
a far cry from|совсем не похоже на
by and large|в целом
up in the air|ещё не решено
in the long run|в долгосрочной перспективе
hit the nail on the head|попасть в точку
take for granted|принимать как должное
read between the lines|читать между строк
go the extra mile|сделать больше ожидаемого
once in a blue moon|крайне редко
under the weather|слегка нездоровый
the last straw|последняя капля
get cold feet|струсить в последний момент
miss the boat|упустить шанс
on the same page|одинаково понимать ситуацию
a blessing in disguise|нет худа без добра
`),
];

export const phrases = [
  entries(`
I love cats|Я люблю кошек
She likes music|Ей нравится музыка
We play together|Мы играем вместе
He drinks milk|Он пьёт молоко
The sun shines|Солнце светит
Open the door|Открой дверь
I am happy|Я счастлив
They are here|Они здесь
My dog sleeps|Моя собака спит
It is raining|Идёт дождь
I can swim|Я умею плавать
She can sing|Она умеет петь
I need water|Мне нужна вода
Where are you|Где ты?
We like apples|Нам нравятся яблоки
This is my book|Это моя книга
My cat is hungry|Мой кот голоден
I have a sister|У меня есть сестра
He is my friend|Он мой друг
I go to school|Я хожу в школу
Close the window|Закрой окно
What is your name|Как тебя зовут?
The sky is blue|Небо голубое
I want some tea|Я хочу чаю
`),
  entries(`
I look forward to seeing you|Я с нетерпением жду встречи с тобой
Could you turn the music down|Ты можешь сделать музыку потише?
She gave up eating sweets|Она перестала есть сладкое
We have run out of milk|У нас закончилось молоко
They put off the meeting again|Они снова отложили встречу
I came across an old photograph|Я случайно нашёл старую фотографию
He has never been to London|Он никогда не был в Лондоне
Would you mind opening the window|Ты не против открыть окно?
I wish I had more time|Жаль, что у меня так мало времени
You should have told me earlier|Тебе стоило сказать мне раньше
She used to live in Manchester|Раньше она жила в Манчестере
I was cooking when you called|Я готовил, когда ты позвонил
We will leave if it rains|Мы уйдём, если пойдёт дождь
They managed to solve the problem|Им удалось решить проблему
Can you pick me up tomorrow|Ты можешь заехать за мной завтра?
I am getting used to this weather|Я привыкаю к этой погоде
How long have you been waiting|Как долго ты ждёшь?
Let me know when you arrive|Дай мне знать, когда приедешь
He gets along with his neighbours|Он ладит со своими соседями
This book was written in English|Эта книга была написана на английском
We decided to take a break|Мы решили сделать перерыв
I forgot to set my alarm|Я забыл поставить будильник
She asked me to call back|Она попросила меня перезвонить
The train had already left|Поезд уже ушёл
`),
  entries(`
Had I known about the delay I would have stayed home|Знай я о задержке, я бы остался дома
Rarely have I seen such a compelling performance on stage|Редко мне доводилось видеть столь убедительную игру на сцене
No sooner had we arrived than the meeting began|Едва мы прибыли, как началось собрание
She insisted that the proposal be reconsidered without delay|Она настояла на немедленном пересмотре предложения
It was not until dawn that the fog finally lifted|Туман окончательно рассеялся лишь на рассвете
Were it not for your help we would be lost|Если бы не твоя помощь, мы бы пропали
The more we learn the less certain we become|Чем больше мы узнаём, тем меньше у нас уверенности
Under no circumstances should this information be made public|Эту информацию ни при каких обстоятельствах нельзя обнародовать
I would rather you had told me the truth|Я бы предпочёл, чтобы ты тогда сказал мне правду
Having weighed the evidence she decided to reconsider her position|Взвесив доказательства, она решила пересмотреть свою позицию
What matters most is whether we can trust each other|Главное, можем ли мы доверять друг другу
Little did he realise how profoundly things would change|Он и не подозревал, насколько сильно всё изменится
She seems to have taken our support for granted|Похоже, она восприняла нашу поддержку как должное
Only later did we grasp the extent of the damage|Лишь позже мы осознали масштаб ущерба
The decision is still up in the air despite lengthy negotiations|Несмотря на долгие переговоры, решение всё ещё не принято
He went the extra mile to make everyone feel welcome|Он сделал всё возможное, чтобы каждый чувствовал себя желанным гостем
Much as I admire her I cannot support this decision|Как бы я ни восхищался ею, я не могу поддержать это решение
By next June they will have been working here for a decade|К следующему июню они проработают здесь десять лет
Scarcely had she finished speaking when the lights went out|Едва она закончила говорить, как погас свет
There is no denying that the results exceeded our expectations|Нельзя отрицать, что результаты превзошли наши ожидания
If only we had read between the lines more carefully|Если бы мы только внимательнее читали между строк
Not only did she apologise but she also offered to help|Она не только извинилась, но и предложила помощь
The project might have succeeded had we planned more carefully|Проект мог бы увенчаться успехом, если бы мы тщательнее всё спланировали
Whatever happens we must avoid jumping to conclusions too soon|Что бы ни случилось, мы не должны спешить с выводами
`),
];
