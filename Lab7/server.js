const http = require("http");

const fs = require("fs");

const path = require("path");



// Middleware 

function logger(req, res, next) {

    console.log(`${req.method} ${req.url}`);

    next();

}



// Handle requests 

function handleRequest(req, res) {

    logger(req, res, () => {



        let filePath;



        if (req.url === "/" || req.url === "/index.html") {

            filePath = path.join(__dirname, "public", "index.html");

        }

        else if (req.url === "/about.html") {

            filePath = path.join(__dirname, "public", "about.html");

        }

        else {

            // Invalid route - 404 page 

            filePath = path.join(__dirname, "public", "404.html");



            fs.readFile(filePath, (err, data) => {

                if (err) {

                    res.writeHead(404, {

                        "Content-Type": "text/plain"

                    });

                    res.end("404 - Page Not Found");

                    return;

                }



                res.writeHead(404, {

                    "Content-Type": "text/html"

                });



                res.end(data);

            });



            return;

        }



        // Read valid page 

        fs.readFile(filePath, (err, data) => {



            if (err) {

                res.writeHead(404, {

                    "Content-Type": "text/html"

                });



                res.end("<h1>404 - Page Not Found</h1>");

                return;

            }



            res.writeHead(200, {

                "Content-Type": "text/html"

            });



            res.end(data);

        });

    });

}



// Create server 

const server = http.createServer(handleRequest);



// Server error handling 

server.on("error", (err) => {

    console.log("Server Error:", err.message);

});



// Start server 

server.listen(3000, () => {

    console.log("Server running at http://localhost:3000");

});