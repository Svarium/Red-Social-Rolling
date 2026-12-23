import ListaUsuarios from "./components/ListaUsuarios"
import Muro from "./components/Muro"


function App() {
 

  return (
    <main className="min-h-screen bg-gray-100 flex justify-center items-start p-6">

      <div className="w-full max-w-xl">

        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          React Likes
        </h1>

        {/* ACA VAMOS A LLAMAR A OTRO COMPONENTE: */}
        <ListaUsuarios/>

        <Muro/>
        
      </div>

    </main>
  )
}

export default App
