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
        # Return direct link to generate Excel file
        return jsonify({
            'message': 'Nhấn vào nút dưới đây để tải file Excel:',
            'file_action': 'excel',
            'action_button': True
        })
    else:
        return jsonify({
            'message': 'Tôi có thể giúp bạn tạo và tải xuống file Excel. Hãy nhắn "Xuất file Excel" để thử nhé!'
        })

@app.route('/generate-excel', methods=['GET'])
def generate_excel():
    """Generate Excel file and send it directly to the user"""
    # Generate a unique filename
    filename = f"excel_data_{datetime.now().strftime('%Y%m%d_%H%M%S')}.xlsx"
    
    # Create the workbook in memory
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
    
    # Save to a temporary file
    temp_filepath = os.path.join(EXCEL_DIR, filename)
    wb.save(temp_filepath)
    
    # Send the file directly as a download
    return send_file(
        temp_filepath, 
        as_attachment=True,
        download_name=filename,
        mimetype='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )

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
