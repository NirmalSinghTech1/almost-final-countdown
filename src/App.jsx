function App() {
  return (
    <>
    <header>
      <h1 className="font-['Handjet'] font-bold antialiased text-[#c1e2dd] text-6xl uppercase">
        The <em className="text-[#00eeff] not-italic">Almost</em> Final Countdown
      </h1>
      <p className="font-['Quicksand'] text-xl">Stop the timer once you estimate that time is (almost) up</p>
    </header>
    <section className="my-[2em]">
      <h2 className="text-2xl font-medium antialiased">Welcome unknown entity</h2>
      <div className="my-[1em]">
        <input type="text" className="border border-[#00eeff] py-[0.25em] rounded-l-md" />
        <button className="bg-[#00eeff] px-[1em] py-[0.3em] text-[#053339] font-medium rounded-r-md">Set Name</button>
      </div>
    </section>
    </>
  );
}

export default App;
