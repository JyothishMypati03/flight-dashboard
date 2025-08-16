import React, { useState } from 'react';

const SearchFilter = ({ onSearch }) => {
    const [search, setSearch] = useState('');
    const [fromLocation, setFromLocation] = useState('');
    const [toLocation, setToLocation] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch({ search, from_location: fromLocation, to_location: toLocation });
    };

    return (
        <form onSubmit={handleSearch} className="mb-4">
            <div className="row g-3">
                <div className="col-md-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by Flight/Pilot..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="col-md-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="From Location..."
                        value={fromLocation}
                        onChange={(e) => setFromLocation(e.target.value)}
                    />
                </div>
                <div className="col-md-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="To Location..."
                        value={toLocation}
                        onChange={(e) => setToLocation(e.target.value)}
                    />
                </div>
                <div className="col-md-3">
                    <button type="submit" className="btn btn-primary w-100">Search</button>
                </div>
            </div>
        </form>
    );
};

export default SearchFilter;