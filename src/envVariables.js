const envVar={
    appwriteUrl:String(import.meta.env.VITE_APPWRITE_URL),
    projectId:String(import.meta.env.VITE_PROJECT_ID),
    databaseId:String(import.meta.env.VITE_DATABASE_ID),
    collectiontId:String(import.meta.env.VITE_COLLECTION_ID),
    bucketId:String(import.meta.env.VITE_BUCKET_ID),
    richTextEditor_api_key: String(import.meta.env.RICH_TEXT_EDITOR_API_KEY)
}

export default envVar