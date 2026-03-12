const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

let reservations = []

// GET reservations
app.get("/reservations", (req, res) => {
  res.json(reservations)
})

// CREATE reservation
app.post("/reservations", (req, res) => {
  const { name, resource, time } = req.body

  const existing = reservations.find(
    (r) => r.resource === resource && r.time === time
  )

  if (existing) {
    return res.json({ message: "Time slot already booked" })
  }

  const reservation = {
    id: reservations.length + 1,
    name,
    resource,
    time,
  }

  reservations.push(reservation)

  res.json({ message: "Reservation successful", reservation })
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})