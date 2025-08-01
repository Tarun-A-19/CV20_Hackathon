import { useState, useEffect } from "react";
import WasteItem from "./WasteItem";
import Bin from "./Bin";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

import banana from "../assets/banana.png";
import bottle from "../assets/bottle.png";
import newspaper from "../assets/newspaper.png";
import battery from "../assets/battery.png";
import food from "../assets/food.png";
import organicBin from "../assets/organic-bin.png";
import recycleBin from "../assets/recycle-bin.png";
import hazardBin from "../assets/hazard-bin.png";

export default function GameBoard() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [wrongBin, setWrongBin] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [gameItems, setGameItems] = useState([]);

  const items = [
    { name: "Banana Peel", correctBin: "Organic", image: banana },
    { name: "Food Waste", correctBin: "Organic", image: food },
    { name: "Plastic Bottle", correctBin: "Recyclable", image: bottle },
    { name: "Newspaper", correctBin: "Recyclable", image: newspaper },
    { name: "Battery", correctBin: "Hazardous", image: battery },
  ];

  const bins = [
    { label: "Organic Bin", type: "Organic", image: organicBin },
    { label: "Recyclable Bin", type: "Recyclable", image: recycleBin },
    { label: "Hazardous Bin", type: "Hazardous", image: hazardBin },
  ];

  const shuffleArray = (arr) => arr.sort(() => Math.random() - 0.5);

  const handleDrop = (itemType, binType) => {
    if (timeLeft > 0 && gameStarted && currentIndex < gameItems.length) {
      const currentItem = gameItems[currentIndex];

      if (currentItem.correctBin === binType) {
        setScore((prev) => prev + 1);
        if (currentIndex < gameItems.length - 1) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          setGameOver(true);
          setGameStarted(false);
        }
      } else {
        setScore((prev) => (prev > 0 ? prev - 1 : 0));
        setWrongBin(binType);
        setTimeout(() => setWrongBin(null), 500);
      }
    }
  };

  useEffect(() => {
    if (gameStarted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (gameStarted && timeLeft === 0) {
      setGameOver(true);
      setGameStarted(false);
    }
  }, [timeLeft, gameStarted]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(10);
    setGameOver(false);
    setGameStarted(true);
    setCurrentIndex(0);
    setGameItems(shuffleArray([...items]));
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Waste Segregation Game</h2>

        {!gameStarted && !gameOver && (
          <button
            onClick={startGame}
            style={{
              padding: "10px 20px",
              fontSize: "18px",
              background: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Start Game
          </button>
        )}

        {gameStarted && (
          <>
            <h3>Score: {score} | Time Left: {timeLeft}s</h3>
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
              <WasteItem
                name={gameItems[currentIndex]?.name}
                type={gameItems[currentIndex]?.correctBin}
                image={gameItems[currentIndex]?.image}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              {bins.map((bin, index) => (
                <Bin
                  key={index}
                  label={bin.label}
                  acceptType={bin.type}
                  onDrop={handleDrop}
                  image={bin.image}
                  highlight={wrongBin === bin.type}
                />
              ))}
            </div>
          </>
        )}

        {gameOver && (
          <div>
            <h2>Game Over!</h2>
            <h3>Your Final Score: {score}</h3>
            <button
              onClick={startGame}
              style={{
                padding: "10px 20px",
                fontSize: "18px",
                background: "#2196F3",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Play Again
            </button>
          </div>
        )}
      </div>
    </DndProvider>
  );
}
