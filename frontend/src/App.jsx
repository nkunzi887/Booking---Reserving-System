import { useState } from "react"

function App() {
  const [name, setName] = useState("")
  const [resource, setResource] = useState("")
  const [time, setTime] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await fetch("http://localhost:5000/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          resource,
          time,
        }),
      })

      const data = await res.json()
      alert(data.message)
    } catch (error) {
      alert("Server not running")
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white">

      <h1 className="text-5xl font-bold mb-10">
        Reserve Resource
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex gap-4"
      >

        <input
          type="text"
          placeholder="Your name"
          className="p-2 bg-white text-black rounded"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Resource (Room A)"
          className="p-2 bg-white text-black rounded"
          onChange={(e) => setResource(e.target.value)}
        />

        <input
          type="time"
          className="p-2 bg-white text-black rounded"
          onChange={(e) => setTime(e.target.value)}
        />

        <button
          type="submit"
          className="bg-blue-500 px-5 py-2 rounded"
        >
          Book
        </button>

      </form>

    </div>
  )
}

export default App