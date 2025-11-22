# Running the dev server on your LAN (access from other devices / mobile)

This project uses Vite. The repository includes LAN-friendly npm scripts so you can run the dev server bound to your local network and open the app from other machines or mobile devices.

## Scripts
- `npm run dev` — default (local only)
- `npm run dev:host` — Vite with `--host` (exposes to network when allowed)
- `npm run dev:lan` — explicitly binds to `0.0.0.0` on port `5174` (recommended for LAN testing)

## Quick steps

1. From the `project` folder run:

```powershell
cd 'c:\Users\shash\OneDrive\Desktop\cityfix\project'
npm run dev:lan
```

2. Find your machine's IP address (Windows):

```powershell
# prints first non-loopback IPv4 address
(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '169.*' -and $_.IPAddress -ne '127.0.0.1' } | Select-Object -First 1 -ExpandProperty IPAddress)
```

3. On another device connected to the same network (phone or laptop), open:

```
http://<YOUR_COMPUTER_IP>:5174/
```

## Firewall

- If you can't connect from other devices, allow Node/Vite through Windows Firewall or open port `5174`:

  1. Search `Windows Defender Firewall` → `Advanced settings` → `Inbound Rules`
  2. Create a new rule to allow TCP port `5174` or allow the `node.exe` program used by Vite

## Using a secure tunnel (mobile over the internet)

- If you need to access the dev server from a mobile device off your local network, use a tunneling tool like `ngrok`:

  1. Install `ngrok` (https://ngrok.com/)
  2. Run: `ngrok http 5174`
  3. Use the generated `https://...` URL on your mobile device

## Notes
- The project also reads Supabase credentials from `project/.env`. Replace placeholders in `project/.env` with your real values before testing auth flows.
- Don't commit `.env` to version control (it may contain secrets).

If you want, I can start the server for you now and detect your LAN IP so you get the exact URL to open on your phone.
