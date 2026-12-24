const bcrypt = require("bcryptjs");
const hash = "$2b$10$E5Nz5.qxqwC7f.q10uDxsuEa9M6UqI3B/mc1jL4r82z8ZhqPTnFO";
const password = "admin";

bcrypt.compare(password, hash).then(result=> {
    console.log(result ? "matched " : "not matched");

});
