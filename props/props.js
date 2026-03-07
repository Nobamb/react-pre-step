// 1. [자식 컴포넌트 팩토리] 클로저를 활용한 컴포넌트 생성기
function createLikeButton(containerElement) {
  // 컴포넌트가 최초로 생성될 때 초기 UI를 세팅합니다.
  const buttonEl = document.createElement('button');
  buttonEl.style.padding = "10px 20px";
  containerElement.appendChild(buttonEl);

  // 🚨 [핵심 미션 1]
  // 자식 컴포넌트는 렌더링을 수행하는 '함수'를 반환해야 합니다.
  // 이 반환된 함수는 부모로부터 `props` (예: { count: 3 })를 인자로 받아서 
  // 위에서 만든 buttonEl의 텍스트(textContent)를 "❤️ 좋아요 (3)" 형태로 업데이트해야 합니다!
  // (힌트: 이 반환된 함수는 외부 함수의 변수인 buttonEl을 기억하는 '클로저'가 됩니다!)
  return function render(props) {
     // 이곳을 채워주세요!
    // updateLikeButton에서는
    // parentState를 props로 전달함
    
    // props의 count를 가져옴(likeCount)
    const likeCount = props.likeCount
    
    // 버튼의 텍스트를(buttonEl)
    // `❤️ 좋아요 (${likeCount})`의 형태로 변환해보기
    buttonEl.textContent = `❤️ 좋아요 (${likeCount})`

  };
}


// 2. [부모 컴포넌트 영역] 상태 관리 및 Props 전달
// 부모가 관리하는 상태 (State)
let parentState = { likeCount: 0 };

// 자식 컴포넌트가 들어갈 DOM 위치 찾기
const container = document.getElementById("like-button-container");

// 자식 컴포넌트 생성! (이때 반환받은 updateLikeButton은 클로저 함수입니다)
const updateLikeButton = createLikeButton(container);

// 🚨 [핵심 미션 2]
// 최초 렌더링: 부모의 초기 상태(parentState)를 자식 컴포넌트(updateLikeButton)에게 Props로 전달해서 화면을 그려보세요!
// (이곳을 채워주세요!)

// createLikeButton으로 생성된 요소는
// render를 통해 props를 받도록 되어있음
// 즉, parentDState를 대입하기
updateLikeButton(parentState)

// 이벤트 리스너: 부모의 버튼을 클릭하면 상태가 변하고, 변경된 상태를 자식에게 Props로 다시 전달!
document.getElementById("btn-parent-action").addEventListener("click", () => {
  // 1. 부모 상태 업데이트
  parentState.likeCount++;
  
  // 🚨 [핵심 미션 3]
  // 2. 자식 컴포넌트에게 새로운 상태를 Props로 전달하여 리렌더링 시키기!
  // (이곳을 채워주세요!)
  updateLikeButton(parentState)
});