import {v2 as cloudinary} from "cloudinary";
import fs from "fs";
import { ApiResponse } from "./ApiResponse.js";
import { User } from "../models/user.model.js";


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if(!localFilePath) return null;

        const response = await cloudinary.uploader.upload(localFilePath, {resource_type: "auto", asset_folder: "videoTube"})

        if(fs.existsSync(localFilePath)){
            fs.unlinkSync(localFilePath);
        }

        // console.log("uploaded on cloudinary", response.url); 
        
        return response;

    } catch (error) {
        fs.unlinkSync(localFilePath)

        return null;
    }
}

const destroyImage = async (publicId, resourceType) => {
    try {

        // const publicId = extractPublicIdFromUrl(publicUrl)

        if(!publicId) return null

        const result = await cloudinary.uploader.destroy(
            publicId,
            {type: "upload", resource_type: resourceType, invalidate: true}
        )

        console.log(result);

        if(result.result === "ok"){
            console.log("file deletion success !!");
            return {status: "ok", message: "file deleted success"}
        }
        if(result.result === "not found"){
            console.log("file not found on cloudinary !!");
            return {status: "ok", message: "file not found !!"}
        }

        return result
        
    } catch (error) {
        console.log("Cloudinary deletion failure !!", error?.message);
        return null
    }
} 


export { uploadOnCloudinary, destroyImage }