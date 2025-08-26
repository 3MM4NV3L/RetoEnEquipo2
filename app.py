from flask import Flask, render_template, jsonify
import requests

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

# NUEVO: Endpoint para obtener cervecerías de Open Brewery DB
@app.route('/api/breweries')
def get_breweries():
    try:
        # Obtener cervecerías de USA (puedes cambiar el país)
        response = requests.get('https://api.openbrewerydb.org/v1/breweries?per_page=6&by_country=united_states')
        response.raise_for_status()
        
        breweries = response.json()
        return jsonify(breweries)
        
    except requests.exceptions.RequestException as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)