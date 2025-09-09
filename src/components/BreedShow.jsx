import { useState, useContext } from 'react';
import BreedsContext from '../context/breeds';
import BreedEdit from './BreedEdit';
import { FaTrash, FaEdit } from 'react-icons/fa';

function BreedShow({ breed, imageSrc }) {
  const [showEdit, setShowEdit] = useState(false);
  const { deleteBreedById } = useContext(BreedsContext);

  const handleDeleteClick = () => {
    // This is the new confirmation logic
    if (window.confirm(`Are you sure you want to delete the breed "${breed.name}"?`)) {
      deleteBreedById(breed.id);
    }
  };

  const handleEditClick = () => {
    setShowEdit(!showEdit);
  };

  const handleSubmit = () => {
    setShowEdit(false);
  };
  
  let content = (
    <>
      <h3 className="text-xl font-bold text-slate-800 mb-2">{breed.name}</h3>
      <p className="text-slate-600 break-words">{breed.info}</p>
    </>
  );

  if (showEdit) {
    return <BreedEdit breed={breed} onSubmit={handleSubmit} imageSrc={imageSrc} />;
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform hover:scale-105 duration-300">
      <img src={imageSrc} alt={breed.name} className="w-full h-48 object-cover"/>
      <div className="p-4 flex-grow flex flex-col justify-between">
          <div>{content}</div>
          <div className="flex justify-end gap-3 mt-4">
            <button className="text-slate-500 hover:text-indigo-600" onClick={handleEditClick}>
              <FaEdit size={20} />
            </button>
            <button className="text-slate-500 hover:text-red-600" onClick={handleDeleteClick}>
              <FaTrash size={20} />
            </button>
          </div>
      </div>
    </div>
  );
}

export default BreedShow;