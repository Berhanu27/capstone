# AgriLink Mobile - Backend Connection Fix Guide

## Problem
The mobile app cannot fetch data from the backend because the API URL in `app.json` points to an incorrect IP address (`192.168.137.125`).

## Quick Fix (Automated)

Run the provided batch script to automatically find your IP and update the configuration:

```bash
find-ip-and-update.bat
```

Then restart Expo with cache clear:
```bash
cd agrilink-mobile
expo start -c
```

## Manual Fix

### Step 1: Find Your Computer's IP Address

**On Windows:**
1. Open Command Prompt (search for `cmd`)
2. Type: `ipconfig`
3. Look for your network adapter (Wi-Fi or Ethernet)
4. Find the **IPv4 Address** line - it will look like:
   - `192.168.1.xxx` (most home networks)
   - `10.0.0.xxx` (some networks)
   - `192.168.137.1` (if using mobile hotspot)

**Example output:**
```
Wireless LAN adapter Wi-Fi:
   Connection-specific DNS Suffix  . :
   IPv4 Address. . . . . . . . . . . : 192.168.1.105
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1
```

### Step 2: Update app.json

Open `agrilink-mobile/app.json` and find this section:

```json
"extra": {
  "apiUrl": "http://192.168.137.125:8080/api",
  ...
}
```

Change the IP address to match your computer's IPv4 address:

```json
"extra": {
  "apiUrl": "http://192.168.1.105:8080/api",
  ...
}
```

### Step 3: Restart Expo Development Server

```bash
cd agrilink-mobile
expo start -c
```

The `-c` flag clears the cache to ensure the new configuration is loaded.

### Step 4: Test the Connection

1. Open the app on your phone/emulator
2. Navigate to the **Connection Test** screen
3. Tap "Run Connection Tests"
4. Check if all tests pass

## Special Cases

### Android Emulator
If you're using an Android emulator, use this special IP:
```json
"apiUrl": "http://10.0.2.2:8080/api"
```

### iOS Simulator
For iOS simulator, use:
```json
"apiUrl": "http://localhost:8080/api"
```

### Using Mobile Hotspot
If you're using your computer's mobile hotspot:
1. The IP is usually `192.168.137.1`
2. Make sure your phone is connected to the hotspot

## Troubleshooting

### Backend Not Starting?
Check if PostgreSQL is running and the database exists:
```bash
# In backend directory
mvn spring-boot:run
```

### Firewall Blocking?
Allow port 8080 through Windows Firewall:
1. Search for "Windows Defender Firewall"
2. Click "Advanced settings"
3. Add inbound rule for port 8080

### Still Can't Connect?
1. Make sure phone and computer are on the same Wi-Fi network
2. Try pinging your computer from your phone (use a network app)
3. Test in phone browser: `http://YOUR_IP:8080/api/crops`
4. Check backend logs for errors

### CORS Issues?
The backend already has CORS configured, but if you see CORS errors:
- Make sure you're using `http://` not `https://`
- Check that the backend is running on port 8080

## Verification

After fixing, you should see:
- ✅ Connection test passes
- ✅ Can login/register
- ✅ Can view listings
- ✅ All API calls work

## Need More Help?

Check the backend logs at `backend/backend-log.txt` for connection attempts.