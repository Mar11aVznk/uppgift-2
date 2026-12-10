
import { Suspense } from "react";

import { db } from "@/db";
import { users } from "@/db/schema";
import { connection } from "next/server";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Окремий компонент для отримання користувачів
async function UsersList() {
  await connection();
  
  const allUsers = await db.select().from(users);

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {allUsers.map((user) => (
        <Card key={user.id}>
          <CardHeader>
            <CardTitle>{user.name}</CardTitle>
            <CardDescription>
              Användare i systemet
            </CardDescription>
          </CardHeader>

          <CardContent>
            <p className="mb-4">{user.email}</p>
              <Link
                href={`/tickets?userId=${user.id}`}
                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                 Visa supportärenden
              </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Головна сторінка
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold">
            IT Support System
          </h1>

          <p className="mt-4 text-gray-600">
            Ett enkelt system för att registrera och hantera interna
            supportärenden.
          </p>
        </div>
        <div className="mb-10">
          <Link 
          href="/tickets"
          className="text-blue-600 hover:underöline font-medium"
          >
            Visa alla supportärenden → 
          </Link>
        </div>

        <h2 className="mb-4 text-2xl font-semibold">
          Användare
        </h2>

        <Suspense fallback={<p>Loading users...</p>}>
          <UsersList />
        </Suspense>
      </div>
    </main>
  );
}
