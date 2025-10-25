let inputEl = document.getElementById("searchInput");
let allNames = document.getElementsByClassName("name");
let ulEl = document.getElementById("results");

inputEl.addEventListener("keyup", (e) => {
  let searchQuery = e.target.value.toLowerCase();
  // console.log(allNames[0].textContent);
  /*   for (let i = 0; i < allNames.length; i++) {
    let currentNames = allNames[i].textContent.toLocaleLowerCase();
    /*     if (searchQuery === currentNames || searchQuery === "") {
      allNames[i].style.display = "block";
    } else {
      allNames[i].style.display = "none";
    } */ // this if you want all work not one word

  // this if you want one word
  /* if (currentNames.includes(searchQuery) || searchQuery === "") {
      allNames[i].style.display = "block";
    } else {
      allNames[i].style.display = "none";
    }
  } */

  // لازم احول ل array عن طريق Array.from لانها htmlcollection
  Array.from(allNames).forEach((name) => {
    let currentNames = name.textContent.toLocaleLowerCase();
    name.style.display =
      currentNames.includes(searchQuery) || searchQuery === ""
        ? "block"
        : "none";

    /*if (currentNames.includes(searchQuery) || searchQuery === "") {
      name.style.display = "block";
    } else {
      name.style.display = "none";
    }*/
  });
});

/*| الفئة                 | الحدث        | بيحصل امتى                             | مثال بسيط                    |
| --------------------- | ------------ | -------------------------------------- | ---------------------------- |
| 🧠 **لوحة المفاتيح**  | `keydown`    | أول ما تضغط على الزر                   | يكتب في الكونسول: "زر اتضغط" |
|                       | `keyup`      | لما ترفع صباعك عن الزر                 | يتحقق من `event.key`         |
|                       | `keypress`   | لما تضغط على زر بيكتب حرف (قديم)       | نادر الاستخدام حاليًا        |
| 🖱️ **الماوس**        | `click`      | كليك عادي                              | يطبع "اتكبس الزر"            |
|                       | `dblclick`   | كليك مزدوج                             | يغيّر لون العنصر             |
|                       | `mousemove`  | تحريك الماوس                           | يطبع الإحداثيات              |
|                       | `mouseenter` | الماوس يدخل على العنصر                 | يغيّر اللون مؤقتًا           |
|                       | `mouseleave` | الماوس يخرج من العنصر                  | يرجّع اللون                  |
| ✍️ **الإدخال**        | `input`      | كل حرف المستخدم يكتبه                  | يحدث القيمة فورًا            |
|                       | `change`     | بعد ما المستخدم يغير ويخرج من الـinput | يتحقق من القيمة              |
| 📄 **النماذج**        | `submit`     | عند الضغط على زر الإرسال               | يمنع reload ويعالج البيانات  |
|                       | `reset`      | لما الفورم يتعمله reset                | يرجّع القيم الأصلية          |
| 🌐 **الصفحة/النافذة** | `load`       | الصفحة خلصت تحميل                      | يعرض رسالة ترحيب             |
|                       | `scroll`     | أثناء التمرير                          | يظهر زر "إلى الأعلى"         |
|                       | `resize`     | تغيير حجم الشاشة                       | يطبع الحجم الجديد            |
| 🔆 **التركيز**        | `focus`      | العنصر أخذ التركيز                     | يغيّر الإطار                 |
|                       | `blur`       | العنصر فقد التركيز                     | يرجّع الإطار الأصلي          |
| 📱 **اللمس (موبايل)** | `touchstart` | أول لمس للشاشة                         | يغيّر الخلفية                |
|                       | `touchmove`  | أثناء السحب                            | يتتبع الحركة                 |
|                       | `touchend`   | لما تسيب الشاشة                        | يرجع للوضع الطبيعي           |
*/

/*
| المقارنة             | HTMLCollection        | NodeList                                      |
| -------------------- | --------------------- | --------------------------------------------- |
| بيرجع من             | `getElementsBy...`    | `querySelectorAll`                            |
| النوع                | حي (Live)             | ثابت (Static)                                 |
| الدوال المتاحة       | بسيط (مفيهوش forEach) | فيه `.forEach()`                              |
| العناصر اللي يحتويها | عناصر HTML فقط        | أي نوع من الـ nodes (نصوص، تعليقات، عناصر...) |

 */
