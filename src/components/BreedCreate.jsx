import { useState, useContext } from 'react';
import BreedsContext from '../context/breeds';

function BreedCreate() {
  const [name, setName] = useState('');
  const [info, setInfo] = useState('');
  const { createBreed } = useContext(BreedsContext);

  const handleNameChange = (event) => {
    setName(event.target.value);
  };

  const handleInfoChange = (event) => {
    setInfo(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (name && info) {
      createBreed(name, info);
      setName('');
      setInfo('');
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md sticky top-6">
      <h3 className="text-2xl font-semibold text-slate-700 mb-4 border-b pb-2">Add a New Breed</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-slate-600 font-medium mb-1" htmlFor="name">Breed Name</label>
          <input
            id="name"
            className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition"
            value={name}
            onChange={handleNameChange}
            placeholder="e.g., Golden Retriever"
          />
        </div>
        <div className="mb-4">
          <label className="block text-slate-600 font-medium mb-1" htmlFor="info">Information</label>
          <textarea
            id="info"
            rows="3"
            className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition"
            value={info}
            onChange={handleInfoChange}
            placeholder="A short description of the breed"
          />
        </div>
        <button className="w-full bg-teal-600 text-white font-bold px-4 py-2 rounded-md hover:bg-teal-700 transition-colors duration-300">
          Add Breed
        </button>
      </form>
    </div>
  );
}

export default BreedCreate;