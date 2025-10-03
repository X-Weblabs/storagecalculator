import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    console.log("[v0] API Route: Received data:", JSON.stringify(body).substring(0, 200))

    const webhookUrl = "https://khadec.app.n8n.cloud/webhook/storage-calculator"

    try {
      console.log("[v0] API Route: Calling webhook URL:", webhookUrl)

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      })

      console.log("[v0] API Route: Response status:", response.status)

      if (response.ok) {
        const text = await response.text()
        console.log("[v0] API Route: Response body length:", text.length)

        // If response has content, try to parse as JSON
        if (text && text.length > 0) {
          try {
            const data = JSON.parse(text)
            console.log("[v0] API Route: Success with JSON response")
            return NextResponse.json(data)
          } catch (parseError) {
            // If JSON parsing fails, return the text response
            console.log("[v0] API Route: Success with text response")
            return NextResponse.json({
              success: true,
              message: "Calculation submitted successfully",
              response: text,
            })
          }
        } else {
          console.log("[v0] API Route: Success with empty response (webhook received data)")
          return NextResponse.json({
            success: true,
            message: "Calculation submitted successfully to n8n workflow",
          })
        }
      }

      // Non-OK response
      const errorText = await response.text()
      console.error("[v0] API Route: Webhook error:", errorText)
      return NextResponse.json({ error: "Webhook request failed", details: errorText }, { status: response.status })
    } catch (error: any) {
      console.error("[v0] API Route: Error calling webhook:", error.message)
      return NextResponse.json({ error: "Failed to connect to webhook", details: error.message }, { status: 500 })
    }
  } catch (error: any) {
    console.error("[v0] API Route: Error processing request:", error)
    return NextResponse.json({ error: "Failed to process request", details: error.message }, { status: 500 })
  }
}
