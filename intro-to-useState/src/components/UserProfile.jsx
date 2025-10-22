import { useState } from "react"

const UserProfile = () => {

    // Multiple state variables
    const [name, setName] = useState('');
    const [age, setAge] = useState(0);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <div>

            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Name"
            />

            <input
                type="number"
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value))}
                placeholder="Enter Age"
            />

            <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
                {isLoggedIn ? 'Logout' : 'Login'}
            </button>

        {
            isLoggedIn ?
            <div>
                <h1>Hello {name}</h1>
                <h3>You are {age} years old</h3>
                <p>You are {isLoggedIn ? 'Currently logged in' : 'Currently logged out'}</p>
            </div> : ''
        }

        </div>
    )
}


export default UserProfile

// Activity: Show/Hide Toggle
// Instructions for Students:

// Create a component with a boolean state for visibility
// Add a button to toggle visibility
// Conditionally render content based on state
// Use different text for the button based on current state
// Expected Outcome: Students create a toggle that shows/hides content.

// Instructor Guidance:

// Help with conditional rendering syntax
// Ensure proper boolean state management
// Check that button text updates correctly