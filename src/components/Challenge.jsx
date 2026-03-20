import { useState, useRef } from "react";
import ResultModal from "./ResultModal";

export default function Challenge({ difficulty, targetTimer }) {
  const [remainingTime, setRemainingTime] = useState(targetTimer * 1000);

  const timerIsActive = remainingTime > 0 && remainingTime < targetTimer * 1000;
  const resultModal = useRef();
  const timerId = useRef();

  function resetTimer() {
    setRemainingTime(targetTimer * 1000);
  }

  function handleStartTimer() {
    timerId.current = setInterval(() => {
      setRemainingTime((prevTime) => {
        if (prevTime <= 0) {
          resultModal.current.open();
          clearInterval(timerId.current);
          return prevTime;
        }

        return prevTime - 10;
      });
    }, 10);
  }

  function handleStopTimer() {
    clearInterval(timerId.current);
    resultModal.current.open();
  }

  return (
    <>
      <ResultModal
        ref={resultModal}
        resetTimer={resetTimer}
        timeRemaining={remainingTime}
        targetTimer={targetTimer}
      />
      <div className="flex flex-col items-center justify-center bg-radial-[at_25%_25%] from-[#4df0f8] to-[#4df8df] to-75% w-80 rounded-md text-[#221c18] font-['Quicksand'] py-[2em] shadow-[rgba(35,34,34,0.6)]">
        <h3 className="font-black text-xl uppercase tracking-widest">
          {difficulty}
        </h3>
        <span className="border border-[#46cebe] rounded-sm px-2 py-0.5 mt-2 mb-10">
          {targetTimer} {`second${targetTimer > 1 ? "s" : ""}`}
        </span>
        <button
          onClick={timerIsActive ? handleStopTimer : handleStartTimer}
          className="bg-[#12352f] text-[#edfcfa] text-lg cursor-pointer font-medium mb-7 px-4 py-1 rounded-sm hover:bg-[#051715]"
        >
          {timerIsActive ? "Stop" : "Start"} Challenge
        </button>
        <p aria-live="polite">Timer {timerIsActive ? "active" : "inactive"}</p>
      </div>
    </>
  );
}
