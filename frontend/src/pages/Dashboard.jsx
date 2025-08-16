import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchFilter from '../components/SearchFilter';
import FlightList from '../components/FlightList';

const Dashboard = () => {
    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchFlights = async (searchParams = {}) => {
        setLoading(true);
        setError('');
        const token = localStorage.getItem('token');
        if (!token) {
            setError('No token found. Please log in.');
            setLoading(false);
            return;
        }

        try {
            const res = await axios.get('http://localhost:5000/api/flights', {
                headers: { 'x-auth-token': token },
                params: searchParams,
            });
            setFlights(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setError('Failed to fetch flights. Please log in again.');
            setLoading(false);
            localStorage.removeItem('token'); // Clear invalid token
        }
    };

    useEffect(() => {
        fetchFlights();
    }, []);

    return (
        <div className="container mt-5">
            <h1 className="mb-4 text-center">Experience Flying with our Airline Partners</h1>
            <SearchFilter onSearch={fetchFlights} />
            <hr />
            {loading ? (
                <div className="text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : error ? (
                <div className="alert alert-danger text-center">{error}</div>
            ) : (
                <FlightList flights={flights} />
            )}
        </div>
    );
};

export default Dashboard;