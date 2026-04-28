# Linux Terraria Server, bundled with code that enables cross-chat between a designated Discord server and the Terraria server made with this Docker image!

# * The server software belongs to Re-logic, and I do not claim ownership of anything other than my code in index.ts

Howdy! This is the Terraria Server Docker Image where you can assemble this into a Docker image for you to run in your own Docker instance! So far I've tested with Docker Desktop only, but you can run this in any Linux environment!
*This version of the project includes the usage of a database of players (A simple SQLite file would do!) to add a little bit more fun while reading other players' chats through Discord, adding a profile picture to the bot that corresponds to the player sending the message.

## Please make sure to [install Bun](https://bun.com/) first!

This works because you can use bun-pty to spawn the server instance and to control the server's console's input and output automatically.
Every server output is sent to a Discord Webhook in a Discord server, with the webhook's display name (and its display picture) change according to the player's name (and the picture gotten from a SQLite database that contains the character name of the player for reference and corresponding image URL).
And every message sent in a specific channel in the designated Discord server is read by a Discord bot, then gets sent into the server via bun-pty.

Before running, make sure to configure .env.example and serverconfig_example.txt and rename them to .env and serverconfig.txt respectively, and move the TerrariaServerConfig folder somewhere else that is not in this repository.

Because this Docker image utilizes mounted folders to import worlds and database if players, I suggest users to run these following commands in a terminal that's running on this repo's directory to ensure everything works well;
`docker build -t terraria-server .`
`docker run -it --name discord-of-terrarians -p 7777:7777 --restart unless-stopped --mount type=bind,src=[absolute path to TerrariaServerConfig folder]/TerrariaServerConfig,dst=/config terraria-server`

add more regarding setting up discord bot