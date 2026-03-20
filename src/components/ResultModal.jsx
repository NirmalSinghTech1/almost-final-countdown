import { useRef, useImperativeHandle } from "react";

export default function ResultModal({ ref, resetTimer, timeRemaining, targetTimer }) {
  const modal = useRef();

  const formattedStoppedTime = (timeRemaining / 1000).toFixed(2);
  const score = Math.round((1 - timeRemaining / (targetTimer * 1000)) * 100);

  useImperativeHandle(ref, () => ({
    open() {
        modal.current.showModal();
    }
  }))

  function handleModelClose() {
    resetTimer();
    modal.current.close();
  }

  return (
    <dialog ref={modal} className="fixed m-auto inset-0 h-fit backdrop:bg-[rgba(0,0,0,0.8)] animate-[slideIn_0.25s_ease-out] bg-[#d7fcf8] rounded-md w-[25em] max-sm:max-w-9/10">
        <div className="p-[1.6em] font-['Quicksand'] flex flex-col items-start max-sm:p-[0.9em]">
            <h2 className="text-[2.8em] p-0 m-0 font-extrabold font-['Handjet'] uppercase">
                {timeRemaining > 0 ? `Your Score: ${score}` : 'You Lost'}
            </h2>
            <p className="font-medium text-[1rem]">
                The target time was{" "}
                <em className="not-italic font-bold text-[#10655b]">{targetTimer} Seconds.</em>
            </p>
            <p className="font-medium leading-normal text-[1rem]">
                You stopped the timer with{" "}
                <em className="not-italic font-bold text-[#10655b]">
                {formattedStoppedTime} seconds left.
                </em>
            </p>
            <button onClick={handleModelClose} className="bg-[#12352f] text-[#edfcfa] text-[1.1em] font-medium px-[1em] py-[0.19em] rounded-md cursor-pointer mt-[1em] self-end hover:bg-[#051715]">
                Close
            </button>
        </div>
    </dialog>
  );
}
