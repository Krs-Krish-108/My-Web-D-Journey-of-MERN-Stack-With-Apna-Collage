import { faker } from '@faker-js/faker';
import mysql from "mysql2";


const connection = mysql.createConnection({
    host:"localhost",
    user:'root',
    database:'delta_app',
    password:'jaishreekrishn@108'
});

connection.query("SHOw TABLES",(err, result)=>{
    if(err){
        console.log(err);
    }
    console.log(result);
});

connection.end();

// let getRandomUser = () => {
//   return {
//     userId: faker.string.uuid(),
//     username: faker.internet.username(),
//     email: faker.internet.email(),
//     password: faker.internet.password()
//   };
// }

// console.log(getRandomUser());

