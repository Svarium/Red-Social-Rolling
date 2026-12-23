const comentarios = [
  {
    id: 1,
    autor: "Ana García",
    texto: "¡Qué bueno seguir aprendiendo juntos!",
  },
  {
    id: 2,
    autor: "Lucas Pérez",
    texto: "React se entiende mejor practicando.",
  },
]

function Comentarios() {
  return (
    <section className="mt-5 border-t border-gray-200 pt-4">
      <h3 className="mb-3 font-semibold text-gray-700">Comentarios</h3>

      <ul className="space-y-3">
        {comentarios.map((comentario) => (
          <li key={comentario.id} className="rounded-lg bg-gray-50 p-3">
            <p className="text-sm font-medium text-gray-700">
              {comentario.autor}
            </p>
            <p className="text-sm text-gray-600">{comentario.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Comentarios
