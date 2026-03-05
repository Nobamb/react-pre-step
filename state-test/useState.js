// usestate를 다시 구현해보는 복습 가져보기

// useState의 특성
// 1. 상태를 업데이트하면 렌더링된다.(기존 것들은 초기화)
// 2. 렌더링 되었을 때 기본 값은 유지된다.
// 3. 상태는 여러개를 저장할 수 있다.
// 3-1. 여러개를 저장할 수 있기에 렌더링 되었을 때의
// 각 상태들의 인덱스는 유지되어야만 한다.

// useState를 사용하는 이유
// 동적으로 바뀌는 값에 대해서 실시간으로 빠르게 반영이 가능하다.

// 상태값들을 모아둘 배열들을 지정한다.
// 상태값들에 대한 인덱스도 지정을 한다.

// 기본 상태값 관련 배열
let states = [];
// 기본 상태값 관련 인덱스
let index = 0;

// useState(상태값을 실시간으로 표시), render(실행시 화면 렌더링)
// 화면을 그려넣는 함수를 넣어줌

const react = () => {
  // useState 함수
  // 파라미터에 값을 받으면
  // 렌더링이 진행되면서
  // 값을 갱신시켜줌
  const useState = (newState) => {
    // useIndex로 index값을 가져옴(나중에 index 값 1 더하기에)
    // state(변수)
    // 만약에 states 인덱스(useIndex) 값을 확인하고
    // states 인덱스 값이 undifined이라면(즉, 값이 없다면)
    // index에 해당하는 배열에 값 저장
    const useIndex = index;
    if (states[useIndex] === undefined) {
      states[useIndex] = newState;
    }
    const state = states[useIndex];
    // setState(클로저 함수)
    // newState를 확인하고
    // states의 useIndex에 해당하는 인덱스와
    // newState가 다르다면
    // 값을 바꾸면서 newState를 대입한다.
    // 그 후에 render를 실행하여 렌더링을 발생한다.
    // (렌더링이 된다면 렌더되는 함수 내에서 useState가 실행되기에
    // useState가 다시 실행되어 상태값은 다시 불러와질 것이다.)
    const setState = (newVal) => {
      if (states[useIndex] !== newVal) {
        states[useIndex] = newVal;
        render();
      }
    };
    // --------------------------------------------------------------
    // 전역변수 index의 값을 1 증가
    // 이미 useIndex에 값을 저장하였기에
    index++;
    // --------------------------------------------------------------
    // state와 setState를 배열형태로 반환
    // 구조분해할당
    return [state, setState];
  };

  // 화면을 그려줄 함수
  // 실행되면
  // 화면에 요소들을 그려넣어줌
  const drawElement = () => {
    // 상태값들 지정
    const [value, setValue] = useState(0);
    const [value2, setValue2] = useState(100);

    // 화면에 내용들을 그려줌

    // createElement, innerText를 조합해보기
    // <h1>useState 테스트</h1>
    // <button>value값</button>
    // <button>value2값</button>
    const h1 = document.createElement("h1");
    h1.innerText = "useState 테스트";
    const button1 = document.createElement("button");
    button1.innerText = `value값: ${value}`;
    const button2 = document.createElement("button");
    button2.innerText = `value2값: ${value2}`;

    document.body.appendChild(h1);
    document.body.appendChild(button1);
    document.body.appendChild(button2);

    // 첫번째 버튼 누르면
    // value의 값이 1증가
    // 두번째 버튼 누르면
    // value의 값이 10증가
    button1.addEventListener("click", () => setValue(value + 1));
    button2.addEventListener("click", () => setValue2(value2 + 10));
  };

  // render 함수
  // useState가 실행되었을 때
  // 화면에 새로운 요소들을 그려줌

  const render = () => {
    // 화면 초기화후
    document.body.innerHTML = "";
    // 기존의 화면을 그려주는 함수 다시 실행
    // drawElement 실행
    drawElement();
    // 전역변수 index의 값 0으로 초기화
    // (useState가 다시 실행되면
    // index를 다시 더하기 때문에 초기화해야 함)
    index = 0;
  };

  // 처음에 화면 그리기
  render()
};

// react 실행
react();
