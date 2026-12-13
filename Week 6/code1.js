// Imagine this data came from an external API
const apiResponse1 = '{"id": 101, "username": "CodingQueen"'; // Missing a bracket
const apiResponse2 = '{"id": 102, "email": "test@cfg.com"}';    // Missing username

function processUser(jsonString) {

    try{
        const data = JSON.parse(jsonString);
// check if a username exists
if (!data.username){
    throw new Error("Username is missing");
}else {return data}

 // 1. Try to parse the jsonString
    } catch (error){
        console.log("Failed to process response:", error.message);

        return null;
    }
    // 2. If it fails (SyntaxError), catch it and log a message
    // 3. If it parses, but there is no 'username', throw a custom Error
    // 4. Log "User verified: [username]" if successful
}

processUser(apiResponse1);
processUser(apiResponse2); (edited)