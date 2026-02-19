import React from 'react';

const ServiceCard = ({ service, onBook, onDetails }) => {
  return (
    <div className="service-card">
      <div className="card-banner">
        <div className="card-icon">{service.icon}</div>
        <div className="card-info">
          <div className="card-name">{service.name}</div>
          <div className="card-desc">{service.desc}</div>
        </div>
      </div>
      <div className="card-meta">
        <div className="card-timing">⏱ {service.duration}</div>
        <div className="card-price">₹{service.price}</div>
      </div>
      <div className="card-actions">
        <button className="card-btn btn-book" onClick={() => onBook(service)}>
          Book Now ›
        </button>
        <button className="card-btn btn-details" onClick={() => onDetails(service)}>
          View Details
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
