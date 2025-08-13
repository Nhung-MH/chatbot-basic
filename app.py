from flask import Flask, request, jsonify, render_template, send_file
from openpyxl import Workbook
import os
import json
import uuid
from datetime import datetime

app = Flask(__name__)

# Directory to store temporarily generated Excel files
EXCEL_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'excel_files')
if not os.path.exists(EXCEL_DIR):
    os.makedirs(EXCEL_DIR)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/chat', methods=['POST'])
def chat():
    user_message = request.json.get('message', '').lower()
    
    # Basic response logic
    if 'xin chào' in user_message or 'hello' in user_message:
        return jsonify({
            'message': 'Xin chào! Tôi có thể giúp gì cho bạn?'
        })
    elif 'tạo file excel' in user_message or 'xuất file excel' in user_message or 'xuất excel' in user_message:
        # Generate a unique filename
        filename = f"excel_data_{datetime.now().strftime('%Y%m%d_%H%M%S')}_{str(uuid.uuid4())[:8]}.xlsx"
        filepath = os.path.join(EXCEL_DIR, filename)
        
        # Create a simple Excel workbook
        wb = Workbook()
        ws = wb.active
        ws.title = "Data"
        
        # Add headers
        ws['A1'] = "ID"
        ws['B1'] = "Name"
        ws['C1'] = "Date"
        
        # Add some sample data
        for i in range(2, 11):
            ws[f'A{i}'] = i-1
            ws[f'B{i}'] = f"Item {i-1}"
            ws[f'C{i}'] = datetime.now().strftime("%Y-%m-%d")
        
        # Save the workbook
        wb.save(filepath)
        
        download_url = f"/download/{filename}"
        
        return jsonify({
            'message': 'Đang chuẩn bị tải xuống tự động file Excel...',
            'download_url': download_url,
            'filename': filename,
            'auto_download': True
        })
    else:
        return jsonify({
            'message': 'Tôi có thể giúp bạn tạo và tải xuống file Excel. Hãy nhắn "Xuất file Excel" để thử nhé!'
        })

@app.route('/download/<filename>')
def download_file(filename):
    filepath = os.path.join(EXCEL_DIR, filename)
    if os.path.exists(filepath):
        # Set headers to ensure browser treats this as a download
        response = send_file(filepath, as_attachment=True)
        response.headers["Content-Disposition"] = f"attachment; filename={filename}"
        response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
        response.headers["Pragma"] = "no-cache"
        response.headers["Expires"] = "0"
        return response
    else:
        return "File not found", 404

if __name__ == '__main__':
    app.run(debug=True, port=5000)
