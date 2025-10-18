import envVar from "../envVariables";
import { Client,Account,ID } from "appwrite";

class AuthService{
    client=new Client();
    account;
    constructor(){
        this.client.setEndpoint(envVar.appwriteUrl)
                    .setProject(envVar.projectId);
        this.account=new Account(this.client)
    }

    async  signUp({username, email, password}) {
        try {
            const userAccount = await this.account.create(ID.unique(),email,password,username)
            if(userAccount){
             return await this.signIn({email, password})
            }else{
                return null
            }
        } catch (error) {
            console.log("Error :: AuthService :: SignUp", error);
            
        }
    }

    async signIn({email,password}){
        try {
            return await this.account.createEmailPasswordSession(email, password)

        } catch (error) {
            console.log("Error :: AuthService :: SignIn", error)
        }
    }

    async signOut(){
        try {
            await this.account.deleteSessions()
            return true
        } catch (error) {
            console.log("Error :: AuthService :: SignOut", error)
            return false
        }
    }

    async getCurrentUser(){
        try {
            return await this.account.get()
        } catch (error) {
            console.log("Error :: AuthService :: getCurrentUser", error)
        }
    }
}

const authService= new AuthService()

export default authService