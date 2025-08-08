'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function page() {
  const [showImage, setShowImage] = useState(false);

  const hobbies = [
    {
      hobbie:'Escuchar musica',
      porcentaje: 80,
    }, 
     {
      hobbie:'Merendar',
      porcentaje: 90,
    },
     {
      hobbie:'Acariciar animalitos',
      porcentaje: 100,
    }
  ];

  return (
    <div className='max-w-[1200px] my-8 mx-auto pt-11'>
      <h1 className='text-5xl'>Hola</h1>
      <div className='grid'>
        <div className='image_container col_6 '>
    {showImage ? (
        <img
          src="/hormigaMiserable.jpg" 
          alt="Foto"
          className="w-100 h-auto"
        />
      ) : (
        <button
          onClick={() => setShowImage(true)}
          className="px-4 py-2 my-5 bg-rose-400 text-white rounded"
        >
          Ver imagen
        </button>
      )}
        </div>
        <div class='content_container col_6 '>
          Hola, soy Bárbara Carballo. Definitivamente no llegué a terminar esta parte, pero al menos lo intenté
        </div>
      </div>
    </div>
  );
}
