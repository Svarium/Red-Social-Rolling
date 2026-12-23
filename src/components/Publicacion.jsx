import React, {useState} from 'react';
import Comentarios from './Comentarios';

function Publicacion() {

  const [likes, setLikes] =  useState(50);

  return (
    <article className='bg-white rounded-xl shadow-sm border border-gray-200 p-5'>

        {/* Encabezado */}
        <div className='flex items-center gap-3 mb-4'>

            <div className='w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font bold'>
               RC     
            </div>

            <div >
                <h2 className='font-semibold text-gray-700'>
                Rolling Code Alumnos
                </h2>

                <small className='text-sm text-gray-400'> Hace 2 horas</small>
            </div>
        </div>

        {/* Contenido */}
        <div className='mb-5'>
            <h3 className='text-gray-600 text-lg font-bold mb-2'>Seguimos aprendiendo React!!</h3>
            <p className='text-gray-600 text-sm leading realxed'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi maxime harum omnis architecto quas doloribus esse dolores
            </p>
        </div>

        {/* Interacciones */}
        <div className='flex items-center justify-between border-t border-gray-500 pt-4'>
            <span className='text-sm text-gray-500'>
                {likes} Me gusta
            </span>

            <button className='bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium'
                    onClick={() => setLikes(likes + 1)}
            >
                💖 Me gusta
            </button>
        </div>

        <Comentarios />

    </article>
  )
}

export default Publicacion