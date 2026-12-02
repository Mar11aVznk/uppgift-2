import { db } from "@/db"
import { tickets, comments } from "@/db/schema"
import { eq, asc } from "drizzle-orm"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Suspense } from "react"
import { updateTicketStatus, createComment } from "../actions"
import { Button } from "@/components/ui/button"


async function TicketContent({ params }: {params: Promise<{id: string}>}) {

    const { id } = await params

    const ticketId = Number(id)

    if(!Number.isInteger(ticketId) || ticketId<= 0) {
      notFound()
    }

    const ticket = await db.query.tickets.findFirst({
        where: eq(tickets.id, ticketId),
        with: {
            user: true,
            category: true
        }
    })

    if(!ticket) {
        notFound()
    }
     
   // дістати коментарі з бази даних до цього тікету
    const ticketComments = await db 
      .select()
      .from(comments)
      .where(eq(comments.ticketId, ticketId))
      .orderBy(asc(comments.createdAt))

    return(
      <div className="rounded-lg border p-6 space-y-5">

        <h1 className="text-2xl font-bold">
          {ticket.title}
        </h1>

        <div>
          <h2 className="font-semibold">Beskrivning</h2>
            <p>{ticket.description}</p>
        </div>

        <div>
          <h2 className="font-semibold">Status</h2>
            <p className="mb-3">{ticket.status}</p>
              <form action={updateTicketStatus} className="space-y-3">
                <input
                  type="hidden"
                  name="ticketId"
                  value={ticket.id}
                />
                <select
                  name="status"
                  defaultValue={ticket.status ?? "open"}
                  className="rounded-md border p-2"
                >
                  <option value="open">Open</option>
                  <option value="in-progress">In progress</option>
                  <option value="resolved">Resolved</option>
                </select>
                <Button type="submit">
                  Save status
                </Button>
             </form>
         </div>

        <div>
          <h2 className="font-semibold">Kategori</h2>
          <p>{ticket.category.name}</p>
        </div>

        <div>
          <h2 className="font-semibold">Rapporterad av</h2>
          <p>{ticket.user.name}</p>
          <p>{ticket.user.email}</p>
        </div>

        <div>
          <h2 className="font-semibold">Skapad</h2>
          <p>
            {ticket.createdAt.toLocaleDateString("sv-SE")}
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">
            Kommentarer
          </h2>

          <form action={createComment} className="space-y-3">

    <input
        type="hidden"
        name="ticketId"
        value={ticket.id}
    />

    <textarea
        name="content"
        placeholder="Skriv en kommentar..."
        required
        className="w-full min-h-24 rounded-md border p-3"
    />

    <Button type="submit">
        Save comment
    </Button>

</form>
          {ticketComments.length === 0 ? (
            <p className="text-gray-500">
              Inga kommentarer ännu
            </p>
          ) : (
            ticketComments.map((comment) => (
              <div
              key={comment.id}
              className="rounded-lg border p-4 space-y-2"
              >
                <p>{comment.content}</p>
                <p className="text-sm text-gray-500">
                  {comment.createdAt.toLocaleString("sv-Se")}
                </p>
              </div>
            ))
          )}

        </div>

      </div>
    )
}

export default async function TicketPage({
     params, 
     }:{ params: Promise<{id: string}> 
   }) {

    return  (
    <main className="mx-auto max-w-2xl p-8 space-y-6">

      <Link
        href="/tickets"
        className="text-blue-600 hover:underline"
      >
        ← Tillbaka till ärendelistan
      </Link>
      <Suspense fallback={<p>Loading ticket...</p>}>
         <TicketContent params={params}/>
      </Suspense>

    </main>
  );
    
}
