// 양방향 데이터 바인딩

// 🏋️‍♂️ [훈련 2] 양방향 바인딩: "실시간 프로필 명함 메이커"
// 목표: UI(Input)의 변경이 State를 바꾸고, State의 변경이 다시 UI를 바꾸는 '자동화된 거울' 같은 구조를 만듭니다.

// 📝 시나리오:
// 사용자가 입력창에 이름과 직업을 적으면, 화면 아래의 '프로필 명함'에 즉각적으로 내용이 반영됩니다. 반대로, 개발자 도구(Console)에서 데이터를 강제로 바꿔도 입력창과 명함이 모두 자동으로 바뀝니다!

// 💡 요구사항:

// 이번에는 Vue나 Angular가 내부적으로 사용하는 방식을 바닐라 JS로 흉내 내 봅니다!

// 사용자가 <input>에 타이핑을 하면 state 객체의 값이 실시간으로 업데이트되어야 하고, 명함 영역의 텍스트도 변경되어야 합니다.

// [핵심 과제] 콘솔창에서 state.name = "코딩마스터" 라고 강제로 데이터를 변경했을 때, 이벤트 리스너를 거치지 않았음에도 <input>의 값과 명함의 이름이 자동으로 싹 바뀌도록 만들어 보세요!

// 🔥 코치의 힌트 키워드: #ES6_Proxy #Object.defineProperty #Setter_Getter
// (힌트: 단순히 이벤트 리스너에서 DOM을 조작하는 걸 넘어서, 객체의 값이 할당되는 순간을 가로채서 렌더링을 발생시키는 마법(Proxy)을 써보면 어떨까요?)

// 입력 요소
// input-name(이름), input-job(직업)으로 되어있음
// 둘 다 가져오기
const inputName = document.getElementById("input-name");
const inputJob = document.getElementById("input-job");

// 명함 요소
// card-name(이름), card-job(직업)으로 되어있음http://xn--o39an5bf2punb91e7t3awqi.com/
// 둘 다 가져오기
const cardName = document.getElementById("card-name");
const cardJob = document.getElementById("card-job");

// // state도 name, job으로 지정하면 좋을듯
// let state = { name: "홍길동", job: "백수" };

// 1. 순수한 원본 데이터
const rawData = { name: "홍길동", job: "백수" };

// 2. 대리인(Proxy)을 내세워서 state를 만듭니다!
let state = new Proxy(rawData, {
  // set 함수는 누군가 state의 값을 변경하려고 할 때 '자동으로' 실행(가로채기)됩니다.
  set: function(target, key, value) {
    // target: 원본 객체 (rawData)
    // key: 변경하려는 속성 이름 (예: "name" 또는 "job")
    // value: 새로 넣으려는 값 (예: "우주대스타")

    // (1) 실제 데이터 변경 허락!
    target[key] = value; 

    // (2) 여기가 핵심! 데이터가 바뀌었으니 화면(UI)도 여기서 알아서 바꿔버리자!
    // 만약 key가 "name"이라면? -> inputName.value와 cardName.textContent를 value로 변경!
    // 만약 key가 "job"이라면? -> inputJob.value와 cardJob.textContent를 value로 변경!

    if(key === "name"){
        inputName.value = value
        cardName.textContent = value
    }

    if(key === "job"){
        inputJob.value = value
        cardJob.textContent = value
    }


    return true; // "값 변경 성공적으로 잘 처리했음!" 하고 알려주는 규칙
  }
});

// inputName, inputJob에 기본값 지정(state 값들)
inputName.value = state.name
inputJob.value = state.job

// cardName, cardJob에 state 값들 넣기
cardName.textContent = state.name
cardJob.textContent = state.job




// 입력을 진행함
inputJob.addEventListener("keydown", (e) => {
  // console.log(e.target.value)

  // state의 job값을 변화시킴
  state.job = e.target.value;
  // state출력 테스트
  // console.log(state.job)
  //cardName의 텍스트를 state의 job으로 지정
//   cardJob.textContent = state.job;
});

// 입력을 진행함
inputName.addEventListener("keydown", (e) => {
  // console.log(e.target.value)

  // state의 name값을 변화시킴
  state.name = e.target.value;
  // state출력 테스트
  // console.log(state.name)
  //cardName의 텍스트를 state의 name으로 지정
//   cardName.textContent = state.name;
});
