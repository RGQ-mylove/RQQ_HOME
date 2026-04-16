import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: '你好，我是后端接口' });
});

app.listen(PORT, () => {
  console.log('服务已启动：http://localhost:3001');
});
