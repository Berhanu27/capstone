cd d# AgriLink - Quick Start Guide

## Prerequisites
- Node.js and npm installed
- Java 21 installed
- PostgreSQL running
- Expo CLI installed (`npm install -g expo-cli`)

## Step 1: Fix Mobile App Connection

### Option A: Automated (Recommended)
Run the batch script to automatically find your IP and update the configuration:

```bash
find-ip-and-update.bat
```

### Option B: Manual
1. Open Command Prompt and run `ipconfig`
2. Find your IPv4 Address (e.g., 192.168.1.105)
3. Edit `agrilink-mobile/app.json` and update:
   ```json
   "extra": {
     "apiUrl": "http://YOUR_IP:8080/api"
   }
   ```

## Step 2: Start the Backend

```bash
cd backend
mvn spring-boot:run
```

Wait for the message: "Started AgriLinkApplication in X seconds"

## Step 3: Start the Mobile App

```bash
cd agrilink-mobile
expo start -c
```

The `-c` flag clears the cache to ensure the new configuration is loaded.

## Step 4: Test the Connection

1. Open the app on your phone (scan QR code from Expo)
2. Navigate to **Connection Test** screen
3. Tap "Run Connection Tests"
4. If all tests pass, you're ready to go!

## Common Issues & Solutions

### "Network request failed"
- Check that backend is running
- Verify IP address in app.json matches your computer's IP
- Ensure phone and computer are on the same Wi-Fi network

### "Backend responded with status 404"
- Check that the API endpoints exist
- Verify backend is running on port 8080

### "Timeout"
- Check network latency
- Ensure backend is not overloaded

### Firewall blocking
- Allow port 8080 through Windows Firewall

## Testing in Browser

You can also test the API directly in your phone's browser:
```
http://YOUR_IP:8080/api/crops
```

If you see a JSON array, the connection is working!

## Special Cases

### Android Emulator
Use `http://10.0.2.2:8080/api` in app.json

### iOS Simulator  
Use `http://localhost:8080/api` in app.json

### Mobile Hotspot
The IP is usually `192.168.137.1`

## Need More Help?

See `CONNECTION_FIX_GUIDE.md` for detailed troubleshooting.