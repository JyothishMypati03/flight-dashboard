import React from 'react';

const FlightList = ({ flights }) => {
    if (flights.length === 0) {
        return <div className="alert alert-info text-center">No flights found.</div>;
    }

    return (
        <div className="table-responsive">
            <table className="table table-striped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>Flight Name</th>
                        <th>Pilot Name</th>
                        <th>From Location</th>
                        <th>To Location</th>
                        <th>Flight Datetime</th>
                        <th>Price (₹)</th>
                    </tr>
                </thead>
                <tbody>
                    {flights.map(flight => (
                        <tr key={flight.id}>
                            <td>{flight.flight_name}</td>
                            <td>{flight.pilot_name}</td>
                            <td>{flight.from_location}</td>
                            <td>{flight.to_location}</td>
                            <td>{new Date(flight.flight_datetime).toLocaleString()}</td>
                            <td>{flight.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default FlightList;