import './App.css'
import './index.css'

export default function App() {
  return (
    <div className="text-center p-10">
      <h1 className="text-4xl font-bold text-blue-600">
        ¡Hola React + Vite funcionando! 
      </h1>
      <p className="mt-4 text-gray-600">
        React + Vite + Tailwind listos.
      </p>
      <button
        className="mt-6 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600"
        onClick={() => alert('¡Funciona!')}
      >
        Probar botón
      </button>
    </div>
  )
}