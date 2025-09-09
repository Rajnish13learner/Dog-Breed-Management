import { useState, useContext } from 'react';
import BreedsContext from '../context/breeds';


function BreedEdit({ breed, onSubmit, imageSrc }) {
  const [name, setName] = useState(breed.name);
  const [info, setInfo] = useState(breed.info);
  const { editBreedById } = useContext(BreedsContext);

  const handleNameChange = (event) => {
    setName(event.target.value);
  };

  const handleInfoChange = (event) => {
    setInfo(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit();
    editBreedById(breed.id, name, info);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg w-full overflow-hidden">
        {/* Add the image to the top of the edit form */}
        <img src={imageSrc} alt={breed.name} className="w-full h-48 object-cover"/>
        <form onSubmit={handleSubmit} className="p-4">
            <div className="mb-4">
                <label className="block text-slate-600 font-medium mb-1" htmlFor="edit-name">Breed Name</label>
                <input
                id="edit-name"
                className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                value={name}
                onChange={handleNameChange}
                />
            </div>
            <div className="mb-4">
                <label className="block text-slate-600 font-medium mb-1" htmlFor="edit-info">Information</label>
                <textarea
                id="edit-info"
                rows="3"
                className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                value={info}
                onChange={handleInfoChange}
                />
            </div>
            <button className="w-full bg-indigo-600 text-white font-bold px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors duration-300">
                Save Changes
            </button>
        </form>
    </div>
  );
}

export default BreedEdit;