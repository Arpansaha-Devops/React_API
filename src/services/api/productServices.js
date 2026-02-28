import { getApi } from "./baseServices"
import { API } from "./endpoint"


export const getData = async () => {
    try {
        const response = await getApi(API.PATH)
        return response.products ?? []
    } catch (error) {
        if (!response.ok) {
            throw new Error(error.massage || "Try again after sometime 😑" )
        }
    } 

}