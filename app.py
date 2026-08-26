from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)

CORS(app) 

# 1：接收一个参数并返回
@app.route('/api/get_msg', methods=['GET'])
def get_msg():
    user_input = request.args.get('word', '空') 
    
    return jsonify({
        "status": "success",
        "result": f"参数是{user_input}"
    })

# 对应需求 2/3：POST 请求，同时接收 body 和 param
@app.route('/api/post_msg', methods=['POST'])
def post_msg():
    # 1. 接收 URL 里的 param 参数 
    param_input = request.args.get('param', '空')
    
    # 2. 接收包含在Body 里的 JSON 数据
    body_data = request.json.get('body_content', '空') if request.json else '空'
    
    return jsonify({
        "status": "success",
        "result": f"body中的参数是{body_data}，param中的参数是{param_input}"
    })

if __name__ == '__main__':
    app.run(debug=True, port=8080)