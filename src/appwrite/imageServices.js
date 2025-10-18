import envVar from "../envVariables";
import { Client, Storage, ID } from "appwrite";

class ImageServices{
    client= new Client();
    bucket;
    constructor(){
        this.client.setEndpoint(envVar.appwriteUrl)
                    .setProject(envVar.projectId);
        this.bucket=new Storage(this.client)
    }

    async uploadImage(file){
        try {
            return await this.bucket.createFile(
                envVar.bucketId,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("Error :: ImageServices :: UploadImage ", error);
        }
    }

    async deleteImage(fileId){
        try {
            await this.bucket.deleteFile(
                envVar.bucketId,
                fileId
            )
            return true
        } catch (error) {
            console.log("Error :: ImageServices :: DeleteImage ", error);
            return false
        }
    }
     imagePreview(fileId){
        return  this.bucket.getFileDownload(
            envVar.bucketId,
            fileId
        );
    }
}

const imageServices= new ImageServices()
export default imageServices