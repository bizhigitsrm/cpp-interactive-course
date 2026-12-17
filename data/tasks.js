/* =========================================================
   C++ Есептер банкі (2–11 дәрістер)
   Әр дәрісте A, B, C деңгейлі толық есептер, мысал I/O,
   көмек (hint) және компиляцияланатын C++ шешімдері бар.
   ========================================================= */

window.COURSE_TASKS = {
  // =========================================================================
  // 2-ДӘРІС: Деректер типтері, айнымалылар, енгізу-шығару
  // =========================================================================
  lec2: [
    {
      id: 'l2_1', level: 'A',
      title: '1. Санның квадраты мен кубы',
      desc: 'Пайдаланушыдан бір бүтін сан енгізіп, оның квадратын және кубын бөлек жолдарда экранға шығарыңыз.',
      sampleIn: '4', sampleOut: 'Квадраты: 16\nКубы: 64',
      hint: 'number * number және number * number * number өрнектерін қолданыңыз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    cout << "Квадраты: " << n * n << "\\n";
    cout << "Кубы: " << n * n * n << "\\n";
    return 0;
}`
    },
    {
      id: 'l2_2', level: 'A',
      title: '2. Тіктөртбұрыш ауданы мен периметрі',
      desc: 'Тіктөртбұрыштың ұзындығы (a) мен енін (b) double типінде енгізіп, ауданын және периметрін есептеңіз.',
      sampleIn: '5.5 2', sampleOut: 'Ауданы: 11\nПериметрі: 15',
      hint: 'S = a * b, P = 2 * (a + b). Жақшаны ұмытпаңыз!',
      solution: `#include <iostream>
using namespace std;

int main() {
    double a, b;
    cin >> a >> b;
    cout << "Ауданы: " << a * b << "\\n";
    cout << "Периметрі: " << 2 * (a + b) << "\\n";
    return 0;
}`
    },
    {
      id: 'l2_3', level: 'A',
      title: '3. Шеңбер ұзындығы мен ауданы',
      desc: 'Радиусты (r) енгізіп, const double PI = 3.14159; тұрақтысы арқылы шеңбер ұзындығын (2*PI*r) және ауданын (PI*r*r) табыңыз.',
      sampleIn: '10', sampleOut: 'Ұзындығы: 62.8318\nАуданы: 314.159',
      hint: 'const double PI = 3.14159; деп жариялаңыз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    const double PI = 3.14159;
    double r;
    cin >> r;
    cout << "Ұзындығы: " << 2 * PI * r << "\\n";
    cout << "Ауданы: " << PI * r * r << "\\n";
    return 0;
}`
    },
    {
      id: 'l2_4', level: 'B',
      title: '4. Секундты сағат, минут және секундқа бөлу',
      desc: 'Жалпы секунд саны берілген. Оны толық сағат, минут және қалған секунд түрінде шығарыңыз.',
      sampleIn: '3665', sampleOut: '1 сағат 1 минут 5 секунд',
      hint: 'hours = total / 3600; rem = total % 3600; mins = rem / 60; secs = rem % 60;',
      solution: `#include <iostream>
using namespace std;

int main() {
    int total;
    cin >> total;
    int h = total / 3600;
    int m = (total % 3600) / 60;
    int s = total % 60;
    cout << h << " сағат " << m << " минут " << s << " секунд\\n";
    return 0;
}`
    },
    {
      id: 'l2_5', level: 'B',
      title: '5. Үш бақылаудың орташа ұпайы',
      desc: 'Үш бүтін ұпай (a, b, c) енгізіледі. Олардың нақты (бөлшек) орташа мәнін шығарыңыз.',
      sampleIn: '80 85 91', sampleOut: 'Орташа ұпай: 85.3333',
      hint: 'Қосындыны 3 емес, 3.0 санына бөліңіз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    double avg = (a + b + c) / 3.0;
    cout << "Орташа ұпай: " << avg << "\\n";
    return 0;
}`
    },
    {
      id: 'l2_6', level: 'B',
      title: '6. Тауар бағасы және жеңілдік',
      desc: 'Бір тауардың бағасы (double), саны (int) және жеңілдік пайызы (double) беріледі. Қорытынды төлем сомасын табыңыз.',
      sampleIn: '1000 3 10', sampleOut: 'Төлем: 2700',
      hint: 'total = price * qty; finalSum = total * (1.0 - discount / 100.0);',
      solution: `#include <iostream>
using namespace std;

int main() {
    double price, discount;
    int qty;
    cin >> price >> qty >> discount;
    double total = price * qty;
    double finalSum = total - total * (discount / 100.0);
    cout << "Төлем: " << finalSum << "\\n";
    return 0;
}`
    },
    {
      id: 'l2_7', level: 'C',
      title: '7. Үш таңбалы санның цифрларының қосындысы',
      desc: 'Үш таңбалы оң бүтін сан берілген (мысалы, 472). / және % операторларымен оның үш цифрының қосындысын табыңыз.',
      sampleIn: '472', sampleOut: 'Қосындысы: 13',
      hint: 'Жүздік: n / 100, ондық: (n / 10) % 10, бірлік: n % 10.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int d1 = n / 100;
    int d2 = (n / 10) % 10;
    int d3 = n % 10;
    cout << "Қосындысы: " << d1 + d2 + d3 << "\\n";
    return 0;
}`
    },
    {
      id: 'l2_8', level: 'C',
      title: '8. Температура конвертері (Цельсий → Фаренгейт)',
      desc: 'Цельсий градусын (C) енгізіп, F = C * 9.0 / 5.0 + 32 формуласымен Фаренгейтке айналдырыңыз.',
      sampleIn: '25', sampleOut: '77 F',
      hint: '9 / 5 бүтін бөлу 1 беретінін ұмытпаңыз — 9.0 / 5.0 жазыңыз!',
      solution: `#include <iostream>
using namespace std;

int main() {
    double c;
    cin >> c;
    double f = c * 9.0 / 5.0 + 32.0;
    cout << f << " F\\n";
    return 0;
}`
    }
  ],

  // =========================================================================
  // 3-ДӘРІС: Шартты операторлар (if, else if, switch)
  // =========================================================================
  lec3: [
    {
      id: 'l3_1', level: 'A',
      title: '1. Санның таңбасын анықтау',
      desc: 'Бүтін сан енгізіп, оның "Оң", "Теріс" немесе "Нөл" екенін анықтаңыз.',
      sampleIn: '-12', sampleOut: 'Теріс',
      hint: 'if (n > 0) ... else if (n < 0) ... else ...',
      solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n > 0) cout << "Оң\\n";
    else if (n < 0) cout << "Теріс\\n";
    else cout << "Нөл\\n";
    return 0;
}`
    },
    {
      id: 'l3_2', level: 'A',
      title: '2. Жұп немесе тақ сан',
      desc: 'Бүтін сан енгізіп, if-else көмегімен жұп немесе тақ екенін шығарыңыз.',
      sampleIn: '17', sampleOut: 'Тақ',
      hint: 'n % 2 == 0 шартын тексеріңіз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 0) cout << "Жұп\\n";
    else cout << "Тақ\\n";
    return 0;
}`
    },
    {
      id: 'l3_3', level: 'A',
      title: '3. Емтихан нәтижесі',
      desc: 'Балл (0–100) енгізіледі. 50-ден төмен болса "Өтпеді", әйтпесе "Өтті" деп шығарыңыз.',
      sampleIn: '64', sampleOut: 'Өтті',
      hint: 'if (score >= 50) ... else ...',
      solution: `#include <iostream>
using namespace std;

int main() {
    int score;
    cin >> score;
    if (score < 50) cout << "Өтпеді\\n";
    else cout << "Өтті\\n";
    return 0;
}`
    },
    {
      id: 'l3_4', level: 'B',
      title: '4. Үш санның ең үлкені',
      desc: 'Үш бүтін сан (a, b, c) берілген. Олардың ең үлкенін тауып шығарыңыз.',
      sampleIn: '12 45 31', sampleOut: 'Максимум: 45',
      hint: 'if (a >= b && a >= c) ... else if (b >= a && b >= c) ...',
      solution: `#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    int mx = a;
    if (b > mx) mx = b;
    if (c > mx) mx = c;
    cout << "Максимум: " << mx << "\\n";
    return 0;
}`
    },
    {
      id: 'l3_5', level: 'B',
      title: '5. 0–100 балды әріптік бағаға айналдыру',
      desc: 'Балл 0–100 аралығында болмаса "Қате балл" деп шығарыңыз. Әйтпесе: 90+ → A, 75+ → B, 60+ → C, 50+ → D, <50 → F.',
      sampleIn: '82', sampleOut: 'B',
      hint: 'Алдымен if (score < 0 || score > 100) шартын тексеріңіз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int s;
    cin >> s;
    if (s < 0 || s > 100) cout << "Қате балл\\n";
    else if (s >= 90) cout << "A\\n";
    else if (s >= 75) cout << "B\\n";
    else if (s >= 60) cout << "C\\n";
    else if (s >= 50) cout << "D\\n";
    else cout << "F\\n";
    return 0;
}`
    },
    {
      id: 'l3_6', level: 'B',
      title: '6. Ай нөмірі бойынша жыл мезгілі (switch)',
      desc: '1–12 аралығындағы ай нөмірін енгізіп, switch арқылы жыл мезгілін шығарыңыз.',
      sampleIn: '4', sampleOut: 'Көктем',
      hint: 'Бір мезгілге жататын case-терді бірге топтаңыз (fall-through).',
      solution: `#include <iostream>
using namespace std;

int main() {
    int m;
    cin >> m;
    switch (m) {
        case 12: case 1: case 2: cout << "Қыс\\n"; break;
        case 3: case 4: case 5: cout << "Көктем\\n"; break;
        case 6: case 7: case 8: cout << "Жаз\\n"; break;
        case 9: case 10: case 11: cout << "Күз\\n"; break;
        default: cout << "Қате ай нөмірі\\n";
    }
    return 0;
}`
    },
    {
      id: 'l3_7', level: 'C',
      title: '7. Кібісе жылды тексеру',
      desc: 'Жыл нөмірі берілген. 400-ге бөлінсе немесе (4-ке бөлініп, 100-ге бөлінбесе) — "Кібісе жыл", әйтпесе "Жай жыл".',
      sampleIn: '2024', sampleOut: 'Кібісе жыл',
      hint: '(y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)',
      solution: `#include <iostream>
using namespace std;

int main() {
    int y;
    cin >> y;
    if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0))
        cout << "Кібісе жыл\\n";
    else
        cout << "Жай жыл\\n";
    return 0;
}`
    },
    {
      id: 'l3_8', level: 'C',
      title: '8. Үшбұрыштың түрін анықтау',
      desc: 'Үш қабырға (a, b, c) берілген. Алдымен үшбұрыш құрыла ма тексеріңіз (a+b>c, a+c>b, b+c>a). Құрылса: теңқабырғалы, теңбүйірлі немесе әрқабырғалы екенін шығарыңыз.',
      sampleIn: '5 5 8', sampleOut: 'Теңбүйірлі үшбұрыш',
      hint: 'Барлық қабырға > 0 және кез келген екі қабырға қосындысы үшіншісінен үлкен болуы шарт.',
      solution: `#include <iostream>
using namespace std;

int main() {
    double a, b, c;
    cin >> a >> b >> c;
    if (a + b > c && a + c > b && b + c > a) {
        if (a == b && b == c) cout << "Теңқабырғалы үшбұрыш\\n";
        else if (a == b || b == c || a == c) cout << "Теңбүйірлі үшбұрыш\\n";
        else cout << "Әрқабырғалы үшбұрыш\\n";
    } else {
        cout << "Үшбұрыш құрылмайды\\n";
    }
    return 0;
}`
    }
  ],

  // =========================================================================
  // 4-ДӘРІС: Циклдар
  // =========================================================================
  lec4: [
    {
      id: 'l4_1', level: 'A',
      title: '1. 1-ден n-ге дейінгі қосынды',
      desc: 'n натурал саны берілген. Цикл көмегімен 1 + 2 + ... + n қосындысын табыңыз.',
      sampleIn: '10', sampleOut: '55',
      hint: 'int sum = 0; for (int i = 1; i <= n; i++) sum += i;',
      solution: `#include <iostream>
using namespace std;

int main() {
    int n, sum = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) sum += i;
    cout << sum << "\\n";
    return 0;
}`
    },
    {
      id: 'l4_2', level: 'A',
      title: '2. 10-нан 1-ге дейін кері санау',
      desc: 'for циклі арқылы 10-нан 1-ге дейінгі сандарды бір жолға бос орынмен шығарыңыз.',
      sampleIn: '(енгізу жоқ)', sampleOut: '10 9 8 7 6 5 4 3 2 1',
      hint: 'for (int i = 10; i >= 1; i--)',
      solution: `#include <iostream>
using namespace std;

int main() {
    for (int i = 10; i >= 1; i--) cout << i << " ";
    cout << "\\n";
    return 0;
}`
    },
    {
      id: 'l4_3', level: 'A',
      title: '3. Көбейту кестесі',
      desc: 'Берілген k санының 1-ден 10-ға дейінгі көбейту кестесін шығарыңыз.',
      sampleIn: '7', sampleOut: '7 * 1 = 7\n7 * 2 = 14\n...\n7 * 10 = 70',
      hint: 'for (int i = 1; i <= 10; i++) cout << k << " * " << i << " = " << k * i << "\\n";',
      solution: `#include <iostream>
using namespace std;

int main() {
    int k;
    cin >> k;
    for (int i = 1; i <= 10; i++) {
        cout << k << " * " << i << " = " << k * i << "\\n";
    }
    return 0;
}`
    },
    {
      id: 'l4_4', level: 'B',
      title: '4. n санының факториалы (n!)',
      desc: 'Теріс емес n санының факториалын for циклімен есептеңіз (long long қолданыңыз).',
      sampleIn: '5', sampleOut: '120',
      hint: 'long long fact = 1; (0 емес, 1-ден басталады!)',
      solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long fact = 1;
    for (int i = 1; i <= n; i++) fact *= i;
    cout << fact << "\\n";
    return 0;
}`
    },
    {
      id: 'l4_5', level: 'B',
      title: '5. 0 енгізгенше сандарды қосу',
      desc: 'Пайдаланушы 0 енгізгенше бүтін сандарды оқып, олардың саны мен қосындысын шығарыңыз.',
      sampleIn: '5 10 -3 0', sampleOut: 'Саны: 3\nҚосындысы: 12',
      hint: 'while (cin >> x && x != 0) циклін қолданыңыз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int x, count = 0, sum = 0;
    while (cin >> x && x != 0) {
        count++;
        sum += x;
    }
    cout << "Саны: " << count << "\\nҚосындысы: " << sum << "\\n";
    return 0;
}`
    },
    {
      id: 'l4_6', level: 'B',
      title: '6. Санның жай сан (Prime) екенін тексеру',
      desc: 'n > 1 натурал санының жай сан (тек 1-ге және өзіне ғана бөлінетін) екенін циклмен тексеріңіз.',
      sampleIn: '13', sampleOut: 'Жай сан',
      hint: '2-ден бастап i * i <= n дейін бөлгіш іздеңіз; табылса break жасаңыз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    bool isPrime = (n > 1);
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            isPrime = false;
            break;
        }
    }
    cout << (isPrime ? "Жай сан" : "Құрама сан") << "\\n";
    return 0;
}`
    },
    {
      id: 'l4_7', level: 'C',
      title: '7. Санның цифрларының саны, қосындысы және керісі',
      desc: 'Оң бүтін сан берілген. while циклі арқылы оның цифрлар санын, қосындысын және кері жазылуын табыңыз.',
      sampleIn: '1234', sampleOut: 'Саны: 4\nҚосындысы: 10\nКерісі: 4321',
      hint: 'Соңғы цифр: n % 10, соңғы цифрды алып тастау: n /= 10.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int cnt = 0, sum = 0, rev = 0;
    while (n > 0) {
        int d = n % 10;
        cnt++;
        sum += d;
        rev = rev * 10 + d;
        n /= 10;
    }
    cout << "Саны: " << cnt << "\\nҚосындысы: " << sum << "\\nКерісі: " << rev << "\\n";
    return 0;
}`
    },
    {
      id: 'l4_8', level: 'C',
      title: '8. Жұлдызшалардан тікбұрышты үшбұрыш',
      desc: 'n жолдан тұратын жұлдызшалы үшбұрышты кірістірілген циклмен шығарыңыз (1-жолда 1, 2-жолда 2, ..., n-жолда n жұлдызша).',
      sampleIn: '4', sampleOut: '*\n**\n***\n****',
      hint: 'Сыртқы цикл i = 1..n, ішкі цикл j = 1..i.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << "*";
        cout << "\\n";
    }
    return 0;
}`
    }
  ],

  // =========================================================================
  // 5-ДӘРІС: Бір өлшемді массивтер
  // =========================================================================
  lec5: [
    {
      id: 'l5_1', level: 'A',
      title: '1. Массивтегі теріс және нөл элементтер саны',
      desc: '5 элементті массив енгізіп, ондағы теріс сандар мен нөлдердің санын бөлек есептеңіз.',
      sampleIn: '-3 0 5 -1 0', sampleOut: 'Теріс: 2\nНөл: 2',
      hint: 'Цикл ішінде if (a[i] < 0) neg++; else if (a[i] == 0) zero++;',
      solution: `#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int a[N], neg = 0, zero = 0;
    for (int i = 0; i < N; i++) {
        cin >> a[i];
        if (a[i] < 0) neg++;
        else if (a[i] == 0) zero++;
    }
    cout << "Теріс: " << neg << "\\nНөл: " << zero << "\\n";
    return 0;
}`
    },
    {
      id: 'l5_2', level: 'A',
      title: '2. Массив элементтерін кері ретпен шығару',
      desc: 'N = 6 элементті массивті оқып, соңғы элементтен бірінші элементке қарай экранға шығарыңыз.',
      sampleIn: '10 20 30 40 50 60', sampleOut: '60 50 40 30 20 10',
      hint: 'for (int i = N - 1; i >= 0; i--)',
      solution: `#include <iostream>
using namespace std;

int main() {
    const int N = 6;
    int a[N];
    for (int i = 0; i < N; i++) cin >> a[i];
    for (int i = N - 1; i >= 0; i--) cout << a[i] << " ";
    cout << "\\n";
    return 0;
}`
    },
    {
      id: 'l5_3', level: 'A',
      title: '3. Ең үлкен және ең кіші элементтің айырмасы',
      desc: '6 элементті массивтегі максимум мен минимумның айырмасын (max - min) табыңыз.',
      sampleIn: '4 19 -2 8 15 3', sampleOut: 'Айырмасы: 21',
      hint: 'minV = a[0]; maxV = a[0]; деп бастаңыз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    const int N = 6;
    int a[N];
    for (int i = 0; i < N; i++) cin >> a[i];
    int mn = a[0], mx = a[0];
    for (int i = 1; i < N; i++) {
        if (a[i] < mn) mn = a[i];
        if (a[i] > mx) mx = a[i];
    }
    cout << "Айырмасы: " << mx - mn << "\\n";
    return 0;
}`
    },
    {
      id: 'l5_4', level: 'B',
      title: '4. Оң элементтердің орташа мәні',
      desc: 'Массивтегі тек оң элементтердің орташа мәнін табыңыз. Егер оң элемент болмаса, хабарлама шығарыңыз.',
      sampleIn: '-4 5 0 10 -2 6', sampleOut: 'Орташа мән: 7',
      hint: 'posCount == 0 жағдайын бөлек тексеріңіз (нөлге бөлмеу үшін).',
      solution: `#include <iostream>
using namespace std;

int main() {
    const int N = 6;
    int a[N], sum = 0, cnt = 0;
    for (int i = 0; i < N; i++) {
        cin >> a[i];
        if (a[i] > 0) { sum += a[i]; cnt++; }
    }
    if (cnt == 0) cout << "Оң элемент жоқ\\n";
    else cout << "Орташа мән: " << static_cast<double>(sum) / cnt << "\\n";
    return 0;
}`
    },
    {
      id: 'l5_5', level: 'B',
      title: '5. Минимум мен максимумның орнын ауыстыру',
      desc: 'Массивтегі ең кіші және ең үлкен элементтің индекстерін тауып, орындарын swap() арқылы ауыстырыңыз.',
      sampleIn: '3 9 1 7 5', sampleOut: '3 1 9 7 5',
      hint: 'minIdx және maxIdx айнымалыларын сақтап, соңында swap(a[minIdx], a[maxIdx]);',
      solution: `#include <iostream>
#include <utility>
using namespace std;

int main() {
    const int N = 5;
    int a[N];
    for (int i = 0; i < N; i++) cin >> a[i];
    int minI = 0, maxI = 0;
    for (int i = 1; i < N; i++) {
        if (a[i] < a[minI]) minI = i;
        if (a[i] > a[maxI]) maxI = i;
    }
    swap(a[minI], a[maxI]);
    for (int i = 0; i < N; i++) cout << a[i] << " ";
    return 0;
}`
    },
    {
      id: 'l5_6', level: 'C',
      title: '6. Массивтің палиндром екенін тексеру',
      desc: '5 элементті массивтің солдан оңға және оңнан солға бірдей оқылатынын тексеріңіз.',
      sampleIn: '1 2 3 2 1', sampleOut: 'Палиндром',
      hint: 'i = 0..N/2-1 аралығында a[i] != a[N - 1 - i] шартын тексеріңіз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int a[N];
    for (int i = 0; i < N; i++) cin >> a[i];
    bool pal = true;
    for (int i = 0; i < N / 2; i++) {
        if (a[i] != a[N - 1 - i]) { pal = false; break; }
    }
    cout << (pal ? "Палиндром" : "Палиндром емес") << "\\n";
    return 0;
}`
    },
    {
      id: 'l5_7', level: 'C',
      title: '7. Оңға 1 позицияға циклдік жылжыту',
      desc: 'Массивтің барлық элементін оңға 1 орынға жылжытыңыз (соңғы элемент 0-индекске келеді).',
      sampleIn: '1 2 3 4 5', sampleOut: '5 1 2 3 4',
      hint: 'Алдымен last = a[N - 1] сақтап, соңынан басына қарай a[i] = a[i - 1] көшіріңіз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int a[N];
    for (int i = 0; i < N; i++) cin >> a[i];
    int last = a[N - 1];
    for (int i = N - 1; i > 0; i--) a[i] = a[i - 1];
    a[0] = last;
    for (int i = 0; i < N; i++) cout << a[i] << " ";
    return 0;
}`
    }
  ],

  // =========================================================================
  // 6-ДӘРІС: Көпөлшемді массивтер (2D Матрицалар)
  // =========================================================================
  lec6: [
    {
      id: 'l6_1', level: 'A',
      title: '1. 2×3 массивтің қосындысы және жұп элементтер саны',
      desc: '2 жол және 3 бағаннан тұратын бүтін сандар массивінің жалпы қосындысын және жұп элементтерінің санын табыңыз.',
      sampleIn: '1 2 3\n4 5 6', sampleOut: 'Қосынды: 21\nЖұп сандар: 3',
      hint: 'Екі кірістірілген for циклі (i = 0..1, j = 0..2).',
      solution: `#include <iostream>
using namespace std;

int main() {
    int a[2][3], sum = 0, even = 0;
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++) {
            cin >> a[i][j];
            sum += a[i][j];
            if (a[i][j] % 2 == 0) even++;
        }
    cout << "Қосынды: " << sum << "\\nЖұп сандар: " << even << "\\n";
    return 0;
}`
    },
    {
      id: 'l6_2', level: 'A',
      title: '2. Теріс элементтерді 0-ге ауыстыру',
      desc: '2×3 матрицадағы барлық теріс элементті 0-ге ауыстырып, жаңа матрицаны кесте түрінде шығарыңыз.',
      sampleIn: '-1 5 -3\n4 -2 7', sampleOut: '0 5 0\n4 0 7',
      hint: 'if (a[i][j] < 0) a[i][j] = 0;',
      solution: `#include <iostream>
using namespace std;

int main() {
    int a[2][3];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++) {
            cin >> a[i][j];
            if (a[i][j] < 0) a[i][j] = 0;
        }
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) cout << a[i][j] << " ";
        cout << "\\n";
    }
    return 0;
}`
    },
    {
      id: 'l6_3', level: 'B',
      title: '3. Әр жолдың қосындысы және әр бағанның максимумы',
      desc: '3×3 матрицаның әр жолының қосындысын және әр бағанының ең үлкен элементін шығарыңыз.',
      sampleIn: '1 2 3\n4 5 6\n7 8 9', sampleOut: 'Жолдар: 6 15 24\nБаған макс: 7 8 9',
      hint: 'Баған бойынша сыртқы цикл j, ішкі цикл i болады.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int a[3][3];
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++) cin >> a[i][j];

    cout << "Жолдар: ";
    for (int i = 0; i < 3; i++) {
        int s = 0;
        for (int j = 0; j < 3; j++) s += a[i][j];
        cout << s << " ";
    }
    cout << "\\nБаған макс: ";
    for (int j = 0; j < 3; j++) {
        int mx = a[0][j];
        for (int i = 1; i < 3; i++) if (a[i][j] > mx) mx = a[i][j];
        cout << mx << " ";
    }
    return 0;
}`
    },
    {
      id: 'l6_4', level: 'B',
      title: '4. Негізгі және қосалқы диагональ қосындылары',
      desc: '3×3 квадрат матрицаның негізгі (i == j) және қосалқы (i + j == N - 1) диагональдарының қосындысын табыңыз.',
      sampleIn: '1 2 3\n4 5 6\n7 8 9', sampleOut: 'Негізгі: 15\nҚосалқы: 15',
      hint: 'Бір ғана цикл: mainS += a[i][i]; secS += a[i][N - 1 - i];',
      solution: `#include <iostream>
using namespace std;

int main() {
    const int N = 3;
    int a[N][N];
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++) cin >> a[i][j];

    int mainS = 0, secS = 0;
    for (int i = 0; i < N; i++) {
        mainS += a[i][i];
        secS += a[i][N - 1 - i];
    }
    cout << "Негізгі: " << mainS << "\\nҚосалқы: " << secS << "\\n";
    return 0;
}`
    },
    {
      id: 'l6_5', level: 'C',
      title: '5. Максимум элементтің жолы мен бағаны',
      desc: '3×3 матрицадағы ең үлкен элементті және оның орналасқан жол, баған индекстерін табыңыз.',
      sampleIn: '2 8 1\n4 15 6\n7 3 9', sampleOut: 'Максимум: 15 (1-жол, 1-баған)',
      hint: 'maxR = 0, maxC = 0 сақтап, a[i][j] > a[maxR][maxC] шартын тексеріңіз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int a[3][3];
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++) cin >> a[i][j];
    int r = 0, c = 0;
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++)
            if (a[i][j] > a[r][c]) { r = i; c = j; }
    cout << "Максимум: " << a[r][c] << " (" << r << "-жол, " << c << "-баған)\\n";
    return 0;
}`
    },
    {
      id: 'l6_6', level: 'C',
      title: '6. Матрицаны транспонирлеу',
      desc: '2×3 матрицаны оқып, оның транспонирленген 3×2 түрін (b[j][i] = a[i][j]) құрып шығарыңыз.',
      sampleIn: '1 2 3\n4 5 6', sampleOut: '1 4\n2 5\n3 6',
      hint: 'int b[3][2]; b[j][i] = a[i][j];',
      solution: `#include <iostream>
using namespace std;

int main() {
    int a[2][3], b[3][2];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++) {
            cin >> a[i][j];
            b[j][i] = a[i][j];
        }
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 2; j++) cout << b[i][j] << " ";
        cout << "\\n";
    }
    return 0;
}`
    }
  ],

  // =========================================================================
  // 7-ДӘРІС: Жолдар мен символдық деректер
  // =========================================================================
  lec7: [
    {
      id: 'l7_1', level: 'A',
      title: '1. Жолдың бірінші және соңғы таңбасы',
      desc: 'getline арқылы жол енгізіңіз. Егер жол бос болмаса, оның бірінші (text[0]) және соңғы таңбасын шығарыңыз.',
      sampleIn: 'Astana', sampleOut: 'Бірінші: A\nСоңғы: a',
      hint: 'if (!text.empty()) text[0] және text[text.length() - 1].',
      solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    if (s.empty()) cout << "Жол бос\\n";
    else cout << "Бірінші: " << s[0] << "\\nСоңғы: " << s[s.length() - 1] << "\\n";
    return 0;
}`
    },
    {
      id: 'l7_2', level: 'A',
      title: '2. Жолдағы цифрлар мен бос орындар саны',
      desc: 'Мәтін енгізіп, ондағы цифрлар (isdigit) мен бос орындардың санын есептеңіз.',
      sampleIn: 'C++ 2026 курс 10', sampleOut: 'Цифрлар: 6\nБос орындар: 3',
      hint: '<cctype> кітапханасынан isdigit(static_cast<unsigned char>(ch)) қолданыңыз.',
      solution: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    int digits = 0, spaces = 0;
    for (char ch : s) {
        if (isdigit(static_cast<unsigned char>(ch))) digits++;
        if (ch == ' ') spaces++;
    }
    cout << "Цифрлар: " << digits << "\\nБос орындар: " << spaces << "\\n";
    return 0;
}`
    },
    {
      id: 'l7_3', level: 'A',
      title: '3. Жолды кері ретпен шығару',
      desc: 'Енгізілген жолды соңынан басына қарай кері шығарыңыз.',
      sampleIn: 'Code', sampleOut: 'edoC',
      hint: 'i = static_cast<int>(s.length()) - 1; i >= 0; i--',
      solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    for (int i = static_cast<int>(s.length()) - 1; i >= 0; i--) {
        cout << s[i];
    }
    cout << "\\n";
    return 0;
}`
    },
    {
      id: 'l7_4', level: 'B',
      title: '4. Барлық "a" әрпін "*" таңбасымен ауыстыру',
      desc: 'Жолдағы барлық кіші "a" таңбасын "*" таңбасына ауыстырып, нәтижені шығарыңыз.',
      sampleIn: 'banana', sampleOut: 'b*n*n*',
      hint: 'for (char& ch : s) if (ch == \'a\') ch = \'*\';',
      solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    for (char& ch : s) {
        if (ch == 'a') ch = '*';
    }
    cout << s << "\\n";
    return 0;
}`
    },
    {
      id: 'l7_5', level: 'B',
      title: '5. Бірінші бос орынға дейінгі және одан кейінгі бөлік',
      desc: 'find(\' \') және substr() әдістерін қолданып, жолды бірінші бос орын бойынша екіге бөліңіз.',
      sampleIn: 'Hello World C++', sampleOut: '1: Hello\n2: World C++',
      hint: 'pos = s.find(\' \'); s.substr(0, pos) және s.substr(pos + 1).',
      solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    size_t pos = s.find(' ');
    if (pos == string::npos) {
        cout << "Бос орын жоқ: " << s << "\\n";
    } else {
        cout << "1: " << s.substr(0, pos) << "\\n";
        cout << "2: " << s.substr(pos + 1) << "\\n";
    }
    return 0;
}`
    },
    {
      id: 'l7_6', level: 'C',
      title: '6. Сөйлемдегі сөздер саны (қатар бос орындармен)',
      desc: 'Сөйлемде бірнеше бос орын қатар тұруы мүмкін. Нақты сөздер санын дұрыс есептеңіз.',
      sampleIn: '  C++   is   awesome  ', sampleOut: 'Сөздер саны: 3',
      hint: 'inWord bool жалаушасын қолданыңыз: бос орын емес таңбадан сөз басталғанда count++.',
      solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    int words = 0;
    bool inWord = false;
    for (char ch : s) {
        if (ch != ' ' && !inWord) {
            words++;
            inWord = true;
        } else if (ch == ' ') {
            inWord = false;
        }
    }
    cout << "Сөздер саны: " << words << "\\n";
    return 0;
}`
    },
    {
      id: 'l7_7', level: 'C',
      title: '7. Сөйлемдегі ең ұзын сөзді табу',
      desc: 'Латын әріптерінен тұратын сөйлем берілген. Ондағы ең ұзын сөзді тауып шығарыңыз.',
      sampleIn: 'I love programming in Cpp', sampleOut: 'programming',
      hint: 'Ағымдағы сөзді cur айнымалысына жинап, бос орында best-пен салыстырыңыз.',
      solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, cur, best;
    getline(cin, s);
    s += ' ';
    for (char ch : s) {
        if (ch != ' ') cur += ch;
        else {
            if (cur.length() > best.length()) best = cur;
            cur.clear();
        }
    }
    cout << best << "\\n";
    return 0;
}`
    }
  ],

  // =========================================================================
  // 8-ДӘРІС: Функциялар
  // =========================================================================
  lec8: [
    {
      id: 'l8_1', level: 'A',
      title: '1. subtract және printDouble функциялары',
      desc: 'Екі бүтін санның айырмасын қайтаратын int subtract(int a, int b) және санның екі есесін шығаратын void printDouble(int x) функцияларын жазыңыз.',
      sampleIn: '10 4', sampleOut: 'Айырма: 6\nЕкі есесі: 12',
      hint: 'subtract return арқылы мән қайтарады, printDouble тек cout жасайды.',
      solution: `#include <iostream>
using namespace std;

int subtract(int a, int b) { return a - b; }
void printDouble(int x) { cout << "Екі есесі: " << x * 2 << "\\n"; }

int main() {
    int a, b;
    cin >> a >> b;
    int diff = subtract(a, b);
    cout << "Айырма: " << diff << "\\n";
    printDouble(diff);
    return 0;
}`
    },
    {
      id: 'l8_2', level: 'A',
      title: '2. isDivisibleByFive функциясы',
      desc: 'Санның 5-ке қалдықсыз бөлінетінін тексеретін bool isDivisibleByFive(int n) функциясын жазыңыз.',
      sampleIn: '25', sampleOut: 'Иә',
      hint: 'return n % 5 == 0;',
      solution: `#include <iostream>
using namespace std;

bool isDivisibleByFive(int n) {
    return n % 5 == 0;
}

int main() {
    int n;
    cin >> n;
    cout << (isDivisibleByFive(n) ? "Иә" : "Жоқ") << "\\n";
    return 0;
}`
    },
    {
      id: 'l8_3', level: 'B',
      title: '3. Үш санның орташа мәні (averageThree)',
      desc: 'Үш double санды қабылдап, олардың орташа мәнін қайтаратын double averageThree(double a, double b, double c) функциясын жазыңыз.',
      sampleIn: '4 7 10', sampleOut: '7',
      hint: 'return (a + b + c) / 3.0;',
      solution: `#include <iostream>
using namespace std;

double averageThree(double a, double b, double c) {
    return (a + b + c) / 3.0;
}

int main() {
    double a, b, c;
    cin >> a >> b >> c;
    cout << averageThree(a, b, c) << "\\n";
    return 0;
}`
    },
    {
      id: 'l8_4', level: 'B',
      title: '4. Сілтеме арқылы арттыру (increaseByTen) және ауыстыру (swapDouble)',
      desc: 'int& параметрі арқылы санды 10-ға арттыратын increaseByTen және екі double мәнін ауыстыратын swapDouble функцияларын жазыңыз.',
      sampleIn: '15\n2.5 8.1', sampleOut: '25\n8.1 2.5',
      hint: 'Параметр типінен кейін & қойыңыз: void swapDouble(double& a, double& b).',
      solution: `#include <iostream>
using namespace std;

void increaseByTen(int& x) { x += 10; }
void swapDouble(double& a, double& b) {
    double t = a; a = b; b = t;
}

int main() {
    int x; double a, b;
    cin >> x >> a >> b;
    increaseByTen(x);
    swapDouble(a, b);
    cout << x << "\\n" << a << " " << b << "\\n";
    return 0;
}`
    },
    {
      id: 'l8_5', level: 'C',
      title: '5. Бір функция арқылы квадрат пен кубты қайтару',
      desc: 'void calcPowers(int n, int& sq, int& cb) функциясы n санының квадраты мен кубын екі сілтеме параметріне жазсын.',
      sampleIn: '3', sampleOut: 'Квадраты: 9, Кубы: 27',
      hint: 'sq = n * n; cb = n * n * n;',
      solution: `#include <iostream>
using namespace std;

void calcPowers(int n, int& sq, int& cb) {
    sq = n * n;
    cb = n * n * n;
}

int main() {
    int n, sq, cb;
    cin >> n;
    calcPowers(n, sq, cb);
    cout << "Квадраты: " << sq << ", Кубы: " << cb << "\\n";
    return 0;
}`
    },
    {
      id: 'l8_6', level: 'C',
      title: '6. Бағаны тексеру және әріптік нәтиже шығару (2 функция)',
      desc: 'bool isValidScore(int s) (0–100 аралығын тексереді) және void printGrade(int s) функцияларын жазып бірге қолданыңыз.',
      sampleIn: '88', sampleOut: 'B',
      hint: 'main() ішінде алдымен isValidScore(s) тексеріп, true болса printGrade(s) шақырыңыз.',
      solution: `#include <iostream>
using namespace std;

bool isValidScore(int s) { return s >= 0 && s <= 100; }

void printGrade(int s) {
    if (s >= 90) cout << "A\\n";
    else if (s >= 75) cout << "B\\n";
    else if (s >= 50) cout << "C\\n";
    else cout << "F\\n";
}

int main() {
    int s;
    cin >> s;
    if (isValidScore(s)) printGrade(s);
    else cout << "Қате балл\\n";
    return 0;
}`
    }
  ],

  // =========================================================================
  // 9-ДӘРІС: Рекурсия
  // =========================================================================
  lec9: [
    {
      id: 'l9_1', level: 'A',
      title: '1. n-нен 1-ге дейінгі сандарды рекурсиямен шығару',
      desc: 'void countDown(int n) рекурсивті функциясын жазыңыз.',
      sampleIn: '5', sampleOut: '5 4 3 2 1',
      hint: 'Базалық жағдай: if (n <= 0) return; cout шақырудан бұрын тұрады.',
      solution: `#include <iostream>
using namespace std;

void countDown(int n) {
    if (n <= 0) return;
    cout << n << " ";
    countDown(n - 1);
}

int main() {
    int n; cin >> n;
    countDown(n);
    return 0;
}`
    },
    {
      id: 'l9_2', level: 'A',
      title: '2. 1-ден n-ге дейінгі сандардың көбейтіндісі (Факториал)',
      desc: 'n = 4 болғанда 24 қайтаратын long long factorial(int n) рекурсивті функциясын жазыңыз.',
      sampleIn: '4', sampleOut: '24',
      hint: 'if (n == 0) return 1; return n * factorial(n - 1);',
      solution: `#include <iostream>
using namespace std;

long long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main() {
    int n; cin >> n;
    cout << factorial(n) << "\\n";
    return 0;
}`
    },
    {
      id: 'l9_3', level: 'A',
      title: '3. Цифрлар қосындысы (digitSum)',
      desc: 'Берілген n санының цифрларының қосындысын рекурсиямен табыңыз (мысалы: 352 → 10).',
      sampleIn: '352', sampleOut: '10',
      hint: 'if (n == 0) return 0; return (n % 10) + digitSum(n / 10);',
      solution: `#include <iostream>
using namespace std;

int digitSum(int n) {
    if (n == 0) return 0;
    return (n % 10) + digitSum(n / 10);
}

int main() {
    int n; cin >> n;
    cout << digitSum(n) << "\\n";
    return 0;
}`
    },
    {
      id: 'l9_4', level: 'B',
      title: '4. Массивтегі оң элементтердің қосындысы (рекурсия)',
      desc: 'Массивтегі тек оң (> 0) элементтердің қосындысын рекурсия арқылы есептеңіз.',
      sampleIn: '5\n-3 4 -1 7 2', sampleOut: '13',
      hint: 'int add = (a[size - 1] > 0) ? a[size - 1] : 0; return add + posSum(a, size - 1);',
      solution: `#include <iostream>
using namespace std;

int posSum(const int a[], int size) {
    if (size == 0) return 0;
    int cur = (a[size - 1] > 0) ? a[size - 1] : 0;
    return cur + posSum(a, size - 1);
}

int main() {
    int a[5] = {-3, 4, -1, 7, 2};
    cout << posSum(a, 5) << "\\n";
    return 0;
}`
    },
    {
      id: 'l9_5', level: 'B',
      title: '5. Дәрежеге шығару power(a, n)',
      desc: 'a санын теріс емес n дәрежеге шығаратын рекурсивті power(a, n) функциясын жазыңыз.',
      sampleIn: '2 5', sampleOut: '32',
      hint: 'Базалық жағдай: n == 0 болса 1 қайтарады.',
      solution: `#include <iostream>
using namespace std;

long long power(int a, int n) {
    if (n == 0) return 1;
    return a * power(a, n - 1);
}

int main() {
    int a, n;
    cin >> a >> n;
    cout << power(a, n) << "\\n";
    return 0;
}`
    },
    {
      id: 'l9_6', level: 'C',
      title: '6. Жолдың палиндром екенін рекурсиямен тексеру',
      desc: 'Берілген сөздің палиндром екенін (мысалы: level) рекурсивті функция арқылы тексеріңіз.',
      sampleIn: 'level', sampleOut: 'Палиндром',
      hint: 'if (l >= r) return true; if (s[l] != s[r]) return false; return isPal(s, l + 1, r - 1);',
      solution: `#include <iostream>
#include <string>
using namespace std;

bool isPal(const string& s, int l, int r) {
    if (l >= r) return true;
    if (s[l] != s[r]) return false;
    return isPal(s, l + 1, r - 1);
}

int main() {
    string s;
    cin >> s;
    cout << (isPal(s, 0, static_cast<int>(s.length()) - 1) ? "Палиндром" : "Палиндром емес") << "\\n";
    return 0;
}`
    }
  ],

  // =========================================================================
  // 10-ДӘРІС: Көрсеткіштер
  // =========================================================================
  lec10: [
    {
      id: 'l10_1', level: 'A',
      title: '1. Баға мәні мен адресін көрсеткішпен шығару',
      desc: 'price = 2400 айнымалысына pricePtr көрсеткішін байлап, *pricePtr арқылы мәнін және pricePtr арқылы адресін шығарыңыз.',
      sampleIn: '(енгізу жоқ)', sampleOut: 'Мәні: 2400\nАдресі: 0x...',
      hint: 'int* pricePtr = &price;',
      solution: `#include <iostream>
using namespace std;

int main() {
    int price = 2400;
    int* pricePtr = &price;
    cout << "Мәні: " << *pricePtr << "\\n";
    cout << "Адресі: " << pricePtr << "\\n";
    return 0;
}`
    },
    {
      id: 'l10_2', level: 'A',
      title: '2. Бос көрсеткішті (nullptr) қауіпсіз тексеру',
      desc: 'score = 75 құрыңыз. Алдымен scorePtr = nullptr қойыңыз, кейін &score беріп, if (scorePtr != nullptr) шартымен мәнін шығарыңыз.',
      sampleIn: '(енгізу жоқ)', sampleOut: '75',
      hint: 'if (scorePtr != nullptr) cout << *scorePtr;',
      solution: `#include <iostream>
using namespace std;

int main() {
    int score = 75;
    int* scorePtr = nullptr;
    scorePtr = &score;
    if (scorePtr != nullptr) {
        cout << *scorePtr << "\\n";
    }
    return 0;
}`
    },
    {
      id: 'l10_3', level: 'A',
      title: '3. Қалдық санын көрсеткіш арқылы өзгерту',
      desc: 'stock = 12 айнымалысына stockPtr көрсеткіші арқылы 8 қосып, экранға 20 шығарыңыз.',
      sampleIn: '(енгізу жоқ)', sampleOut: '20',
      hint: '*stockPtr += 8;',
      solution: `#include <iostream>
using namespace std;

int main() {
    int stock = 12;
    int* stockPtr = &stock;
    *stockPtr += 8;
    cout << stock << "\\n";
    return 0;
}`
    },
    {
      id: 'l10_4', level: 'B',
      title: '4. Массивтің жұп элементтерін көрсеткішпен шығару',
      desc: '{7, 14, 21, 28, 35} массивінен *(ptr + i) арифметикасы арқылы тек жұп элементтерді шығарыңыз.',
      sampleIn: '(енгізу жоқ)', sampleOut: '14 28',
      hint: 'int* ptr = arr; if (*(ptr + i) % 2 == 0) cout << *(ptr + i);',
      solution: `#include <iostream>
using namespace std;

int main() {
    int arr[5] = {7, 14, 21, 28, 35};
    int* ptr = arr;
    for (int i = 0; i < 5; i++) {
        if (*(ptr + i) % 2 == 0) cout << *(ptr + i) << " ";
    }
    cout << "\\n";
    return 0;
}`
    },
    {
      id: 'l10_5', level: 'B',
      title: '5. Санға бес қосатын addFive(int* p) функциясы',
      desc: 'Санның адресін қабылдап, оның мәніне 5 қосатын addFive функциясын жазыңыз (value = 8 → 13).',
      sampleIn: '8', sampleOut: '13',
      hint: 'if (p != nullptr) *p += 5;',
      solution: `#include <iostream>
using namespace std;

void addFive(int* p) {
    if (p != nullptr) *p += 5;
}

int main() {
    int value = 8;
    addFive(&value);
    cout << value << "\\n";
    return 0;
}`
    },
    {
      id: 'l10_6', level: 'C',
      title: '6. Екі санның үлкенін табатын printLarger(const int* a, const int* b)',
      desc: 'Екі бүтін санның адрестерін const көрсеткіш арқылы қабылдап, үлкен мәнді экранға шығаратын функция жазыңыз.',
      sampleIn: '18 27', sampleOut: '27',
      hint: 'const int* мәндерді кездейсоқ өзгертуден қорғайды. nullptr тексеріңіз.',
      solution: `#include <iostream>
using namespace std;

void printLarger(const int* a, const int* b) {
    if (a == nullptr || b == nullptr) return;
    cout << (*a > *b ? *a : *b) << "\\n";
}

int main() {
    int first = 18, second = 27;
    printLarger(&first, &second);
    return 0;
}`
    }
  ],

  // =========================================================================
  // 11-ДӘРІС: Динамикалық жад (new, delete, vector)
  // =========================================================================
  lec11: [
    {
      id: 'l11_1', level: 'A',
      title: '1. Динамикалық бүтін сан құру және босату',
      desc: 'new арқылы бір бүтін санға жад бөліп, 18 мәнін беріңіз, шығарыңыз және delete + nullptr арқылы қауіпсіз босатыңыз.',
      sampleIn: '(енгізу жоқ)', sampleOut: '18',
      hint: 'int* p = new int(18); ... delete p; p = nullptr;',
      solution: `#include <iostream>
using namespace std;

int main() {
    int* p = new int(18);
    cout << *p << "\\n";
    delete p;
    p = nullptr;
    return 0;
}`
    },
    {
      id: 'l11_2', level: 'A',
      title: '2. Динамикалық санның мәнін өзгерту',
      desc: 'new арқылы 40 мәні бар score динамикалық санын құрып, *score арқылы 15 қосыңыз, нәтижені шығарып жадты босатыңыз.',
      sampleIn: '(енгізу жоқ)', sampleOut: '55',
      hint: '*score += 15;',
      solution: `#include <iostream>
using namespace std;

int main() {
    int* score = new int(40);
    *score += 15;
    cout << *score << "\\n";
    delete score;
    score = nullptr;
    return 0;
}`
    },
    {
      id: 'l11_3', level: 'B',
      title: '3. n элементті динамикалық массивті 5-тен бастап толтыру',
      desc: 'n санын оқып, new int[n] арқылы массив құрыңыз, оны 5, 6, 7, ... сандарымен толтырып шығарыңыз және delete[] жасаңыз.',
      sampleIn: '4', sampleOut: '5 6 7 8',
      hint: 'if (n <= 0) return 0; a[i] = 5 + i; соңында delete[] a; a = nullptr;',
      solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n <= 0) return 0;
    int* a = new int[n];
    for (int i = 0; i < n; i++) {
        a[i] = 5 + i;
        cout << a[i] << " ";
    }
    cout << "\\n";
    delete[] a;
    a = nullptr;
    return 0;
}`
    },
    {
      id: 'l11_4', level: 'B',
      title: '4. Динамикалық массивтегі оң сандар саны мен қосындысы',
      desc: 'Пайдаланушы енгізген n элементті динамикалық массивтегі оң сандардың санын және қосындысын тауып, жадты босатыңыз.',
      sampleIn: '5\n-2 4 0 9 -1', sampleOut: 'Оң сандар: 2\nҚосындысы: 13',
      hint: 'Массив үшін міндетті түрде delete[] қолданыңыз.',
      solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n <= 0) return 0;
    int* a = new int[n];
    int cnt = 0, sum = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        if (a[i] > 0) { cnt++; sum += a[i]; }
    }
    cout << "Оң сандар: " << cnt << "\\nҚосындысы: " << sum << "\\n";
    delete[] a;
    a = nullptr;
    return 0;
}`
    },
    {
      id: 'l11_5', level: 'C',
      title: '5. Қауіпсіз балама: std::vector<int> арқылы орташа мән',
      desc: 'new/delete орнына #include <vector> қолданып, n бүтін санды vector<int> ішіне оқып, олардың орташа мәні мен максимумын табыңыз.',
      sampleIn: '4\n10 20 30 40', sampleOut: 'Орташа: 25\nМаксимум: 40',
      hint: 'vector<int> v(n); — жадты өзі автоматты бөледі және босатады!',
      solution: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n <= 0) return 0;
    vector<int> v(n);
    int sum = 0;
    for (int i = 0; i < n; i++) {
        cin >> v[i];
        sum += v[i];
    }
    int mx = v[0];
    for (int i = 1; i < n; i++) if (v[i] > mx) mx = v[i];
    cout << "Орташа: " << static_cast<double>(sum) / n << "\\n";
    cout << "Максимум: " << mx << "\\n";
    return 0;
}`
    }
  ]
};
