// 레벨 테스트: 문장 해석 12문항(적응형) → 8단계 중 내 단계
// 문항 단계는 level8.js 공식으로 잰 값(지문과 같은 자). 학생 응답이 쌓이면 문항 난이도를 다시 맞출 것.
// [단계, 영어 문장, 정답 해석, [오답 3개], 단어 도움]
const LT_ITEMS = [
["A1.1","My brother likes cold milk.","내 남동생은 차가운 우유를 좋아한다.",["내 남동생은 우유를 차갑게 해서 마신다.","내 남동생은 차가운 우유를 싫어한다.","나는 남동생에게 차가운 우유를 준다."],"brother=남자 형제"],
["A1.1","We play soccer after lunch.","우리는 점심 식사 후에 축구를 한다.",["우리는 점심 식사 전에 축구를 한다.","우리는 축구를 한 뒤에 점심을 먹는다.","우리는 점심시간에 축구를 본다."],"after=~ 후에"],
["A1.1", "She can swim very well.", "그녀는 수영을 아주 잘할 수 있다.", ["그녀는 수영하는 것을 아주 좋아한다.", "그녀는 아직 수영을 잘하지 못한다.", "그녀는 수영을 아주 잘 배우고 싶어 한다."], "swim=수영하다"],
["A1.1","Tom does not eat fish.","Tom은 생선을 먹지 않는다.",["Tom은 생선만 먹는다.","Tom은 생선을 잡지 않는다.","Tom은 생선을 먹었다."],"fish=생선"],
["A1.1","Can you open the window?","창문을 열어 줄 수 있니?",["너는 창문을 열었니?","창문을 닫아 줄 수 있니?","창문이 열려 있니?"],"window=창문"],
["A1.2","My sister is taller than my mother now.","내 여동생은 이제 엄마보다 키가 크다.",["내 여동생은 이제 엄마만큼 키가 크다.","엄마는 이제 내 여동생보다 키가 크다.","내 여동생은 이제 엄마보다 나이가 많다."],"taller=키가 더 큰"],
["A1.2","We went to the beach, but it was too cold.","우리는 해변에 갔지만 너무 추웠다.",["우리는 너무 추워서 해변에 가지 않았다.","우리는 해변에 갔고 날씨가 아주 좋았다.","우리는 해변에 가고 싶었지만 너무 추웠다."],"beach=해변"],
["A1.2","It was raining, so we stayed at home.","비가 오고 있어서 우리는 집에 머물렀다.",["비가 왔지만 우리는 밖에 나갔다.","우리가 집에 있을 때 비가 그쳤다.","비가 올 것 같아서 우리는 집으로 갔다."],"stay=머무르다"],
["A1.2", "I don't know the name of that tall boy.", "나는 저 키 큰 소년의 이름을 모른다.", ["저 키 큰 소년은 아직 내 이름을 모른다.", "나는 저 소년이 키가 큰지 잘 모른다.", "나는 저 키 큰 소년을 아주 잘 안다."], "tall=키가 큰"],
["A1.2", "When I got home, my dog was sleeping on my bed.", "내가 집에 왔을 때 우리 개는 내 침대 위에서 자고 있었다.", ["내가 집에 오자 우리 개가 내 침대에서 벌떡 일어났다.", "나는 집에 오면 항상 우리 개와 함께 내 침대에서 잔다.", "내가 집에 왔을 때 우리 개는 내 침대 밑에 숨어 있었다."], "get home=집에 도착하다"],
["A2.1", "We decided to leave early because of the heavy snow.", "우리는 폭설 때문에 일찍 떠나기로 결정했다.", ["우리는 폭설에도 불구하고 일찍 떠나기로 결정했다.", "우리는 일찍 떠났기 때문에 폭설을 피할 수 있었다.", "우리는 폭설 때문에 늦게 떠나기로 결정했다."], "decide=결정하다; heavy snow=폭설"],
["A2.1", "She forgot to bring her umbrella, so she got wet.", "그녀는 우산을 가져오는 것을 잊어서 비에 젖었다.", ["그녀는 우산을 가져온 것을 잊어버려서 비에 젖었다.", "그녀는 비에 젖지 않으려고 우산을 챙겨 왔다.", "그녀는 우산을 잃어버리는 바람에 비에 젖었다."], "forget=잊다; umbrella=우산; wet=젖은"],
["A2.1","It took me two hours to clean my room yesterday.","어제 내 방을 청소하는 데 두 시간이 걸렸다.",["나는 어제 두 시간 전에 방 청소를 끝냈다.","어제 나는 두 시간마다 방을 청소했다.","어제 나는 방 청소를 하려고 두 시간을 기다렸다."],"take=(시간이) 걸리다"],
["A2.1","I think that people should spend less time on their phones.","나는 사람들이 휴대폰에 시간을 덜 써야 한다고 생각한다.",["나는 사람들이 휴대폰에 시간을 더 많이 쓴다고 생각한다.","사람들은 내가 휴대폰에 시간을 덜 써야 한다고 생각한다.","나는 사람들이 휴대폰 없이는 시간을 보낼 수 없다고 생각한다."],"spend=(시간을) 쓰다; less=더 적은"],
["A2.1", "The teacher asked us to write about the most important day of our lives.", "선생님은 우리에게 인생에서 가장 중요한 날에 대해 써 보라고 하셨다.", ["선생님은 우리에게 인생에서 가장 중요한 날이 언제였는지 물어보셨다.", "선생님은 자신의 인생에서 가장 중요했던 날에 대해 직접 써 주셨다.", "우리는 선생님께 인생에서 가장 중요한 날에 대해 써 달라고 부탁했다."], "ask=부탁하다, 묻다"],
["A2.2","Because the shop was closed, we had to find another place to eat.","가게가 문을 닫아서 우리는 먹을 다른 곳을 찾아야 했다.",["가게가 문을 닫기 전에 우리는 다른 곳에서 먹었다.","우리가 다른 곳을 찾았기 때문에 가게는 문을 닫았다.","가게가 가까워서 우리는 다른 곳에서 먹을 필요가 없었다."],"closed=문을 닫은"],
["A2.2","The food that my grandmother makes always reminds me of my childhood.","할머니께서 만드시는 음식은 항상 내 어린 시절을 떠올리게 한다.",["할머니께서는 항상 내가 어린 시절에 먹던 음식을 만드신다.","나는 어린 시절에 할머니께 음식을 만들어 드린 것을 항상 기억한다.","할머니께서 만드시는 음식은 항상 내 어린 시절을 잊게 한다."],"remind A of B=A에게 B를 떠올리게 하다; childhood=어린 시절"],
["A2.2", "Keeping a diary can help you understand your own feelings more clearly.", "일기를 쓰는 것은 자기 감정을 더 분명하게 이해하는 데 도움이 될 수 있다.", ["일기를 계속 쓰려면 먼저 자기 감정을 더 분명하게 이해할 수 있어야 한다.", "자기 감정을 분명하게 이해하면 일기를 더 잘 쓰는 데 도움이 될 수 있다.", "일기장을 잘 보관하는 것은 다른 사람의 감정을 이해하는 데 도움이 된다."], "keep a diary=일기를 쓰다; clearly=분명하게"],
["A2.2","The museum, which opened last year, attracts thousands of visitors every month.","작년에 문을 연 그 박물관은 매달 수천 명의 방문객을 끌어들인다.",["작년에 문을 연 그 박물관은 매달 방문객이 수천 명씩 줄고 있다.","작년에 수천 명의 방문객이 그 박물관을 여는 데 참여했다.","그 박물관은 매달 수천 명이 찾아와서 작년에 새로 문을 열었다."],"attract=끌어들이다; thousands of=수천의; visitor=방문객"],
["A2.2", "Having grown up in a small village, she found the noise of the city hard to bear.", "작은 마을에서 자랐기 때문에 그녀는 도시의 소음을 견디기 힘들었다.", ["그녀는 작은 마을에서 자랐지만 도시의 소음은 어렵지 않게 견뎌 냈다.", "그녀는 도시의 소음을 견디기 힘들어서 결국 작은 마을로 이사했다.", "작은 마을에서 자란 그녀는 도시에서 소음이 나는 곳을 찾기 어려웠다."], "grow up=자라다; noise=소음; bear=견디다"],
["B1.1", "People who exercise regularly tend to sleep better than those who do not.", "규칙적으로 운동하는 사람들은 그렇지 않은 사람들보다 잠을 더 잘 자는 경향이 있다.", ["잠을 잘 자는 사람들은 그렇지 않은 사람들보다 운동을 더 규칙적으로 하는 경향이 있다.", "규칙적으로 운동하는 사람들은 그렇지 않은 사람들보다 잠을 더 오래 자야 한다.", "사람들은 운동을 규칙적으로 하지 않을 때 오히려 잠을 더 잘 자는 경향이 있다."], "exercise=운동하다; regularly=규칙적으로; tend to=~하는 경향이 있다"],
["B1.1", "The problem is not that we lack information but that we rarely stop to think about it.", "문제는 정보가 부족하다는 것이 아니라, 그것에 대해 생각하려고 멈추는 일이 거의 없다는 것이다.", ["문제는 우리에게 정보가 부족해서 그것에 대해 생각하는 것을 거의 멈추지 않는다는 것이다.", "문제는 정보가 부족하다는 것이고, 그래서 우리는 그것에 대해 생각하는 것을 자주 멈춘다는 것이다.", "문제는 우리가 정보에 대해 생각하지 않는다는 것이 아니라, 정보 자체가 거의 없다는 것이다."], "lack=~이 부족하다; rarely=거의 ~하지 않다"],
["B1.1", "Scientists have discovered that some birds can recognize individual human faces.", "과학자들은 일부 새가 사람의 얼굴을 하나하나 알아볼 수 있다는 것을 발견했다.", ["과학자들은 일부 새의 얼굴을 한 마리씩 구별해 알아볼 수 있다는 것을 발견했다.", "과학자들은 일부 새가 낯선 사람의 얼굴을 무서워한다는 것을 발견했다.", "과학자들은 일부 새가 자기 얼굴을 알아보는 사람을 피한다는 것을 발견했다."], "discover=발견하다; recognize=알아보다; individual=개개의"],
["B1.1","The more you rely on your phone for directions, the less you notice your surroundings.","길 찾기를 휴대폰에 의존할수록 주변 환경을 덜 알아차리게 된다.",["주변 환경을 덜 알아차릴수록 길 찾기를 휴대폰에 더 의존하게 된다.","길 찾기를 휴대폰에 의존할수록 주변 환경을 더 잘 알아차리게 된다.","휴대폰으로 길을 찾으면 주변 환경에 신경 쓸 필요가 없어진다."],"rely on=~에 의존하다; directions=길 안내; surroundings=주변 환경"],
["B1.1", "Once a rumor has spread widely, correcting it often requires far more effort than creating it did.", "소문이 일단 널리 퍼지면, 그것을 바로잡는 데는 흔히 만들 때보다 훨씬 많은 노력이 든다.", ["소문이 일단 널리 퍼지면, 그것을 만드는 데는 흔히 바로잡을 때보다 훨씬 많은 노력이 든다.", "소문을 바로잡으려고 노력을 많이 할수록 그 소문은 흔히 더 널리 퍼지게 된다.", "소문이 일단 널리 퍼지면, 그것을 바로잡는 일은 흔히 만드는 일만큼 쉬워진다."], "rumor=소문; spread=퍼지다; correct=바로잡다"],
["B1.2", "Teenagers who are allowed to make their own decisions usually develop stronger confidence in their abilities.", "스스로 결정하도록 허락받은 십 대들은 대개 자기 능력에 대한 자신감이 더 강해진다.", ["자기 능력에 대한 자신감이 강한 십 대들은 대개 스스로 결정하도록 허락을 받는다.", "십 대들이 스스로 결정을 내리려면 대개 부모의 허락과 함께 강한 자신감이 필요하다.", "스스로 결정을 내리는 십 대들은 대개 자기보다 다른 사람의 능력을 더 믿게 된다."], "allow=허락하다; decision=결정; confidence=자신감"],
["B1.2", "Advertisements are designed to create a desire for products that people did not previously consider necessary.", "광고는 사람들이 전에는 필요하다고 여기지 않던 제품에 대한 욕구를 만들도록 고안된다.", ["광고는 사람들이 전에 필요하다고 여겼던 제품을 더 원하게 만들도록 고안된다.", "사람들은 전에 필요 없다고 여긴 제품의 광고를 보면 오히려 그 제품을 원하지 않게 된다.", "광고는 사람들이 꼭 필요하지 않은 제품은 사지 않도록 돕기 위해 고안된다."], "advertisement=광고; design=고안하다; desire=욕구; previously=이전에"],
["B1.2", "Unless farmers adopt new methods, rising temperatures will seriously reduce the amount of food they can produce.", "농부들이 새 방법을 받아들이지 않으면, 기온 상승으로 그들이 생산할 수 있는 식량이 크게 줄 것이다.", ["농부들이 새 방법을 받아들이면, 기온 상승으로 그들이 생산할 수 있는 식량이 크게 줄 것이다.", "기온이 오르지 않는 한, 농부들은 새 방법을 받아들여 식량을 지금보다 훨씬 많이 생산할 것이다.", "농부들이 새 방법을 받아들인 탓에 기온이 올라서 그들이 생산하는 식량이 크게 줄었다."], "unless=~하지 않는 한; adopt=받아들이다; temperature=기온"],
["B1.2", "Faced with too many choices, consumers frequently postpone decisions they would otherwise make easily.", "선택지가 너무 많으면 소비자들은 그렇지 않았다면 쉽게 내렸을 결정을 자주 미룬다.", ["선택지가 너무 많으면 소비자들은 평소라면 미뤘을 결정도 오히려 더 쉽게 내린다.", "선택지가 너무 많아도 소비자들은 결정을 미루지 않고 대부분 쉽게 내리는 편이다.", "소비자들이 쉽게 내릴 수 있는 결정을 자주 미루기 때문에 선택지가 너무 많아진다."], "face=직면하다; consumer=소비자; postpone=미루다; otherwise=그렇지 않으면"],
["B1.2", "The assumption that older workers resist new technology is not supported by most of the evidence available.", "나이 든 근로자가 새 기술에 저항한다는 가정은 이용 가능한 증거 대부분에서 뒷받침되지 않는다.", ["나이 든 근로자가 새 기술에 저항한다는 가정은 이용 가능한 증거 대부분에서 뒷받침된다.", "나이 든 근로자들은 효과에 대한 증거가 부족한 새 기술은 대부분 받아들이지 않는다.", "새 기술은 나이 든 근로자들의 저항 때문에 이용 가능한 지원을 대부분 받지 못한다."], "assumption=가정; resist=저항하다; evidence=증거"],
["B2.1", "The extent to which a society trusts its institutions shapes how willingly its citizens follow the rules.", "한 사회가 제도를 신뢰하는 정도가 시민들이 얼마나 기꺼이 규칙을 따르는지를 좌우한다.", ["시민들이 얼마나 기꺼이 규칙을 따르는지가 그 사회가 제도를 신뢰하는 정도를 좌우한다.", "한 사회가 제도를 더 많이 신뢰할수록 시민들은 오히려 규칙을 따르기 싫어하게 된다.", "한 사회의 제도는 시민들이 규칙을 얼마나 많이 만들고 따르는지에 따라 모습이 달라진다."], "extent=정도; institution=제도, 기관; willingly=기꺼이"],
["B2.1", "Whether a habit persists depends less on willpower than on the environment in which it is practiced.", "습관이 지속되는지는 의지력보다 그것을 실천하는 환경에 더 좌우된다.", ["습관이 지속되는지는 그것을 실천하는 환경보다 의지력에 더 좌우된다.", "의지력이 약한 사람은 어떤 환경에서 실천하더라도 습관을 지속하기 어렵다.", "습관을 실천하는 환경이 어떤지는 그 사람의 의지력에 따라 달라진다."], "persist=지속되다; willpower=의지력; practice=실천하다"],
["B2.1","Had the early settlers not adapted their farming methods, the colony would probably have collapsed.","초기 정착민들이 농사 방법을 바꾸지 않았다면 그 식민지는 아마 무너졌을 것이다.",["초기 정착민들이 농사 방법을 바꾸었기 때문에 그 식민지는 아마 무너졌을 것이다.","초기 정착민들은 농사 방법을 바꾸지 않았고, 그래서 식민지가 무너졌다.","식민지가 무너졌다면 초기 정착민들은 농사 방법을 바꾸었을 것이다."],"settler=정착민; adapt=(상황에 맞게) 바꾸다; colony=식민지; collapse=무너지다"],
["B2.1", "Not until the consequences of pollution became visible in daily life did governments begin to regulate industrial waste seriously.", "오염의 결과가 일상에서 눈에 보이게 되고 나서야 정부는 산업 폐기물을 진지하게 규제하기 시작했다.", ["정부가 산업 폐기물을 진지하게 규제하지 않았기 때문에 오염의 결과가 일상에서 눈에 보이게 되었다.", "오염의 결과가 일상에서 눈에 보이기 훨씬 전부터 정부는 산업 폐기물을 진지하게 규제하고 있었다.", "오염의 결과가 일상에서 눈에 보이게 되자 정부는 산업 폐기물을 규제하던 일을 그만두었다."], "consequence=결과; regulate=규제하다; industrial waste=산업 폐기물"],
["B2.1", "Far from being a sign of weakness, the willingness to admit uncertainty is essential to the advancement of scientific knowledge.", "불확실함을 인정하려는 태도는 약함의 표시이기는커녕 과학 지식의 발전에 꼭 필요하다.", ["불확실함을 인정하려는 태도는 약함의 표시는 아니지만 과학 지식의 발전에는 오히려 방해가 된다.", "불확실함을 인정하는 것은 약함의 표시이므로 과학 지식이 발전하는 데에는 필요하지 않다.", "과학 지식이 발전하려면 약함을 드러내지 말고 확실하다고 밝혀진 것만 인정해야 한다."], "far from=결코 ~이 아닌; willingness=기꺼이 하려는 마음; uncertainty=불확실함; advancement=발전"],
["B2.2", "What distinguishes genuine expertise from mere experience is the deliberate effort to identify and correct one's own weaknesses.", "진정한 전문성을 단순한 경험과 구별해 주는 것은 자기 약점을 찾아 고치려는 의도적인 노력이다.", ["진정한 전문성은 단순한 경험을 오래 쌓는 동안 자기 약점을 자연스럽게 고쳐 가면서 생겨난다.", "자기 약점을 찾아 고치려는 의도적인 노력은 진정한 전문성보다 단순한 경험에서 더 많이 나온다.", "진정한 전문가는 다른 사람의 약점을 찾아 고치는 데 자신의 오랜 경험을 의도적으로 활용한다."], "distinguish A from B=A를 B와 구별하다; genuine=진정한; deliberate=의도적인"],
["B2.2", "Historians caution that judging past societies by present standards obscures the conditions under which their decisions were actually made.", "역사가들은 과거 사회를 현재 기준으로 판단하면 그들이 실제로 결정을 내린 조건이 가려진다고 경고한다.", ["역사가들은 과거 사회가 결정을 내린 조건을 제대로 알려면 현재 기준으로 판단해야 한다고 주장한다.", "역사가들은 과거 사회가 현재의 기준을 알지 못했기 때문에 잘못된 결정을 내렸다고 경고한다.", "역사가들은 현재 사회를 과거 기준으로 판단하면 결정이 내려진 조건이 더 분명해진다고 말한다."], "caution=경고하다; standard=기준; obscure=가리다"],
["B2.2", "Whereas early theories treated memory as a fixed record, current research portrays it as a process of continual reconstruction.", "초기 이론은 기억을 고정된 기록으로 다룬 반면, 현재 연구는 계속 재구성되는 과정으로 묘사한다.", ["초기 이론과 현재 연구는 모두 기억을 계속 재구성되면서도 고정된 기록으로 남는 것으로 묘사한다.", "초기 이론은 기억을 계속 재구성되는 과정으로 보았지만, 현재 연구는 고정된 기록으로 묘사한다.", "현재 연구는 초기 이론이 남긴 기억에 관한 기록을 계속해서 고쳐 나가는 과정이라고 할 수 있다."], "whereas=~인 반면; portray=묘사하다; reconstruction=재구성"],
["B2.2", "Economists acknowledge that the incentives created by such policies frequently produce outcomes contrary to their stated objectives.", "경제학자들은 그런 정책이 만든 유인책이 흔히 정책이 내건 목표와 반대되는 결과를 낳는다고 인정한다.", ["경제학자들은 그런 정책이 내건 목표 덕분에 그 유인책이 흔히 기대한 대로 좋은 결과를 낳는다고 인정한다.", "경제학자들은 그런 정책이 내건 목표와 반대되는 유인책을 일부러 만들어야 효과가 있다고 주장한다.", "경제학자들은 그런 정책이 유인책 없이는 스스로 내건 목표를 이룰 수 없다는 것을 인정한다."], "acknowledge=인정하다; incentive=유인책; contrary to=~와 반대되는; objective=목표"],
["B2.2", "Although intuition is often dismissed as unreliable, experienced professionals routinely depend on it to navigate unpredictable situations.", "직관은 흔히 믿을 수 없다고 무시되지만, 숙련된 전문가들은 예측할 수 없는 상황을 헤쳐 나갈 때 늘 직관에 의존한다.", ["직관은 흔히 믿을 수 없기 때문에, 숙련된 전문가들은 예측할 수 없는 상황을 헤쳐 나갈 때 직관에 의존하지 않는다.", "숙련된 전문가들은 예측할 수 없는 상황에서는 직관을 무시하고 늘 해 오던 검증된 방법에 의존한다.", "직관은 흔히 믿을 만하다고 여겨지기 때문에, 전문가들은 앞으로의 상황을 예측할 때 주로 직관을 쓴다."], "intuition=직관; dismiss=무시하다; navigate=헤쳐 나가다; unpredictable=예측할 수 없는"],
].map((r, i) => ({ id: "t" + String(i + 1).padStart(2, "0"), lv: r[0], b: L8.names.indexOf(r[0]), en: r[1], ok: r[2], no: r[3], gl: r[4] }));

const LT_N = 12, LT_START = 3;            // 12문항, 처음엔 A2.2 문항부터
const LT_SLOPE = 1.7, LT_GUESS = 0.25;     // 고르면 찍어서 맞힐 확률 25%, '잘 모르겠어요'는 찍기 없음
const LT_COMFY = 0.65;                     // 그 단계 문장을 약 75% 맞힐 수 있는 단계를 추천
let LT = null;                             // 진행 중인 테스트

const ltSig = x => 1 / (1 + Math.exp(-LT_SLOPE * x));
// 지금까지의 답으로 실력(θ) 추정: 사후 평균, 약한 사전분포
function ltTheta(ans, start) {
  let num = 0, den = 0;
  for (let t = -1; t <= 8.5; t += 0.05) {
    let lp = -((t - start) ** 2) / (2 * 2.5 * 2.5);
    ans.forEach(a => {
      const s = ltSig(t - a.b);
      lp += Math.log(a.dk ? 1 - s : a.ok ? LT_GUESS + (1 - LT_GUESS) * s : (1 - LT_GUESS) * (1 - s));
    });
    const w = Math.exp(lp); num += w * t; den += w;
  }
  return num / den;
}
function ltLevelOf(theta) { return L8.names[Math.max(0, Math.min(7, Math.round(theta - LT_COMFY)))]; }
function ltSeen() { const s = new Set(); (S.lt || []).forEach(r => r.items.forEach(a => s.add(a.id))); return s; }
function ltNext() {
  const used = new Set(LT.ans.map(a => a.id)), seen = ltSeen();
  const target = Math.max(0, Math.min(7, Math.round(LT.theta)));
  const pool = LT_ITEMS.filter(it => !used.has(it.id));
  // 목표 단계에 가장 가까운 문항, 그중 예전 테스트에서 안 본 것 먼저
  pool.sort((a, b) => (Math.abs(a.b - target) - Math.abs(b.b - target)) || (seen.has(a.id) - seen.has(b.id)) || (Math.random() - 0.5));
  const it = pool[0];
  const ch = shuffle(it.no); ch.splice(LT.pos[LT.ans.length % LT.pos.length], 0, it.ok);   // 정답 자리는 미리 고르게 섞어 둔 순서대로
  return { it, ch, gloss: LT.ans.length % 2 === 1, t0: Date.now() };
}
function ltStart() {
  const last = (S.lt || [])[S.lt.length - 1];
  const start = last ? L8.names.indexOf(last.level) + LT_COMFY : LT_START;
  LT = { ans: [], start, theta: start, q: null, pos: shuffle([0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3]) };   // 12문항에서 ①~④가 정답 3번씩
  LT.q = ltNext(); render(); window.scrollTo(0, 0);
}
function ltPick(ci) {
  const q = LT.q, dk = ci < 0, pick = dk ? "" : q.ch[ci];
  LT.ans.push({ id: q.it.id, b: q.it.b, ok: !dk && pick === q.it.ok, dk, gl: q.gloss, pick: dk ? "?" : q.it.no.indexOf(pick) + 1, ms: Date.now() - q.t0 });
  LT.theta = ltTheta(LT.ans, LT.start);
  if (LT.ans.length >= LT_N) return ltFinish();
  LT.q = ltNext(); render(); window.scrollTo(0, 0);
}
function ltFinish() {
  const theta = ltTheta(LT.ans, LT.start), level = ltLevelOf(theta);
  const rec = { date: today(), at: Date.now(), theta: Math.round(theta * 100) / 100, level, n: LT.ans.filter(a => a.ok).length, items: LT.ans.map(({ b, ...a }) => a) };
  S.lt = S.lt || []; S.lt.push(rec); S.ltUpd = Date.now();
  LT = { done: rec }; V.lv = level; V.plan = null;
  saveLocal(); pushLT(); render(); window.scrollTo(0, 0);
}
// 시트: 지문 기록 자리에 id "lt" 한 줄로 (Apps Script 수정 없이)
async function pushLT() {
  if (!SHEET_URL || !S || !(S.lt || []).length) return;
  const last = S.lt[S.lt.length - 1];
  setSync("wait");
  try {
    const r = await api({ action: "save", sid: S.me.sid, name: S.me.name, p: {
      id: "lt", title: "📏 레벨 테스트", level: last.level, created: last.date,
      steps: S.lt.map(x => `${x.date.slice(5).replace("-", "/")} ${x.level}(${x.n}/${x.items.length})`).join(", "),
      st: 0, tr: "", quiz: last.n, test: "", data: JSON.stringify({ id: "lt", updated: S.ltUpd || Date.now(), lt: S.lt }) }, att: null });
    setSync(r.ok ? "ok" : "err");
  } catch (e) { setSync("err"); }
}
function mergeLT(p) {
  if (!p || !Array.isArray(p.lt)) return false;
  if ((p.lt.length > (S.lt || []).length) || ((p.updated || 0) > (S.ltUpd || 0) && p.lt.length >= (S.lt || []).length)) { S.lt = p.lt; S.ltUpd = p.updated || Date.now(); return true; }
  return false;
}
function ltLast() { return (S.lt || [])[(S.lt || []).length - 1] || null; }
// 다시 볼 때가 됐나: 마지막 테스트 뒤에 만든 지문 3개 이상
function ltDue() {
  const last = ltLast(); if (!last) return false;
  return S.passages.filter(p => (p.createdAt || 0) > last.at).length >= 3;
}
function ltBanner() {
  if (V.mode === "basic") return "";
  const last = ltLast();
  if (!last) return `<div class="card" style="border:2px solid var(--pri);background:#f4f7ff"><h3>📏 내 단계를 먼저 찾아봐요</h3><div class="muted">문장 12개를 해석하는 5분짜리 테스트예요. 결과에 맞춰 수준이 정해져요.</div><div class="row" style="margin-top:8px"><button onclick="go('lt')">레벨 테스트 보기</button></div></div>`;
  if (ltDue()) return `<div class="card" style="border:2px solid var(--pri);background:#f4f7ff"><h3>📏 지문 3개를 더 공부했어요!</h3><div class="muted">레벨 테스트를 다시 보면 내 단계가 올라갔는지 알 수 있어요. 지금 단계: <b>${esc(last.level)}</b></div><div class="row" style="margin-top:8px"><button onclick="go('lt')">다시 보기</button></div></div>`;
  return "";
}
// 8칸 위치 막대
function ltBar(theta, level) {
  const pos = Math.max(0, Math.min(100, (theta - LT_COMFY + 0.5) / 8 * 100));
  return `<div style="position:relative;margin:18px 0 6px"><div style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px">${L8.names.map(n => `<div style="text-align:center;font-size:12px;font-weight:800;padding:8px 0;border-radius:6px;background:${n === level ? "var(--pri)" : "var(--pri2)"};color:${n === level ? "#fff" : "var(--pri)"}">${n}</div>`).join("")}</div>
    <div style="position:absolute;top:-14px;left:calc(${pos}% - 7px);font-size:14px">▼</div></div>
    <div class="muted" style="display:flex;justify-content:space-between;font-size:12px"><span>중학교</span><span>고1</span><span>고2·고3·수능</span></div>`;
}
function ltResultHTML(rec) {
  const g = rec.items.filter(a => a.gl), ng = rec.items.filter(a => !a.gl);
  const rate = a => a.length ? Math.round(100 * a.filter(x => x.ok).length / a.length) : 0;
  const hint = rate(g) - rate(ng) >= 25 ? "단어 도움이 있을 때 훨씬 잘 맞혔어요. <b>모르는 단어</b> 때문에 막히는 편이에요. 단어장을 꼭 챙겨요."
    : rate(ng) - rate(g) >= 25 ? "단어 도움과 상관없이 막힌 문장이 있어요. <b>문장 구조</b>(누가 무엇을, 무엇이 무엇을 꾸미는지)를 나눠 읽는 연습이 도움이 돼요."
    : "단어와 문장 구조 모두 비슷한 수준이에요.";
  const prev = (S.lt || []).filter(x => x.at < rec.at).pop();
  const up = prev ? L8.names.indexOf(rec.level) - L8.names.indexOf(prev.level) : null;
  return `<h2>📏 내 단계: ${esc(rec.level)}</h2>
    <div>대략 <b>${esc(L8.band(rec.level).hint)}</b> 수준의 글을 편하게 읽을 수 있어요.${up == null ? "" : up > 0 ? ` 지난번(${esc(prev.level)})보다 <b>${up}칸 올랐어요!</b> 🎉` : up < 0 ? ` 지난번은 ${esc(prev.level)}였어요. 오늘 컨디션일 수도 있어요.` : ` 지난번과 같은 단계예요.`}</div>
    ${ltBar(rec.theta, rec.level)}
    <div style="margin-top:12px">맞힌 문장 <b>${rec.n}/${rec.items.length}</b> · 단어 도움 있을 때 ${rate(g)}% · 없을 때 ${rate(ng)}%</div>
    <div class="muted" style="margin-top:4px">${hint}</div>`;
}
function viewLT() {
  if (LT && LT.q) {
    const q = LT.q, i = LT.ans.length;
    const gl = q.gloss ? `<div class="model" style="margin-top:10px;font-size:14px">💡 단어 도움: ${q.it.gl.split(";").map(x => esc(x.trim())).join(" · ")}</div>` : "";
    return `<div class="card"><div class="row" style="justify-content:space-between"><b>📏 레벨 테스트</b><span class="muted">${i + 1} / ${LT_N}</span></div>
      <div style="height:6px;background:var(--pri2);border-radius:99px;margin:8px 0 14px"><div style="height:6px;width:${i / LT_N * 100}%;background:var(--pri);border-radius:99px"></div></div>
      <div class="muted">이 문장의 뜻으로 가장 알맞은 것을 고르세요.</div>
      <div style="font-size:20px;font-weight:700;line-height:1.5;margin:10px 0">${esc(q.it.en)}</div>${gl}
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">${q.ch.map((c, ci) => `<button class="ghost" style="text-align:left;white-space:normal;line-height:1.5" onclick="ltPick(${ci})">${"①②③④"[ci]} ${esc(c)}</button>`).join("")}
      <button class="soft" onclick="ltPick(-1)">🤔 잘 모르겠어요</button></div>
      <div class="muted" style="margin-top:10px;font-size:13px">모르면 찍지 말고 '잘 모르겠어요'를 눌러요. 그래야 내 단계가 정확하게 나와요.</div></div>`;
  }
  const rec = LT && LT.done ? LT.done : null, last = ltLast();
  const hist = (S.lt || []).slice().reverse().map(x => `<tr><td>${esc(x.date)}</td><td><b>${esc(x.level)}</b></td><td>${x.n}/${x.items.length}</td></tr>`).join("");
  return `${rec ? `<div class="card">${ltResultHTML(rec)}<div class="row" style="margin-top:12px"><button onclick="V.lv='${rec.level}';go('home')">✨ ${esc(rec.level)} 지문 받으러 가기</button></div></div>` : ""}
    <div class="card"><h2>📏 레벨 테스트</h2>
      <div>영어 문장 <b>12개</b>를 읽고 알맞은 해석을 골라요. 맞히면 더 어려운 문장, 틀리면 더 쉬운 문장이 나와요. 5분쯤 걸려요.</div>
      <ul class="rules" style="margin-top:8px"><li>모르면 찍지 말고 <b>잘 모르겠어요</b>를 눌러요.</li><li>몇 문장에는 단어 도움이 나와요.</li><li>지문을 3개 더 공부하면 다시 볼 수 있어요. 내 단계가 올라갔는지 확인해요.</li></ul>
      ${!rec && last ? `<div style="margin:10px 0">지금 내 단계: <b>${esc(last.level)}</b> (${esc(last.date)})</div>` : ""}
      <div class="row" style="margin-top:8px"><button onclick="ltStart()">${last ? "다시 보기" : "시작하기"}</button></div>
      ${hist ? `<h3 style="margin-top:16px">지난 기록</h3><table><tr><th>날짜</th><th>단계</th><th>맞힌 문장</th></tr>${hist}</table>` : ""}</div>`;
}
