// 양방향 데이터 바인딩
// 테스트용


// function TwoWayExample() {
//   const [inputText, setInputText] = useState("");

//   // 1. 데이터(inputText) -> 화면(value)으로 흐름 (단방향)
//   // 2. 화면에서의 입력(onChange 이벤트) -> 데이터(setInputText)를 업데이트 (역방향 흐름 수동 생성)
//   // 이 두 가지가 합쳐져서 "양방향"처럼 동작합니다!
//   return (
//     <div>
//       <input 
//         value={inputText} 
//         onChange={(e) => setInputText(e.target.value)} 
//       />
//       <p>현재 입력값: {inputText}</p>
//     </div>
//   );
// }


// 📙 Vanilla JS 예시 (양방향 바인딩 구현)
// Vanilla JS로 양방향을 구현하려면, DOM 요소의 이벤트 리스너를 활용해 State를 업데이트하는 로직을 연결해주면 됩니다.
// JavaScript
let state = { inputText: "" };

const inputEl = document.getElementById('myInput');
const displayEl = document.getElementById('display');

// 1. 화면 업데이트 함수 (State -> UI)
function render() {
  inputEl.value = state.inputText;
  displayEl.textContent = state.inputText;
}

// 2. 이벤트 리스너를 통한 State 업데이트 (UI -> State)
inputEl.addEventListener('input', (event) => {
  // 사용자가 타이핑을 할 때마다 상태를 업데이트하고
  state.inputText = event.target.value;
  // 화면을 다시 그립니다.
  render(); 
});

// 최초 렌더링
render();
