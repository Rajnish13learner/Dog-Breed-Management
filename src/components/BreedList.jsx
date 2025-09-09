import { useContext } from 'react';
import BreedsContext from '../context/breeds';
import BreedShow from './BreedShow';


import golden from '../assets/golden.jpg';
import german from '../assets/german.jpg';
import husky from '../assets/husky.jpg';
import labra from '../assets/labra.jpg';
import defaultImage from '../assets/react.svg'; 


const imageMap = {
  'golden retriever': golden,
  'german shepherd': german,
  'husky': husky,
  'labra': labra
};

function BreedList() {
  const { breeds } = useContext(BreedsContext);

  const renderedBreeds = breeds.map((breed) => {
    
    const imageSrc = imageMap[breed.name.toLowerCase()] || defaultImage;
    return <BreedShow key={breed.id} breed={breed} imageSrc={imageSrc} />;
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
        {renderedBreeds}
    </div>
  );
}

export default BreedList;