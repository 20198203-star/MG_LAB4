import './App.css'
import EventCard from './EventCard'

function App() {
  const EventCard = [
    {
      eventName: "Tech Symposium", 
      venue: "UB Gymnasium",
      date: "February 20, 2026",
      organizer: "Organizer",
      capacity: "100",
      registeredStudents: "Gadgad, Mara Syldeni M."
    },
    {
      eventName: "Leadership Seminar", 
      venue: "UB Gymnasium",
      date: "February 21, 2026",
      organizer: "Organizer",
      capacity: "150",
      registeredStudents: "Rai, Sandara"
    },
    {
      eventName: "Sports Fest", 
      venue: "UB Gymnasium",
      date: "February 22, 2026",
      organizer: "Organizer",
      capacity: "180",
      registeredStudents: "Dela Cruz, Juan"
    }
  ]
  return (
    <>
      <h1>University Event Registration Dashboard</h1>
      {EventCard.map((EventCard) => (
        <EventCard
          eventName={EventCard.eventName}
          venue = {EventCard.venue}
          date = {EventCard.date}
          organizer = {EventCard.organizer}
          capacity = {EventCard.capacity}
          registeredStudents = {EventCard.capacity}
        />
      ))}
    </>
  )
}

export default App
