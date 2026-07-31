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

const NetworkURL: string = "http://10.163.248.224:8081"

async function LoginUser(details: Partial<UserAuthDetails>): Promise<Return> {
    try {
        const response = await axios.post(`${NetworkURL}/user/loginuser`, {
            email: details.UserEmail,
            password: details.Password
        })

        if (response?.status >= 200 && response?.status < 300) {
            const token = response?.data?.token
            asyncstorage.setItem("Token", token)
            return { status: true, message: "Login successful" }
        }
        
        return { status: false, message: `Unexpected response status: ${response?.status}` }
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

        if (response?.status >= 200 && response?.status < 300) {
            const token = response?.data?.token
            asyncstorage.setItem("Token", token)
            return { status: true, message: "Login successful" }
        }
        return { status: false, message: `Unexpected response status: ${response?.status}` }
    }
    catch (err: any) {
        return { status: false, message: err.message ?? "Unknown error" }
    }
}

const FetchFilesAndFolder = async (token: string): Promise<DataReturn>=> {
    try {
        const response = await axios.get(`${NetworkURL}/user/files`, {
            "headers": {
                "auth-token": token
            }
        })
        
        if (response?.status >= 200 && response.status < 300) {
            return {
                status: true,
                message: "Data retrieved successfully",
                data: response?.data
            }
        }

        return { 
            status: false, 
            message: `Unexpected response status: ${response?.status}`,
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

export {
    UserAuthDetails,
    LoginUser,
    AddUser,
    FetchFilesAndFolder
}