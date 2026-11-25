import axios from "axios"
import asyncstorage from "@react-native-async-storage/async-storage"
import { FilesAndFolders } from "../types/types"

type UserAuthDetails = {
    UserEmail: string,
    Password: string,
    Name: string | null
}

type Return = {
    status: boolean,
    message: string
}

type DataReturn = {
    status: boolean,
    message: string,
    data: FilesAndFolders | null
}

const NetworkURL: string = "http://10.163.248.224:8085"

async function LoginUser(details: Partial<UserAuthDetails>): Promise<Return> {
    try {
        const response = await axios.post(`${NetworkURL}/user/loginuser`, {
            email: details.UserEmail,
            password: details.Password
        })

        if (response.data?.status === true) {
            const token = response?.data?.data?.token
            if (typeof token !== "string" || !token.trim()) {
                return { status: false, message: "Server did not return a session token" }
            }
            await asyncstorage.setItem("Token", token)
            return { status: true, message: "Login successful" }
        }
        
        return { status: false, message: response.data?.message ?? "Authentication failed" }
    }
    catch (err: any) {
        return { status: false, message: err.message ?? "Unknown error" }
    }
}

async function AddUser(details: UserAuthDetails): Promise<Return> {
    try {
        const response = await axios.post(`${NetworkURL}/user/adduser`, {
            email: details.UserEmail,
            password: details.Password,
            username: details.Name
        })

        if (response.data?.status === true) {
            const token = response?.data?.data?.token
            if (typeof token !== "string" || !token.trim()) {
                return { status: false, message: "Server did not return a session token" }
            }
            await asyncstorage.setItem("Token", token)
            return { status: true, message: "Login successful" }
        }
        return { status: false, message: response.data?.message ?? "Authentication failed" }
    }
    catch (err: any) {
        return { status: false, message: err.message ?? "Unknown error" }
    }
}

const FetchFilesAndFolder = async (): Promise<DataReturn>=> {
    try {
        const token: string | null = await asyncstorage.getItem("Token");
        if (!token) {
            return {
                "data": null,
                "message": "Please re-authenticate",
                "status": false
            }
        }

        const response = await axios.get(`${NetworkURL}/user/files`, {
            "headers": {
                "auth-token": token
            }
        })
        
        if (response?.status >= 200 && response.status < 300) {
            return {
                status: true,
                message: "Data retrieved successfully",
                data: response?.data?.data
            }
        }
        return { 
            status: false, 
            message: `Unexpected response status: ${response?.data?.message}`,
            data: null 
        }
    }
    catch (err: any) {
        return { 
            status: false, 
            message: err.message ?? "Unknown error",
            data: null
        }
    }
}

const FileUpload = async(formData: FormData) => {
    try {
        const result = await axios.post(`${NetworkURL}/user/fileupload`,
            formData,
            {
                "headers": {
                    "Content-Type": "multipart/form-data",
                    "auth-token": await asyncstorage.getItem("Token")
                }
            } 
        );

        if (result?.data?.status) {
            return {
                success: true,
                message: result?.data?.message
            }
        }

        else {
            return {
                success: false,
                message: result?.data?.message
            }
        }
    }
    catch (err: any) {
        return {
            success: false,
            message:
                err.response?.data?.message ??
                err.message ?? "Unexpected error",
        };
    }
}

const FileDelete = async (id: number): Promise<Return> => {
    try {
        const token = await asyncstorage.getItem("Token")
        if (!token) {
            return { status: false, message: "Please sign in again" }
        }

        const response = await axios.post(
            `${NetworkURL}/user/deletefile`,
            { file_id: id },
            { headers: { "auth-token": token } }
        )

        return {
            status: response.data?.status === true,
            message: response.data?.message ?? "The server did not confirm deletion",
        }
    } catch (error) {
        const message = axios.isAxiosError(error)
            ? error.response?.data?.message ?? error.message
            : error instanceof Error ? error.message : "Could not delete the file"

        return { status: false, message }
    }
}
export {
    UserAuthDetails,
    LoginUser,
    AddUser,
    FetchFilesAndFolder,
    FileUpload,
    FileDelete
}