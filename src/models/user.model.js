export class UserModel{
    constructor(id, name,email,password){
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password
    }

    static get(){
        return users
    }

    static post(userObj){
        const newUser = new UserModel(
            users.length+1,
            userObj.name,
            userObj.email,
            userObj.password
        )

        users.push(newUser)
    }
    static isValid(email,password){
        const result = users.find((u)=>u.email == email && u.password == password);
        return result;
    }
}


var users = [];