const http = require("http");

const fs = require("fs");

const url = require("url");



const PORT = 3000;

const fileName = "students.txt";



// Create students.txt if it does not already exist 

if (!fs.existsSync(fileName)) {

    fs.writeFileSync(fileName, "");

}



// Create the HTTP server 

const server = http.createServer((req, res) => {



    // Parse the URL and query parameters 

    const parsedUrl = url.parse(req.url, true);

    const pathname = parsedUrl.pathname;

    const query = parsedUrl.query;



    // Home page 

    if (pathname === "/") {

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end("<h1>Welcome to Student Information Server</h1>");

    }



    // Display all students 

    else if (pathname === "/students") {

        fs.readFile(fileName, "utf8", (err, data) => {



            if (err) {

                res.writeHead(500, { "Content-Type": "text/html" });

                res.end("<h1>Error reading student details</h1>");

                return;

            }



            res.writeHead(200, { "Content-Type": "text/html" });



            if (data === "") {

                res.end("<h1>Student Records</h1><p>No student records found.</p>");

            } else {

                res.end("<h1>Student Records</h1><p>" + data.replace(/\n/g, "<br>") + "</p>");

            }

        });

    }



    // Add a new student 

    else if (pathname === "/add") {



        const name = query.name;

        const roll = query.roll;

        const course = query.course;



        // Check whether all details are provided 

        if (!name || !roll || !course) {

            res.writeHead(400, { "Content-Type": "text/html" });

            res.end("<h1>Please provide name, roll and course</h1>");

            return;

        }



        // Create student record 

        const student = `Name: ${name}, Roll: ${roll}, Course: ${course}\n`;



        // Append the student record to the file 

        fs.appendFile(fileName, student, (err) => {



            if (err) {

                res.writeHead(500, { "Content-Type": "text/html" });

                res.end("<h1>Error adding student</h1>");

                return;

            }



            res.writeHead(200, { "Content-Type": "text/html" });

            res.end("<h1>Student added successfully!</h1>");

        });

    }



    // Invalid URL 

    else {

        res.writeHead(404, { "Content-Type": "text/html" });

        res.end("<h1>404 - Page Not Found</h1>");

    }

});



// Start the server 

server.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

}); 