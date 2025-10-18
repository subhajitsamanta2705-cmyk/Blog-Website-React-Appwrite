import envVar from "../envVariables";
import { Client,Databases,ID, Query } from "appwrite";

class BlogServices{
    client=new Client();
    databases;
    constructor(){
        this.client.setEndpoint(envVar.appwriteUrl)
                    .setProject(envVar.projectId);
        this.databases=new Databases(this.client)
    }

    async createPost({title, slug, content, featuredimage, status, userid}){
        try {
            return await this.databases.createDocument(
                envVar.databaseId,
                envVar.collectiontId,
                slug,
                {
                    title,
                    content,
                    featuredimage,
                    status,
                    userid
                })
        } catch (error) {
            console.log("Error :: BlogServices :: createPost ", error);
        }
    }

    async updatePost(slug,{title,content,featuredimage,status}){
        try {
            return await this.databases.updateDocument(
                envVar.databaseId,
                envVar.collectiontId,
                slug,
                {
                    title,
                    content,
                    featuredimage,
                    status
                }
            )
        } catch (error) {
            console.log("Error :: BlogServices :: updatePost ", error);
        }
    }

    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                envVar.databaseId,
                envVar.collectiontId,
                slug
            )
            return true
        } catch (error) {
            console.log("Error :: BlogServices :: deletePost ", error);
            return false
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(
                envVar.databaseId,
                envVar.collectiontId,
                slug
            )
        } catch (error) {
            console.log("Error :: BlogServices :: getPost ", error);
        }
    }

    async getAllPosts(queries=[Query.equal("status","active")]){
        try {
            return await this.databases.listDocuments(
                envVar.databaseId,
                envVar.collectiontId,
                queries
            )
        } catch (error) {
            nsole.log("Error :: BlogServices :: getAllPosts ", error);
        }
    }
}

const blogServices= new BlogServices();
export default blogServices