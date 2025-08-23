import { google } from 'googleapis';

const GOOGLE_SHEETS_API_KEY = process.env.GOOGLE_SHEETS_API_KEY || process.env.GOOGLE_API_KEY || "your-google-sheets-api-key";
const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID || "your-spreadsheet-id";

interface TourApplicationData {
  name: string;
  phone: string;
  email: string;
  birthdate: string;
  address: string;
  emergencyName: string;
  emergencyPhone: string;
  relationship: string;
  tourPackage: string;
  departureDate: string;
  participants: string;
  roomType: string;
  specialRequests?: string;
  paymentMethod: string;
  budget?: string;
  privacyAgreement: string;
  tourTerms: string;
  marketingAgreement?: string;
  submissionTime: string;
}

export class GoogleSheetsService {
  private sheets;

  constructor() {
    const auth = new google.auth.GoogleAuth({
      keyFile: process.env.GOOGLE_APPLICATION_CREDENTIALS,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    this.sheets = google.sheets({ version: 'v4', auth });
  }

  async appendToSheet(data: TourApplicationData): Promise<void> {
    try {
      const values = [
        [
          new Date().toLocaleString('ko-KR'),
          data.name,
          data.phone,
          data.email,
          data.birthdate,
          data.address,
          data.emergencyName,
          data.emergencyPhone,
          data.relationship,
          data.tourPackage,
          data.departureDate,
          data.participants,
          data.roomType,
          data.specialRequests || '',
          data.paymentMethod,
          data.budget || '',
          data.privacyAgreement,
          data.tourTerms,
          data.marketingAgreement || '',
        ]
      ];

      await this.sheets.spreadsheets.values.append({
        spreadsheetId: SPREADSHEET_ID,
        range: '기록!A:S',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values,
        },
      });

      console.log('Data successfully appended to Google Sheets');
    } catch (error) {
      console.error('Error appending to Google Sheets:', error);
      throw new Error('Failed to save data to Google Sheets');
    }
  }

  async createHeaderRow(): Promise<void> {
    try {
      const headers = [
        '접수일시',
        '성명',
        '연락처',
        '이메일',
        '생년월일',
        '주소',
        '비상연락처 성명',
        '비상연락처 번호',
        '관계',
        '투어 상품',
        '출발 희망일',
        '참가 인원',
        '객실 타입',
        '특별 요청사항',
        '결제 방법',
        '예산 범위',
        '개인정보 동의',
        '투어 약관 동의',
        '마케팅 동의',
      ];

      await this.sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: '기록!A1:S1',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [headers],
        },
      });

      console.log('Header row created successfully');
    } catch (error) {
      console.error('Error creating header row:', error);
      throw new Error('Failed to create header row');
    }
  }
}

export const googleSheetsService = new GoogleSheetsService();
