import "./style.css";
/**
 * net10 が対象の場合、型定義がないため @ts-expect-error を使用
 */
import { setupDotnet } from "./dotnetWasm.js";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <h1>Stopwatch</h1>
  <p>
    Time elapsed in .NET is <span id="time"><i>loading...</i></span>
  </p>
  <p>
    <button id="pause">Pause</button>
    <button id="reset">Reset</button>
  </p>
`;

setupDotnet();
