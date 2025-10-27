import { db } from "./db";
import { users, systemSettings } from "@shared/schema";
import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("Starting database seeding...");

  // Check if principal account exists
  const [existingPrincipal] = await db
    .select()
    .from(users)
    .where(eq(users.email, "principalqmps@gmail.com"));

  if (!existingPrincipal) {
    // Create principal account
    const hashedPassword = await bcrypt.hash("principal512@512", 10);
    
    await db.insert(users).values({
      email: "principalqmps@gmail.com",
      password: hashedPassword,
      fullName: "Principal QMPS",
      role: "principal",
      approved: true,
    });
    
    console.log("✓ Principal account created");
    console.log("  Email: principalqmps@gmail.com");
    console.log("  Password: principal512@512");
  } else {
    console.log("✓ Principal account already exists");
  }

  // Check if system settings exist
  const [existingStudentCount] = await db
    .select()
    .from(systemSettings)
    .where(eq(systemSettings.key, "student_count"));

  if (!existingStudentCount) {
    await db.insert(systemSettings).values({ key: "student_count", value: "950" });
    console.log("✓ Student count initialized to 950");
  } else {
    console.log(`✓ Student count already set to ${existingStudentCount.value}`);
  }

  const [existingStaffCount] = await db
    .select()
    .from(systemSettings)
    .where(eq(systemSettings.key, "staff_count"));

  if (!existingStaffCount) {
    await db.insert(systemSettings).values({ key: "staff_count", value: "0" });
    console.log("✓ Staff count initialized to 0");
  } else {
    console.log(`✓ Staff count already set to ${existingStaffCount.value}`);
  }

  console.log("\nSeeding completed successfully!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});
