import React from 'react';
import Navbar from './Navbar';
import './Overview.css'; // Import the CSS file for styling
import deliveryBoy from './deliveryboy.gif';
import foodDonationImg from './food_donation.gif';

const Overview = () => (
  <div className="overview-container">
    <div className="overlay"></div>
    <div className="overview-content">
      <div className="overview-text">
        <h1 className="overview-text-green text-center md:text-7xl animated-text">
          MAKE YOUR OWN DAY OF CHARITY
        </h1>
        <p className="text-center md:text-lg">
          Join hands to make a difference in the community by donating food to those in need. Together, we can build a better tomorrow.
        </p>
      </div>

      {/* Features Section */}
      <div className="features-container">
        <div className="feature-card">
          <h2>Food Donation</h2>
          <div className="feature-content">
            <div className="food-donation-animation">
            <div className="delivery-bike">
                <img src={foodDonationImg}  className="food-donation-image" />
                {/* <div className="delivery-person"></div> */}
              </div>
            </div>
            <p>
              Donate food to those who need it the most. Your small gesture can make a big impact.
            </p>
          </div>
        </div>

        <div className="feature-card">
          <h2>Smart Delivery</h2>
          <div className="feature-content">
            <div className="smart-delivery-animation">
              <div className="delivery-bike">
                <img src={deliveryBoy}  className="delivery-bike-image" />
                {/* <div className="delivery-person"></div> */}
              </div>
            </div>
            <p>
              Experience fast and efficient delivery with our smart system that connects you to delivery partners.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Overview;
