export default function DoctorCard({ doctor }) {
    return (
      <div className="border p-4 rounded shadow">
        <h3 className="text-lg font-bold">{doctor.name}</h3>
        <p>Specialty: {doctor.specialty}</p>
        <p>Lat: {doctor.lat}, Lng: {doctor.lng}</p>
      </div>
    );
  }
  