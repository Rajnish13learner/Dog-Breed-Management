import { Provider } from './context/breeds';
import BreedList from './components/BreedList';
import BreedCreate from './components/BreedCreate';
import { FaPaw } from 'react-icons/fa'; 

function App() {
  return (
    <Provider>
      {/* Header Bar */}
      <header className="bg-teal-700 text-white shadow-lg">
        <div className="container mx-auto px-6 py-4 flex items-center gap-4">
          <FaPaw size={32} />
          <h1 className="text-3xl font-bold tracking-wider">
            Dog Breed Directory
          </h1>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="container mx-auto p-6">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column: Create Form */}
          <div className="lg:w-1/3 w-full">
            <BreedCreate />
          </div>

          {/* Right Column: Breed List */}
          <div className="lg:w-2/3 w-full">
            <BreedList />
          </div>

        </div>
      </main>
    </Provider>
  );
}

export default App;