import React, { useState } from 'react';

function App() {
  // 定义状态变量，实时保存三个输入框里的字
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [input3, setInput3] = useState('');

  // 定义状态变量，保存后端发回来的回复
  const [getResult, setGetResult] = useState('');
  const [postResult, setPostResult] = useState('');

  // 发起 GET 请求
  const handleGetRequest = () => {
  
    fetch(`http://localhost:8080/api/get_msg?word=${input1}`)
      .then(response => response.json()) 
      .then(data => {
        setGetResult(data.result); 
      })
      .catch(error => console.error('GET 请求发生错误:', error));
  };

  // 发起 POST 请求
  const handlePostRequest = () => {
    fetch(`http://localhost:8080/api/post_msg?param=${input3}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json', 
      },
      body: JSON.stringify({ body_content: input2 }) 
    })
      .then(response => response.json())
      .then(data => {
        setPostResult(data.result);
      })
      .catch(error => console.error('POST 请求发生错误:', error));
  };

  return (
    <div style={{ padding: '50px', fontFamily: 'sans-serif' }}>
      <h2>我的全栈联调控制台</h2>

      {/* ---------------- GET 请求测试区 ---------------- */}
      <div style={{ marginBottom: '40px', padding: '20px', border: '2px solid #ccc', borderRadius: '10px' }}>
        <h3>1. 纯读取：GET 请求测试</h3>
        <input 
          type="text" 
          placeholder="给后端的参数 (word)..." 
          value={input1} 
          onChange={(e) => setInput1(e.target.value)} 
          style={{ padding: '8px', marginRight: '10px', width: '200px' }}
        />
        <button onClick={handleGetRequest} style={{ padding: '8px 15px', cursor: 'pointer' }}>
          发送 GET 请求
        </button>
        <p style={{ marginTop: '15px' }}><strong>后端返回的结果：</strong> <span style={{ color: 'blue', fontSize: '18px' }}>{getResult}</span></p>
      </div>

      {/* ---------------- POST 请求测试区 ---------------- */}
      <div style={{ padding: '20px', border: '2px solid #ccc', borderRadius: '10px' }}>
        <h3>2. 提交数据：POST 请求测试</h3>
        <input 
          type="text" 
          placeholder="作为 Body 发送的内容..." 
          value={input2} 
          onChange={(e) => setInput2(e.target.value)} 
          style={{ padding: '8px', marginRight: '10px', width: '200px' }}
        />
        <input 
          type="text" 
          placeholder="作为 Param 发送的内容..." 
          value={input3} 
          onChange={(e) => setInput3(e.target.value)} 
          style={{ padding: '8px', marginRight: '10px', width: '200px' }}
        />
        <button onClick={handlePostRequest} style={{ padding: '8px 15px', cursor: 'pointer' }}>
          发送 POST 请求
        </button>
        <p style={{ marginTop: '15px' }}><strong>后端返回的结果：</strong> <span style={{ color: 'green', fontSize: '18px' }}>{postResult}</span></p>
      </div>
    </div>
  );
}

export default App;
