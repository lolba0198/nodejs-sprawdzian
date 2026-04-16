import { createServer } from "http";
import { readFile, writeFile } from "fs";
import path from "path";
import "colors";

const __dirname = path.resolve();

createServer((req, res) => {
    const url = decodeURI(req.url.toLowerCase());

    if (req.method === "GET" && url === "/index02") {
        readFile(path.join(__dirname, "static", "index02.html"), (err, data) => {
            res.end(data);
        });
    } 
    
    else if (req.method === "POST" && url === "/dodaj") {
        let body = "";
        req.on("data", (chunk) => { body += chunk; });
        req.on("end", () => {
            const nowy = JSON.parse(body);
            console.log("Rekrut:".cyan, nowy);

            // Odczyt pliku
            readFile("rekrutacja.json", "utf-8", (err, content) => {
                let lista = JSON.parse(content || "[]");
                lista.push(nowy);

                // Zapis pliku
                writeFile("rekrutacja.json", JSON.stringify(lista), () => {
                    const imiona = lista.map(r => r.rekrut);
                    const suma = lista.reduce((a, b) => a + b.sila, 0);

                    const staty = {
                        "armia": imiona,
                        "statystyki": {
                            "liczbaOsob": lista.length,
                            "sredniaSila": lista.length > 0 ? suma / lista.length : 0
                        }
                    };

                    res.writeHead(200, { "Content-Type": "application/json" });
                    res.end(JSON.stringify(staty));
                });
            });
        });
    }
}).listen(3000, () => console.log("Start: http://localhost:3000/index02"));