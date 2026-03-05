## `useState.js` Implementatioten Details

This document explains the implementation of a simplified `useState` hook, mimicking React's state management in a vanilla JavaScript environment.

### Core Concepts

1.  **Global State Management (`states` array and `index`):**
    *   `let states = [];`: A global array used to store the values of all state variables declared using `useState`.
    *   `let index = 0;`: A global counter that acts as a unique identifier for each `useState` call within a single render cycle. It ensures that each state variable gets its dedicated slot in the `states` array.

2.  **`useState` Function:**
    *   **Signature:** `const useState = (initialState) => { ... }`
    *   **State Initialization/Retrieval:**
        *   `const useIndex = index;`: Captures the current `index` for the specific `useState` call. This is vital because the `index` will be incremented, but this `useState` instance needs to refer to its original position in the `states` array.
        *   `if (states[useIndex] === undefined) { states[useIndex] = initialState; }`: On the first render, when a `useState` is called, `states[useIndex]` will be `undefined`. This condition initializes that slot in the `states` array with the `initialState` provided.
        *   `const state = states[useIndex];`: On subsequent renders, or after initialization, this line retrieves the current value of the state variable from its designated slot in the `states` array. This fulfills the requirement that "When rendered, the default value is maintained."
    *   **`setState` Closure:**
        *   `const setState = (newVal) => { ... }`: This is a closure function returned by `useState`. It's responsible for updating the state value.
        *   `if (states[useIndex] !== newVal) { ... }`: An optimization to prevent unnecessary re-renders. If the `newVal` is the same as the current state, no update or re-render occurs.
        *   `states[useIndex] = newVal;`: Updates the state variable's value in the global `states` array.
        *   `render();`: **Crucially**, this call triggers a re-render of the entire application.
    *   **Index Increment:** `index++;`: After a `useState` call completes, the global `index` is incremented. This prepares for the next `useState` call, ensuring it gets a unique `useIndex` for its state.
    *   **Return Value:** `return [state, setState];`: Mimics the destructuring array returned by React's `useState`, providing both the current state value and the function to update it.

3.  **`render` Function:**
    *   **Purpose:** This function is responsible for redrawing the entire UI. It's called whenever a state update occurs via `setState`.
    *   `document.body.innerHTML = "";`: Clears all existing content from the `<body>` of the HTML document. This is a brute-force approach to re-rendering, suitable for this simplified example. In a real framework, this would involve a more sophisticated diffing algorithm (like React's Virtual DOM) to update only changed elements efficiently.
    *   `drawElement();`: Re-executes the `drawElement` function, which re-creates and appends the UI elements to the now-empty `<body>`. Since `drawElement` calls `useState`, the `useState` function will re-run, retrieving the latest state values from the `states` array.
    *   `index = 0;`: **Essential for correctness.** After a full render cycle, the global `index` must be reset to `0`. If not reset, the next `render` call (triggered by a subsequent `setState`) would cause `useState` to access incorrect indices in the `states` array, leading to logical errors and state mix-ups.

4.  **`drawElement` Function:**
    *   **Purpose:** This function defines and creates the UI elements that depend on state.
    *   `const [value, setValue] = useState(0);` and `const [value2, setValue2] = useState(100);`: These lines declare two state variables using our custom `useState` hook.
    *   **UI Creation:** `h1`, `button1`, `button2` elements are created, their `innerText` is set to display the current state values, and they are appended to `document.body`.
    *   **Event Listeners:**
        *   `button1.addEventListener("click", () => setValue(value + 1));`
        *   `button2.addEventListener("click", () => setValue2(value2 + 10));`
        *   These listeners demonstrate how `setState` is used. When a button is clicked, its respective `setState` function is called with a new value. This `setState` call then triggers a `render`, restarting the cycle and updating the UI with the new state.

### How it Works (Flow)

1.  **Initial Load:**
    *   `react()` is called.
    *   `render()` is called.
    *   `document.body` is cleared.
    *   `drawElement()` is called.
    *   Inside `drawElement()`:
        *   `useState(0)` is called: `states[0]` is initialized to `0`, `index` becomes `1`. `[0, setValue]` is returned.
        *   `useState(100)` is called: `states[1]` is initialized to `100`, `index` becomes `2`. `[100, setValue2]` is returned.
        *   UI elements are created with `value=0` and `value2=100`, and event listeners are attached.
    *   `index` is reset to `0` in `render()`.

2.  **User Interaction (e.g., click `button1`):**
    *   The `click` event listener for `button1` fires, calling `setValue(value + 1)`.
    *   Inside `setValue` (which is the `setState` closure for `value`):
        *   `states[0]` (where `value` is stored) is updated to `1`.
        *   `render()` is called.
    *   The `render()` function repeats its cycle:
        *   `document.body` is cleared.
        *   `drawElement()` is called again.
        *   Inside `drawElement()`:
            *   `useState(0)` is called: `states[0]` is **not** `undefined`, so its existing value (`1`) is retrieved. `index` becomes `1`. `[1, setValue]` is returned.
            *   `useState(100)` is called: `states[1]` is **not** `undefined`, so its existing value (`100`) is retrieved. `index` becomes `2`. `[100, setValue2]` is returned.
            *   UI elements are re-created with `value=1` and `value2=100`, and new event listeners are attached.
        *   `index` is reset to `0` in `render()`.

This process effectively demonstrates a basic reactive system where state changes trigger UI updates, and state values are preserved across renders due to the global `states` array and the `index` mechanism.
