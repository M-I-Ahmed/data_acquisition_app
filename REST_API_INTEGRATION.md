# Data Acquisition App - REST API Integration

This application demonstrates a complete flow from a Next.js frontend to a Python backend via REST API.

## 🔄 **Data Flow:**
1. User selects a sensor from the dropdown
2. User clicks "Collect Data" button
3. Next.js sends POST request to `/api/collect-data`
4. Next.js API forwards data to Python script on `localhost:8000`
5. Python script receives data and prints to terminal

## 🚀 **Setup Instructions:**

### 1. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 2. Start the Python Receiver Script
```bash
python data_acquisition_python_receiver.py
```
This will start a Flask server on `http://localhost:8000`

### 3. Start the Next.js Development Server
```bash
npm run dev
```
This will start the Next.js app on `http://localhost:3000`

### 4. Test the Integration
1. Open `http://localhost:3000` in your browser
2. Select a sensor from the dropdown (e.g., "SICK Vibration Sensor")
3. Click the "Collect Data" button
4. Check the Python terminal - you should see the sensor data printed!

## 📡 **API Endpoints:**

### Next.js API:
- `POST /api/collect-data` - Receives sensor data from frontend

### Python Flask API:
- `POST /receive-data` - Receives sensor data from Next.js
- `GET /status` - Get current status and all received data
- `GET /health` - Health check

## 🎯 **Expected Output:**
When you click "Collect Data", you should see output like this in the Python terminal:

```
============================================================
🔔 NEW SENSOR DATA RECEIVED!
============================================================
📊 Sensor: SICK Vibration Sensor
⏰ Timestamp: 2025-11-10T14:30:45.123Z
🔄 Source: data-acquisition-app
🎯 Processed at: 2025-11-10T14:30:45.456Z
🆔 Record ID: 1
📈 Total records: 1
============================================================
```

## 🔍 **Troubleshooting:**
- Make sure both servers are running (Python on :8000, Next.js on :3000)
- Check that no firewall is blocking localhost connections
- Verify Python dependencies are installed correctly