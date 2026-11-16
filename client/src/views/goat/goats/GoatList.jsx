
import React from "react";
import "./GoatList.css";

const goats = [
  {
    name: "Billy Eyelash",
    breed: "Nigerian Dwarf",
    age: "6 months",
    location: "Corral",
    gender: "♀",
    image: "/images/goat1.jpg"
  },
  {
    name: "Clover",
    breed: "Nigerian Dwarf",
    age: "1 year 2 months",
    location: "Corral",
    gender: "♀",
    image: "/images/goat2.jpg"
  },
  {
    name: "Jose Goatse",
    breed: "Nubian",
    age: "2 years",
    location: "Corral",
    gender: "♂",
    image: "/images/goat3.jpg"
  },
  {
    name: "Sahara",
    breed: "Goat",
    age: "8 months",
    location: "Corral",
    gender: "♀",
    image: "/images/goat4.jpg"
  }
];

export function GoatList() {
  return (
    <div className="goat-container">
      <div className="goat-heading">
        <span>Goats</span>
        <span>48 animals</span>
      </div>

      {goats.map((goat, index) => (
        <div className="goat-card" key={index}>
          <div className="goat-image">
            <img src={goat.image} alt={goat.name} />
            <span className="gender">{goat.gender}</span>
          </div>

          <div className="goat-info">
            <h3>{goat.name}</h3>
            <p>Goat: {goat.breed}</p>
            <p>Age: {goat.age}</p>
            <p>📍 {goat.location}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const breedingRecords = [
  {
    farm: "Dutton Stud",
    breed: "Nubian",
    goat: "Billy Eyelash",
    status: "Due date is here!",
    statusType: "danger",
    exposure: "Mar 1, 2024",
    exam: "Jul 4, 2024",
    dueDate: "Jul 29, 2024"
  },
  {
    farm: "Dutton Stud",
    breed: "Nubian",
    goat: "Billy Eyelash",
    status: "20 days to birth",
    statusType: "warning",
    exposure: "Mar 1, 2024",
    exam: "Jul 4, 2024",
    dueDate: "Jul 29, 2024"
  }
];

export function BreedingCards() {
  return (
    <div className="breeding-container">
      {breedingRecords.map((record, index) => (
        <div className="breeding-card" key={index}>
          <div className="breeding-header">
            <div className="farm-info">
              <span className="farm-icon">🐐</span>
              <div>
                <h3>{record.farm}</h3>
                <p>Goat, {record.breed}</p>
              </div>
            </div>

            <strong>{record.goat}</strong>
          </div>

          <div className="breeding-details">
            <div className="status-row">
              <span className={`status ${record.statusType}`}>
                {record.status}
              </span>

              <span>Gestation: 150 days</span>
            </div>

            <div className="date-grid">
              <div>
                <span>Exposure</span>
                <strong>{record.exposure}</strong>
              </div>

              <div>
                <span>Exam</span>
                <strong>{record.exam}</strong>
              </div>

              <div>
                <span>Due date</span>
                <strong>{record.dueDate}</strong>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default GoatList;
