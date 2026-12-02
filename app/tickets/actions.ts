"use server"

import { db } from "@/db"
import { tickets, ticketStatus, comments } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

export async function updateTicketStatus(formData: FormData ) {

    const rawTicketId = formData.get("ticketId")
    const rawStatus = formData.get("status") 

    console.log("FormData:", [...formData.entries()])
    console.log("rawTicketId:", rawTicketId)
    console.log("rawStatus:", rawStatus)

    //перевірка тікет айді
    if(
        typeof rawTicketId !== "string" ||
        !Number.isSafeInteger(Number(rawTicketId)) ||
        Number(rawTicketId) <= 0
    ) {
        throw new Error("Invalid ticket ID")
    }

    const ticketId = Number(rawTicketId)

    //перевірка статусу

    const allowedStatuses = ticketStatus.enumValues

    if (
        typeof rawStatus !== "string" ||
        !allowedStatuses.includes(
            rawStatus as (typeof allowedStatuses) [number]
        )
    ) {
        throw new Error("Invalid status")
    }

    const newStatus = rawStatus as (typeof allowedStatuses)[number]

    //Обновдення тікет в базі данних 

    const updatedTicket = await db
       .update(tickets)
       .set({ status: newStatus })
       .where(eq(tickets.id, ticketId))
       .returning({ id: tickets.id })

    if( updatedTicket.length === 0) {
        throw new Error ("Ticket not found")
    }

    //Обновити сторінку

    revalidatePath("/tickets")
    revalidatePath(`/tickets/${ticketId}`)
}

export async function createComment(formData: FormData) {

    const rawTicketId = formData.get("ticketId")
    const rawContent = formData.get("content")

    const ticketId = Number(rawTicketId)

    // Перевіряємо ticketId
    if (!Number.isInteger(ticketId) || ticketId <= 0) {
        return
    }

    // Перевіряємо текст коментаря
    const content = String(rawContent ?? "").trim()

    if (!content) {
        return
    }

    // Перевіряємо, чи існує такий тікет
    const ticket = await db.query.tickets.findFirst({
        where: eq(tickets.id, ticketId)
    })

    if (!ticket) {
        return
    }

    // Зберігаємо коментар у базі даних
    await db.insert(comments).values({
        content: content,
        ticketId: ticketId
    })

    // Оновлюємо сторінку конкретного тікета
    revalidatePath(`/tickets/${ticketId}`)
}