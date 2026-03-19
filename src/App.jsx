import { useRef } from 'react';

function App() {
  const modal = useRef();
  
  return (
    <>
    {/* <dialog ref={modal} className="fixed m-auto inset-0 h-fit backdrop:bg-[rgba(0,0,0,0.8)] animate-[slideIn_0.25s_ease-out] bg-[#d7fcf8] rounded-md p-[1.6em] flex flex-col items-start w-[25em] font-['Quicksand']">
      <h2 className="text-[2.8em] p-0 m-0 font-extrabold font-['Handjet'] uppercase">Your Score: 64</h2>
      <p className='font-medium text-[1rem]'>The target time was <em className='not-italic font-bold text-[#10655b]'>1 Seconds.</em></p>
      <p className='font-medium leading-[1.5] text-[1rem]'>You stopped the timer with <em className='not-italic font-bold text-[#10655b]'>0.36 seconds left.</em></p>
      <button onClick={() => modal.current.close()} className='bg-[#12352f] text-[#edfcfa] text-[1.1em] font-medium px-[1em] py-[0.19em] rounded-md cursor-pointer mt-[1em] self-end hover:bg-[#051715]'>Close</button>
    </dialog> */}
    <header>
      <h1 className="font-['Handjet'] font-bold antialiased text-[#c1e2dd] text-6xl uppercase">
        The <em className="text-[#00eeff] not-italic">Almost</em> Final Countdown
      </h1>
      <p className="font-['Quicksand'] text-xl">Stop the timer once you estimate that time is (almost) up</p>
    </header>
    <section className="my-[2em]">
      <h2 className="text-2xl font-medium antialiased">Welcome unknown entity</h2>
      <div className="my-[1em]">
        <input type="text" className="border border-[#54a399] py-[0.25em] rounded-l-md px-[0.4em] font-['Quicksand'] text-[#d1f0ec]" />
        <button className="bg-[#54a399] px-[1em] py-[0.3em] text-[#061e1a] font-medium rounded-r-md cursor-pointer hover:bg-[#3c8379] border-[#3c8379]">Set Name</button>
      </div>
    </section>
    <section className="flex flex-wrap gap-[4em] mx-auto mt-[5em] mb-[2em] max-w-[44em]">
      <div className="flex flex-col items-center justify-center bg-radial-[at_25%_25%] from-[#4df0f8] to-[#4df8df] to-75% w-80 rounded-md text-[#221c18] font-['Quicksand'] py-[2em] shadow-[rgba(35,34,34,0.6)]">
        <h3 className="font-bold text-xl uppercase tracking-[0.2em]">Easy</h3>
        <span className="border border-[#46cebe] rounded-sm px-2 py-0.5 mt-2 mb-10">1 second</span>
        <button onClick={() => modal.current.showModal()} className="bg-[#12352f] text-[#edfcfa] text-lg cursor-pointer font-medium mb-7 px-4 py-1 rounded-sm hover:bg-[#051715]">Start Challenge</button>
        <p>time inactive</p>
      </div>
      <div className="flex flex-col items-center justify-center bg-radial-[at_25%_25%] from-[#4df0f8] to-[#4df8df] to-75% w-80 rounded-md text-[#221c18] font-['Quicksand'] py-[2em]">
        <h3 className="font-bold text-xl uppercase tracking-[0.2em]">Easy</h3>
        <span className="border border-[#46cebe] rounded-sm px-2 py-0.5 mt-2 mb-10">1 second</span>
        <button className="bg-[#12352f] text-[#edfcfa] text-lg cursor-pointer font-medium mb-7 px-4 py-1 rounded-sm hover:bg-[#051715]">Start Challenge</button>
        <p>time inactive</p>
      </div>
      <div className="flex flex-col items-center justify-center bg-radial-[at_25%_25%] from-[#4df0f8] to-[#4df8df] to-75% w-80 rounded-md text-[#221c18] font-['Quicksand'] py-[2em]">
        <h3 className="font-bold text-xl uppercase tracking-[0.2em]">Easy</h3>
        <span className="border border-[#46cebe] rounded-sm px-2 py-0.5 mt-2 mb-10">1 second</span>
        <button className="bg-[#12352f] text-[#edfcfa] text-lg cursor-pointer font-medium mb-7 px-4 py-1 rounded-sm hover:bg-[#051715]">Start Challenge</button>
        <p>time inactive</p>
      </div>
      <div className="flex flex-col items-center justify-center bg-radial-[at_25%_25%] from-[#4df0f8] to-[#4df8df] to-75% w-80 rounded-md text-[#221c18] font-['Quicksand'] py-[2em]">
        <h3 className="font-bold text-xl uppercase tracking-[0.2em]">Easy</h3>
        <span className="border border-[#46cebe] rounded-sm px-2 py-0.5 mt-2 mb-10">1 second</span>
        <button className="bg-[#12352f] text-[#edfcfa] text-lg cursor-pointer font-medium mb-7 px-4 py-1 rounded-sm hover:bg-[#051715]">Start Challenge</button>
        <p>time inactive</p>
      </div>
    </section>
    </>
  );
}

export default App;
