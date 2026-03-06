// 단방향 데이터 바인딩
// 테스트용


// 리액트 코드

// function OneWayExample() {
//   const [text, setText] = useState("코치님 안녕하세요!");

//   // 화면(UI)은 그저 text라는 상태를 '보여주기만' 합니다.
//   return <h1>{text}</h1>;
// }




// 바닐라 코드

let state = { text: "코치님 안녕하세요!" };

// 화면을 업데이트하는 함수 (데이터 -> UI)
function render() {
  const h1 = document.getElementById('title');
  if (h1) h1.textContent = state.text;
}

// 최초 렌더링
render(); 

// 화면을 클릭해서 글자를 바꾸고 싶다고 해서 h1.textContent = "안녕" 이라고 직접 바꾸는 것은 지양합니다.
// 반드시 '상태'를 바꾸고 다시 '렌더링' 합니다.
function changeText() {
  state.text = "반갑습니다!"; // 1. 상태 변경
  render();                   // 2. 화면 업데이트
}


// 버튼 요소 가지고 옴(oneway-test-button)
const oneWayTestButton = document.getElementById("oneway-test-button")
// click하게 될 경우 changeText 실행하게 함
oneWayTestButton.addEventListener("click",()=>{

    changeText()

})