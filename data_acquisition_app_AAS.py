#!/usr/bin/env python3
"""
Data Acquisition Python Script
This script receives sensor data from the Next.js REST API and processes it.
"""

from flask import Flask, request, jsonify
from datetime import datetime
import json
import sys

app = Flask(__name__)

# Store received data for demonstration
received_data = []

@app.route('/receive-data', methods=['POST'])
def receive_data():
    """
    Endpoint to receive sensor data from the Next.js application
    """
    try:
        # Get JSON data from request
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data received'}), 400
        
        # Extract information
        sensor = data.get('sensor', 'Unknown')
        timestamp = data.get('timestamp', datetime.now().isoformat())
        source = data.get('source', 'Unknown')
        
        # Create processed data record
        processed_data = {
            'sensor': sensor,
            'timestamp': timestamp,
            'source': source,
            'processed_at': datetime.now().isoformat(),
            'id': len(received_data) + 1
        }
        
        # Store the data
        received_data.append(processed_data)
        
        # Print to terminal (this is what you requested!)
        print("=" * 60)
        print("🔔 NEW SENSOR DATA RECEIVED!")
        print("=" * 60)
        print(f"📊 Sensor: {sensor}")
        print(f"⏰ Timestamp: {timestamp}")
        print(f"🔄 Source: {source}")
        print(f"🎯 Processed at: {processed_data['processed_at']}")
        print(f"🆔 Record ID: {processed_data['id']}")
        print(f"📈 Total records: {len(received_data)}")
        print("=" * 60)
        print()
        
        # Also print as JSON for debugging
        print("Raw JSON data:")
        print(json.dumps(processed_data, indent=2))
        print()
        
        # Return success response
        return jsonify({
            'status': 'success',
            'message': f'Data received and processed for sensor: {sensor}',
            'record_id': processed_data['id'],
            'total_records': len(received_data)
        }), 200
        
    except Exception as e:
        error_msg = f"Error processing data: {str(e)}"
        print(f"❌ ERROR: {error_msg}")
        return jsonify({'error': error_msg}), 500

@app.route('/status', methods=['GET'])
def get_status():
    """
    Get the current status and all received data
    """
    return jsonify({
        'status': 'running',
        'total_records': len(received_data),
        'last_update': datetime.now().isoformat(),
        'data': received_data
    })

@app.route('/health', methods=['GET'])
def health_check():
    """
    Simple health check endpoint
    """
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'message': 'Python data receiver is running'
    })

if __name__ == '__main__':
    print("🚀 Starting Data Acquisition Python Script...")
    print("📡 Listening for sensor data on http://localhost:8000")
    print("🔗 API Endpoints:")
    print("   POST /receive-data - Receive sensor data")
    print("   GET  /status       - Get current status")
    print("   GET  /health       - Health check")
    print("=" * 60)
    print()
    
    # Run the Flask app
    app.run(
        host='0.0.0.0',
        port=8000,
        debug=True,
        use_reloader=False  # Prevent double startup in debug mode
    )





# App AAS Submodels

## Static Data Submodel
# App Name
# App ID
# App Version
# Developer
# License Key
# Date Published
# Supported Sensors
# User Access Level


## Functional Data Submodel
# SICK Vibration Sensor
# Acoustic Emission Sensor


## Operational Data Submodel
# Last Data Received
# Total Data Points Collected from last cycle
# Processing Status
# Cycle Time

## Lifecycle Data Submodel
# Total Uptime
# Last Maintenance Date
# Next Scheduled Maintenance
# Error Logs
# Number of Cycles Run
