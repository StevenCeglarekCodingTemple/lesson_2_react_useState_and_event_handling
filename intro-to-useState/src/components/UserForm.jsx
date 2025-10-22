import React, { useState } from 'react'
import UserDisplay from './UserDisplay';
import './UserForm.css';

const UserForm = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [age, setAge] = useState(0);

    // const handleLastName = (e) => {
    //     setLastName(e.target.value);
    // }

    const handleInput = (e) => {
        let inputName = e.target.name;
        if (inputName === 'firstName') {
            setFirstName(e.target.value);
        } else if (inputName === 'lastName') {
            setLastName(e.target.value);
        } else if (inputName === 'email') {
            setEmail(e.target.value);
        } else if (inputName === 'isLoggedIn') {
            setIsLoggedIn(!isLoggedIn);
        } else if (inputName === 'age') {
            setAge(e.target.value)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("You have submitted your form information. Thank you.")
        setFirstName('');
        setLastName('');
        setEmail('');
        setAge(0);
        setIsLoggedIn(false);
    }

    return (
        <div>
            <form action="" onSubmit={handleSubmit}>

                <div className='form-control'>
                    <label htmlFor="">First Name: </label>
                    <input

                        type="text"
                        name='firstName'
                        value={firstName}
                        onChange={handleInput}
                    />

                </div>

                <div className='form-control'>
                    <label htmlFor="">Last Name: </label>
                    <input
                        type="text"
                        name='lastName'
                        value={lastName}
                        onChange={handleInput}
                    />
                </div>

                <div className='form-control'>
                    <label htmlFor="">Email: </label>
                    <input
                        type="text"
                        name='email'
                        value={email}
                        onChange={handleInput}
                    />
                </div>

                <div className='form-control'>
                    <label>
                        <input
                            type="checkbox"
                            name='isLoggedIn'
                            checked={isLoggedIn}
                            onChange={handleInput}
                        />
                        {isLoggedIn ? 'Logout' : 'Login'}: 
                    </label>
                </div>

                <div className='form-control'>
                    <label htmlFor="">Age: </label>
                    <input
                        type="number"
                        name='age'
                        value={age}
                        onChange={handleInput}
                    />
                </div>

                <button type='submit'>Submit</button>
            </form>

            <div>
                <UserDisplay firstName={firstName} lastName={lastName} age={age} isLoggedIn={isLoggedIn} email={email} />
            </div>
        </div>
    )
}

export default UserForm


// Instructions for Students:

// Create a form with name and email inputs
// Use state to track form values
// Add form submission handling
// Display submitted data
// Add input validation (basic)
// Expected Outcome: Students create a controlled form with state management.