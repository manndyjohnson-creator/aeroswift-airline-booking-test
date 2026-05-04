import React, { useState } from 'react';
import { 
  PlaneTakeoff, 
  Search, 
  MapPin, 
  Calendar, 
  User, 
  Home, 
  Ticket, 
  Bell, 
  UserCircle 
} from 'lucide-react';
import './App.css';

const destinations = [
  { id: 1, name: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'Tokyo', country: 'Japan', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'New York', country: 'USA', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Dubai', country: 'UAE', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80' },
];

function App() {
  const [tripType, setTripType] = useState('round');

  return (
    <div className="app-container animate-fade-in">
      {/* Header */}
      <header className="header glass">
        <div className="container">
          <div className="logo">
            <PlaneTakeoff color="#3b82f6" size={28} />
            <span className="text-gradient">AeroSwift</span>
          </div>
          <nav className="nav-links">
            <a href="#" className="active">Home</a>
            <a href="#">Explore</a>
            <a href="#">Bookings</a>
            <a href="#">Offers</a>
          </nav>
          <div className="user-profile" style={{ display: 'none' }}>
             {/* Hidden on mobile usually, shown on desktop */}
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <h1 className="hero-title">Where to <span className="text-gradient">next?</span></h1>
            <p className="hero-subtitle">Discover the world with AeroSwift. Premium flights at your fingertips.</p>
          </div>
        </section>

        {/* Search Widget */}
        <div className="container">
          <div className="search-widget glass">
            <div className="trip-types">
              <button 
                className={`trip-type-btn ${tripType === 'round' ? 'active' : ''}`}
                onClick={() => setTripType('round')}
              >
                Round Trip
              </button>
              <button 
                className={`trip-type-btn ${tripType === 'one' ? 'active' : ''}`}
                onClick={() => setTripType('one')}
              >
                One Way
              </button>
              <button 
                className={`trip-type-btn ${tripType === 'multi' ? 'active' : ''}`}
                onClick={() => setTripType('multi')}
              >
                Multi-City
              </button>
            </div>

            <div className="search-form">
              <div className="input-group">
                <MapPin className="input-icon" size={20} />
                <input type="text" placeholder="From (e.g. JFK)" />
              </div>
              <div className="input-group">
                <MapPin className="input-icon" size={20} />
                <input type="text" placeholder="To (e.g. LHR)" />
              </div>
              <div className="input-group">
                <Calendar className="input-icon" size={20} />
                <input type="date" style={{ colorScheme: 'dark' }} />
              </div>
              <button className="search-btn">
                <Search size={20} />
                <span>Search Flights</span>
              </button>
            </div>
          </div>
        </div>

        {/* Popular Destinations */}
        <section className="popular-destinations container">
          <h2 className="section-title text-gradient">Popular Destinations</h2>
          <div className="destinations-grid">
            {destinations.map(dest => (
              <div key={dest.id} className="destination-card glass hover-lift">
                <img src={dest.image} alt={dest.name} />
                <div className="destination-info">
                  <h3>{dest.name}</h3>
                  <p>{dest.country}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="bottom-nav glass">
        <div className="nav-item active">
          <Home size={24} />
          <span>Home</span>
        </div>
        <div className="nav-item">
          <Search size={24} />
          <span>Explore</span>
        </div>
        <div className="nav-item">
          <Ticket size={24} />
          <span>Bookings</span>
        </div>
        <div className="nav-item">
          <UserCircle size={24} />
          <span>Profile</span>
        </div>
      </nav>
    </div>
  );
}

export default App;
