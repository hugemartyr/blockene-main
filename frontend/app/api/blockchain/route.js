import { NextResponse } from "next/server"

// GET - Fetch blockchain data
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const port = searchParams.get("port") || "3001"

    const response = await fetch(`http://localhost:${port}/api/blockchain`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()

    return NextResponse.json({
      success: true,
      data: data,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}

// POST - Create new transaction or block
export async function POST(request) {
  try {
    const body = await request.json()
    const { port = "3001", ...data } = body

    const response = await fetch(`http://localhost:${port}/api/blockchain`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()

    return NextResponse.json({
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}

// PUT - Update blockchain data
export async function PUT(request) {
  try {
    const body = await request.json()
    const { port = "3001", ...data } = body

    const response = await fetch(`http://localhost:${port}/api/blockchain`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()

    return NextResponse.json({
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}

// DELETE - Delete blockchain data
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url)
    const port = searchParams.get("port") || "3001"
    const id = searchParams.get("id")

    const response = await fetch(`http://localhost:${port}/api/blockchain${id ? `?id=${id}` : ""}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()

    return NextResponse.json({
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}
