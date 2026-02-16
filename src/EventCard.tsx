import StudentList from './StudentList'

type EventProps = {
    eventName: string;
    venue: string;
    date: string;
    organizer: string;
    capacity: number;
    registeredStudents: string[];
    };

function EventCard({eventName, venue, date, organizer, capacity, registeredStudents}: EventProps) {
  return (
    <>
        <section>
            <h1>Event Name: {eventName}</h1>
            <p>Venue: {venue}</p>
            <p>Date: {date}</p>
            <p>organizer: {organizer}</p>
            <p>capacity: {capacity}</p>
            <StudentList
            students={StudentList.students}
            />
        </section>
    </>
  )
}

export default EventCard