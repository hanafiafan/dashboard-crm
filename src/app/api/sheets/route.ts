import { NextResponse } from 'next/server';

// Google Sheets API integration
// To connect: set GOOGLE_SHEETS_ID and GOOGLE_SERVICE_ACCOUNT_KEY in .env.local
//
// GOOGLE_SHEETS_ID = the spreadsheet ID from the URL
// GOOGLE_SERVICE_ACCOUNT_KEY = JSON string of service account credentials
//
// Share the spreadsheet with the service account email

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sheet = searchParams.get('sheet') || 'Database Customer';

  const sheetsId = process.env.GOOGLE_SHEETS_ID;
  if (!sheetsId) {
    return NextResponse.json({ error: 'GOOGLE_SHEETS_ID not configured', mode: 'demo' }, { status: 200 });
  }

  try {
    const { google } = await import('googleapis');
    const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY || '{}');
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetsId,
      range: `'${sheet}'!A1:Z1000`,
    });

    return NextResponse.json({ data: response.data.values || [], sheet });
  } catch (error) {
    console.error('Sheets API error:', error);
    return NextResponse.json({ error: 'Failed to fetch sheet data' }, { status: 500 });
  }
}
