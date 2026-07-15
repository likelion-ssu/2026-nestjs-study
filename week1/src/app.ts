// // 2-7
// // import express from "express";

// // const app = express();
// // const port = Number(process.env.PORT ?? 8000);
// // const host = process.env.HOST ?? "127.0.0.1";

// // // 라우터
// // app.get("/", (_req: express.Request, res: express.Response) => {
// //   //res.send("Hello from modern TypeScript and Express!");
// //   console.log(_req);
// //   res.send({name: "jeong in", age: 25, friends: ["ss", "sy", "ye"]})
// // });

// // app.post("/", (_req: express.Request, res: express.Response) => {
// //   //res.send("Hello from modern TypeScript and Express!");
// //   console.log(_req);
// //   res.send({name: "yoon", age: 30, friends: ["ss", "ss", "ss"]})
// // });

// // 서버 열기
// // app.listen(port, host, () => {
// //   console.log(`Server listening on http://${host}:${port}/`);
// // });


// // 2-8
// import express from "express";
// import { Cat, CatType } from "./app.model.js";

// const app: express.Express = express();

// // 미들웨어, 순서가 중요함(특정한 라우터에게만 미들웨어 부여 가능)
// // 라우터에 next인자 주면 미들웨어가 되는것
// app.use((req, res, next) => {
//     console.log(req.rawHeaders[1]);
//     console.log("this is logging middleware");
//     next();
// });

// app.get('/cats/som', (req, res, next) => {
//     console.log(req.rawHeaders[1]);
//     console.log("this is som middleware");
//     next();
// });

// // app.get은 라우터, 해당하는 엔드포인터로 get을 요청하게되면 익스프레스 서버에서는 위에서 아래로 훑음
// // 
// app.get('/', (req: express.Request, res: express.Response) => {
//     // 나중에 엔드포인트가 많아지면 일일이 작성하는게 일, 그래서 미들웨어를 사용함
//     // console.log(req.rawHeaders[1]);
//     // 프론트에게 응답 보냄
//     res.send({ cats: Cat });
// });

// app.get('/cats/blue', (req, res) => {
//     // console.log(req.rawHeaders[1]);
//     res.send({ blue: Cat[0] });
// });

// app.get('/cats/som', (req, res) => {
//     // console.log(req.rawHeaders[1]);
//     res.send({ som: Cat[1] });
// });

// // 존재하지 않는 엔드포인트가 없을 때 에러 처리(최후단)
// app.use((req, res, next) => {
//     console.log("this is error middleware");
//     res.send( {error: "404 not found error"});
// });

// app.listen(8000, () => {
//     console.log('server is on...');
// });



// 2-9
// import express from "express";
// import { Cat, CatType } from "./cats/cats.model.js";
// import catsRouter from "./cats/cats.route.js"

// const app: express.Express = express();

// // logging middleware
// app.use((req, res, next) => {
//     console.log(req.rawHeaders[1]);
//     console.log("this is logging middleware");
//     next();
// });

// // json middleware가 추가되어야 post가능?
// app.use(express.json());

// app.use(catsRouter);

// // READ 고양이 전체 다 조회
// app.get('/cats', (req, res) => {
//     try {
//        const cats = Cat
//        res.status(200).send({
//         success: true,
//         data: {
//             cats,
//         },
//        });
//     } catch (error) {
//         res.status(400).send({
//             success: false,
//             error: false,
//         });
//     }
// });

// // READ 특정 고양이 데이터 조회
// // :id가 파라미터(변수)
// app.get('/cats/:id', (req, res) => {
//     try {
//         const params = req.params;
//         console.log(params);
//         const cat = Cat.find((cat)=> {
//         return cat.id === params.id;
//        });
//        res.status(200).send({
//         success: true,
//         data: {
//             cat,
//         },
//        });
//     } catch (error) {
//         res.status(400).send({
//             success: false,
//             error: false,
//         });
//     }
// });

// // CREATE 새로운 고양이 추가
// app.post('/cats', (req, res) => {
//     try {
//         const data = req.body;
//         console.log(data);
//         Cat.push(data);
//         res.status(200).send({
//         success: true,
//         data: {
//             data
//         },
//        });
//     } catch (error) {
//         res.status(400).send({
//             success: false,
//             error: false,
//         });
//     }
// });


// // 404 middleware
// app.use((req, res, next) => {
//     console.log("this is error middleware");
//     res.send({ error: "404 not found error" });
// });

// app.listen(8000, () => {
//     console.log("server is on...");
// });


// 2-12
import express from "express";
import { Cat, CatType } from "./cats/cats.model.js";
import catsRouter from "./cats/cats.route.js"

class Server {
    public app: express.Application;

    constructor() {
        const app: express.Application = express();
        this.app = app;
    }

    private setRout() {
        this.app.use(catsRouter);
    }

    private setMiddleware() {
        // logging middleware
        this.app.use((req, res, next) => {
            console.log(req.rawHeaders[1]);
            console.log("this is logging middleware");
            next();
        });

        // json middleware가 추가되어야 post가능?
        this.app.use(express.json());

        this.setRout();

        // 404 middleware
        this.app.use((req, res, next) => {
        console.log("this is error middleware");
        res.send({ error: "404 not found error" });
        });
    }

    public listen() {
        this.setMiddleware();
        this.app.listen(8000, () => {
        console.log("server is on...");
        });
    }
}

function init(){
    const server = new Server();
    server.listen();
}

init();