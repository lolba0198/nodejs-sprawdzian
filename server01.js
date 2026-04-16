import { createServer } from "http";
import { readFile } from "fs";
import path from "path";
import { parse } from 'url';
import "colors";

const PORT = 3000;
const __dirname = path.resolve();

const server = createServer((req, res) => {
const url = decodeURI(req.url.toLowerCase());
   
   if (url === '/favicon.ico') {
       res.writeHead(204); 
       return res.end();
   }

if (url === "/index01") {
        const filePath = path.join(__dirname, "static", "index01.html");
        
        readFile(filePath, (err, data) => {
            if (!err) {
            res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
            res.end(data);
            }
        });
    }

    else if (url.startsWith("/wybor")) {
        const urlParts = parse(req.url, true);
        const query = urlParts.query;
        
        const postac = query.postac || "brak";
        const lvl = query.lvl || "0";

        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        res.write(`<h1>Odebrano postać: ${postac}</h1>`);
        res.write(`<h3>Poziom: ${lvl}</h3>`);
    
        res.write(`<img src="/static/${postac}.jpg" style="width:300px;">`);
        res.end();
    }

    else if (url.startsWith("/static/")) {
        const fileName = path.basename(url);
        const filePath = path.join(__dirname, "static", fileName);

        readFile(filePath, (err, data) => {
            if (!err) {
                res.writeHead(200, { "content-type": "image/jpeg" });
                res.end(data);
            }
        });
    }
});





server.listen(3000, () => {
    console.log(`serwer startuje na porcie ${PORT}`)
});