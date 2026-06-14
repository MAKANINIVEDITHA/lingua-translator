import "./App.css";
import { useState } from "react";
function App() {
  const [text, setText] = useState("");
const [source, setSource] = useState("en");
const [target, setTarget] = useState("hi");
const [translatedText, setTranslatedText] = useState("");
const translateText = async () => {
  const response = await fetch(
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`
  );

  const data = await response.json();

  console.log(data);

  setTranslatedText(
    data.responseData.translatedText
  );
};
const copyText = () => {
  navigator.clipboard.writeText(translatedText);
  alert("Copied!");
};
const swapLanguages = () => {
  setSource(target);
  setTarget(source);
};
const speakText = () => {
  const speech = new SpeechSynthesisUtterance(translatedText);

  if (target === "hi") {
    speech.lang = "hi-IN";
  } else if (target === "te") {
    speech.lang = "te-IN";
  } else if (target === "ta") {
    speech.lang = "ta-IN";
  } else {
    speech.lang = "en-US";
  }

  speechSynthesis.cancel();
  speechSynthesis.speak(speech);
};
const showDemo = () => {
  alert(
    "Type text, choose languages, and click Translate!"
  );
};
  const showDemo1 = () => {
  alert(
    "👋 Welcome to Lingua Translator!\n\n➡️ On the right side, there is a text box where you can type any word or sentence.\n\n➡️ Select the source language and target language.\n\n➡️ Click the Translate button.\n\n➡️ Use Listen to hear the translation.\n\n➡️ Use Copy to copy the translated text."
  );

};
  return (
  <div className="hero-section">

  <div className="left">

    <div className="hero">
<div className="badge">
  🌍 Break the Language Barrier
</div>
      <h1>
        Translate Words.
        <br />
        <span className="highlight">Connect</span> The World.
      </h1>

      <p>
        Instantly translate text into multiple languages.
      </p>

      <div className="hero-buttons">

       <button className="primary-btn" onClick={showDemo1}>
  Start Translating
</button>

       <button
  className="secondary-btn"
  onClick={showDemo}
>
  Watch Demo
</button>

      </div>

      <div className="stats">

        <div>
          <h3>10M+</h3>
          <p>Users</p>
        </div>

        <div>
          <h3>100+</h3>
          <p>Languages</p>
        </div>

        <div>
          <h3>1M+</h3>
          <p>Translations Daily</p>
        </div>

      </div>

    </div>

  </div>

  <div className="right">

    <div id="translator" className="translator-card">

<div className="result-box">
  {translatedText}
</div>
      <textarea
        rows="5"
        cols="40"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text"
      ></textarea>
<p>
  Words:
  {text.trim() === ""
    ? 0
    : text.trim().split(/\s+/).length}
</p>
      <div className="controls">

        <select
  value={source}
  onChange={(e) => setSource(e.target.value)}
>
  <option value="en">English</option>
  <option value="hi">Hindi</option>
  <option value="te">Telugu</option>
  <option value="ta">Tamil</option>
</select>

        <button
          className="swap-btn"
          onClick={swapLanguages}
        >
          🔄
        </button>

        <select
  value={target}
  onChange={(e) => setTarget(e.target.value)}
>
  <option value="en">English</option>
  <option value="hi">Hindi</option>
  <option value="te">Telugu</option>
  <option value="ta">Tamil</option>
</select>

        <button onClick={translateText}>
          Translate
        </button>

      </div>

      <h3>Translated Text</h3>

      <p>{translatedText}</p>
      <button onClick={speakText}>
  🔊 Listen
</button>{"  "}

      <button onClick={copyText}>
        📋 Copy
      </button>
<footer>
  © 2026 Lingua Translator
</footer>
    </div>

  </div>

</div>
);
}

export default App;