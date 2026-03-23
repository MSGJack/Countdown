import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div class="container">

    <div class="top-half">
      <h2>WE'RE LAUNCHING SOON</h2>
      <div class="countdown-timer">

        <div class="card">
          <div class="inner-wrapper">
          <div class="inner-card">
            <div class="left-dot"></div>
            <div class="right-dot"></div>
            <div class="test"></div>
            <div class="top-card"></div>
            <span>08</span>
            <div class="bottom-card"></div>
          </div>
          </div>
          <p>DAYS</p>
        </div>

        <div class="card">
          <div class="inner-wrapper">
          <div class="inner-card">
            <div class="left-dot"></div>
            <div class="right-dot"></div>
            <div class="test"></div>
            <div class="top-card"></div>
            <span>24</span>
            <div class="bottom-card"></div>
          </div>
          </div>
          <p>HOURS</p>
        </div>

        <div class="card">
          <div class="inner-wrapper">
          <div class="inner-card">
            <div class="left-dot"></div>
            <div class="right-dot"></div>
            <div class="test"></div>
            <div class="top-card"></div>
            <span id="minute-value">55</span>
            <div class="bottom-card"></div>
          </div>
          </div> 
          <p>MINTUTES</p>
        </div>

        <div id="second-card" class="card">
          <div class="inner-wrapper">
          <div class="inner-card">
            <div class="left-dot"></div>
            <div class="right-dot"></div>
            <div class="test"></div>
            <div class="top-card"></div>
            <span id="second-value">41</span>
            <div class="bottom-card"></div>
          </div>
          </div>
          <p>SECONDS</p>
        </div>

      </div>
    </div>



  <footer>
  <div class="social-media">
    <img src="assets/icon-facebook.svg" class="link" alt="Facebook" />
    <img src="assets/icon-pinterest.svg" class="link" alt="Pinterest" />
    <img src="assets/icon-instagram.svg" class="link" alt="Instagram" />
  </div>

  </footer>
  </div>
`;

let currentSeconds: number = 11;
let currentMinute: number = 55;

const secondValue = document.querySelector<HTMLSpanElement>("#second-value")!;
const minuteValue = document.querySelector<HTMLSpanElement>("#minute-value")!;

const topSecondCard = document.querySelector<HTMLDivElement>(
  "#second-card .top-card",
)!;
const bottomSecondCard = document.querySelector<HTMLDivElement>(
  "#second-card .bottom-card",
)!;

function secondTimer() {
  currentSeconds -= 1;
  topSecondCard.classList.toggle("flip");
  bottomSecondCard.classList.toggle("flip");
  secondValue.innerHTML = String(currentSeconds);
  if (currentSeconds === 0) {
    currentSeconds = 60;
    currentMinute -= 1;
    if (currentMinute === 0) {
      currentMinute = 60;
    }
    minuteValue.innerHTML = String(currentMinute);
  }

  setTimeout(secondTimer, 1000);
}

setTimeout(secondTimer, 1000);

