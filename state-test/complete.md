## `useState.js` 구현 상세 (Implementation Details)

이 문서는 바닐라 JavaScript 환경에서 React의 상태 관리(state management)를 모방하여 단순화된 `useState` 훅의 구현을 설명합니다.

This document explains the implementation of a simplified `useState` hook, mimicking React's state management in a vanilla JavaScript environment.

### 핵심 개념 (Core Concepts)

1.  **전역 상태 관리 (`states` 배열 및 `index`) (Global State Management (`states` array and `index`)):**
    *   `let states = [];`: `useState`를 사용하여 선언된 모든 상태 변수의 값을 저장하는 전역 배열입니다.
        *   `let states = [];`: A global array used to store the values of all state variables declared using `useState`.
    *   `let index = 0;`: 단일 렌더링 주기 내에서 각 `useState` 호출에 대한 고유 식별자 역할을 하는 전역 카운터입니다. 이를 통해 각 상태 변수가 `states` 배열에서 전용 슬롯을 확보합니다.
        *   `let index = 0;`: A global counter that acts as a unique identifier for each `useState` call within a single render cycle. It ensures that each state variable gets its dedicated slot in the `states` array.

2.  **`useState` 함수 (`useState` Function):**
    *   **함수 시그니처 (Signature):** `const useState = (initialState) => { ... }`
    *   **상태 초기화/가져오기 (State Initialization/Retrieval):**
        *   `const useIndex = index;`: 특정 `useState` 호출에 대한 현재 `index`를 캡처합니다. `index`는 증가하지만, 이 `useState` 인스턴스는 `states` 배열에서 원래 위치를 참조해야 하므로 이 부분이 중요합니다.
            *   `const useIndex = index;`: Captures the current `index` for the specific `useState` call. This is vital because the `index` will be incremented, but this `useState` instance needs to refer to its original position in the `states` array.
        *   `if (states[useIndex] === undefined) { states[useIndex] = initialState; }`: 첫 번째 렌더링 시, `useState`가 호출될 때 `states[useIndex]`는 `undefined`입니다. 이 조건은 `states` 배열의 해당 슬롯을 제공된 `initialState`로 초기화합니다.
            *   `if (states[useIndex] === undefined) { states[useIndex] = initialState; }`: On the first render, when a `useState` is called, `states[useIndex]` will be `undefined`. This condition initializes that slot in the `states` array with the `initialState` provided.
        *   `const state = states[useIndex];`: 이후 렌더링 또는 초기화 후, 이 줄은 `states` 배열의 지정된 슬롯에서 상태 변수의 현재 값을 검색합니다. 이는 "렌더링 되었을 때 기본 값은 유지된다."는 요구 사항을 충족합니다.
            *   `const state = states[useIndex];`: On subsequent renders, or after initialization, this line retrieves the current value of the state variable from its designated slot in the `states` array. This fulfills the requirement that "When rendered, the default value is maintained."
    *   **`setState` 클로저 (`setState` Closure):**
        *   `const setState = (newVal) => { ... }`: `useState`에서 반환되는 클로저 함수입니다. 상태 값을 업데이트하는 역할을 합니다.
            *   `const setState = (newVal) => { ... }`: This is a closure function returned by `useState`. It's responsible for updating the state value.
        *   `if (states[useIndex] !== newVal) { ... }`: 불필요한 재렌더링을 방지하기 위한 최적화입니다. `newVal`이 현재 상태와 동일하면 업데이트나 재렌더링이 발생하지 않습니다.
            *   `if (states[useIndex] !== newVal) { ... }`: An optimization to prevent unnecessary re-renders. If the `newVal` is the same as the current state, no update or re-render occurs.
        *   `states[useIndex] = newVal;`: 전역 `states` 배열에서 상태 변수의 값을 업데이트합니다.
            *   `states[useIndex] = newVal;`: Updates the state variable's value in the global `states` array.
        *   `render();`: **결정적으로**, 이 호출은 전체 애플리케이션의 재렌더링을 트리거합니다.
            *   `render();`: **Crucially**, this call triggers a re-render of the entire application.
    *   **인덱스 증가 (Index Increment):** `index++;`: `useState` 호출이 완료되면 전역 `index`가 증가합니다. 이는 다음 `useState` 호출을 준비하여 상태에 대한 고유한 `useIndex`를 확보하도록 합니다.
        *   `index++;`: After a `useState` call completes, the global `index` is incremented. This prepares for the next `useState` call, ensuring it gets a unique `useIndex` for its state.
    *   **반환 값 (Return Value):** `return [state, setState];`: React의 `useState`가 반환하는 구조 분해 배열을 모방하여 현재 상태 값과 이를 업데이트하는 함수를 모두 제공합니다.
        *   `return [state, setState];`: Mimics the destructuring array returned by React's `useState`, providing both the current state value and the function to update it.

3.  **`render` 함수 (`render` Function):**
    *   **목적 (Purpose):** 이 함수는 전체 UI를 다시 그리는 역할을 합니다. `setState`를 통해 상태 업데이트가 발생할 때마다 호출됩니다.
        *   **Purpose:** This function is responsible for redrawing the entire UI. It's called whenever a state update occurs via `setState`.
    *   `document.body.innerHTML = "";`: HTML 문서의 `<body>`에서 기존의 모든 내용을 지웁니다. 이는 이 단순화된 예제에 적합한 무차별적인 재렌더링 방식입니다. 실제 프레임워크에서는 보다 정교한 diffing 알고리즘(예: React의 가상 DOM)을 사용하여 변경된 요소만 효율적으로 업데이트합니다.
        *   `document.body.innerHTML = "";`: Clears all existing content from the `<body>` of the HTML document. This is a brute-force approach to re-rendering, suitable for this simplified example. In a real framework, this would involve a more sophisticated diffing algorithm (like React's Virtual DOM) to update only changed elements efficiently.
    *   `drawElement();`: `drawElement` 함수를 다시 실행하여 이제 비어 있는 `<body>`에 UI 요소를 다시 생성하고 추가합니다. `drawElement`는 `useState`를 호출하므로, `useState` 함수가 다시 실행되어 `states` 배열에서 최신 상태 값을 검색합니다.
        *   `drawElement();`: Re-executes the `drawElement` function, which re-creates and appends the UI elements to the now-empty `<body>`. Since `drawElement` calls `useState`, the `useState` function will re-run, retrieving the latest state values from the `states` array.
    *   `index = 0;`: **정확성을 위해 필수적입니다.** 전체 렌더링 주기 후에 전역 `index`는 `0`으로 재설정되어야 합니다. 재설정되지 않으면 다음 `render` 호출(`setState`에 의해 트리거됨)은 `states` 배열에서 잘못된 인덱스에 접근하여 논리적 오류 및 상태 혼란을 야기합니다.
        *   `index = 0;`: **Essential for correctness.** After a full render cycle, the global `index` must be reset to `0`. If not reset, the next `render` call (triggered by a subsequent `setState`) would cause `useState` to access incorrect indices in the `states` array, leading to logical errors and state mix-ups.

4.  **`drawElement` 함수 (`drawElement` Function):**
    *   **목적 (Purpose):** 이 함수는 상태에 따라 달라지는 UI 요소를 정의하고 생성합니다.
        *   **Purpose:** This function defines and creates the UI elements that depend on state.
    *   `const [value, setValue] = useState(0);` 및 `const [value2, setValue2] = useState(100);`: 이 줄은 사용자 정의 `useState` 훅을 사용하여 두 개의 상태 변수를 선언합니다.
        *   `const [value, setValue] = useState(0);` and `const [value2, setValue2] = useState(100);`: These lines declare two state variables using our custom `useState` hook.
    *   **UI 생성 (UI Creation):** `h1`, `button1`, `button2` 요소가 생성되고, `innerText`가 현재 상태 값을 표시하도록 설정되며, `document.body`에 추가됩니다.
        *   **UI Creation:** `h1`, `button1`, `button2` elements are created, their `innerText` is set to display the current state values, and they are appended to `document.body`.
    *   **이벤트 리스너 (Event Listeners):**
        *   `button1.addEventListener("click", () => setValue(value + 1));`
        *   `button2.addEventListener("click", () => setValue2(value2 + 10));`
        *   이 리스너는 `setState`가 어떻게 사용되는지 보여줍니다. 버튼을 클릭하면 해당 `setState` 함수가 새 값으로 호출됩니다. 이 `setState` 호출은 `render`를 트리거하여 새 상태로 UI를 업데이트하는 주기를 다시 시작합니다.
            *   These listeners demonstrate how `setState` is used. When a button is clicked, its respective `setState` function is called with a new value. This `setState` call then triggers a `render`, restarting the cycle and updating the UI with the new state.

### 작동 방식 (흐름) (How it Works (Flow))

1.  **초기 로드 (Initial Load):**
    *   `react()`가 호출됩니다.
        *   `react()` is called.
    *   `render()`가 호출됩니다.
        *   `render()` is called.
    *   `document.body`가 지워집니다.
        *   `document.body` is cleared.
    *   `drawElement()`가 호출됩니다.
        *   `drawElement()` is called.
    *   `drawElement()` 내부에서:
        *   `useState(0)`이 호출됩니다: `states[0]`은 `0`으로 초기화되고, `index`는 `1`이 됩니다. `[0, setValue]`가 반환됩니다.
            *   Inside `drawElement()`:
            *   `useState(0)` is called: `states[0]` is initialized to `0`, `index` becomes `1`. `[0, setValue]` is returned.
        *   `useState(100)`이 호출됩니다: `states[1]`은 `100`으로 초기화되고, `index`는 `2`가 됩니다. `[100, setValue2]`가 반환됩니다.
            *   `useState(100)` is called: `states[1]` is initialized to `100`, `index` becomes `2`. `[100, setValue2]` is returned.
        *   UI 요소는 `value=0` 및 `value2=100`으로 생성되고 이벤트 리스너가 연결됩니다.
            *   UI elements are created with `value=0` and `value2=100`, and event listeners are attached.
    *   `render()`에서 `index`는 `0`으로 재설정됩니다.
        *   `index` is reset to `0` in `render()`.

2.  **사용자 상호 작용 (예: `button1` 클릭) (User Interaction (e.g., click `button1`)):**
    *   `button1`의 `click` 이벤트 리스너가 실행되어 `setValue(value + 1)`를 호출합니다.
        *   The `click` event listener for `button1` fires, calling `setValue(value + 1)`.
    *   `setValue` 내부 (`value`의 `setState` 클로저):
        *   `states[0]` (`value`가 저장된 곳)이 `1`로 업데이트됩니다.
            *   Inside `setValue` (which is the `setState` closure for `value`):
            *   `states[0]` (where `value` is stored) is updated to `1`.
        *   `render()`가 호출됩니다.
            *   `render()` is called.
    *   `render()` 함수는 주기를 반복합니다:
        *   `document.body`가 지워집니다.
            *   The `render()` function repeats its cycle:
            *   `document.body` is cleared.
        *   `drawElement()`가 다시 호출됩니다.
            *   `drawElement()` is called again.
        *   `drawElement()` 내부에서:
            *   `useState(0)`이 호출됩니다: `states[0]`은 `undefined`가 아니므로 기존 값(`1`)이 검색됩니다. `index`는 `1`이 됩니다. `[1, setValue]`가 반환됩니다.
                *   Inside `drawElement()`:
                *   `useState(0)` is called: `states[0]` is **not** `undefined`, so its existing value (`1`) is retrieved. `index` becomes `1`. `[1, setValue]` is returned.
            *   `useState(100)`이 호출됩니다: `states[1]`은 `undefined`가 아니므로 기존 값(`100`)이 검색됩니다. `index`는 `2`가 됩니다. `[100, setValue2]`가 반환됩니다.
                *   `useState(100)` is called: `states[1]` is **not** `undefined`, so its existing value (`100`) is retrieved. `index` becomes `2`. `[100, setValue2]` is returned.
            *   UI 요소는 `value=1` 및 `value2=100`으로 다시 생성되고 새 이벤트 리스너가 연결됩니다.
                *   UI elements are re-created with `value=1` and `value2=100`, and new event listeners are attached.
        *   `render()`에서 `index`는 `0`으로 재설정됩니다.
            *   `index` is reset to `0` in `render()`.

이 과정은 상태 변경이 UI 업데이트를 트리거하고, 전역 `states` 배열 및 `index` 메커니즘 덕분에 렌더링 전반에 걸쳐 상태 값이 유지되는 기본적인 반응형 시스템을 효과적으로 보여줍니다.

This process effectively demonstrates a basic reactive system where state changes trigger UI updates, and state values are preserved across renders due to the global `states` array and the `index` mechanism.