FROM oven/bun:latest

RUN apt-get update && apt-get install -y git build-essential python3 python3-pip && rm -rf /var/lib/apt/lists/*

WORKDIR /terraria

COPY . .

RUN bun install

RUN chmod +x TerrariaServer.bin.x86_64

RUN ldd TerrariaServer.bin.x86_64

EXPOSE 7777

CMD ["bun", "run", "src/index.ts"]