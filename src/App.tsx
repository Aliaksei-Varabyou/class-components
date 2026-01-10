import './App.css';
import Results from './Results';
import Search from './Search';

function App() {
  return (
    <div className="grid grid-rows-[auto_1fr] h-full w-screen p-4">
      <header className="bg-indigo-500 h-16 p-3">
        <Search />
      </header>
      <main className="bg-indigo-100 text-black overflow-auto place-items-start p-4">
        <Results />
      </main>
    </div>
  );
}

export default App;
