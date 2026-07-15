// 
// import express from "express";
// const app = express();
// const port = Number(process.env.PORT ?? 8000);
// const host = process.env.HOST ?? "127.0.0.1";
// // 라우터
// app.get("/", (_req: express.Request, res: express.Response) => {
//   //res.send("Hello from modern TypeScript and Express!");
//   console.log(_req);
//   res.send({name: "jeong in", age: 25, friends: ["ss", "sy", "ye"]})
// });
// app.post("/", (_req: express.Request, res: express.Response) => {
//   //res.send("Hello from modern TypeScript and Express!");
//   console.log(_req);
//   res.send({name: "yoon", age: 30, friends: ["ss", "ss", "ss"]})
// });
// 서버 열기
// app.listen(port, host, () => {
//   console.log(`Server listening on http://${host}:${port}/`);
// });
import express from "express";
import { Cat } from "./app.model.js";
const app = express();
// 미들웨어, 순서가 중요함(특정한 라우터에게만 미들웨어 부여 가능)
// 라우터에 next인자 주면 미들웨어가 되는것
app.use((req, res, next) => {
    console.log(req.rawHeaders[1]);
    console.log("this is logging middleware");
    next();
});
app.get('/cats/som', (req, res, next) => {
    console.log(req.rawHeaders[1]);
    console.log("this is som middleware");
    next();
});
// app.get은 라우터, 해당하는 엔드포인터로 get을 요청하게되면 익스프레스 서버에서는 위에서 아래로 훑음
// 
app.get('/', (req, res) => {
    // 나중에 엔드포인트가 많아지면 일일이 작성하는게 일, 그래서 미들웨어를 사용함
    // console.log(req.rawHeaders[1]);
    // 프론트에게 응답 보냄
    res.send({ cats: Cat });
});
app.get('/cats/blue', (req, res) => {
    // console.log(req.rawHeaders[1]);
    res.send({ blue: Cat[0] });
});
app.get('/cats/som', (req, res) => {
    // console.log(req.rawHeaders[1]);
    res.send({ som: Cat[1] });
});
// 존재하지 않는 엔드포인트가 없을 때 에러 처리(최후단)
app.use((req, res, next) => {
    console.log("this is error middleware");
    res.send({ error: "404 not found error" });
});
app.listen(8000, () => {
    console.log('server is on...');
});
//# sourceMappingURL=app%20copy.js.map