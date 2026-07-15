import { Cat } from './cats.model.js';
//* READ 고양이 전체 데이터 다 조회 -> GET
export const readAllcat = (req, res) => {
    try {
        const cats = Cat;
        // throw new Error('db connect error');
        res.status(200).send({
            success: true,
            data: {
                cats,
            },
        });
    }
    catch (error) {
        res.status(400).send({
            success: false,
            error: false,
        });
    }
};
//* READ 특정 고양이 데이터 조회 -> GET
export const readCat = (req, res) => {
    try {
        const params = req.params;
        console.log(params);
        const cat = Cat.find((cat) => {
            return cat.id === params.id;
        });
        res.status(200).send({
            success: true,
            data: {
                cat,
            },
        });
    }
    catch (error) {
        res.status(400).send({
            success: false,
            error: false,
        });
    }
};
//* CREATE 새로운 고양이 추가 api -> POST
export const createCat = (req, res) => {
    try {
        const data = req.body;
        Cat.push(data); // create
        res.status(200).send({
            success: true,
            data: { data },
        });
    }
    catch (error) {
        res.status(400).send({
            success: false,
            error: false,
        });
    }
};
//* UPDATE 고양이 데이터 업데이트 -> PUT
export const updateCat = (req, res) => {
    try {
        const params = req.params;
        const body = req.body;
        let result;
        Cat.forEach((cat) => {
            if (cat.id === params.id) {
                cat = body;
                result = cat;
            }
        });
        res.status(200).send({
            success: true,
            data: {
                cat: result,
            },
        });
    }
    catch (error) {
        res.status(400).send({
            success: false,
            error: false,
        });
    }
};
//* UPDATE 고양이 데이터 부분적으로 업데이트 -> PATCH
export const updatePartialCat = (req, res) => {
    try {
        const params = req.params;
        const body = req.body;
        let result;
        Cat.forEach((cat) => {
            if (cat.id === params.id) {
                cat = { ...cat, ...body };
                result = cat;
            }
        });
        res.status(200).send({
            success: true,
            data: {
                cat: result,
            },
        });
    }
    catch (error) {
        res.status(400).send({
            success: false,
            error: false,
        });
    }
};
//* DELETE 고양이 데이터 삭제 -> DELETE
export const deleteCat = (req, res) => {
    try {
        const params = req.params;
        const newCat = Cat.filter((cat) => cat.id !== params.id);
        res.status(200).send({
            success: true,
            data: newCat,
        });
    }
    catch (error) {
        res.status(400).send({
            success: false,
            error: false,
        });
    }
};
//# sourceMappingURL=cats.serveice.js.map