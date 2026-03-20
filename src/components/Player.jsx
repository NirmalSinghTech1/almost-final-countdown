import { useState, useRef } from 'react';

export default function Player() {
  const [playerName, setPlayerName] = useState('')
  const name = useRef();

  function handleClick() {
    setPlayerName(name.current.value);
    name.current.value = '';
  }

  return (
    <section className="my-[2em]">
      <h2 aria-live='polite' className="text-2xl font-medium antialiased">
        Welcome {playerName ? playerName :'unknown entity'}
      </h2>
      <div className="my-[1em]">
        <input
          type="text"
          ref={name}
          placeholder='Enter your name'
          aria-label='Player name'
          className="border border-[#54a399] py-[0.25em] rounded-l-md px-[0.4em] font-['Quicksand'] text-[#d1f0ec]"
        />
        <button onClick={handleClick} className="bg-[#54a399] px-[1em] py-[0.3em] text-[#061e1a] font-medium rounded-r-md cursor-pointer hover:bg-[#3c8379] border-[#3c8379]">
          Set Name
        </button>
      </div>
    </section>
  );
}
