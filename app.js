// 1. 引入 express 框架（相当于导入工具）
const express = require("express");

// 2. 创建服务实例（相当于启动一个服务器）
const app = express();

// 3. 允许前端读取 JSON 格式数据（必须写）
app.use(express.json());

// 4. 定义接口端口（云平台会使用环境变量 PORT）
const PORT = process.env.PORT || 3000;

// ==========================================
//  下面开始写接口！！！全是你会的 JS
// ==========================================

// 接口 1：测试接口（GET 请求）
app.get("/api/test", (req, res) => {
  // req = 请求（前端给后端的数据）
  // res = 响应（后端返回给前端的数据）

  res.send({
    respcd: "0000",
    msg: "接口成功啦！",
    data: "我是后端返回的数据",
  });
});

// 接口 2：带参数的 GET 接口
app.get("/api/user", (req, res) => {
  const { name } = req.query; // 获取前端传的 ?name=xxx
  if (name) {
    res.json({
      data: {
        username: name,
        age: 18,
      },
      respcd: "0000",
      respmsg: "查询成功",
    });
  } else {
    res.json({
      data: {},
      respcd: 400,
      respmsg: "查询失败,未传递用户名参数",
    });
  }
});

// 接口 3：POST 接口（前端提交数据）
app.post("/api/login", (req, res) => {
  // 获取前端传的 JSON 数据
  const { username, password } = req.query;

  // 简单判断
  if (username === "admin" && password === "123456") {
    res.json({ respcd: "0000", msg: "登录成功" });
    console.log(username);
    console.log(password);
  } else {
    res.json({ respcd: 401, msg: "账号或密码错误" });
    console.log(username);
    console.log(password);
  }
});

// ==========================================
//  启动服务
// ==========================================
app.listen(PORT, '0.0.0.0', () => {
  console.log("服务已启动：http://localhost:" + PORT);
  console.log("可访问地址：http://localhost:" + PORT);
});
