import {useState, useEffect} from 'react'

function ListaUsuarios() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() =>{

        const getUsers = async () => {

                try {

                setLoading(true) 
                setError(null)
                
                const response = await fetch('https://jsonplaceholder.typicode.com/users');

                if(!response.ok){
                    throw new Error('no se pudieron encontrar los usuarios')
                }

                const data = await response.json();
                setUsers(data)

                    
                } catch (error) {
                console.error(error)
                setError(error.message)   
                    
                } finally{
                    setLoading(false)
                }

        }

        getUsers()

    }, [])



  return (
        <section className='bg-white rounded-xl shadow-sm p-5 mb-8'>

            <h2 className='text-xl font-bold text-gray-700 mb-4'>Usuarios de Rolling</h2>


            {
                loading && (
                     <p className='text-gray-500'>
                Cargando usuarios....
                    </p>
                )
            }

            {
                error && (
                     <p className='text-red-700'>
                         {error}
                    </p>
                )
            }

            {
                !loading && !error &&(
               <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>

                {users.map((user) =>

                <div
                key={user.id}
                className='border border-gray-200 rounded-lg p-3'
                >

                    <h3 className='font-semibold text-gray-800'>
                        {user.name}
                    </h3>

                    <p className='text-sm text-gray-500'>
                        {user.email}
                    </p>

                </div>
                    
                )}

            </div>
                )
            }          
           

        </section>
  )
}

export default ListaUsuarios