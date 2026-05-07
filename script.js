/**
 * ⚔️ MATH DUEL ⚔️
 * Enhanced Script with CSV Parsing and NCERT Menu
 */

// Game State
const state = {
    screen: 'menu',
    playerHP: 100,
    enemyHP: 100,
    currentQuestion: null,
    selectedAnswerIndex: -1,
    timeLeft: 100,
    timerActive: false,
    difficulty: 1,
    isAnimating: false,

    // CSV Data
    questionsData: [],
    embeddedCSV: `standard|subject|topic|question|answer|choices|difficulty
1|EVS|Water|Standard 1 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|2
1|English|Literature|Standard 1 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|3
1|EVS|Animals|Standard 1 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|3
1|Mathematics|Arithmetic|Standard 1 Arithmetic Question: What is 1 - 4?|-3|-4::0::-3::-6|4
1|EVS|Animals|Standard 1 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|2
1|EVS|Plants|Standard 1 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|2
1|Hindi|Sahitya|Standard 1 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|2
1|EVS|Environment|Standard 1 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|3
1|Mathematics|Calculus|Standard 1 Calculus Question: What is 9 + 10?|19|20::15::19::38|4
1|EVS|Environment|Standard 1 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|1
1|Mathematics|Arithmetic|Standard 1 Arithmetic Question: What is 4 * 6?|24|48::29::24::22|3
1|English|Vocabulary|Standard 1 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|4
1|Mathematics|Calculus|Standard 1 Calculus Question: What is 10 * 3?|30|27::30::34::60|1
1|Hindi|Sahitya|Standard 1 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|5
1|English|Vocabulary|Standard 1 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|4
1|EVS|Environment|Standard 1 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|5
1|Mathematics|Calculus|Standard 1 Calculus Question: What is 9 * 10?|90|88::90::93::180|3
1|English|Vocabulary|Standard 1 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|2
1|EVS|Environment|Standard 1 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|4
1|Hindi|Sahitya|Standard 1 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|5
1|English|Literature|Standard 1 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|2
1|English|Grammar|Standard 1 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|5
1|EVS|Plants|Standard 1 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|2
1|EVS|Animals|Standard 1 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|3
1|Mathematics|Arithmetic|Standard 1 Arithmetic Question: What is 3 + 4?|7|4::14::7::10|5
1|EVS|Animals|Standard 1 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|4
1|Mathematics|Arithmetic|Standard 1 Arithmetic Question: What is 6 * 8?|48|96::48::53::43|3
1|English|Vocabulary|Standard 1 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|2
1|Mathematics|Calculus|Standard 1 Calculus Question: What is 4 * 10?|40|37::40::80::45|2
1|English|Grammar|Standard 1 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|1
1|Mathematics|Calculus|Standard 1 Calculus Question: What is 1 * 4?|4|4::2::6::8|1
1|Mathematics|Arithmetic|Standard 1 Arithmetic Question: What is 7 * 3?|21|22::42::21::17|1
1|Mathematics|Geometry|Standard 1 Geometry Question: What is 6 * 6?|36|37::36::72::34|4
1|EVS|Animals|Standard 1 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|3
1|EVS|Plants|Standard 1 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|4
1|EVS|Environment|Standard 1 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|1
1|EVS|Animals|Standard 1 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|4
1|Mathematics|Geometry|Standard 1 Geometry Question: What is 9 * 2?|18|18::36::13::23|5
1|Mathematics|Trigonometry|Standard 1 Trigonometry Question: What is 1 - 10?|-9|-9::-10::-18::-4|4
1|Mathematics|Algebra|Standard 1 Algebra Question: What is 7 * 5?|35|38::31::35::70|3
1|English|Vocabulary|Standard 1 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|2
1|English|Vocabulary|Standard 1 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|2
1|EVS|Environment|Standard 1 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|1
1|Hindi|Sahitya|Standard 1 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|5
1|Mathematics|Trigonometry|Standard 1 Trigonometry Question: What is 4 + 10?|14|9::28::14::19|5
1|English|Vocabulary|Standard 1 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|5
1|EVS|Plants|Standard 1 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|2
1|English|Grammar|Standard 1 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|2
1|EVS|Animals|Standard 1 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|2
1|EVS|Plants|Standard 1 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 1?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|5
2|English|Grammar|Standard 2 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|4
2|Hindi|Vyakaran|Standard 2 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|1
2|EVS|Plants|Standard 2 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|2
2|EVS|Water|Standard 2 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|1
2|Hindi|Vyakaran|Standard 2 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|1
2|English|Vocabulary|Standard 2 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|2
2|EVS|Plants|Standard 2 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|3
2|Hindi|Sahitya|Standard 2 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|5
2|EVS|Water|Standard 2 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|3
2|English|Grammar|Standard 2 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|5
2|EVS|Water|Standard 2 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|4
2|Hindi|Vyakaran|Standard 2 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|2
2|Mathematics|Arithmetic|Standard 2 Arithmetic Question: What is 9 - 10?|-1|-6::-2::-1::1|1
2|Hindi|Sahitya|Standard 2 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|5
2|Mathematics|Geometry|Standard 2 Geometry Question: What is 19 - 2?|17|34::13::20::17|3
2|Mathematics|Geometry|Standard 2 Geometry Question: What is 16 - 7?|9|9::8::18::12|4
2|EVS|Animals|Standard 2 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|5
2|Hindi|Sahitya|Standard 2 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|3
2|Mathematics|Arithmetic|Standard 2 Arithmetic Question: What is 15 - 17?|-2|-2::-4::-7::2|4
2|English|Vocabulary|Standard 2 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|1
2|Mathematics|Probability|Standard 2 Probability Question: What is 12 + 9?|21|42::19::24::21|2
2|Mathematics|Calculus|Standard 2 Calculus Question: What is 7 * 11?|77|77::74::154::78|1
2|EVS|Water|Standard 2 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|1
2|Hindi|Sahitya|Standard 2 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|3
2|Mathematics|Calculus|Standard 2 Calculus Question: What is 18 - 17?|1|2::2::1::-3|4
2|English|Literature|Standard 2 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|1
2|English|Literature|Standard 2 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|5
2|EVS|Water|Standard 2 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|1
2|Hindi|Sahitya|Standard 2 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|4
2|EVS|Animals|Standard 2 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|4
2|Mathematics|Trigonometry|Standard 2 Trigonometry Question: What is 11 + 12?|23|27::46::21::23|4
2|Mathematics|Trigonometry|Standard 2 Trigonometry Question: What is 20 * 8?|160|155::161::160::320|4
2|Hindi|Sahitya|Standard 2 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|5
2|Hindi|Sahitya|Standard 2 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|1
2|Hindi|Sahitya|Standard 2 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|3
2|EVS|Animals|Standard 2 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|4
2|Mathematics|Calculus|Standard 2 Calculus Question: What is 11 * 16?|176|177::174::176::352|4
2|EVS|Environment|Standard 2 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|1
2|English|Vocabulary|Standard 2 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|3
2|Hindi|Vyakaran|Standard 2 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|3
2|English|Literature|Standard 2 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|1
2|Mathematics|Calculus|Standard 2 Calculus Question: What is 19 * 16?|304|303::304::306::608|3
2|English|Vocabulary|Standard 2 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|1
2|English|Literature|Standard 2 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|2
2|Mathematics|Probability|Standard 2 Probability Question: What is 17 - 9?|8|7::16::8::9|5
2|Hindi|Vyakaran|Standard 2 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|2
2|English|Vocabulary|Standard 2 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|1
2|Hindi|Sahitya|Standard 2 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|3
2|English|Grammar|Standard 2 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|4
2|Hindi|Vyakaran|Standard 2 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 2?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|4
3|Mathematics|Algebra|Standard 3 Algebra Question: What is 6 - 22?|-16|-15::-32::-18::-16|3
3|Hindi|Sahitya|Standard 3 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|1
3|Mathematics|Geometry|Standard 3 Geometry Question: What is 8 - 29?|-21|-25::-21::-42::-20|2
3|Mathematics|Algebra|Standard 3 Algebra Question: What is 15 - 22?|-7|-12::-7::-14::-6|1
3|Mathematics|Probability|Standard 3 Probability Question: What is 26 * 7?|182|181::183::364::182|3
3|English|Grammar|Standard 3 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|2
3|EVS|Animals|Standard 3 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|3
3|English|Literature|Standard 3 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|2
3|EVS|Environment|Standard 3 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|3
3|EVS|Plants|Standard 3 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|3
3|EVS|Environment|Standard 3 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|3
3|Hindi|Sahitya|Standard 3 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|5
3|English|Vocabulary|Standard 3 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong C::Wrong A::Correct Option::Wrong B|1
3|Mathematics|Algebra|Standard 3 Algebra Question: What is 18 + 11?|29|31::27::58::29|3
3|English|Literature|Standard 3 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|2
3|EVS|Animals|Standard 3 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|4
3|EVS|Water|Standard 3 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|1
3|Hindi|Sahitya|Standard 3 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|1
3|EVS|Plants|Standard 3 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|2
3|Hindi|Sahitya|Standard 3 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|3
3|EVS|Animals|Standard 3 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|4
3|Mathematics|Algebra|Standard 3 Algebra Question: What is 29 * 13?|377|377::379::376::754|3
3|Hindi|Vyakaran|Standard 3 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|1
3|Mathematics|Arithmetic|Standard 3 Arithmetic Question: What is 18 - 19?|-1|-1::-4::-2::1|4
3|Hindi|Vyakaran|Standard 3 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|4
3|Mathematics|Probability|Standard 3 Probability Question: What is 1 - 22?|-21|-42::-21::-18::-22|4
3|English|Literature|Standard 3 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|1
3|Mathematics|Probability|Standard 3 Probability Question: What is 27 * 1?|27|22::27::54::30|5
3|EVS|Water|Standard 3 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong C::Wrong A::Correct Option::Wrong B|4
3|Hindi|Sahitya|Standard 3 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|3
3|English|Vocabulary|Standard 3 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|5
3|EVS|Environment|Standard 3 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|3
3|English|Literature|Standard 3 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|2
3|Mathematics|Geometry|Standard 3 Geometry Question: What is 5 * 12?|60|60::65::59::120|2
3|EVS|Environment|Standard 3 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|1
3|EVS|Water|Standard 3 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|1
3|Hindi|Sahitya|Standard 3 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|5
3|Mathematics|Geometry|Standard 3 Geometry Question: What is 8 - 4?|4|9::2::8::4|4
3|EVS|Plants|Standard 3 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|5
3|Mathematics|Algebra|Standard 3 Algebra Question: What is 4 + 30?|34|68::34::37::30|3
3|English|Grammar|Standard 3 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|3
3|Hindi|Sahitya|Standard 3 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|4
3|Hindi|Vyakaran|Standard 3 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|2
3|Hindi|Vyakaran|Standard 3 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|4
3|English|Literature|Standard 3 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|2
3|English|Literature|Standard 3 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|2
3|English|Vocabulary|Standard 3 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|1
3|Mathematics|Algebra|Standard 3 Algebra Question: What is 14 + 30?|44|44::40::88::47|4
3|Mathematics|Algebra|Standard 3 Algebra Question: What is 28 * 6?|168|173::168::336::167|2
3|English|Vocabulary|Standard 3 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 3?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|5
4|Hindi|Vyakaran|Standard 4 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|3
4|English|Grammar|Standard 4 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|4
4|Hindi|Sahitya|Standard 4 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|4
4|English|Grammar|Standard 4 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|3
4|English|Literature|Standard 4 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|4
4|English|Literature|Standard 4 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|3
4|English|Literature|Standard 4 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|3
4|EVS|Plants|Standard 4 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|5
4|English|Vocabulary|Standard 4 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|5
4|Hindi|Vyakaran|Standard 4 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|5
4|Mathematics|Calculus|Standard 4 Calculus Question: What is 26 - 19?|7|14::12::2::7|1
4|EVS|Environment|Standard 4 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|2
4|Hindi|Vyakaran|Standard 4 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|5
4|Mathematics|Calculus|Standard 4 Calculus Question: What is 14 - 38?|-24|-28::-48::-21::-24|4
4|Mathematics|Arithmetic|Standard 4 Arithmetic Question: What is 6 - 23?|-17|-16::-17::-21::-34|5
4|English|Vocabulary|Standard 4 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|3
4|EVS|Environment|Standard 4 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|4
4|Hindi|Sahitya|Standard 4 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|2
4|Hindi|Sahitya|Standard 4 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|5
4|EVS|Water|Standard 4 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|3
4|English|Vocabulary|Standard 4 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|3
4|EVS|Water|Standard 4 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|2
4|Mathematics|Calculus|Standard 4 Calculus Question: What is 37 + 6?|43|86::45::38::43|1
4|Mathematics|Probability|Standard 4 Probability Question: What is 13 - 5?|8|12::8::16::7|1
4|English|Grammar|Standard 4 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|3
4|Hindi|Vyakaran|Standard 4 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|1
4|Mathematics|Arithmetic|Standard 4 Arithmetic Question: What is 5 - 7?|-2|-2::-5::1::-4|4
4|Mathematics|Algebra|Standard 4 Algebra Question: What is 20 - 25?|-5|-5::-3::-10::-9|1
4|English|Grammar|Standard 4 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|2
4|Hindi|Vyakaran|Standard 4 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|4
4|English|Literature|Standard 4 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|2
4|Hindi|Vyakaran|Standard 4 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|4
4|Hindi|Vyakaran|Standard 4 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|3
4|English|Vocabulary|Standard 4 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|4
4|EVS|Water|Standard 4 EVS - Water Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|2
4|English|Literature|Standard 4 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|4
4|Hindi|Sahitya|Standard 4 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|1
4|Mathematics|Trigonometry|Standard 4 Trigonometry Question: What is 4 * 22?|88|176::88::91::84|3
4|English|Literature|Standard 4 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|5
4|Hindi|Sahitya|Standard 4 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|2
4|EVS|Environment|Standard 4 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|1
4|English|Vocabulary|Standard 4 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|4
4|English|Vocabulary|Standard 4 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|4
4|EVS|Environment|Standard 4 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|3
4|Mathematics|Probability|Standard 4 Probability Question: What is 15 * 30?|450|450::454::900::449|3
4|English|Grammar|Standard 4 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|2
4|Mathematics|Calculus|Standard 4 Calculus Question: What is 27 - 15?|12|24::14::12::8|5
4|Hindi|Vyakaran|Standard 4 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|5
4|English|Grammar|Standard 4 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|4
4|English|Vocabulary|Standard 4 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 4?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|2
5|EVS|Plants|Standard 5 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|2
5|Mathematics|Trigonometry|Standard 5 Trigonometry Question: What is 27 * 1?|27|54::27::30::23|5
5|EVS|Animals|Standard 5 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|5
5|Mathematics|Geometry|Standard 5 Geometry Question: What is 38 + 19?|57|114::54::57::61|5
5|English|Vocabulary|Standard 5 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|3
5|English|Vocabulary|Standard 5 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|3
5|EVS|Environment|Standard 5 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|5
5|Mathematics|Algebra|Standard 5 Algebra Question: What is 14 + 32?|46|50::92::45::46|4
5|Hindi|Sahitya|Standard 5 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|1
5|Hindi|Sahitya|Standard 5 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|2
5|EVS|Animals|Standard 5 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|2
5|English|Grammar|Standard 5 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|1
5|Hindi|Vyakaran|Standard 5 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|2
5|EVS|Animals|Standard 5 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|2
5|EVS|Plants|Standard 5 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|5
5|Hindi|Sahitya|Standard 5 Hindi - Sahitya Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|2
5|English|Vocabulary|Standard 5 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|2
5|English|Grammar|Standard 5 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|2
5|Hindi|Vyakaran|Standard 5 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|1
5|English|Literature|Standard 5 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|1
5|Mathematics|Geometry|Standard 5 Geometry Question: What is 44 + 5?|49|49::98::54::45|5
5|English|Literature|Standard 5 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|3
5|Mathematics|Calculus|Standard 5 Calculus Question: What is 38 - 26?|12|12::7::17::24|2
5|Mathematics|Probability|Standard 5 Probability Question: What is 42 * 21?|882|1764::886::882::880|3
5|English|Vocabulary|Standard 5 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|3
5|EVS|Animals|Standard 5 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|1
5|Mathematics|Arithmetic|Standard 5 Arithmetic Question: What is 43 - 21?|22|22::26::44::17|4
5|English|Grammar|Standard 5 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|2
5|Mathematics|Trigonometry|Standard 5 Trigonometry Question: What is 12 - 45?|-33|-28::-36::-33::-66|4
5|English|Grammar|Standard 5 English - Grammar Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|5
5|Mathematics|Algebra|Standard 5 Algebra Question: What is 40 * 7?|280|278::280::284::560|2
5|EVS|Plants|Standard 5 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|3
5|Mathematics|Calculus|Standard 5 Calculus Question: What is 2 * 39?|78|156::77::83::78|4
5|Mathematics|Calculus|Standard 5 Calculus Question: What is 31 + 45?|76|77::152::73::76|5
5|Mathematics|Probability|Standard 5 Probability Question: What is 1 - 45?|-44|-48::-40::-88::-44|1
5|Hindi|Vyakaran|Standard 5 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|4
5|English|Vocabulary|Standard 5 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|5
5|EVS|Plants|Standard 5 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|3
5|Hindi|Vyakaran|Standard 5 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|1
5|Hindi|Vyakaran|Standard 5 Hindi - Vyakaran Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|2
5|English|Literature|Standard 5 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|2
5|EVS|Environment|Standard 5 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|5
5|Mathematics|Arithmetic|Standard 5 Arithmetic Question: What is 4 * 4?|16|11::18::16::32|3
5|EVS|Plants|Standard 5 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|2
5|English|Vocabulary|Standard 5 English - Vocabulary Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|4
5|Mathematics|Geometry|Standard 5 Geometry Question: What is 18 - 41?|-23|-28::-46::-22::-23|4
5|EVS|Animals|Standard 5 EVS - Animals Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|1
5|English|Literature|Standard 5 English - Literature Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|2
5|EVS|Environment|Standard 5 EVS - Environment Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Wrong C::Wrong A::Correct Option::Wrong B|2
5|EVS|Plants|Standard 5 EVS - Plants Question: This is a sample question for testing. Which of the following is correct for standard 5?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|3
6|Social Science|Civics|Standard 6 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|5
6|Science|Chemistry|Standard 6 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|4
6|Social Science|Economics|Standard 6 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|4
6|Science|Physics|Standard 6 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|2
6|Science|Biology|Standard 6 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|4
6|Science|Chemistry|Standard 6 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|4
6|Social Science|Geography|Standard 6 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|4
6|Mathematics|Geometry|Standard 6 Geometry Question: What is 50 - 13?|37|37::74::32::40|1
6|Science|Physics|Standard 6 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|3
6|Mathematics|Arithmetic|Standard 6 Arithmetic Question: What is 11 - 11?|0|0::0::-2::3|4
6|Science|Physics|Standard 6 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|5
6|Science|Physics|Standard 6 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|4
6|Mathematics|Geometry|Standard 6 Geometry Question: What is 31 * 20?|620|1240::620::624::616|4
6|Social Science|Civics|Standard 6 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|3
6|Mathematics|Trigonometry|Standard 6 Trigonometry Question: What is 18 - 32?|-14|-17::-28::-14::-12|1
6|Mathematics|Trigonometry|Standard 6 Trigonometry Question: What is 49 * 49?|2401|2396::4802::2401::2405|3
6|Social Science|Civics|Standard 6 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|1
6|Social Science|Geography|Standard 6 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|2
6|Mathematics|Trigonometry|Standard 6 Trigonometry Question: What is 51 * 48?|2448|2443::4896::2448::2450|5
6|Science|Chemistry|Standard 6 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|3
6|Social Science|History|Standard 6 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|3
6|Social Science|Economics|Standard 6 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|2
6|Science|Biology|Standard 6 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|2
6|Mathematics|Trigonometry|Standard 6 Trigonometry Question: What is 32 + 49?|81|162::81::85::79|3
6|Social Science|Civics|Standard 6 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|1
6|Science|Physics|Standard 6 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong C::Wrong A::Correct Option::Wrong B|4
6|Social Science|Civics|Standard 6 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|1
6|Social Science|History|Standard 6 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|2
6|Mathematics|Probability|Standard 6 Probability Question: What is 4 + 7?|11|12::11::6::22|1
6|Science|Chemistry|Standard 6 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|3
6|Social Science|Civics|Standard 6 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|4
6|Science|Biology|Standard 6 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|5
6|Science|Biology|Standard 6 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|2
6|Science|Biology|Standard 6 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|2
6|Mathematics|Probability|Standard 6 Probability Question: What is 53 * 59?|3127|3127::3122::6254::3130|5
6|Social Science|History|Standard 6 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|5
6|Science|Chemistry|Standard 6 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|5
6|Science|Biology|Standard 6 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|3
6|Science|Biology|Standard 6 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|1
6|Social Science|Civics|Standard 6 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|5
6|Science|Physics|Standard 6 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|3
6|Mathematics|Probability|Standard 6 Probability Question: What is 14 + 17?|31|62::31::27::36|3
6|Mathematics|Algebra|Standard 6 Algebra Question: What is 34 * 51?|1734|1734::3468::1730::1735|5
6|Social Science|Civics|Standard 6 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|1
6|Social Science|Civics|Standard 6 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|3
6|Social Science|Civics|Standard 6 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|5
6|Social Science|Civics|Standard 6 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|2
6|Mathematics|Geometry|Standard 6 Geometry Question: What is 29 * 36?|1044|1041::1044::2088::1047|3
6|Mathematics|Algebra|Standard 6 Algebra Question: What is 11 + 16?|27|29::54::24::27|4
6|Social Science|Geography|Standard 6 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 6?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|3
7|Science|Physics|Standard 7 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|4
7|Mathematics|Trigonometry|Standard 7 Trigonometry Question: What is 55 + 25?|80|85::76::160::80|3
7|Mathematics|Arithmetic|Standard 7 Arithmetic Question: What is 15 - 4?|11|9::22::11::14|5
7|Science|Chemistry|Standard 7 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|2
7|Science|Biology|Standard 7 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|1
7|Social Science|Geography|Standard 7 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|3
7|Mathematics|Arithmetic|Standard 7 Arithmetic Question: What is 66 * 7?|462|924::462::465::461|1
7|Science|Biology|Standard 7 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|5
7|Social Science|Civics|Standard 7 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|3
7|Mathematics|Algebra|Standard 7 Algebra Question: What is 3 * 40?|120|116::122::240::120|3
7|Mathematics|Algebra|Standard 7 Algebra Question: What is 34 * 68?|2312|2309::2312::2314::4624|4
7|Mathematics|Geometry|Standard 7 Geometry Question: What is 29 - 22?|7|14::6::12::7|4
7|Science|Biology|Standard 7 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|3
7|Mathematics|Arithmetic|Standard 7 Arithmetic Question: What is 1 + 15?|16|21::15::16::32|5
7|Mathematics|Trigonometry|Standard 7 Trigonometry Question: What is 22 + 21?|43|39::44::86::43|5
7|Science|Chemistry|Standard 7 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|2
7|Mathematics|Calculus|Standard 7 Calculus Question: What is 37 * 70?|2590|2590::2589::2595::5180|5
7|Mathematics|Trigonometry|Standard 7 Trigonometry Question: What is 70 - 61?|9|7::12::9::18|4
7|Social Science|History|Standard 7 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|2
7|Social Science|Geography|Standard 7 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|3
7|Science|Chemistry|Standard 7 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|5
7|Social Science|Civics|Standard 7 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|2
7|Social Science|Geography|Standard 7 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|2
7|Social Science|Civics|Standard 7 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|3
7|Science|Physics|Standard 7 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|3
7|Social Science|History|Standard 7 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|3
7|Mathematics|Probability|Standard 7 Probability Question: What is 66 * 44?|2904|2904::5808::2909::2899|2
7|Science|Biology|Standard 7 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong C::Wrong A::Correct Option::Wrong B|1
7|Mathematics|Calculus|Standard 7 Calculus Question: What is 67 + 36?|103|107::98::103::206|3
7|Social Science|Civics|Standard 7 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|4
7|Science|Biology|Standard 7 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|5
7|Mathematics|Calculus|Standard 7 Calculus Question: What is 34 + 59?|93|96::186::89::93|2
7|Mathematics|Arithmetic|Standard 7 Arithmetic Question: What is 9 - 63?|-54|-54::-108::-51::-56|3
7|Mathematics|Calculus|Standard 7 Calculus Question: What is 5 + 9?|14|28::16::14::10|4
7|Social Science|Civics|Standard 7 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|5
7|Science|Biology|Standard 7 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|4
7|Social Science|Economics|Standard 7 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|1
7|Mathematics|Algebra|Standard 7 Algebra Question: What is 5 + 22?|27|28::24::27::54|1
7|Mathematics|Arithmetic|Standard 7 Arithmetic Question: What is 68 + 56?|124|129::124::248::121|5
7|Mathematics|Arithmetic|Standard 7 Arithmetic Question: What is 17 - 69?|-52|-52::-48::-104::-56|1
7|Science|Biology|Standard 7 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|4
7|Social Science|History|Standard 7 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|4
7|Mathematics|Calculus|Standard 7 Calculus Question: What is 2 - 14?|-12|-10::-13::-12::-24|4
7|Social Science|Civics|Standard 7 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|5
7|Science|Chemistry|Standard 7 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 7?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|3
7|Mathematics|Arithmetic|Standard 7 Arithmetic Question: What is 31 - 37?|-6|-12::-6::-10::-3|4
7|Mathematics|Trigonometry|Standard 7 Trigonometry Question: What is 9 + 33?|42|41::84::42::44|3
7|Mathematics|Calculus|Standard 7 Calculus Question: What is 32 - 10?|22|22::20::44::24|2
7|Mathematics|Probability|Standard 7 Probability Question: What is 12 - 31?|-19|-38::-19::-17::-24|1
7|Mathematics|Geometry|Standard 7 Geometry Question: What is 40 + 57?|97|194::99::95::97|2
8|Science|Physics|Standard 8 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|5
8|Mathematics|Algebra|Standard 8 Algebra Question: What is 48 * 38?|1824|1825::3648::1821::1824|5
8|Social Science|History|Standard 8 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|1
8|Social Science|Civics|Standard 8 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong C::Wrong A::Correct Option::Wrong B|4
8|Science|Chemistry|Standard 8 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|3
8|Science|Physics|Standard 8 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|5
8|Mathematics|Geometry|Standard 8 Geometry Question: What is 57 - 52?|5|5::0::10::6|2
8|Science|Biology|Standard 8 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|3
8|Mathematics|Algebra|Standard 8 Algebra Question: What is 65 + 29?|94|91::188::94::95|3
8|Social Science|History|Standard 8 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|5
8|Science|Biology|Standard 8 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|4
8|Social Science|History|Standard 8 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|3
8|Mathematics|Trigonometry|Standard 8 Trigonometry Question: What is 28 - 49?|-21|-42::-17::-21::-25|2
8|Science|Chemistry|Standard 8 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|5
8|Science|Biology|Standard 8 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|2
8|Social Science|Economics|Standard 8 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|4
8|Mathematics|Trigonometry|Standard 8 Trigonometry Question: What is 63 - 31?|32|28::32::35::64|1
8|Science|Biology|Standard 8 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|2
8|Mathematics|Geometry|Standard 8 Geometry Question: What is 47 * 70?|3290|3290::6580::3287::3292|1
8|Mathematics|Calculus|Standard 8 Calculus Question: What is 27 + 41?|68|65::72::68::136|1
8|Science|Physics|Standard 8 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|2
8|Mathematics|Calculus|Standard 8 Calculus Question: What is 14 * 64?|896|901::896::895::1792|2
8|Mathematics|Geometry|Standard 8 Geometry Question: What is 39 - 14?|25|50::25::24::26|5
8|Mathematics|Trigonometry|Standard 8 Trigonometry Question: What is 61 + 71?|132|264::132::127::136|4
8|Social Science|History|Standard 8 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|1
8|Mathematics|Trigonometry|Standard 8 Trigonometry Question: What is 24 * 50?|1200|2400::1200::1198::1203|1
8|Social Science|Civics|Standard 8 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|3
8|Science|Chemistry|Standard 8 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|4
8|Social Science|History|Standard 8 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|1
8|Social Science|Geography|Standard 8 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|4
8|Social Science|History|Standard 8 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|1
8|Social Science|Economics|Standard 8 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|3
8|Science|Physics|Standard 8 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|4
8|Mathematics|Trigonometry|Standard 8 Trigonometry Question: What is 27 * 70?|1890|1893::1890::1889::3780|5
8|Science|Biology|Standard 8 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|5
8|Social Science|Economics|Standard 8 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|4
8|Mathematics|Trigonometry|Standard 8 Trigonometry Question: What is 49 * 70?|3430|3435::3426::3430::6860|3
8|Mathematics|Arithmetic|Standard 8 Arithmetic Question: What is 9 * 48?|432|431::432::864::434|5
8|Mathematics|Trigonometry|Standard 8 Trigonometry Question: What is 65 * 60?|3900|3900::7800::3895::3904|4
8|Social Science|History|Standard 8 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|4
8|Mathematics|Calculus|Standard 8 Calculus Question: What is 67 + 42?|109|112::107::109::218|3
8|Social Science|Civics|Standard 8 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|3
8|Science|Chemistry|Standard 8 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|5
8|Science|Biology|Standard 8 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|2
8|Mathematics|Geometry|Standard 8 Geometry Question: What is 42 * 41?|1722|1724::1720::1722::3444|3
8|Social Science|History|Standard 8 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|2
8|Mathematics|Algebra|Standard 8 Algebra Question: What is 18 + 42?|60|60::58::64::120|1
8|Science|Biology|Standard 8 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|3
8|Science|Physics|Standard 8 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|1
8|Science|Chemistry|Standard 8 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 8?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|2
9|Social Science|History|Standard 9 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|1
9|Mathematics|Calculus|Standard 9 Calculus Question: What is 56 * 9?|504|1008::507::502::504|5
9|Social Science|Geography|Standard 9 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|5
9|Mathematics|Trigonometry|Standard 9 Trigonometry Question: What is 8 - 10?|-2|-4::-2::-4::0|3
9|Science|Biology|Standard 9 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|2
9|Science|Physics|Standard 9 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|5
9|Mathematics|Probability|Standard 9 Probability Question: What is 23 * 77?|1771|1771::1769::3542::1773|1
9|Social Science|History|Standard 9 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|1
9|Mathematics|Geometry|Standard 9 Geometry Question: What is 32 * 63?|2016|2016::2019::4032::2013|5
9|Science|Physics|Standard 9 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|4
9|Science|Physics|Standard 9 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|3
9|Social Science|Civics|Standard 9 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|2
9|Science|Chemistry|Standard 9 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|1
9|Mathematics|Calculus|Standard 9 Calculus Question: What is 68 - 34?|34|34::68::32::36|5
9|Science|Physics|Standard 9 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|2
9|Mathematics|Geometry|Standard 9 Geometry Question: What is 75 * 61?|4575|4576::4574::9150::4575|1
9|Science|Chemistry|Standard 9 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|1
9|Social Science|Economics|Standard 9 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|3
9|Science|Physics|Standard 9 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|2
9|Social Science|History|Standard 9 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|3
9|Science|Chemistry|Standard 9 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|4
9|Social Science|Civics|Standard 9 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|2
9|Social Science|Economics|Standard 9 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong C::Wrong A::Correct Option::Wrong B|5
9|Science|Chemistry|Standard 9 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|5
9|Mathematics|Algebra|Standard 9 Algebra Question: What is 10 - 62?|-52|-49::-104::-52::-54|4
9|Science|Biology|Standard 9 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|3
9|Mathematics|Arithmetic|Standard 9 Arithmetic Question: What is 82 - 66?|16|18::14::16::32|4
9|Science|Chemistry|Standard 9 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|5
9|Science|Physics|Standard 9 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|1
9|Science|Physics|Standard 9 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|5
9|Mathematics|Geometry|Standard 9 Geometry Question: What is 11 - 36?|-25|-27::-50::-25::-21|1
9|Mathematics|Arithmetic|Standard 9 Arithmetic Question: What is 64 * 16?|1024|1019::2048::1029::1024|3
9|Mathematics|Arithmetic|Standard 9 Arithmetic Question: What is 35 + 6?|41|44::38::41::82|1
9|Social Science|Geography|Standard 9 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|3
9|Mathematics|Algebra|Standard 9 Algebra Question: What is 52 + 78?|130|127::133::260::130|1
9|Science|Biology|Standard 9 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|3
9|Social Science|History|Standard 9 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|5
9|Mathematics|Trigonometry|Standard 9 Trigonometry Question: What is 42 * 78?|3276|3272::6552::3276::3281|2
9|Social Science|Civics|Standard 9 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|5
9|Mathematics|Calculus|Standard 9 Calculus Question: What is 75 - 89?|-14|-12::-28::-14::-18|3
9|Science|Chemistry|Standard 9 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|1
9|Social Science|History|Standard 9 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|5
9|Mathematics|Arithmetic|Standard 9 Arithmetic Question: What is 87 * 5?|435|439::870::434::435|5
9|Mathematics|Geometry|Standard 9 Geometry Question: What is 54 * 40?|2160|4320::2161::2156::2160|3
9|Science|Chemistry|Standard 9 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|2
9|Mathematics|Trigonometry|Standard 9 Trigonometry Question: What is 4 * 72?|288|291::576::287::288|1
9|Science|Chemistry|Standard 9 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|3
9|Social Science|Civics|Standard 9 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong C::Wrong A::Correct Option::Wrong B|2
9|Science|Chemistry|Standard 9 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|5
9|Science|Physics|Standard 9 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 9?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|5
10|Science|Biology|Standard 10 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|3
10|Mathematics|Algebra|Standard 10 Algebra Question: What is 42 + 48?|90|86::93::90::180|4
10|Social Science|Civics|Standard 10 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|2
10|Social Science|Economics|Standard 10 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|3
10|Mathematics|Geometry|Standard 10 Geometry Question: What is 66 - 48?|18|14::18::23::36|3
10|Mathematics|Probability|Standard 10 Probability Question: What is 78 - 90?|-12|-17::-7::-24::-12|4
10|Mathematics|Trigonometry|Standard 10 Trigonometry Question: What is 33 - 13?|20|20::22::15::40|1
10|Social Science|Civics|Standard 10 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|1
10|Social Science|Economics|Standard 10 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|2
10|Science|Biology|Standard 10 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|1
10|Social Science|Economics|Standard 10 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|2
10|Science|Chemistry|Standard 10 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|1
10|Science|Chemistry|Standard 10 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|3
10|Science|Biology|Standard 10 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|3
10|Mathematics|Calculus|Standard 10 Calculus Question: What is 3 * 16?|48|48::45::96::52|2
10|Science|Biology|Standard 10 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|1
10|Science|Biology|Standard 10 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|2
10|Mathematics|Algebra|Standard 10 Algebra Question: What is 33 * 34?|1122|2244::1124::1122::1117|4
10|Science|Chemistry|Standard 10 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|3
10|Science|Chemistry|Standard 10 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|3
10|Science|Biology|Standard 10 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|3
10|Social Science|Civics|Standard 10 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|3
10|Mathematics|Trigonometry|Standard 10 Trigonometry Question: What is 50 - 45?|5|9::5::2::10|1
10|Science|Biology|Standard 10 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|5
10|Science|Physics|Standard 10 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|4
10|Mathematics|Probability|Standard 10 Probability Question: What is 89 - 31?|58|57::58::60::116|1
10|Social Science|Geography|Standard 10 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|3
10|Science|Physics|Standard 10 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|3
10|Mathematics|Geometry|Standard 10 Geometry Question: What is 83 - 3?|80|160::78::80::85|1
10|Social Science|History|Standard 10 Social Science - History Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|4
10|Mathematics|Algebra|Standard 10 Algebra Question: What is 67 * 97?|6499|6499::6501::6497::12998|4
10|Social Science|Civics|Standard 10 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|2
10|Science|Chemistry|Standard 10 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|4
10|Mathematics|Calculus|Standard 10 Calculus Question: What is 38 * 16?|608|610::608::606::1216|5
10|Social Science|Civics|Standard 10 Social Science - Civics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|3
10|Science|Biology|Standard 10 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|4
10|Mathematics|Trigonometry|Standard 10 Trigonometry Question: What is 90 * 2?|180|177::180::185::360|4
10|Mathematics|Calculus|Standard 10 Calculus Question: What is 49 + 43?|92|184::95::92::88|4
10|Mathematics|Arithmetic|Standard 10 Arithmetic Question: What is 75 * 69?|5175|5174::5175::10350::5180|3
10|Mathematics|Probability|Standard 10 Probability Question: What is 62 * 52?|3224|3219::3228::6448::3224|3
10|Science|Chemistry|Standard 10 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|1
10|Science|Physics|Standard 10 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|3
10|Science|Biology|Standard 10 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|1
10|Science|Biology|Standard 10 Science - Biology Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong C::Wrong A::Correct Option::Wrong B|5
10|Science|Chemistry|Standard 10 Science - Chemistry Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|3
10|Science|Physics|Standard 10 Science - Physics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|5
10|Social Science|Geography|Standard 10 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|1
10|Social Science|Geography|Standard 10 Social Science - Geography Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|5
10|Mathematics|Arithmetic|Standard 10 Arithmetic Question: What is 19 * 10?|190|190::195::186::380|1
10|Social Science|Economics|Standard 10 Social Science - Economics Question: This is a sample question for testing. Which of the following is correct for standard 10?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|4
11|Mathematics|Trigonometry|Standard 11 Trigonometry Question: What is 57 + 50?|107|214::107::103::110|4
11|Chemistry|Inorganic|Standard 11 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|5
11|Chemistry|Inorganic|Standard 11 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|3
11|Mathematics|Arithmetic|Standard 11 Arithmetic Question: What is 32 * 15?|480|483::960::480::475|2
11|Biology|Zoology|Standard 11 Biology - Zoology Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|4
11|Physics|Electricity|Standard 11 Physics - Electricity Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Wrong A::Correct Option::Wrong B|1
11|Physics|Mechanics|Standard 11 Physics - Mechanics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|4
11|Chemistry|Physical|Standard 11 Chemistry - Physical Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|1
11|Chemistry|Organic|Standard 11 Chemistry - Organic Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|2
11|Biology|Botany|Standard 11 Biology - Botany Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|4
11|Biology|Botany|Standard 11 Biology - Botany Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Correct Option::Wrong A::Wrong C::Wrong B|5
11|Mathematics|Trigonometry|Standard 11 Trigonometry Question: What is 7 * 67?|469|469::467::938::470|3
11|Biology|Botany|Standard 11 Biology - Botany Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|3
11|Chemistry|Physical|Standard 11 Chemistry - Physical Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|2
11|Physics|Magnetism|Standard 11 Physics - Magnetism Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|2
11|Physics|Optics|Standard 11 Physics - Optics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|2
11|Physics|Electricity|Standard 11 Physics - Electricity Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|1
11|Physics|Mechanics|Standard 11 Physics - Mechanics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|1
11|Physics|Optics|Standard 11 Physics - Optics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|4
11|Chemistry|Organic|Standard 11 Chemistry - Organic Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|4
11|Mathematics|Probability|Standard 11 Probability Question: What is 69 - 77?|-8|-8::-16::-10::-4|5
11|Chemistry|Inorganic|Standard 11 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong A::Wrong B::Wrong C::Correct Option|1
11|Chemistry|Inorganic|Standard 11 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong A::Wrong C::Wrong B::Correct Option|3
11|Biology|Botany|Standard 11 Biology - Botany Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|3
11|Chemistry|Physical|Standard 11 Chemistry - Physical Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|2
11|Mathematics|Calculus|Standard 11 Calculus Question: What is 69 + 108?|177|178::354::174::177|4
11|Mathematics|Calculus|Standard 11 Calculus Question: What is 40 * 23?|920|1840::922::918::920|3
11|Physics|Magnetism|Standard 11 Physics - Magnetism Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|2
11|Chemistry|Inorganic|Standard 11 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|3
11|Biology|Genetics|Standard 11 Biology - Genetics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|4
11|Mathematics|Arithmetic|Standard 11 Arithmetic Question: What is 81 - 39?|42|41::84::42::47|1
11|Biology|Botany|Standard 11 Biology - Botany Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|4
11|Physics|Optics|Standard 11 Physics - Optics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|2
11|Biology|Zoology|Standard 11 Biology - Zoology Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|3
11|Chemistry|Inorganic|Standard 11 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|4
11|Physics|Optics|Standard 11 Physics - Optics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|4
11|Chemistry|Organic|Standard 11 Chemistry - Organic Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|2
11|Physics|Optics|Standard 11 Physics - Optics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|4
11|Physics|Optics|Standard 11 Physics - Optics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|4
11|Mathematics|Arithmetic|Standard 11 Arithmetic Question: What is 30 * 5?|150|145::300::150::152|5
11|Mathematics|Probability|Standard 11 Probability Question: What is 4 * 69?|276|552::276::272::279|1
11|Mathematics|Geometry|Standard 11 Geometry Question: What is 108 + 102?|210|210::420::206::215|5
11|Biology|Genetics|Standard 11 Biology - Genetics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|5
11|Biology|Genetics|Standard 11 Biology - Genetics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|5
11|Biology|Botany|Standard 11 Biology - Botany Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong A::Correct Option::Wrong B::Wrong C|5
11|Physics|Optics|Standard 11 Physics - Optics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Wrong A::Wrong B::Correct Option|1
11|Biology|Botany|Standard 11 Biology - Botany Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|5
11|Chemistry|Physical|Standard 11 Chemistry - Physical Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|4
11|Biology|Genetics|Standard 11 Biology - Genetics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|1
11|Biology|Genetics|Standard 11 Biology - Genetics Question: This is a sample question for testing. Which of the following is correct for standard 11?|Correct Option|Correct Option::Wrong B::Wrong C::Wrong A|5
12|Physics|Mechanics|Standard 12 Physics - Mechanics Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|3
12|Biology|Zoology|Standard 12 Biology - Zoology Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|2
12|Physics|Magnetism|Standard 12 Physics - Magnetism Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|2
12|Biology|Zoology|Standard 12 Biology - Zoology Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|2
12|Chemistry|Physical|Standard 12 Chemistry - Physical Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|1
12|Biology|Botany|Standard 12 Biology - Botany Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Correct Option::Wrong A::Wrong B::Wrong C|5
12|Chemistry|Physical|Standard 12 Chemistry - Physical Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong C::Wrong A::Correct Option::Wrong B|5
12|Chemistry|Inorganic|Standard 12 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|5
12|Biology|Genetics|Standard 12 Biology - Genetics Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|2
12|Chemistry|Inorganic|Standard 12 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|4
12|Chemistry|Inorganic|Standard 12 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|2
12|Physics|Mechanics|Standard 12 Physics - Mechanics Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong B::Wrong C::Correct Option::Wrong A|3
12|Mathematics|Probability|Standard 12 Probability Question: What is 118 - 74?|44|49::44::43::88|3
12|Mathematics|Arithmetic|Standard 12 Arithmetic Question: What is 104 * 5?|520|1040::521::515::520|2
12|Mathematics|Trigonometry|Standard 12 Trigonometry Question: What is 31 - 26?|5|0::10::9::5|4
12|Mathematics|Trigonometry|Standard 12 Trigonometry Question: What is 88 - 41?|47|43::50::94::47|3
12|Chemistry|Inorganic|Standard 12 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Correct Option::Wrong C::Wrong A::Wrong B|1
12|Biology|Zoology|Standard 12 Biology - Zoology Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|2
12|Mathematics|Trigonometry|Standard 12 Trigonometry Question: What is 80 * 108?|8640|8640::17280::8643::8637|2
12|Biology|Genetics|Standard 12 Biology - Genetics Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|3
12|Mathematics|Arithmetic|Standard 12 Arithmetic Question: What is 120 + 38?|158|162::316::158::157|5
12|Chemistry|Inorganic|Standard 12 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong B::Wrong C::Wrong A::Correct Option|1
12|Mathematics|Arithmetic|Standard 12 Arithmetic Question: What is 105 + 65?|170|167::174::170::340|4
12|Mathematics|Calculus|Standard 12 Calculus Question: What is 58 * 95?|5510|11020::5505::5515::5510|5
12|Biology|Botany|Standard 12 Biology - Botany Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|4
12|Chemistry|Organic|Standard 12 Chemistry - Organic Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong C::Wrong B::Correct Option::Wrong A|4
12|Biology|Zoology|Standard 12 Biology - Zoology Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Correct Option::Wrong C::Wrong B::Wrong A|5
12|Mathematics|Trigonometry|Standard 12 Trigonometry Question: What is 23 + 8?|31|29::62::35::31|4
12|Mathematics|Algebra|Standard 12 Algebra Question: What is 116 * 70?|8120|8120::16240::8119::8123|1
12|Mathematics|Arithmetic|Standard 12 Arithmetic Question: What is 37 + 58?|95|190::99::95::94|5
12|Chemistry|Organic|Standard 12 Chemistry - Organic Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|1
12|Physics|Magnetism|Standard 12 Physics - Magnetism Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong A::Correct Option::Wrong C::Wrong B|5
12|Mathematics|Algebra|Standard 12 Algebra Question: What is 12 - 73?|-61|-61::-60::-62::-122|3
12|Chemistry|Physical|Standard 12 Chemistry - Physical Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong C::Correct Option::Wrong B::Wrong A|1
12|Physics|Electricity|Standard 12 Physics - Electricity Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong A::Wrong C::Correct Option::Wrong B|5
12|Biology|Genetics|Standard 12 Biology - Genetics Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong C::Correct Option::Wrong A::Wrong B|2
12|Mathematics|Geometry|Standard 12 Geometry Question: What is 109 * 77?|8393|16786::8395::8393::8388|3
12|Mathematics|Geometry|Standard 12 Geometry Question: What is 5 * 15?|75|74::150::75::77|5
12|Chemistry|Physical|Standard 12 Chemistry - Physical Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|4
12|Biology|Genetics|Standard 12 Biology - Genetics Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong B::Correct Option::Wrong C::Wrong A|5
12|Physics|Mechanics|Standard 12 Physics - Mechanics Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong B::Correct Option::Wrong A::Wrong C|3
12|Physics|Magnetism|Standard 12 Physics - Magnetism Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Correct Option::Wrong B::Wrong A::Wrong C|4
12|Chemistry|Organic|Standard 12 Chemistry - Organic Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|5
12|Physics|Mechanics|Standard 12 Physics - Mechanics Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong A::Wrong B::Correct Option::Wrong C|4
12|Biology|Botany|Standard 12 Biology - Botany Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong B::Wrong A::Correct Option::Wrong C|3
12|Mathematics|Arithmetic|Standard 12 Arithmetic Question: What is 30 + 15?|45|50::45::90::44|1
12|Chemistry|Inorganic|Standard 12 Chemistry - Inorganic Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong C::Wrong B::Wrong A::Correct Option|2
12|Chemistry|Physical|Standard 12 Chemistry - Physical Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|4
12|Mathematics|Algebra|Standard 12 Algebra Question: What is 95 + 4?|99|99::96::102::198|3
12|Biology|Zoology|Standard 12 Biology - Zoology Question: This is a sample question for testing. Which of the following is correct for standard 12?|Correct Option|Wrong B::Wrong A::Wrong C::Correct Option|3
`,
    availableStandards: [],
    selectedStandard: '',
    selectedSubject: 'Mixed',
    selectedTopic: 'Mixed'
};

// Three.js Globals
let scene, camera, renderer, player, enemy;
let clock = new THREE.Clock();

// --- INITIALIZATION ---

function init() {
    setupEventListeners();
    setupThreeJS();
    createCharacters();
    animate();
    loadQuestions();
    console.log("Game initialized");
}

function setupThreeJS() {
    const container = document.getElementById('threejs-container');

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);

    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 4, 12);
    camera.lookAt(0, 2, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.6);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const groundGeometry = new THREE.PlaneGeometry(100, 100);
    const groundMaterial = new THREE.MeshPhongMaterial({ color: 0x2ecc71 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    createScenery();

    window.addEventListener('resize', onWindowResize);
}

function createScenery() {
    // Basic scenery
    for(let i = 0; i < 8; i++) {
        const cloud = new THREE.Group();
        const geo = new THREE.BoxGeometry(1.5, 0.7, 1);
        const mat = new THREE.MeshPhongMaterial({ color: 0xffffff, flatShading: true });
        for(let j = 0; j < 3; j++) {
            const part = new THREE.Mesh(geo, mat);
            part.position.x = j * 0.8;
            cloud.add(part);
        }
        cloud.position.set(Math.random() * 40 - 20, 8 + Math.random() * 4, -15 - Math.random() * 10);
        scene.add(cloud);
    }

    const sunGeo = new THREE.SphereGeometry(2, 16, 16);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xffdd00 });
    const sun = new THREE.Mesh(sunGeo, sunMat);
    sun.position.set(15, 15, -20);
    scene.add(sun);
}

function createCharacters() {
    player = createFighter(0x00aaff, "player");
    player.position.set(-3, 0, 0);
    player.rotation.y = Math.PI / 2;
    scene.add(player);

    enemy = createFighter(0xaa00ff, "enemy");
    enemy.position.set(3, 0, 0);
    enemy.rotation.y = -Math.PI / 2;
    scene.add(enemy);
}

function createFighter(color, type) {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshPhongMaterial({ color: color });
    const limbMat = new THREE.MeshPhongMaterial({ color: 0x333333 });
    const headMat = new THREE.MeshPhongMaterial({ color: color });
    const whiteMat = new THREE.MeshPhongMaterial({ color: 0xffffff });

    // Head
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), headMat);
    head.position.y = 2.4;
    head.castShadow = true;
    group.add(head);

    // Eyes
    const eyeGeo = new THREE.BoxGeometry(0.15, 0.15, 0.1);
    const leftEye = new THREE.Mesh(eyeGeo, whiteMat);
    leftEye.position.set(-0.2, 0.1, 0.4);
    head.add(leftEye);
    const rightEye = new THREE.Mesh(eyeGeo, whiteMat);
    rightEye.position.set(0.2, 0.1, 0.4);
    head.add(rightEye);

    // Body
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.0, 0.4), bodyMat);
    body.position.y = 1.5;
    body.castShadow = true;
    group.add(body);

    // Arms - Katana pose (both forward)
    const armGeo = new THREE.BoxGeometry(0.2, 0.8, 0.2);

    const leftArm = new THREE.Mesh(armGeo, limbMat);
    leftArm.position.set(-0.4, 1.6, 0.3);
    leftArm.rotation.x = -Math.PI / 3;
    group.add(leftArm);
    group.leftArm = leftArm;

    const rightArm = new THREE.Mesh(armGeo, limbMat);
    rightArm.position.set(0.4, 1.6, 0.3);
    rightArm.rotation.x = -Math.PI / 3;
    group.add(rightArm);
    group.rightArm = rightArm;

    // Legs - Bent knees
    const legGeo = new THREE.BoxGeometry(0.25, 0.6, 0.25);

    const leftUpperLeg = new THREE.Mesh(legGeo, limbMat);
    leftUpperLeg.position.set(-0.2, 0.7, 0);
    leftUpperLeg.rotation.x = -0.4;
    group.add(leftUpperLeg);

    const leftLowerLeg = new THREE.Mesh(legGeo, limbMat);
    leftLowerLeg.position.set(-0.2, 0.3, 0.1);
    leftLowerLeg.rotation.x = 0.8;
    group.add(leftLowerLeg);

    const rightUpperLeg = new THREE.Mesh(legGeo, limbMat);
    rightUpperLeg.position.set(0.2, 0.7, 0);
    rightUpperLeg.rotation.x = -0.4;
    group.add(rightUpperLeg);

    const rightLowerLeg = new THREE.Mesh(legGeo, limbMat);
    rightLowerLeg.position.set(0.2, 0.3, 0.1);
    rightLowerLeg.rotation.x = 0.8;
    group.add(rightLowerLeg);

    // Sword - held with two hands
    const swordGroup = new THREE.Group();
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.5, 0.05), new THREE.MeshPhongMaterial({ color: 0xcccccc, shininess: 100 }));
    blade.position.y = 1.0;
    swordGroup.add(blade);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.1), new THREE.MeshPhongMaterial({ color: 0x332211 }));
    handle.position.y = 0.1;
    swordGroup.add(handle);

    swordGroup.position.set(0, 1.5, 0.6);
    swordGroup.rotation.x = Math.PI / 2.5;
    group.add(swordGroup);
    group.sword = swordGroup;

    return group;
}

function onWindowResize() {
    const container = document.getElementById('threejs-container');
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}

function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();

    if (player && !state.isAnimating) {
        player.position.y = Math.sin(time * 2) * 0.03;
    }
    if (enemy && !state.isAnimating) {
        enemy.position.y = Math.sin(time * 2 + 1) * 0.03;
    }

    renderer.render(scene, camera);
}

// --- ANIMATIONS ---

function animateAttack(attacker, target, difficulty, onHit) {
    state.isAnimating = true;
    const originalPos = attacker.position.clone();

    // Jump height based on difficulty (1-5)
    const jumpHeight = 1 + (difficulty * 0.8);
    const moveDist = 4;
    const forwardX = originalPos.x + (attacker === player ? moveDist : -moveDist);

    const tl = gsap.timeline({
        onComplete: () => {
            state.isAnimating = false;
        }
    });

    // Jump and move forward
    tl.to(attacker.position, {
        x: forwardX,
        y: jumpHeight,
        duration: 0.5,
        ease: "power2.out"
    });

    // Strike pose and hit
    tl.to(attacker.sword.rotation, {
        x: Math.PI / 1.1,
        duration: 0.15,
        onStart: () => {
            if (onHit) onHit();
            animateHit(target);
        }
    });

    // Fall back
    tl.to(attacker.position, {
        x: originalPos.x,
        y: 0,
        duration: 0.4,
        ease: "power2.in"
    });

    // Reset sword
    tl.to(attacker.sword.rotation, {
        x: Math.PI / 2.5,
        duration: 0.2
    });
}

function animateHit(target) {
    const originalX = target.position.x;
    gsap.to(target.position, {
        x: originalX + (target === player ? -0.5 : 0.5),
        duration: 0.05,
        yoyo: true,
        repeat: 5,
        ease: "sine.inOut"
    });

    gsap.to(target.scale, {
        x: 1.2, y: 1.2, z: 1.2,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
}

// --- DATA HANDLING ---

async function loadQuestions() {
    const parseData = (csvText, source) => {
        Papa.parse(csvText, {
            header: true,
            delimiter: "|",
            skipEmptyLines: true,
            complete: function(results) {
                console.log(`Parsed questions from ${source}:`, results.data.length);
                state.questionsData = results.data;
                if (state.questionsData.length > 0) {
                    populateStandardSelect();
                } else {
                    console.warn(`CSV from ${source} is empty or could not be parsed.`);
                    if (source !== 'embedded fallback') {
                        parseData(state.embeddedCSV, 'embedded fallback');
                    } else {
                        populateFallbackMenu();
                    }
                }
            },
            error: function(err) {
                console.error(`PapaParse error (${source}):`, err);
                if (source !== 'embedded fallback') {
                    parseData(state.embeddedCSV, 'embedded fallback');
                } else {
                    populateFallbackMenu();
                }
            }
        });
    };

    try {
        console.log("Fetching questions.csv...");
        const response = await fetch('questions.csv');
        if (!response.ok) {
            throw new Error(`Failed to fetch questions.csv: ${response.status} ${response.statusText}`);
        }
        const csvText = await response.text();
        console.log("questions.csv loaded, length:", csvText.length);
        parseData(csvText, 'external file');
    } catch (err) {
        console.warn("Load error (external fetch):", err.message);
        console.log("Using embedded CSV fallback...");
        parseData(state.embeddedCSV, 'embedded fallback');
    }
}

function populateStandardSelect() {
    const select = document.getElementById('standard-select');
    const standards = [...new Set(state.questionsData.map(d => d.standard))].sort((a, b) => a - b);

    select.innerHTML = '<option value="">Select Standard</option>';
    standards.forEach(std => {
        const opt = document.createElement('option');
        opt.value = std;
        opt.textContent = `Standard ${std}`;
        select.appendChild(opt);
    });

    select.addEventListener('change', (e) => {
        state.selectedStandard = e.target.value;
        populateSubjectSelect();
    });
}

function populateSubjectSelect() {
    const select = document.getElementById('subject-select');
    if (!state.selectedStandard) {
        select.disabled = true;
        return;
    }

    const subjects = [...new Set(state.questionsData.filter(d => d.standard === state.selectedStandard).map(d => d.subject))];

    select.innerHTML = '<option value="Mixed">Mixed Subjects</option>';
    subjects.forEach(sub => {
        const opt = document.createElement('option');
        opt.value = sub;
        opt.textContent = sub;
        select.appendChild(opt);
    });

    select.disabled = false;
    populateTopicSelect();
}

function populateTopicSelect() {
    const select = document.getElementById('topic-select');
    if (!state.selectedStandard || state.selectedSubject === 'Mixed') {
        select.disabled = true;
        select.innerHTML = '<option value="Mixed">Mixed Topics</option>';
        return;
    }

    const topics = [...new Set(state.questionsData.filter(d =>
        d.standard === state.selectedStandard && d.subject === state.selectedSubject
    ).map(d => d.topic))];

    select.innerHTML = '<option value="Mixed">Mixed Topics</option>';
    topics.forEach(t => {
        const opt = document.createElement('option');
        opt.value = t;
        opt.textContent = t;
        select.appendChild(opt);
    });

    select.disabled = false;
}

function populateFallbackMenu() {
    const select = document.getElementById('standard-select');
    select.innerHTML = '<option value="Random">Random Math</option>';
    state.selectedStandard = "Random";
}

// --- GAME LOGIC ---

function setupEventListeners() {
    document.getElementById('play-button').addEventListener('click', startGame);
    document.getElementById('restart-button').addEventListener('click', restartGame);
    document.getElementById('back-to-menu-button').addEventListener('click', () => showScreen('menu-screen'));
    document.getElementById('mini-restart-btn').addEventListener('click', restartGame);
    document.getElementById('mini-menu-btn').addEventListener('click', () => showScreen('menu-screen'));
    document.getElementById('attack-button').addEventListener('click', handleAttack);

    document.getElementById('subject-select').addEventListener('change', (e) => {
        state.selectedSubject = e.target.value;
        populateTopicSelect();
    });
    document.getElementById('topic-select').addEventListener('change', (e) => {
        state.selectedTopic = e.target.value;
    });

    const answerButtons = document.querySelectorAll('.answer-btn');
    answerButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            selectAnswer(parseInt(btn.dataset.index));
        });
    });
}

function startGame() {
    if (!state.selectedStandard) {
        alert("Please select a standard!");
        return;
    }
    initAudio();
    playSynthSound('click');
    state.playerHP = 100;
    state.enemyHP = 100;
    updateHPBars();
    showScreen('battle-screen');
    nextQuestion();
}

function restartGame() {
    playSynthSound('click');
    startGame();
}

function nextQuestion() {
    state.selectedAnswerIndex = -1;
    document.querySelectorAll('.answer-btn').forEach(btn => btn.classList.remove('selected'));

    let question;
    if (state.questionsData.length > 0 && state.selectedStandard !== "Random") {
        question = getQuestionFromCSV();
    } else {
        question = generateMathFallback();
    }

    state.currentQuestion = question;
    document.getElementById('display-subject').textContent = question.subject;
    document.getElementById('display-topic').textContent = question.topic;
    document.getElementById('math-question').textContent = question.text;

    const buttons = document.querySelectorAll('.answer-btn');
    question.options.forEach((opt, i) => {
        buttons[i].textContent = opt;
        buttons[i].style.display = 'block';
    });
    // Hide unused buttons if choices < 4
    for(let i = question.options.length; i < 4; i++) {
        buttons[i].style.display = 'none';
    }

    startTimer(question.timeLimit);

    // Scroll to interaction area
    document.getElementById('interaction-scroll-container').scrollTop = 0;
}

function getQuestionFromCSV() {
    let filtered = state.questionsData.filter(d => String(d.standard).trim() === String(state.selectedStandard).trim());

    if (state.selectedSubject !== 'Mixed') {
        filtered = filtered.filter(d => d.subject === state.selectedSubject);
        if (state.selectedTopic !== 'Mixed') {
            filtered = filtered.filter(d => d.topic === state.selectedTopic);
        }
    }

    if (filtered.length === 0) return generateMathFallback();

    const raw = filtered[Math.floor(Math.random() * filtered.length)];
    const options = raw.choices.split('::');

    return {
        text: raw.question,
        answer: raw.answer,
        options: options,
        subject: raw.subject,
        topic: raw.topic,
        difficulty: parseInt(raw.difficulty) || 1,
        timeLimit: Math.max(10, 25 - (parseInt(raw.difficulty) * 3))
    };
}

function generateMathFallback() {
    const level = parseInt(state.selectedStandard) || 1;
    let a = Math.floor(Math.random() * (10 * level)) + 1;
    let b = Math.floor(Math.random() * (10 * level)) + 1;
    let ans = a + b;
    return {
        text: `What is ${a} + ${b}?`,
        answer: str(ans),
        options: [str(ans), str(ans+1), str(ans+2), str(ans-1)],
        subject: "Math",
        topic: "Addition",
        difficulty: 1,
        timeLimit: 15
    };
}
const str = (v) => String(v);

function selectAnswer(index) {
    playSynthSound('click');
    state.selectedAnswerIndex = index;
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach((btn, i) => {
        if (i === index) btn.classList.add('selected');
        else btn.classList.remove('selected');
    });
}

function handleAttack() {
    if (state.selectedAnswerIndex === -1 || state.isAnimating) return;

    // Scroll to arena to see the fight
    window.scrollTo({ top: 0, behavior: 'smooth' });

    clearInterval(state.timerInterval);
    state.timerActive = false;

    const selectedAnswer = state.currentQuestion.options[state.selectedAnswerIndex];
    const isCorrect = selectedAnswer === state.currentQuestion.answer;

    executeCombat(isCorrect);
}

function executeCombat(playerCorrect) {
    if (state.isAnimating) return;

    if (playerCorrect) {
        animateAttack(player, enemy, state.currentQuestion.difficulty, () => {
            state.enemyHP = Math.max(0, state.enemyHP - 25);
            updateHPBars();
            playSynthSound('slash');
            if (state.enemyHP <= 0) endGame(true);
            else setTimeout(nextQuestion, 1500);
        });
    } else {
        animateAttack(enemy, player, state.currentQuestion.difficulty, () => {
            state.playerHP = Math.max(0, state.playerHP - 20);
            updateHPBars();
            playSynthSound('slash');
            if (state.playerHP <= 0) endGame(false);
            else setTimeout(nextQuestion, 1500);
        });
    }
}

function endGame(win) {
    setTimeout(() => {
        showScreen('result-overlay');
        const resultText = document.getElementById('result-text');
        resultText.textContent = win ? "🏆 YOU WIN" : "💀 YOU LOST";
        resultText.style.color = win ? "#00ffcc" : "#ff416c";
        playSynthSound(win ? 'win' : 'lose');
    }, 1500);
}

function updateHPBars() {
    document.getElementById('player-hp-fill').style.width = `${state.playerHP}%`;
    document.getElementById('enemy-hp-fill').style.width = `${state.enemyHP}%`;
}

function startTimer(seconds) {
    state.timeLeft = 100;
    const startTime = Date.now();
    const duration = seconds * 1000;
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        state.timeLeft = 100 - (elapsed / duration * 100);
        if (state.timeLeft <= 0) {
            state.timeLeft = 0;
            clearInterval(state.timerInterval);
            executeCombat(false);
        }
        updateTimerUI();
    }, 50);
}

function updateTimerUI() {
    const timerBar = document.getElementById('timer-bar');
    timerBar.style.width = `${state.timeLeft}%`;
    timerBar.classList.remove('yellow', 'red');
    if (state.timeLeft < 30) timerBar.classList.add('red');
    else if (state.timeLeft < 60) timerBar.classList.add('yellow');
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
    state.screen = screenId.replace('-screen', '');
}

// --- AUDIO SYSTEM ---
let audioCtx;
function initAudio() {
    if (audioCtx) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    setInterval(() => {
        if (state.screen === 'battle') {
            const now = audioCtx.currentTime;
            playNote(220, 0.4, now);
            playNote(261.63, 0.4, now + 0.5);
        }
    }, 1000);
}
function playNote(freq, duration, startTime) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.05, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration - 0.05);
    osc.start(startTime);
    osc.stop(startTime + duration);
}
function playSynthSound(type) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    switch(type) {
        case 'click':
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(110, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            osc.start(now); osc.stop(now + 0.1);
            break;
        case 'slash':
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(100, now);
            osc.frequency.exponentialRampToValueAtTime(800, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            osc.start(now); osc.stop(now + 0.3);
            break;
        case 'win':
            [440, 554, 659, 880].forEach((f, i) => {
                const o = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                o.connect(g); g.connect(audioCtx.destination);
                o.frequency.setValueAtTime(f, now + i * 0.1);
                g.gain.setValueAtTime(0.1, now + i * 0.1);
                o.start(now + i * 0.1); o.stop(now + i * 0.1 + 0.5);
            });
            break;
        case 'lose':
            osc.type = 'square';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.linearRampToValueAtTime(110, now + 0.5);
            gain.gain.setValueAtTime(0.1, now);
            osc.start(now); osc.stop(now + 0.5);
            break;
    }
}

window.addEventListener('load', init);
