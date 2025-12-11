import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo"
import { IResolvers } from "@graphql-tools/utils";
import { User } from "../types/Users";
import { createUser, validateUser, findUserById } from "../collections/users";
import { signToken } from "../auth";
import { createProject, findProjectById, deleteProjectById } from "../collections/projects"; 

const COLLECTION_USERS="users";
const COLLECTION_PROJECTS="projects";
const COLLECTION_TASKS="tasks";

export const resolvers: IResolvers = {
  Query: {
    users: async () => {
      const db = getDB();
      return db.collection(COLLECTION_USERS).find().toArray();
    },

    myProjects: async (_, { id }) => {
      const db = getDB();
      return db.collection(COLLECTION_PROJECTS).findOne({ _id: new ObjectId(id) });
    },
    me: async (_, __, { user }) => {
      if (!user) return null;
      return {
        _id: user._id.toString(),
        email: user.email,
        videoGameLibrary: user.videoGameLibrary || [],
      };
    },
  },

  Project: {
    owner: async (project) => {
      const db = getDB();
     
      return db
        .collection(COLLECTION_USERS)
        .find({ _id: project.owner })
        
    },
    members:async(project) => {
      const db = getDB();
      return db.collection(COLLECTION_USERS).find({_id: {$in:project.members}}).toArray();
    },

    tasks:async(project)=>{
      const db=getDB();
      return db.collection(COLLECTION_TASKS).find({projectId:project._id}).toArray();
    },
  },



  //no consegui terminar el codigo
  /*Mutation: {
    addVideoGame: async (_, { name, platform, date }) => {
      const db = getDB();
      const result = await db.collection(nameCollection).insertOne({
        name,
        platform,
        date,
      });
      return {
        _id: result.insertedId,
        name,
        platform,
        date,
      };
    },
    register: async (
      _,
      { email, password }: { email: string; password: string }
    ) => {
      const userId = await createUser(email, password);
      return signToken(userId);
    },
    login: async (
      _,
      { email, password }: { email: string; password: string }
    ) => {
      const user = await validateUser(email, password);
      if (!user) throw new Error("Invalid credentials");
      return signToken(user._id.toString());
    },
    addVideoGameToMyLibrary: async (
      _,
      { videoGameId }: { videoGameId: string },
      { user }
    ) => {
      if (!user) throw new Error("No eres nadie Juan de las Nieves");
      const db = getDB();
      const userId = new ObjectId(user._id);
      const videoGameIdObjetitoMongo = new ObjectId(videoGameId);

      const videoGame = await db
        .collection(nameCollection)
        .findOne({ _id: videoGameIdObjetitoMongo });
      if (!videoGame) throw new Error("El videojuego no existe");

      await db.collection(COLLECTION_USERS).updateOne(
        { _id: userId },
        {
          $addToSet: { videoGameLibrary: videoGameId },
        }
      );

      const updateUser = await db.collection(COLLECTION_USERS).findOne({
        _id: userId,
      });

      return updateUser;
    },
  },*/ 

  //Comentario para la pull request
};