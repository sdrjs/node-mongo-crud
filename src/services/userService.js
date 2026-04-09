import { ObjectId } from "mongodb";
import { ClientError } from "../utils/errors.js";
import { validateUserValues } from "../validation/validateUserValues.js";

export function createUserService(usersCollection) {
    return {
        async getAll() {
            return await usersCollection.find().toArray();
        },
        async create(userData) {
            validateUserValues(userData);

            await usersCollection.insertOne(userData);

            return userData;
        },
        async update(id, userData) {
            validateUserValues(userData);

            if (!ObjectId.isValid(id)) {
                throw new ClientError('Incorrect user id');
            }

            const updatedUser = await usersCollection.findOneAndUpdate(
                { _id: new ObjectId(id) },
                { $set: userData },
                { returnDocument: 'after' }
            );

            if (!updatedUser) {
                throw new ClientError('User not found');
            }

            return updatedUser;
        },
        async delete(id) {
            if (!ObjectId.isValid(id)) {
                throw new ClientError('Incorrect user id');
            }

            const result = await usersCollection.deleteOne({ _id: new ObjectId(id) });

            if (result.deletedCount === 0) {
                throw new ClientError('User not found');
            }

            return true;
        },
    }
}