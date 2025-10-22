
// Static Component, State never changes
const WelcomeMessage = ({ name }) => {

    return (
        <div>
            <h1>Hello {name}! How are you?</h1>
        </div>
    )
}

export default WelcomeMessage;