import { db } from "./config/db";
import { eq } from "drizzle-orm";
import { usersTable } from "./drizzle/schema";

const main = async () => {
  // Insert a new user
  //   const insertResult = await db.insert(usersTable).values([
  //     {
  //       name: "Another User",
  //       age: 25,
  //       email: "another@example.com",
  //     }
  //   ]);
  //   console.log("Insert Result:", insertResult);

  // Read all users
  //   const users = await db.select().from(usersTable);

  // Read users with a specific age
  //   const users = await db.select().from(usersTable).where(eq(usersTable.age, 25));

  // update user with id 1
  // const updateResult = await db.update(usersTable).set({ name: "Updated User" }).where(eq(usersTable.email, "another@example.com"));
  // console.log("Update Result:", updateResult);

  // Delete user with unique something
   const deleteResult = await db.delete(usersTable).where(eq(usersTable.id, 10));
   console.log("Delete Result:", deleteResult);
};

main().catch((error) => {
  console.error("Error in main function:", error);
});
