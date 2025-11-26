import React, { useState } from "react";
import "./App.css";

function App() {
  const [topic, setTopic] = useState("Ashberryz");
  const [category, setCategory] = useState("");
  const [results, setResults] = useState([]);

  const nicheHashtags = {
    beauty: [
      "#beauty #makeup #skincare #beautycare #glowup #beautyblogger #makeuplover",
      "#beautyqueen #beautyaddict #beautyvibes #beautygoals",
      "#instabeauty #beautyroutine #beautygram"
    ],
    nails: [
      "#nails #nailart #naildesigns #nailpolish #nailsofinstagram #nailartist",
      "#acrylicnails #gelnails #manicure #nailinspo #nailstagram #nailstyle"
    ],
    meesho: [
      "#meesho #meeshoseller #meeshonline #meeshobusiness #meeshodeals",
      "#meeshofashion #meeshoindia #workfromhome #smallbusiness"
    ],
    fitness: [
      "#fitness #fitlife #gym #workout #fitnessmotivation #fitgirl #fitgoals",
      "#healthylifestyle #exercise #training #fitjourney"
    ],
    food: [
      "#foodie #foodlove #delicious #homemade #foodblogger #tasty #yummy",
      "#indianfood #streetfood #foodphotography"
    ],
    fashion: [
      "#fashion #style #ootd #fashionblogger #trend #model #fashiongram",
      "#stylish #fashionlover"
    ],
    travel: [
      "#travel #wanderlust #adventure #travelgram #tourism #explore",
      "#traveldiaries #indiatravel #naturelove"
    ],
    socialmediamarketing: [
"#socilamedia #digitalmarketing #marketingstratergy #digitalgrowth #socialgrowth #growyourbusiness"
    ]
  };

  const trendingHashtags = [
    "#viral #trending #explorepage #exploremore #instagramreels #reelitfeelit #instatrending",
    "#viralvideo #trendalert #boostpost #growoninstagram"
  ];

  const generateHashtags = () => {
    let generated = [];

    if (topic.trim() !== "") {
      const key = topic.trim().replace(/\s+/g, "").toLowerCase();
      generated.push(`#${key} #${key}love #${key}life #${key}daily #${key}trend #${key}reels`);
    }

    if (category && nicheHashtags[category]) {
      generated = generated.concat(nicheHashtags[category]);
    }

    generated = generated.concat(trendingHashtags);

    setResults(generated);
  };

  const copyLine = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied!");
  };

  const copyAll = () => {
    navigator.clipboard.writeText(results.join(" "));
    alert("All hashtags copied!");
  };

  return (
    <div className="container">
      <h1><i>Instagram Hashtag Generator</i></h1>
      <input
        type="text"
        placeholder="Enter your business name"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">Select Category (Optional)</option>
        <option value="beauty">Beauty</option>
        <option value="nails">Nails</option>
        <option value="meesho">Meesho</option>
        <option value="fitness">Fitness</option>
        <option value="food">Food</option>
        <option value="fashion">Fashion</option>
        <option value="travel">Travel</option>
        <option value="socialmediamarketing">Social media marketing</option>
      </select>
      <button onClick={generateHashtags}>Generate</button>

      {results.length > 0 && (
        <div className="results">
          {results.map((line, idx) => (
            <div key={idx} className="line">
              <p>{line}</p>
              <button onClick={() => copyLine(line)}>Copy Line</button>
            </div>
          ))}
          <button className="copy-all" onClick={copyAll}>Copy All</button>
        </div>
      )}
    </div>
  );
}

export default App;
