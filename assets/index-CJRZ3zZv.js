(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver(e=>{for(const s of e)if(s.type==="childList")for(const c of s.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function a(e){const s={};return e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?s.credentials="include":e.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(e){if(e.ep)return;e.ep=!0;const s=a(e);fetch(e.href,s)}})();document.querySelector("#app").innerHTML=`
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
`;let i=11,t=55;const n=document.querySelector("#second-value"),l=document.querySelector("#minute-value"),v=document.querySelector("#second-card .top-card"),u=document.querySelector("#second-card .bottom-card");function o(){i-=1,v.classList.toggle("flip"),u.classList.toggle("flip"),n.innerHTML=String(i),i===0&&(i=60,t-=1,t===0&&(t=60),l.innerHTML=String(t)),setTimeout(o,1e3)}setTimeout(o,1e3);
