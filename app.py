import pymysql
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
    
    # 2. 接收在Body 里的 JSON 数据
    body_data = request.json.get('body_content', '空') if request.json else '空'
    
    return jsonify({
        "status": "success",
        "result": f"body中的参数是{body_data}，param中的参数是{param_input}"
    })

@app.route('/api/movie-stats', methods=['GET'])
def get_movie_stats():
    
    connection = pymysql.connect(
        host='127.0.0.1',
        user='root',
        password='pl1357900', 
        database='movie_db' 
    )
    
    try:
        with connection.cursor() as cursor:
            # 2. 在 douban_top100 查询评价人数最高的 7 部电影
            sql = "SELECT title, MAX(rating_count) FROM douban_top100 GROUP BY title ORDER BY MAX(rating_count) DESC LIMIT 7"
            cursor.execute(sql)
            results = cursor.fetchall()
            
            names = []
            counts = []
            
            # 3. 提取 title / rating_count
            for row in results:
                names.append(row[0]) 
                counts.append(row[1])
                
            return jsonify({
                "xAxisData": names,
                "seriesData": counts
            })
    finally:
        connection.close()
    
    

if __name__ == '__main__':
    app.run(debug=True, port=8080)