import express from 'express';
import rootRouter from './routes/root.routes.js';
import usersRouter from './routes/users.routes.js';
import articlesRouter from './routes/articles.routes.js';

const app = express();
const PORT = 3000;

app.use(express.text());
app.use(express.json());

app.use('/', rootRouter);
app.use('/users', usersRouter);
app.use('/articles', articlesRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

