# Linux Terraria Server, bundled with the Discord to Terraria code!
## Use Terraria to Discord to integrate further!

Howdy! This is the Terraria Server Docker Image where you can assemble this into a Docker image for you to run in your own Docker instance! So far I've tested with Docker Desktop only, but you can run this in any Linux environment!
*This version of the project includes the usage of a database of players (A simple SQLite file would do!) to add a little bit more fun while reading other players' chats through Discord, adding a profile picture to the bot that corresponds to the player sending the message.

This works because you can use bun-pty to spawn the server instance and to control the server's console's input and output automatically.
Outputs gets processed by the code in index.ts and gets sent to the Terraria to Discord's POST route then the messages gets sent by a bot that you have registered in Discord's Developer Portal and invited in your Discord server.

Before running, make sure to configure .env.example and serverconfig_example.txt and rename them to .env and serverconfig.txt respectively.

Because this Docker image utilizes mounted folders to import worlds and database if players, I suggest users to run these following commands to ensure everything works well;

add more regarding setting up discord bot

# * The server software belongs to Re-logic, and I do not claim ownership of anything other than my code in index.ts