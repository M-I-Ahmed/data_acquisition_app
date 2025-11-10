import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sensor, timestamp } = body;

    // Log the received data
    console.log('Data received from frontend:', {
      sensor,
      timestamp,
      receivedAt: new Date().toISOString()
    });

    // Here we'll forward the data to your Python script
    // For now, we'll use a simple HTTP request to localhost
    const pythonEndpoint = 'http://localhost:8000/receive-data';
    
    try {
      const response = await fetch(pythonEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sensor: sensor,
          timestamp: timestamp,
          source: 'data-acquisition-app'
        })
      });

      if (response.ok) {
        const pythonResponse = await response.text();
        console.log('Python script response:', pythonResponse);
        
        return NextResponse.json({
          success: true,
          message: 'Data sent to Python script successfully',
          sensor: sensor,
          pythonResponse: pythonResponse
        });
      } else {
        console.error('Python script request failed:', response.status);
        return NextResponse.json({
          success: false,
          message: 'Failed to send data to Python script',
          error: `Python script returned status ${response.status}`
        }, { status: 500 });
      }
    } catch (pythonError) {
      console.error('Error connecting to Python script:', pythonError);
      return NextResponse.json({
        success: false,
        message: 'Could not connect to Python script',
        error: 'Python script may not be running on localhost:8000'
      }, { status: 500 });
    }

  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json({
      success: false,
      message: 'Error processing request',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Data collection API endpoint is running',
    timestamp: new Date().toISOString()
  });
}