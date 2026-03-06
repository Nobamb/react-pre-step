// 단방향 데이터 바인딩

//  [훈련 1] 단방향 바인딩: "수강신청 장바구니"
// 목표: 데이터(State)가 오직 한 방향으로만 흐르며 화면을 제어하는 구조를 만듭니다.
// 📝 시나리오: 코딩 강의 장바구니에 담긴 강의 수와 총 결제 금액을 보여주는 화면입니다. 사용자는 '+' 와 '-' 버튼을 눌러 강의 수를 조절할 수 있습니다.
// 💡 요구사항:
// 데이터의 원천(Single Source of Truth)은 오직 JS 객체인 state 뿐이어야 합니다. (예: let state = { count: 0, price: 50000 };)
// 버튼을 클릭하면 DOM을 직접 조작해서 숫자를 바꾸는 것이 아니라, 반드시 state.count 값을 먼저 변경해야 합니다.
// 데이터가 변경된 후에는 화면을 그리는 render() 함수가 호출되어, 오직 state 객체의 값을 기준으로만 화면(UI)을 업데이트해야 합니다.
// 🔥 코치의 힌트 키워드: #단일진실공급원(SSOT) #상태변경함수 #렌더링함수분리

// 개수, 가격 지정
let state = { count: 0, price: 50000 };

// 전체 가격 지정
let fullPrice = 0;

const priceDisplay = document.getElementById("price-display");

const countDisplay = document.getElementById("count-display");

// 렌더 함수 지정
const render = () => {
  // state.count 받아옴
  countDisplay.textContent = state.count;

  // price * count의 값을
  // fullPrice에 저장한 뒤에
  fullPrice = state.price * state.count;

  //   fullPrice의 값을 가져와서
  // price-display의 값으로 지정
  priceDisplay.textContent = fullPrice;
};

// 더하기 버튼 지정

const plusButton = document.getElementById("btn-plus");

// 빼기 버튼 지정

const minusButton = document.getElementById("btn-minus");

// 더하기 버튼 클릭시에
// plus 함수 실행
plusButton.addEventListener("click", () => {
  console.log("a");
  state.count++;
  // 렌더링
  render();
});

// 빼기 버튼 클릭시에
// minus 함수 실행
minusButton.addEventListener("click", () => {
  console.log("b");
  // 더하기 실행시에
  // count-display의 값을 1감소
  state.count--;

  // 렌더링
  render();
});

// 초기 렌더링
render();
