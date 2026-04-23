import { spawn } from "bun-pty";
import { Client, GatewayIntentBits, WebhookClient } from "discord.js";
import Database from "bun:sqlite";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
})
client.on("clientReady", () => {
  // Logs bot name
  console.log(`Bot logged in as ${client.user?.tag}`)
})

client.on('messageCreate', (message) => {
  // Gets called on every message created within the Discord server the bot is located in.
  try 
  {
    // Checks if the message author is a bot
    if (message.author.bot) return;
    // Checks if the message is from a webhook
    if (message.webhookId) return;
    // Checks if the message's channel ID is equal to the env variable
    if (message.channel.id === process.env.TARGET_CHANNEL) {
      server.write(`say [Discord] <${message.author.displayName}> ${message.content}\n`)
    }
  
} catch (e) {
    server.write("error on messageCreate happened :( " + e)
  }
}
)

// Database for storing user images that is used for players' profile picture of the bot
// You know, for fun!
const db = new Database("/config/players.db")

// Logs in bot with its Discord token
await client.login(process.env.DISCORD_TOKEN);

// Spawns the Terraria server from the Linux binary, using serverconfig.txt as the server's config
const server = spawn("./TerrariaServer.bin.x86_64", ["-config", "serverconfig.txt"], {
  cwd: "/terraria",
  rows: 30,
  cols: 80,
  name: "xterm",
  env: {...process.env, TERM: "xterm"}
});

server.onExit((data) => {
  console.log("exit code", data.exitCode)
  console.log("signal", data.signal)
})

// Gets called on server's output, param "data" is the output
server.onData(async (data) => {
  // This next console.log is very important!!! DO NOT DELETE
  console.log(data)
  const latest_message : String = data.toString()
  // Gets username and message content of possible in-game player chats
  const username = latest_message.match(/(?!<).+(?=>)/)
  const messageContent = latest_message.match(/(?<=<.+>\s).+/)
  let image = ""
  // Creates a webhook client from the Discord Webhook URL
  const webhookClient = new WebhookClient({ url: process.env.WEBHOOK_URL as string });
  // Each fetch goes to the Terraria to Discord server that is live
  // The bodies in fetch requests corresponds to the content needed in the /send-to-discord route in the T2D server.
  try {
    // For system info that a player has joined or left
    if (latest_message.match(/\w+( has (joined|left)\.)/)) {
    // fetch(process.env.T2D_LINK + "/send-to-discord", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     "messageContent": "> " + latest_message,
    //     "username": "Server Info",
    //     "image": process.env.SYSTEM_IMAGE
    //   })
    // })
    await webhookClient.send({
            content: "> " + latest_message,
            username: "Server Info",
            avatarURL: process.env.SYSTEM_IMAGE
          })
    // For messages sent by in-game players, however messages by the server is filtered
    } else if (latest_message.match(/(<.+>) .+/)) {
      if (latest_message.match(/(<Server>) .+/)) return;
      // Fetches image link from corresponding player name in the database
      const user = db.prepare("SELECT * FROM Players WHERE username = ?").all(username![0]) as any;
      if (!user) {
        image = ""
      } else {
        image = user[0].imageurl
      }
  //     fetch(process.env.T2D_LINK + "/send-to-discord", {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //     body: JSON.stringify({
  //       "messageContent": messageContent![0],
  //       "username": username![0],
  //       "image": image
  //     })
  //   }
  // )
          await webhookClient.send({
            content: messageContent![0],
            username: username![0],
            avatarURL: image
          })
    // For the "Server started" announcement
    } else if (latest_message.match(/Server started/)) {
    //   fetch(process.env.T2D_LINK + "/send-to-discord", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     "messageContent": "> " + latest_message,
    //     "username": "Server Info",
    //     "image": process.env.SYSTEM_IMAGE
    //   })
    // })
    await webhookClient.send({
            content: "> " + latest_message,
            username: "Server Info",
            avatarURL: process.env.SYSTEM_IMAGE
          })
    }
  } catch (e) {
    console.log("error happened on sending message to discord :( " + e)
  }
})