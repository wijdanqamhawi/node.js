const http = require('http');

http.get('http://localhost:3000/api', (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        const student = JSON.parse(data);
        console.log('Response from server:');
        console.log('Name:', student.name);
        console.log('Student ID:', student.studentId);
    });

}).on('error', (err) => {
    console.log('Error:', err.message);
});