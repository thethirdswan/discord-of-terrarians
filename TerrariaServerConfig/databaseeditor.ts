import Database from "bun:sqlite";

const db = new Database("TerrariaServerConfig/players.db");

db.run("CREATE TABLE IF NOT EXISTS Players (id INTEGER PRIMARY KEY, character TEXT, imageurl TEXT)");
function initChoices() {
    let choice = prompt("Insert number...   ");
    if (choice == "1") {
        console.clear()
        const query = db.prepare("SELECT * FROM Players").all();
        if (query.length < 1) {
            console.log("The database is empty!")
        } else {
            console.log(query)
        }
        continueInitChoices()
    } else if (choice == "2") {
        console.clear()
        const charName = prompt("What's the player's character name?   ")
        const imageURL = prompt("What's the image URL for this character?   ")

        try {
            db.run(`INSERT INTO Players (character, imageurl) VALUES ('${charName}', '${imageURL}')`)
            console.log("Character added successfully!")
        } catch (error) {
            console.error("An error happened! ", error)
        }
        continueInitChoices()
    } else if (choice == "3") {
        console.clear()
        const id = prompt("What's the character's ID that you want to delete?   ")

        try {
            db.run(`DELETE FROM Players WHERE id = ${id}`);
            console.log("Character deleted successfully!")
        } catch (error) {
            console.error("An error happened! ", error)
        }
        continueInitChoices()
    } else if (choice == "4") {
        console.clear()
        const id = prompt("What's the character's ID that you want to change their image on?   ")
        const newImage = prompt("What's the new image URL?   ")

        try {
            db.run(`UPDATE Players SET imageurl = '${newImage}' WHERE id = ${id}`)
            console.log("Character's image changed successfully!")
        } catch (error) {
            console.error("An error happened! ", error)
        }
        continueInitChoices()
    }

    function continueInitChoices() {
        console.log("Anything else you need help with?")
        console.log("Select between these numbers:\n\n1: Check database\n2: Add a player\n3: Remove a player\n4: Change a player's image\n5: Exit");
        initChoices()
    }
}

console.clear()
console.log("Welcome! Need to edit anything? (It is advised to check database first then make any changes to know which player's ID is needed!");
console.log("Select between these numbers:\n\n1: Check database\n2: Add a player\n3: Remove a player\n4: Change a player's image\n5: Exit");
initChoices();