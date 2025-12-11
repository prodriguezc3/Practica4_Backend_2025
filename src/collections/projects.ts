import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo";
import bcrypt from "bcryptjs";
import {Project} from "../types/Project";



const COLLECTION = "projects";


export const createProject = async (
    
    ownerId:string, 
    input: {
        name:string;
        description?:string;
        startDate:string;
        endDate:string;
        members?:string[];
    }



) => {
    const db = getDB();
    //const toEncriptao = await bcrypt.hash(password, 10);

    const startDate = new Date(input.startDate);
    const endDate = new Date(input.endDate);

    const membersObjectsIds = (input.members ?? []).map((id)=> new ObjectId(id));


    const result = await db.collection(COLLECTION).insertOne({
        name:input.name,
        description:input.description,
        startDate, 
        endDate,
        owner: new ObjectId(ownerId),
        members:membersObjectsIds,
    });

    return result.insertedId.toString();
}

/*export const validateUser = async (email: string, password: string) => {
    const db = getDB();
    const user = await db.collection(COLLECTION).findOne({email});
    if( !user ) return null;

    const laPassEsLaMismaMismita = await bcrypt.compare(password, user.password);
    if(!laPassEsLaMismaMismita) return null;

    return user;
};*/


export const findProjectById = async (id: string) => {
    const db = getDB();
    return await db.collection(COLLECTION).findOne({_id: new ObjectId(id)})
}
export const deleteProjectById = async (id: string) => {
    const db = getDB();
    const result = await db.collection(COLLECTION).deleteOne({_id:new ObjectId(id)});

    return result.deletedCount===1;
}
