import { createContext, useState } from 'react';

const BreedsContext = createContext();

function Provider({ children }) {
  const [breeds, setBreeds] = useState([
    { id: 1, name: 'Golden Retriever', info: 'Friendly and intelligent family dogs.' },
    { id: 2, name: 'German Shepherd', info: 'Confident, courageous, and smart working dogs.' },
    { id: 3, name: 'Husky', info: 'Playful, energetic, and built for the cold.'},
    { id: 4, name: 'Labra', info: 'Outgoing, even-tempered, and gentle.'}
  ]);

  const editBreedById = (id, newName, newInfo) => {
    const updatedBreeds = breeds.map((breed) => {
      if (breed.id === id) {
        return { ...breed, name: newName, info: newInfo };
      }
      return breed;
    });
    setBreeds(updatedBreeds);
  };

  const deleteBreedById = (id) => {
    const updatedBreeds = breeds.filter((breed) => {
      return breed.id !== id;
    });
    setBreeds(updatedBreeds);
  };

  const createBreed = (name, info) => {
    const newBreed = {
      id: Math.round(Math.random() * 9999),
      name,
      info,
    };
    const updatedBreeds = [...breeds, newBreed];
    setBreeds(updatedBreeds);
  };

  const valueToShare = {
    breeds,
    deleteBreedById,
    editBreedById,
    createBreed
  };

  return (
    <BreedsContext.Provider value={valueToShare}>
      {children}
    </BreedsContext.Provider>
  );
}

export { Provider };
export default BreedsContext;